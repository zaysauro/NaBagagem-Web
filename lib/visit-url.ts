/** Mede só páginas públicas. Links com token, área logada e parâmetros nunca saem do navegador; utm_* é mantido para medir divulgação. */
export function publicVisitUrl(value: string): string | null {
  const url = new URL(value);
  if (/^\/(dashboard|compartilhar|convite|redefinir-senha|esqueci-senha|favoritos|feed|buscar)(\/|$)/.test(url.pathname)) return null;
  const kept = new URLSearchParams([...url.searchParams].filter(([key]) => /^utm_(source|medium|campaign)$/.test(key)));
  return url.origin + url.pathname + (kept.size ? "?" + kept : "");
}
