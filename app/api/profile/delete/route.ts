import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { deleteAccount } from "@/lib/account-deletion";
import { getAuth, getCurrentUser } from "@/lib/neon/auth";
import { ownerTransaction, runStorageCleanup } from "@/lib/neon/storage-cleanup";

export const maxDuration = 60;

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user?.email) return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  const body = await request.json().catch(() => null);
  const password = typeof body?.password === "string" ? body.password : "";
  if (!password) return NextResponse.json({ error: "Informe sua senha para excluir a conta." }, { status: 400 });

  try {
    // Uma sessão aberta não basta: a senha confirma que é a própria pessoa.
    const { data, error } = await getAuth().signIn.email({ email: user.email, password });
    if (error || data?.user?.id !== user.id) return NextResponse.json({ error: "Senha incorreta. Sua conta não foi excluída." }, { status: 403 });
    await ownerTransaction(user.id, client => deleteAccount(client, user.id));
  } catch {
    console.error("account_deletion_failed");
    return NextResponse.json({ error: "Não foi possível excluir a conta agora. Nada foi apagado." }, { status: 503 });
  }

  // Daqui em diante a conta já não existe. Arquivos que falharem ficam na fila da limpeza diária.
  await runStorageCleanup({ actorId: user.id, limit: 20, timeBudgetMs: 20000 }).catch(() => console.error("account_storage_cleanup_pending"));
  const jar = await cookies();
  for (const { name } of jar.getAll()) jar.set(name, "", { maxAge: 0, path: "/", httpOnly: true, secure: name.startsWith("__") || process.env.NODE_ENV === "production" });
  return NextResponse.json({ deleted: true }, { headers: { "Clear-Site-Data": '"cache", "cookies", "storage"' } });
}
