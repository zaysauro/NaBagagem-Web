"use client";
import { useState } from "react";
import s from "@/app/components/public/public.module.css";

export default function UseRoteiro({ slug }: { slug: string }) {
  const [date, setDate] = useState(""), [busy, setBusy] = useState(false), [error, setError] = useState("");
  async function save() {
    setBusy(true); setError("");
    try {
      const r = await fetch("/api/trips/from-roteiro", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug, start_date: date || null }) });
      if (r.status === 401) { window.location.assign("/cadastro?next=" + encodeURIComponent(`/roteiros/${slug}#usar`)); return; }
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      window.location.assign("/dashboard/trips/" + d.trip_id);
    } catch (e) { setError(e instanceof Error && e.message ? e.message : "Não foi possível salvar o roteiro. Tente de novo."); setBusy(false); }
  }
  return <section id="usar" className={s.use} aria-labelledby="usar-titulo">
    <h3 id="usar-titulo">Fazer esta viagem</h3>
    <p>O roteiro vai para a sua conta com dias, lugares e lista de mala. Você muda o que quiser.</p>
    <label>Quando começa? (opcional)<input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
    <button type="button" className={s.primary} disabled={busy} onClick={() => void save()}>{busy ? "Salvando…" : "Usar este roteiro"}</button>
    {error && <p role="alert">{error}</p>}
  </section>;
}
