"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import ShareBar from "@/app/components/public/share-bar";
import { encodePassport, flag, parsePassport, passportStats } from "@/lib/content/passaporte";
import s from "@/app/components/public/public.module.css";

const KEY = "nabagagem:passaporte";
const plain = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
export default function PassportClient({ groups, shared }: { groups: { name: string; countries: { code: string; name: string }[] }[]; shared: string[] }) {
  const [codes, setCodes] = useState<string[]>([]), [search, setSearch] = useState(""), [ready, setReady] = useState(false);
  const list = useRef<HTMLInputElement>(null);
  // O que está salvo só existe no navegador; ler depois da hidratação evita divergência com o HTML do servidor.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { try { setCodes(parsePassport(localStorage.getItem(KEY))); } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, encodePassport(codes)); } catch {} }, [codes, ready]);
  const stats = useMemo(() => passportStats(codes), [codes]);
  const code = encodePassport(codes), term = plain(search.trim());
  const visible = groups.map((g) => ({ ...g, countries: g.countries.filter((c) => !term || plain(c.name).includes(term)) })).filter((g) => g.countries.length);
  const toggle = (c: string) => setCodes((old) => old.includes(c) ? old.filter((x) => x !== c) : [...old, c]);
  const friend = shared.length && encodePassport(shared) !== code ? passportStats(shared) : null;
  const both = shared.filter((c) => codes.includes(c)).length;
  return <>
    {friend && <div className={s.friend}><div><strong>Este passaporte tem {friend.count} {friend.count === 1 ? "país" : "países"}</strong><p>{codes.length ? `Você tem ${codes.length}. ${both} em comum.` : "Marque os seus e veja quem viajou mais."}</p></div><button type="button" className={s.primary} onClick={() => list.current?.focus()}>Montar o meu</button></div>}
    <div className={s.passGrid}>
      <div>
        <input ref={list} type="search" className={s.search} aria-label="Buscar país" placeholder="Buscar país" value={search} onChange={(e) => setSearch(e.target.value)} />
        {visible.map((g) => <fieldset key={g.name} className={s.continent}><legend>{g.name}</legend><div className={s.countries}>{g.countries.map((c) => <button key={c.code} type="button" aria-pressed={codes.includes(c.code)} onClick={() => toggle(c.code)}><span aria-hidden="true">{flag(c.code)} </span>{c.name}</button>)}</div></fieldset>)}
        {!visible.length && <p style={{ marginTop: 24 }}>Nenhum país com esse nome. Confira a grafia.</p>}
      </div>
      <aside data-filled={codes.length > 0} className={s.score} aria-label="Seu resultado">
        <strong>{stats.count}</strong><p role="status">{stats.count === 1 ? "país" : "países"} · {stats.percent}% do mundo · {stats.continents} de 6 regiões</p>
        <div className={s.bar}><i style={{ width: `${(stats.count / 195) * 100}%` }} /></div>
        <h2>{stats.level}</h2><p>{stats.line}</p>
        {codes.length > 0 ? <><ShareBar url={`/passaporte?p=${code}`} text={`Já visitei ${stats.count} ${stats.count === 1 ? "país" : "países"}, ${stats.percent}% do mundo. E você?`} image={`/og?t=passaporte&p=${code}&f=story`} fileName="meu-passaporte.png" /><button type="button" className={s.link} onClick={() => { if (window.confirm("Apagar todos os países marcados?")) setCodes([]); }}>Recomeçar</button></> : <p style={{ marginTop: 18 }}>Toque nos países que você já visitou para liberar a sua imagem.</p>}
        <p style={{ marginTop: 14, fontSize: "1rem" }}>Fica salvo só neste aparelho. O link compartilhado mostra os países que você marcou.</p>
      </aside>
    </div>
  </>;
}
