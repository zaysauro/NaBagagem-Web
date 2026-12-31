import { NextResponse } from "next/server";
import { isModerator, moderatorEmails, resolveReports } from "@/lib/moderation";
import { getCurrentUser } from "@/lib/neon/auth";
import { ownerTransaction } from "@/lib/neon/storage-cleanup";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  const denied = () => NextResponse.json({ error: "Não encontrado." }, { status: 404 });
  if (!moderatorEmails().length) return denied();
  const body = await request.json().catch(() => null);
  const valid = typeof body?.post_id === "string" && /^[0-9a-f-]{36}$/i.test(body.post_id) && ["dismiss", "remove"].includes(body.action);
  try {
    const result = await ownerTransaction(user.id, async client => {
      if (!await isModerator(client, user.id)) return "denied";
      if (!valid) return "invalid";
      return await resolveReports(client, body.post_id, body.action) ? "ok" : "missing";
    });
    if (result === "denied") return denied();
    if (result === "invalid") return NextResponse.json({ error: "Ação inválida." }, { status: 400 });
    if (result === "missing") return NextResponse.json({ error: "Esta denúncia já foi resolvida." }, { status: 404 });
    return NextResponse.json({ resolved: true });
  } catch { return NextResponse.json({ error: "Não foi possível concluir. Tente novamente." }, { status: 503 }); }
}
