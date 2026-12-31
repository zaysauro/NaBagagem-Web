import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicShell, Poster, publicStyles as s } from "@/app/components/public/shell";
import ShareBar from "@/app/components/public/share-bar";
import { ROTEIROS, getRoteiro } from "@/lib/content/roteiros";
import { pageMeta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => ROTEIROS.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const r = getRoteiro((await params).slug); if (!r) return {};
  // Página de resultado existe para compartilhar; o conteúdo indexável é o roteiro.
  return { ...pageMeta({ title: `Meu próximo destino é ${r.name}. Qual é o seu?`, description: "Faça o quiz de cinco perguntas e descubra o seu.", path: `/quiz/${r.slug}`, image: `/og?t=quiz&s=${r.slug}` }), robots: { index: false, follow: true } };
}
export default async function QuizResultPage({ params }: Props) {
  const r = getRoteiro((await params).slug); if (!r) notFound();
  return <PublicShell><div className={`${s.wrap} ${s.tripHero}`} style={{ paddingTop: 40, paddingBottom: 90 }}>
    <div><p style={{ fontWeight: 600, marginBottom: 12 }}>Seu próximo destino é</p><h1>{r.name}</h1><p className={s.lead}>{r.verdict} {r.summary}</p>
      <div className={s.actions} style={{ marginBottom: 28 }}><Link href={`/roteiros/${r.slug}`} className={s.primary}>Ver o roteiro de {r.days.length} dias</Link><Link href="/quiz" className={s.secondary}>Fazer o quiz</Link></div>
      <ShareBar url={`/quiz/${r.slug}`} text={`Meu próximo destino é ${r.name}. Qual é o seu?`} image={`/og?t=quiz&s=${r.slug}&f=story`} fileName={`meu-destino-${r.slug}.png`} />
    </div><Poster slug={r.slug} priority described sizes="(max-width: 800px) 92vw, 390px" />
  </div></PublicShell>;
}
