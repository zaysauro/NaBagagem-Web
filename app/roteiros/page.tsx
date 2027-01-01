import { PublicShell, RoteiroCard, publicStyles as s } from "@/app/components/public/shell";
import { ROTEIROS, TAG_LABEL, type Tag } from "@/lib/content/roteiros";
import { absolute, breadcrumb, jsonLd, pageMeta } from "@/lib/site";
import { LugarDeAnuncio } from "@/app/components/kumo";
import RoteiroFilter from "./roteiro-filter";

export const metadata = pageMeta({ title: "Roteiros de viagem prontos, dia a dia", description: `${ROTEIROS.length} roteiros de viagem gratuitos com programação por dia, melhor época, dicas e lista de mala: Rio, Noronha, Buenos Aires, Lisboa, Japão e mais.`, path: "/roteiros", image: "/og?t=home" });
const TAGS: Tag[] = ["praia", "natureza", "cidade", "cultura", "gastronomia", "aventura", "romance"];

export default function RoteirosPage() {
  return <PublicShell><div className={`${s.wrap} ${s.section}`} style={{ paddingTop: 24 }}>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd([breadcrumb([["Início", "/"], ["Roteiros", "/roteiros"]]), { "@context": "https://schema.org", "@type": "ItemList", itemListElement: ROTEIROS.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.title, url: absolute(`/roteiros/${r.slug}`) })) }])} />
    <h1>Roteiros prontos</h1><p className={s.lead} style={{ marginTop: 18 }}>Escolha pelo que você está com vontade de fazer. Depois é só adaptar.</p>
    <RoteiroFilter filters={[["brasil", "Brasil"], ["exterior", "Exterior"], ...TAGS.map((t) => [t, TAG_LABEL[t]] as [string, string])]} keys={ROTEIROS.map((r) => [r.zone === "brasil" ? "brasil" : "exterior", ...r.tags])}>
      {ROTEIROS.map((r) => <RoteiroCard key={r.slug} r={r} as="h2" />)}
    </RoteiroFilter>
    <LugarDeAnuncio nome="lista" margem="48px 0 0" />
  </div></PublicShell>;
}
