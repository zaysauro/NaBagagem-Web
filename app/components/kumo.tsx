import Script from "next/script";
import type { CSSProperties } from "react";

/** Métricas, mapa de calor e anúncios do painel em sistemakumo.com.br/admin.
 *  Só mede as páginas desta lista: perfis, viagens, links com token e área logada ficam de fora. */
const PAGINAS = ["/", "/roteiros", "/quiz", "/descoberta", "/passaporte", "/creditos"];
const SRC = process.env.NEXT_PUBLIC_KUMO_SRC ?? "https://www.sistemakumo.com.br/k.js";

export const KumoScript = () => <Script src={SRC} data-site="nabagagem" data-caminhos={PAGINAS.join(",")} strategy="afterInteractive" />;

/** Lugar de anúncio. Sem anúncio no ar, não ocupa espaço. */
export const LugarDeAnuncio = ({ nome, margem = "28px 0" }: { nome: string; margem?: string }) =>
  <div data-kumo-anuncio={nome} suppressHydrationWarning style={{ "--kumo-margem": margem } as CSSProperties} />;
