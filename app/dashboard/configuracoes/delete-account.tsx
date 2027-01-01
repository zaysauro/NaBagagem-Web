"use client";
import { useState, type FormEvent } from "react";

export default function DeleteAccount() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError("");
    try {
      const password = String(new FormData(event.currentTarget).get("password"));
      const response = await fetch("/api/profile/delete", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      if (response.ok) { window.location.replace("/"); return; }
      setError((await response.json()).error);
    } catch { setError("Não foi possível confirmar a exclusão. Entre de novo para verificar sua conta."); }
    setBusy(false);
  }

  return <section className="rounded-3xl border bg-white p-6 shadow-sm">
    <h2 className="font-bold">Excluir conta</h2>
    <p className="mt-2 text-sm text-neutral-600">Apaga de forma permanente seu perfil, suas viagens, fotos, documentos e publicações. Quem participa das suas viagens também perde o acesso. Se quiser guardar uma cópia, <a href="/api/profile/export" className="underline">exporte seus dados</a> antes.</p>
    {!open ? <button type="button" onClick={() => setOpen(true)} className="mt-4 rounded-xl border border-red-300 p-3 font-semibold text-red-700">Quero excluir minha conta</button>
      : <form onSubmit={submit} className="mt-4 grid gap-3">
        <label className="text-sm font-medium">Digite sua senha para confirmar<input type="password" name="password" autoComplete="current-password" required autoFocus className="mt-2 w-full rounded-xl border p-3" /></label>
        {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <div className="flex flex-wrap gap-3">
          <button disabled={busy} className="rounded-xl bg-red-700 p-3 font-semibold text-white disabled:opacity-60">{busy ? "Excluindo..." : "Excluir para sempre"}</button>
          <button type="button" disabled={busy} onClick={() => { setOpen(false); setError(""); }} className="rounded-xl border p-3">Cancelar</button>
        </div>
      </form>}
  </section>;
}
