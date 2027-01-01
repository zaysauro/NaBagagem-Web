import Link from "next/link";
import { MapPin } from "lucide-react";
import { PublicShell, RoteiroCard, publicStyles as s } from "@/app/components/public/shell";
import { getCurrentUser } from "@/lib/neon/auth";
import { createClient } from "@/lib/supabase/server";
import { ROTEIROS } from "@/lib/content/roteiros";
import { pageMeta } from "@/lib/site";
import DiscoverClient from "./discover-client";

export const dynamic = "force-dynamic";
export const metadata = pageMeta({ title: "Roteiros da comunidade", description: "Viagens reais publicadas por viajantes no NaBagagem. Leia, copie e adapte para a sua.", path: "/descoberta" });

type PublicTrip = { id: string; title: string; description: string | null; cover_url: string | null };
async function publicTrips(): Promise<PublicTrip[]> {
  try {
    const db = await createClient();
    const { data } = await db.from("trips").select("id,title,description,cover_url,created_at").eq("is_public", true).order("created_at", { ascending: false }).limit(24);
    return data || [];
  } catch { return []; }
}
export default async function DiscoverPage() {
  const user = await getCurrentUser().catch(() => null);
  if (user) return <DiscoverClient />;
  const trips = await publicTrips();
  return <PublicShell><div className={`${s.wrap} ${s.section}`} style={{ paddingTop: 24 }}>
    <h1>Alguém já fez esse caminho</h1><p className={s.lead} style={{ margin: "18px 0 40px" }}>Viagens publicadas por quem usa o NaBagagem. Leia sem conta; para copiar uma, basta entrar.</p>
    {trips.length > 0 ? <div className={s.grid}>{trips.map((t) => <Link key={t.id} href={`/viagem/${t.id}`} className={s.card}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {t.cover_url ? <img src={t.cover_url} alt="" className={s.cover} loading="lazy" /> : <div className={s.noCover} aria-hidden="true"><MapPin size={44} strokeWidth={1.6} /></div>}<h2>{t.title}</h2>{t.description && <p>{t.description.slice(0, 90)}</p>}</Link>)}</div>
      : <div className={s.empty}><div><h2>O primeiro roteiro pode ser o seu</h2><p>Ainda não há viagens publicadas por aqui. Organize a sua e, se quiser, publique para ajudar o próximo viajante.</p></div><Link href="/cadastro" className={s.primary}>Criar conta grátis</Link></div>}
    <section style={{ marginTop: 80 }}><div className={s.head}><h2>Enquanto isso, comece por um roteiro nosso</h2><Link href="/roteiros">Ver todos</Link></div><div className={s.grid}>{ROTEIROS.slice(0, 4).map((r) => <RoteiroCard key={r.slug} r={r} />)}</div></section>
  </div></PublicShell>;
}
