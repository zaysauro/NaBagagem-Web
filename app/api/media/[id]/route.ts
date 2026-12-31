import { NextResponse } from "next/server";
import { query } from "@/lib/neon/db";
import { privateFiles } from "@/lib/neon/storage";
import { getCurrentUser } from "@/lib/neon/auth";
import { isModerator, moderatorEmails, reportedMediaPath } from "@/lib/moderation";
import { ownerTransaction } from "@/lib/neon/storage-cleanup";
// Moderadores só alcançam fotos de publicações com denúncia aberta.
async function moderatorPath(id: string): Promise<string | null> {
  if (!moderatorEmails().length) return null;
  const user = await getCurrentUser();
  if (!user) return null;
  return ownerTransaction(user.id, async client => await isModerator(client, user.id) ? reportedMediaPath(client, id) : null);
}
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
 try {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return new NextResponse(null, { status: 404 });
  // RLS restricts private trip files to members and social photos to visible posts.
  const result = await query("select storage_path from trip_documents where id=$1 union all select storage_path from trip_photos where id=$1 union all select storage_path from feed_post_media where id=$1", [id]);
  const path = result.rows[0]?.storage_path ?? await moderatorPath(id);
  if (!path) return new NextResponse(null, { status: 404 });
  const url = await privateFiles().url(path, { expiresIn: 60 });
  return NextResponse.redirect(url, { headers: { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" } });
 } catch { return NextResponse.json({ error: "Arquivo indisponível." }, { status: 503 }); }
}
