import Link from "next/link";
import { PublicShell, publicStyles as s } from "@/app/components/public/shell";
import { ROTEIROS } from "@/lib/content/roteiros";
import { photosOf } from "@/lib/content/fotos";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Créditos das fotos", description: "Quem fotografou os lugares dos roteiros do NaBagagem, com a licença e o link do original de cada foto.", path: "/creditos" });

export default function CreditosPage() {
  return <PublicShell><article className={`${s.wrap} ${s.legal}`}>
    <h1>Créditos das fotos</h1>
    <p>As fotos dos roteiros são de pessoas que liberaram o próprio trabalho para uso no Wikimedia Commons. Obrigado a cada uma delas. As imagens foram recortadas e reduzidas para caber no site; o original está no link.</p>
    <p>As fotos com licença CC BY-SA continuam sob a mesma licença, inclusive nas versões recortadas e nas imagens de compartilhamento.</p>
    {ROTEIROS.map((r) => <section key={r.slug}>
      <h2><Link href={`/roteiros/${r.slug}`}>{r.name}</Link></h2>
      <ul>{photosOf(r.slug).map((f) => <li key={f.file}><a href={f.source} target="_blank" rel="noopener noreferrer">{f.alt}</a>, por {f.author} ({f.licenseUrl ? <a href={f.licenseUrl} target="_blank" rel="noopener noreferrer">{f.license}</a> : f.license})</li>)}</ul>
    </section>)}
  </article></PublicShell>;
}
