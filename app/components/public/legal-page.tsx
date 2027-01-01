import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CONTROLLER, LEGAL_READY, LEGAL_VISIBLE } from "@/lib/legal";
import { PublicShell, publicStyles as s } from "./shell";

export const controllerName = CONTROLLER.name || "[razão social ou nome do responsável]";
export const ContactEmail = () => CONTROLLER.email ? <a href={`mailto:${CONTROLLER.email}`}>{CONTROLLER.email}</a> : <>[e-mail de contato]</>;

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  if (!LEGAL_VISIBLE) notFound();
  return <PublicShell><article className={`${s.wrap} ${s.legal}`}>
    {!LEGAL_READY && <p className={s.draft}><strong>Rascunho.</strong> Este texto precisa de revisão jurídica e dos dados do responsável. Ele não aparece no site publicado.</p>}
    <h1>{title}</h1>
    <p>{CONTROLLER.updated ? `Atualizado em ${CONTROLLER.updated}.` : "Atualizado em [data]."}</p>
    {children}
  </article></PublicShell>;
}
