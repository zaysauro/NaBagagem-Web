import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";
import { ROTEIROS } from "@/lib/content/roteiros";
import { fotoPath, photosOf } from "@/lib/content/fotos";
import { LEGAL_READY } from "@/lib/legal";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fixed: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: SITE_URL + "/roteiros", changeFrequency: "weekly", priority: .9 },
    ...ROTEIROS.map((r) => ({ url: `${SITE_URL}/roteiros/${r.slug}`, changeFrequency: "monthly" as const, priority: .8, images: photosOf(r.slug).map((f) => SITE_URL + fotoPath(f)) })),
    { url: SITE_URL + "/passaporte", changeFrequency: "monthly", priority: .8 },
    { url: SITE_URL + "/quiz", changeFrequency: "monthly", priority: .7 },
    { url: SITE_URL + "/descoberta", changeFrequency: "daily", priority: .6 },
    ...(LEGAL_READY ? ["/privacidade", "/termos"].map((path) => ({ url: SITE_URL + path, changeFrequency: "yearly" as const, priority: .2 })) : []),
  ];
  // Se o banco falhar, os roteiros editoriais continuam no sitemap.
  try {
    const db = await createClient();
    const [{ data: profiles }, { data: trips }] = await Promise.all([
      db.from("profiles").select("username,updated_at").not("username", "is", null),
      db.from("trips").select("id,updated_at").eq("is_public", true),
    ]);
    const entry = (path: string, updated: string | null, priority: number) => ({ url: SITE_URL + path, ...(updated ? { lastModified: new Date(updated) } : {}), changeFrequency: "weekly" as const, priority });
    return [...fixed, ...(profiles || []).map((p: any) => entry("/perfil/" + encodeURIComponent(p.username), p.updated_at, .4)), ...(trips || []).map((t: any) => entry("/viagem/" + t.id, t.updated_at, .6))];
  } catch { return fixed; }
}
