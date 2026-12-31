import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { LEGAL_VISIBLE } from "@/lib/legal";
import { coverOf, fotoPath, type Foto } from "@/lib/content/fotos";
import { TAG_LABEL, type Roteiro } from "@/lib/content/roteiros";
import s from "./public.module.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--display", display: "swap" });
const body = Figtree({ subsets: ["latin"], variable: "--body", display: "swap" });

export const NAV = [["/roteiros", "Roteiros"], ["/passaporte", "Passaporte"], ["/quiz", "Quiz"], ["/descoberta", "Comunidade"]] as const;

export function PublicShell({ children }: { children: ReactNode }) {
  return <div className={`${s.page} ${display.variable} ${body.variable}`}>
    <a href="#conteudo" className="nbg-skip-link">Pular para o conteúdo</a>
    <header className={s.header}>
      <Link href="/" className={s.brand} aria-label="NaBagagem, página inicial"><BagMark />NaBagagem</Link>
      <nav className={s.nav} aria-label="Navegação principal">{NAV.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
      <div className={s.account}><Link href="/login" className={s.login}>Entrar</Link><Link href="/cadastro" className={s.primarySmall}>Criar conta</Link></div>
    </header>
    <main id="conteudo">{children}</main>
    <footer className={s.footer}>
      <div><p className={s.brand}><BagMark />NaBagagem</p><p>Roteiros prontos e um lugar para planejar, viver e guardar as suas viagens.</p></div>
      <nav aria-label="Rodapé">{NAV.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}<Link href="/login">Entrar</Link><Link href="/cadastro">Criar conta</Link><Link href="/creditos">Créditos das fotos</Link>{LEGAL_VISIBLE && <><Link href="/privacidade">Privacidade</Link><Link href="/termos">Termos de uso</Link></>}</nav>
    </footer>
  </div>;
}

function BagMark() {
  return <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><path d="M10 8V5.5A1.5 1.5 0 0 1 11.500 4h5A1.500 1.500 0 0 1 18 5.500V8" fill="none" stroke="currentColor" strokeWidth="2.200" /><rect x="3" y="8" width="22" height="16" rx="3.500" fill="currentColor" /><path d="M9 8v16M19 8v16" stroke="#ffc940" strokeWidth="2.200" /></svg>;
}

/** Capa do roteiro. Nos cards o título ao lado já diz o lugar, então a foto fica sem texto alternativo. */
export function Poster({ slug, sizes = "(max-width: 800px) 46vw, 270px", priority = false, described = false }: { slug: string; sizes?: string; priority?: boolean; described?: boolean }) {
  const foto = coverOf(slug);
  return <div className={s.poster}><Image src={fotoPath(foto)} alt={described ? foto.alt : ""} fill sizes={sizes} priority={priority} /></div>;
}

export const PhotoCredit = ({ foto }: { foto: Foto }) =>
  <>Foto: <a href={foto.source} target="_blank" rel="noopener noreferrer">{foto.author}</a>, {foto.licenseUrl ? <a href={foto.licenseUrl} target="_blank" rel="noopener noreferrer">{foto.license}</a> : foto.license}</>;

export function RoteiroCard({ r, as: Heading = "h3" }: { r: Roteiro; as?: "h2" | "h3" }) {
  return <Link href={`/roteiros/${r.slug}`} className={s.card}>
    <Poster slug={r.slug} />
    <Heading>{r.name}</Heading>
    <p>{r.days.length} dias · {r.tags.slice(0, 2).map((t) => TAG_LABEL[t].toLowerCase()).join(" e ")}</p>
  </Link>;
}
export { s as publicStyles };
