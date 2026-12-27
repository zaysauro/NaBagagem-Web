import { COUNTRY_CODES, COUNTRY_BASE } from "@/lib/countries";

export const CONTINENTS: [name: string, codes: string[]][] = [
  ["América do Sul", "AR BO BR CL CO EC GY PE PY SR UY VE"],
  ["América do Norte e Central", "AG BB BS BZ CA CR CU DM DO GD GT HN HT JM KN LC MX NI PA SV TT US VC"],
  ["Europa", "AD AL AT BA BE BG BY CH CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS RU SE SI SK SM UA VA"],
  ["Ásia e Oriente Médio", "AE AF AM AZ BD BH BN BT CN GE ID IL IN IQ IR JO JP KG KH KP KR KW KZ LA LB LK MM MN MV MY NP OM PH PK PS QA SA SG SY TH TJ TL TM TR UZ VN YE"],
  ["África", "AO BF BI BJ BW CD CF CG CI CM CV DJ DZ EG ER ET GA GH GM GN GQ GW KE KM LR LS LY MA MG ML MR MU MW MZ NA NE NG RW SC SD SL SN SO SS ST SZ TD TG TN TZ UG ZA ZM ZW"],
  ["Oceania", "AU FJ FM KI MH NR NZ PG PW SB TO TV VU WS"],
].map(([name, codes]) => [name, codes.split(" ")]);

const valid = new Set(COUNTRY_CODES);
/** "BRARPT" → ["AR","BR","PT"]. Ignora qualquer coisa fora da lista. */
export function parsePassport(value: unknown): string[] {
  if (typeof value !== "string") return [];
  return [...new Set((value.slice(0, 400).toUpperCase().match(/^(?:[A-Z]{2})*/)![0].match(/../g) || []).filter((c) => valid.has(c)))].sort();
}
export const encodePassport = (codes: Iterable<string>) => [...codes].sort().join("");

const LEVELS: [min: number, name: string, line: string][] = [
  [80, "Lenda da imigração", "Os agentes de fronteira já sabem o seu nome."],
  [50, "Colecionador de carimbos", "Seu passaporte precisa de páginas extras."],
  [30, "Cidadão do mundo", "Você já pede café em várias línguas."],
  [15, "Pé na estrada", "A mala nem chega a sair do corredor."],
  [7, "Viajante de carteirinha", "Já tem história para o jantar inteiro."],
  [3, "Mala pronta", "O bichinho da viagem já picou."],
  [1, "Primeiro carimbo", "Toda volta ao mundo começa assim."],
  [0, "Passaporte em branco", "O mundo inteiro ainda é novidade."],
];
export function passportStats(codes: string[]) {
  const [, level, line] = LEVELS.find(([min]) => codes.length >= min)!;
  const percent = (codes.length / COUNTRY_BASE) * 100;
  return {
    count: codes.length, level, line,
    percent: percent > 0 && percent < 1 ? "menos de 1" : String(Math.round(percent)),
    continents: CONTINENTS.filter(([, list]) => list.some((c) => codes.includes(c))).length,
  };
}
export const flag = (code: string) => String.fromCodePoint(...[...code].map((ch) => 127397 + ch.charCodeAt(0)));
