import { PublicShell, publicStyles as s } from "@/app/components/public/shell";
import { countryName } from "@/lib/countries";
import { CONTINENTS, encodePassport, parsePassport, passportStats } from "@/lib/content/passaporte";
import { pageMeta } from "@/lib/site";
import PassportClient from "./passport-client";

type Props = { searchParams: Promise<{ p?: string | string[] }> };
export async function generateMetadata({ searchParams }: Props) {
  const codes = parsePassport((await searchParams).p), st = passportStats(codes), code = encodePassport(codes);
  return pageMeta({
    title: codes.length ? `Já visitei ${st.count} ${st.count === 1 ? "país" : "países"}. E você?` : "Quantos países você já visitou? Monte seu passaporte",
    description: "Marque os países que você conhece, veja a porcentagem do mundo que já visitou e compartilhe a sua imagem. Grátis e sem cadastro.",
    path: codes.length ? `/passaporte?p=${code}` : "/passaporte", canonical: "/passaporte", image: `/og?t=passaporte&p=${code || "BRARPTJPPEIT"}`,
  });
}
export default async function PassportPage({ searchParams }: Props) {
  const shared = parsePassport((await searchParams).p);
  const groups = CONTINENTS.map(([name, codes]) => ({ name, countries: codes.map((code) => ({ code, name: countryName(code) })).sort((a, b) => a.name.localeCompare(b.name, "pt-BR")) }));
  return <PublicShell><div className={s.wrap} style={{ paddingTop: 24 }}><h1>Quantos países você já visitou?</h1><p className={s.lead} style={{ margin: "18px 0 34px" }}>Marque os carimbos, descubra seu nível de viajante e mande para quem vive dizendo que viaja mais que você.</p><PassportClient groups={groups} shared={shared} /></div></PublicShell>;
}
