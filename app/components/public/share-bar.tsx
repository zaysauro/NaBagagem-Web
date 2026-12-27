"use client";
import { useState } from "react";
import { Check, Download, Link2, MessageCircle, Share2 } from "lucide-react";
import s from "./public.module.css";

/** url e image são caminhos internos; o endereço completo é montado no navegador. */
export default function ShareBar({ url, text, image, fileName = "nabagagem.png" }: { url: string; text: string; image?: string; fileName?: string }) {
  const [status, setStatus] = useState("");
  const full = () => window.location.origin + url;
  async function share() {
    try {
      if (navigator.share) return await navigator.share({ title: "NaBagagem", text, url: full() });
      await copy();
    } catch (e) { if ((e as Error).name !== "AbortError") setStatus("Não deu para compartilhar. Use “Copiar link”."); }
  }
  async function copy() {
    try { await navigator.clipboard.writeText(full()); setStatus("Link copiado."); }
    catch { setStatus("Copie este link: " + full()); }
  }
  return <div className={s.share}>
    <button type="button" className={s.whatsapp} onClick={() => window.open("https://wa.me/?text=" + encodeURIComponent(`${text} ${full()}`), "_blank", "noopener")}><MessageCircle size={18} aria-hidden="true" />WhatsApp</button>
    <button type="button" onClick={() => void share()}><Share2 size={18} aria-hidden="true" />Compartilhar</button>
    <button type="button" onClick={() => void copy()}>{status === "Link copiado." ? <Check size={18} aria-hidden="true" /> : <Link2 size={18} aria-hidden="true" />}Copiar link</button>
    {image && <a href={image} download={fileName}><Download size={18} aria-hidden="true" />Imagem para Stories</a>}
    <p role="status">{status}</p>
  </div>;
}
