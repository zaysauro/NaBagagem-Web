import Link from "next/link";
import { PublicShell, RoteiroCard, publicStyles as s } from "@/app/components/public/shell";
import { ROTEIROS } from "@/lib/content/roteiros";
export const metadata = { title: "Página não encontrada" };
export default function NotFound() {
  return <PublicShell><div className={`${s.wrap} ${s.section}`} style={{ paddingTop: 40 }}><h1>Saímos do mapa</h1><p className={s.lead} style={{ margin: "18px 0 26px" }}>Esta página não existe ou deixou de ser pública. Que tal um destino que existe?</p><Link href="/roteiros" className={s.primary}>Ver todos os roteiros</Link><div className={s.grid} style={{ marginTop: 60 }}>{ROTEIROS.slice(0, 4).map((r) => <RoteiroCard key={r.slug} r={r} as="h2" />)}</div></div></PublicShell>;
}
