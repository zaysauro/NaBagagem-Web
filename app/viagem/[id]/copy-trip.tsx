"use client";
import { useState } from "react";
import s from "@/app/components/public/public.module.css";
export default function CopyTrip({ id }: { id: string }) {
  const [busy, setBusy] = useState(false), [error, setError] = useState("");
  async function copy() {
    setBusy(true); setError("");
    try {
      const r = await fetch("/api/trips/copy", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ trip_id: id }) });
      if (r.status === 401) { window.location.assign("/cadastro?next=" + encodeURIComponent("/viagem/" + id)); return; }
      const d = await r.json(); if (!r.ok) throw new Error(d.error);
      window.location.assign("/dashboard/trips/" + d.trip_id);
    } catch (e) { setError(e instanceof Error && e.message ? e.message : "Não foi possível copiar. Tente de novo."); setBusy(false); }
  }
  return <><button type="button" className={s.primary} disabled={busy} onClick={() => void copy()}>{busy ? "Copiando…" : "Copiar para minhas viagens"}</button>{error && <p role="alert">{error}</p>}</>;
}
