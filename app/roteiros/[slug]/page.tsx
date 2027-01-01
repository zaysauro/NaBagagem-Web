import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { PhotoCredit, PublicShell, Poster, RoteiroCard, publicStyles as s } from "@/app/components/public/shell";
import ShareBar from "@/app/components/public/share-bar";
import { ROTEIROS, TAG_LABEL, getRoteiro } from "@/lib/content/roteiros";
import { coverOf, dayPhoto, fotoPath } from "@/lib/content/fotos";
import { absolute, breadcrumb, jsonLd, pageMeta } from "@/lib/site";
import { LugarDeAnuncio } from "@/app/components/kumo";
import UseRoteiro from "./use-roteiro";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => ROTEIROS.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const r = getRoteiro((await params).slug); if (!r) return {};
  return pageMeta({ title: `Roteiro ${r.title}: o que fazer dia a dia`, description: r.summary, path: `/roteiros/${r.slug}`, image: `/og?t=roteiro&s=${r.slug}`, type: "article" });
}

export default async function RoteiroPage({ params }: Props) {
  const r = getRoteiro((await params).slug); if (!r) notFound();
  const path = `/roteiros/${r.slug}`;
  const related = ROTEIROS.filter((x) => x.slug !== r.slug).map((x) => ({ x, n: x.tags.filter((t) => r.tags.includes(t)).length + (x.zone === r.zone ? 1 : 0) })).sort((a, b) => b.n - a.n).slice(0, 4).map(({ x }) => x);
  return <PublicShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd([
      breadcrumb([["Início", "/"], ["Roteiros", "/roteiros"], [r.name, path]]),
      { "@context": "https://schema.org", "@type": "TouristTrip", name: r.title, description: r.summary, url: absolute(path), image: absolute(fotoPath(coverOf(r.slug))), inLanguage: "pt-BR", touristType: r.tags.map((t) => TAG_LABEL[t]), provider: { "@type": "Organization", name: "NaBagagem", url: absolute("/") },
        itinerary: { "@type": "ItemList", itemListElement: r.places.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "TouristAttraction", name: p.name, address: `${p.city}, ${r.country}`, geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng } } })) } },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: r.faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
    ])} />
    <article className={s.wrap}>
      <nav className={s.crumbs} aria-label="Você está em" style={{ paddingTop: 14 }}><Link href="/roteiros">Roteiros</Link> / {r.name}</nav>
      <header className={s.tripHero}>
        <div>
          <h1>{r.title}</h1><p className={s.lead}>{r.summary}</p>
          <dl className={s.facts}><div><dt>Duração</dt><dd>{r.days.length} dias</dd></div><div><dt>Melhor época</dt><dd>{r.best}</dd></div><div><dt>País</dt><dd>{r.country}</dd></div><div><dt>Bom para</dt><dd>{r.tags.slice(0, 3).map((t) => TAG_LABEL[t]).join(", ")}</dd></div></dl>
          <div className={s.actions} style={{ marginBottom: 14 }}><a href="#usar" className={s.primary}>Usar este roteiro</a></div>
          <ShareBar url={path} text={`Olha esse roteiro: ${r.title}. Bora?`} image={`/og?t=roteiro&s=${r.slug}&f=story`} fileName={`roteiro-${r.slug}.png`} />
        </div>
        <figure className={s.photo}><Poster slug={r.slug} priority described sizes="(max-width: 800px) 92vw, 390px" /><figcaption><PhotoCredit foto={coverOf(r.slug)} /></figcaption></figure>
      </header>
      <div className={s.tripBody}>
        <div>
          {r.days.map((day, i) => { const foto = dayPhoto(r.slug, i); return <section key={day.title} className={s.day}><h2><span>Dia {i + 1}</span>{day.title}</h2>{foto && <figure className={s.photo}><Image src={fotoPath(foto)} alt={foto.alt} width={foto.width} height={foto.height} sizes="(max-width: 1000px) 92vw, 720px" /><figcaption>{foto.alt}. <PhotoCredit foto={foto} /></figcaption></figure>}<ol>{day.stops.map(([time, title, text, place]) => <li key={title}><time>{time}</time><div><h3>{title}</h3><p>{text}</p>{place !== undefined && <a href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${r.places[place].name}, ${r.places[place].city}`)} target="_blank" rel="noopener noreferrer">Abrir no mapa</a>}</div></li>)}</ol></section>; })}
          <section className={s.day}><h2>Quando ir</h2><p>{r.best}. {r.bestWhy}</p></section>
          <section className={s.day}><h2>Perguntas comuns</h2><div>{r.faq.map(([q, a]) => <div key={q} style={{ marginBottom: 22 }}><h3>{q}</h3><p style={{ marginTop: 6 }}>{a}</p></div>)}</div></section>
        </div>
        <aside className={s.aside}>
          <UseRoteiro slug={r.slug} />
          <section><h3>Dicas que poupam dor de cabeça</h3><ul>{r.tips.map((t) => <li key={t}>{t}</li>)}</ul></section>
          <section><h3>Na mala</h3><ul>{r.packing.map((t) => <li key={t}>{t}</li>)}</ul></section>
          <p style={{ color: "var(--soft)" }}>Horários, ingressos e regras de entrada mudam. Confirme nos sites oficiais antes de viajar.</p>
        </aside>
      </div>
      <LugarDeAnuncio nome="roteiro" margem="0 0 56px" />
      <section className={s.section} style={{ paddingTop: 0 }}><div className={s.head}><h2>Se você gostou deste</h2></div><div className={s.grid}>{related.map((x) => <RoteiroCard key={x.slug} r={x} />)}</div></section>
    </article>
  </PublicShell>;
}
