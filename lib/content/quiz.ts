import { ROTEIROS, type Tag, type Zone } from "./roteiros";

type Option = { label: string; tags?: Partial<Record<Tag, number>>; zone?: Zone; days?: "curta" | "longa" };
export const QUESTIONS: { title: string; options: Option[] }[] = [
  { title: "Primeira manhã de férias. Onde você acorda feliz?", options: [
    { label: "Ouvindo o mar", tags: { praia: 4, relax: 1 } }, { label: "No pé de uma trilha", tags: { natureza: 3, aventura: 2 } },
    { label: "Em cima de um café, numa rua movimentada", tags: { cidade: 4, gastronomia: 1 } }, { label: "Perto de algo com séculos de história", tags: { cultura: 4 } } ] },
  { title: "Que roupa vai por cima na mala?", options: [
    { label: "Roupa de banho", tags: { calor: 3, praia: 1 } }, { label: "Casaco bonito", tags: { frio: 3 } }, { label: "Uma de cada, por garantia" } ] },
  { title: "Até onde você quer ir agora?", options: [
    { label: "Ficar pelo Brasil", zone: "brasil" }, { label: "Atravessar uma fronteira perto", zone: "vizinhos" }, { label: "Cruzar um oceano", zone: "longe" } ] },
  { title: "Quanto tempo você tem?", options: [
    { label: "Um feriado esticado", days: "curta" }, { label: "Uma semana inteira", days: "longa" } ] },
  { title: "Você volta contando sobre…", options: [
    { label: "Tudo o que comeu", tags: { gastronomia: 4 } }, { label: "A paisagem que ninguém acreditou", tags: { natureza: 4 } },
    { label: "O que quase deu errado", tags: { aventura: 4 } }, { label: "O quanto descansou", tags: { relax: 4 } }, { label: "Aquele jantar a dois", tags: { romance: 4 } } ] },
];

export function quizResult(answers: number[]): string {
  const options = QUESTIONS.map((q, i) => q.options[answers[i]]).filter(Boolean);
  // A região é escolha, não preferência: nunca responder "Brasil" para quem quer sair dele.
  const zone = options.find((o) => o.zone)?.zone;
  const scored = ROTEIROS.filter((r) => !zone || r.zone === zone).map((r) => {
    let score = 0;
    for (const o of options) {
      for (const [tag, weight] of Object.entries(o.tags || {})) if (r.tags.includes(tag as Tag)) score += weight!;
      if (o.days) score += (o.days === "curta") === (r.days.length <= 4) ? 2 : 0;
    }
    // Quem tem menos etiquetas é mais específico: vence o empate.
    return { slug: r.slug, score: score - r.tags.length * .3 };
  });
  return scored.sort((a, b) => b.score - a.score)[0].slug;
}
