import type { PoolClient } from "pg";
type Client = Pick<PoolClient, "query">;
export type ReportedPost = { id: string; title: string | null; body: string | null; created_at: string; author: string; media_ids: string[]; reports: { reason: string | null; created_at: string }[] };

export const moderatorEmails = (value = process.env.MODERATOR_EMAILS) => (value || "").split(",").map(email => email.trim().toLowerCase()).filter(Boolean);

/** O e-mail vem do banco e precisa estar confirmado: a sessão sozinha não dá acesso. */
export async function isModerator(client: Client, userId: string, allowed = moderatorEmails()) {
  if (!allowed.length) return false;
  return (await client.query('select 1 from neon_auth."user" where id::text=$1 and "emailVerified"=true and lower(email)=any($2::text[])', [userId, allowed])).rows.length === 1;
}

export async function reportedPosts(client: Client): Promise<ReportedPost[]> {
  return (await client.query(`select p.id,p.title,p.body,p.created_at,coalesce(a.display_name,a.username,'Sem nome') as author,
      coalesce((select json_agg(m.id order by m.created_at) from public.feed_post_media m where m.post_id=p.id),'[]') as media_ids,
      json_agg(json_build_object('reason',r.reason,'created_at',r.created_at) order by r.created_at) as reports
    from public.feed_reports r join public.feed_posts p on p.id=r.post_id join public.profiles a on a.id=p.user_id
    group by p.id,a.id order by count(*) desc,min(r.created_at) limit 100`)).rows as ReportedPost[];
}

export async function resolveReports(client: Client, postId: string, action: "dismiss" | "remove") {
  const table = action === "remove" ? "feed_posts where id" : "feed_reports where post_id";
  return (await client.query(`delete from public.${table}=$1 returning id`, [postId])).rows.length > 0;
}

export async function reportedMediaPath(client: Client, mediaId: string): Promise<string | null> {
  return (await client.query("select m.storage_path from public.feed_post_media m where m.id=$1 and exists(select 1 from public.feed_reports r where r.post_id=m.post_id)", [mediaId])).rows[0]?.storage_path ?? null;
}
