import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://nasbagagens.sistemakumo.com.br").replace(/\/$/, "");
export const absolute = (path: string) => SITE_URL + path;

/** Metadados completos por página. A imagem é sempre explícita para nenhum link sair sem prévia. */
export function pageMeta({ title, description, path, image = "/og?t=home", type = "website", canonical = path }: { title: string; description: string; path: string; image?: string; type?: "website" | "article"; canonical?: string }): Metadata {
  const full = title.includes("NaBagagem") ? title : `${title} | NaBagagem`;
  return {
    title: { absolute: full }, description, alternates: { canonical },
    openGraph: { type, siteName: "NaBagagem", locale: "pt_BR", title: full, description, url: path, images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}

/** JSON-LD seguro para embutir em <script>: impede fechar a tag com conteúdo de usuários. */
export const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export const breadcrumb = (items: [name: string, path: string][]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: absolute(path) })),
});

/** Só aceita caminhos internos em ?next=, para o login não virar redirecionador aberto. */
export function safeNext(value: unknown): string {
  if (typeof value !== "string" || value.length > 300 || !/^\/[A-Za-z0-9]/.test(value) || /[\\\s]/.test(value)) return "";
  try { const url = new URL(value, "https://nabagagem.invalid"); return url.origin === "https://nabagagem.invalid" ? url.pathname + url.search + url.hash : ""; } catch { return ""; }
}
