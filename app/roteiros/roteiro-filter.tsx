"use client";
import { Children, useState, type ReactNode } from "react";
import s from "@/app/components/public/public.module.css";

/** Os cards chegam prontos do servidor: todos ficam no HTML e o filtro só esconde. */
export default function RoteiroFilter({ filters, keys, children }: { filters: [string, string][]; keys: string[][]; children: ReactNode }) {
  const [active, setActive] = useState("");
  const total = keys.filter((k) => !active || k.includes(active)).length;
  return <>
    <div className={s.filters} role="group" aria-label="Filtrar roteiros">{[["", "Todos"], ...filters].map(([key, label]) => <button key={key} type="button" aria-pressed={active === key} onClick={() => setActive(key)}>{label}</button>)}</div>
    <p className="sr-only" role="status">{total} roteiros</p>
    <div className={s.grid}>{Children.toArray(children).map((child, i) => <div key={i} hidden={!!active && !keys[i].includes(active)}>{child}</div>)}</div>
  </>;
}
