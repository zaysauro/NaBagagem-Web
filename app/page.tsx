import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PublicShell, Poster, RoteiroCard, publicStyles as s } from "@/app/components/public/shell";
import { ROTEIROS, getRoteiro } from "@/lib/content/roteiros";
import { SITE_URL, absolute, jsonLd, pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "NaBagagem: roteiros de viagem prontos, dia a dia", description: "Roteiros de viagem grátis e prontos para usar no Brasil e no mundo. Copie, adapte e organize mapa, mala, gastos e reservas em um só lugar.", path: "/" });

const WALL = ["rio-de-janeiro", "japao", "lencois-maranhenses", "paris", "salvador", "nova-york"];
const FEATURED = ["fernando-de-noronha", "buenos-aires", "chapada-diamantina", "lisboa-e-porto", "gramado-e-canela", "cusco-e-machu-picchu", "roma", "foz-do-iguacu"];
const TOOLS = [
  ["Roteiro por dia", "Atividades com horário, lugar e reserva, no seu ritmo."],
  ["Mapa e clima", "Veja os lugares no mapa e a previsão do destino antes de fechar a mala."],
  ["Mala sem esquecimento", "Listas de bagagem que você reaproveita na próxima viagem."],
  ["Gastos por moeda", "Defina um orçamento e acompanhe o que já foi, com câmbio."],
  ["Viagem em grupo", "Convide quem vai junto para planejar no mesmo roteiro."],
  ["Fotos e documentos", "Guarde comprovantes e lembranças dentro da própria viagem."],
];
const FAQ = [
  ["O NaBagagem é gratuito?", "Sim. Ler os roteiros, montar o passaporte e fazer o quiz não exige conta. Criar uma conta para organizar suas viagens também é grátis."],
  ["Posso mudar um roteiro pronto?", "Pode. Ao usar um roteiro, ele vira uma viagem sua: troque a ordem dos dias, apague paradas e inclua o que quiser."],
  ["Funciona no celular?", "Funciona no navegador e pode ser instalado na tela inicial, como um aplicativo."],
  ["Minhas viagens ficam públicas?", "Não. Toda viagem nasce privada, e só você decide se quer publicar."],
];

export default function Home() {
  return <PublicShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@graph": [
      { "@type": "Organization", "@id": SITE_URL + "/#org", name: "NaBagagem", url: SITE_URL, logo: absolute("/icons/512") },
      { "@type": "WebSite", "@id": SITE_URL + "/#site", name: "NaBagagem", url: SITE_URL, inLanguage: "pt-BR", publisher: { "@id": SITE_URL + "/#org" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
    ] })} />
    <section className={`${s.wrap} ${s.hero}`}>
      <div>
        <h1>Escolha o roteiro. A mala é com você.</h1>
        <p className={s.lead}>Viagens prontas, dia a dia, para o Brasil e o mundo. Leia de graça, copie para a sua conta e mude o que quiser.</p>
        <div className={s.actions}><Link href="/roteiros" className={s.primary}>Ver roteiros <ArrowRight size={19} aria-hidden="true" /></Link><Link href="/quiz" className={s.secondary}>Não sei para onde ir</Link></div>
      </div>
      <div className={s.wall}>{WALL.map((slug) => <Link key={slug} href={`/roteiros/${slug}`} aria-label={getRoteiro(slug)!.title}><Poster slug={slug} priority sizes="(max-width: 800px) 30vw, 180px" /></Link>)}</div>
    </section>

    <section className={`${s.wrap} ${s.section}`}>
      <div className={s.head}><div><h2>Para onde agora?</h2><p>Cada roteiro diz o que fazer em cada parte do dia, a melhor época e o que levar.</p></div><Link href="/roteiros">Todos os {ROTEIROS.length} roteiros</Link></div>
      <div className={s.grid}>{FEATURED.map((slug) => <RoteiroCard key={slug} r={getRoteiro(slug)!} />)}</div>
    </section>

    <section className={`${s.band} ${s.section}`}><div className={s.wrap}>
      <div><h2>Quantos países cabem no seu passaporte?</h2><p>Marque por onde você já passou, descubra quanto do mundo conhece e desafie os amigos com a sua imagem. Leva um minuto e não pede cadastro.</p><Link href="/passaporte" className={s.secondary}>Montar meu passaporte</Link></div>
      <div className={s.stamps} aria-hidden="true">{["BR", "JP", "PT", "AR", "IT", "PE", "FR", "MA"].map((c) => <span key={c}>{c}</span>)}</div>
    </div></section>

    <section className={`${s.wrap} ${s.section} ${s.split}`}>
      <div className={s.fan}><Poster slug="gramado-e-canela" /><Poster slug="cusco-e-machu-picchu" /><Poster slug="fernando-de-noronha" /></div>
      <div><h2>Cinco perguntas, um destino</h2><p className={s.lead}>Mar ou montanha, casaco ou canga. Responda sem pensar muito e saia com um roteiro inteiro na mão.</p><Link href="/quiz" className={s.primary}>Fazer o quiz</Link></div>
    </section>

    <section className={`${s.tools} ${s.section}`}><div className={s.wrap}>
      <div className={s.head}><div><h2>Da ideia ao embarque, na mesma aba</h2><p>Quando o roteiro vira viagem, o resto já está no lugar.</p></div><Link href="/cadastro" className={s.primary}>Criar conta grátis</Link></div>
      <ul className={s.toolList}>{TOOLS.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul>
    </div></section>

    <section className={`${s.wrap} ${s.section} ${s.faq}`}><h2>Antes de fechar a mala</h2><div>{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
  </PublicShell>;
}
