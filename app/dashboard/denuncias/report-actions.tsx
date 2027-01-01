"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ReportActions({ postId }: { postId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function resolve(action: "dismiss" | "remove") {
    if (action === "remove" && !window.confirm("Remover esta publicação? Não é possível desfazer.")) return;
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/moderation", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ post_id: postId, action }) });
      if (response.ok) router.refresh(); else setError((await response.json()).error);
    } catch { setError("Não foi possível concluir. Tente novamente."); }
    setBusy(false);
  }
  return <div className="mt-4 flex flex-wrap gap-3">
    <button disabled={busy} onClick={() => resolve("remove")} className="rounded-xl bg-red-700 p-3 text-sm font-semibold text-white disabled:opacity-60">Remover publicação</button>
    <button disabled={busy} onClick={() => resolve("dismiss")} className="rounded-xl border p-3 text-sm font-semibold disabled:opacity-60">Manter publicação</button>
    {error && <p role="alert" className="basis-full text-sm text-red-700">{error}</p>}
  </div>;
}
