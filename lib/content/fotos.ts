import data from "./fotos.json";

/** Fotos reais de uso livre. Cada uma guarda autor, licença e origem: mostrar o crédito é condição da licença. */
export type Foto = { file: string; width: number; height: number; alt: string; author: string; license: string; licenseUrl: string; source: string };
const FOTOS = data as Record<string, { cover: Foto; days: (Foto | null)[] }>;

export const fotoSlugs = Object.keys(FOTOS);
export const coverOf = (slug: string) => FOTOS[slug].cover;
/** Nem todo dia tem foto: sem uma imagem livre do lugar certo, é melhor não mostrar nenhuma. */
export const dayPhoto = (slug: string, day: number) => FOTOS[slug].days[day] ?? null;
export const photosOf = (slug: string) => [FOTOS[slug].cover, ...FOTOS[slug].days].filter((f): f is Foto => !!f);
export const fotoPath = (foto: Foto) => "/fotos/" + foto.file;
