// Preencha os dois campos e a data depois da revisão jurídica. Enquanto faltar algum,
// as páginas legais aparecem só fora da produção, marcadas como rascunho.
export const CONTROLLER: { name: string; email: string; updated: string } = { name: "", email: "", updated: "" };
export const LEGAL_READY = Boolean(CONTROLLER.name && CONTROLLER.email && CONTROLLER.updated);
export const LEGAL_VISIBLE = LEGAL_READY || process.env.NEXT_PUBLIC_DEPLOY_ENV !== "production";
