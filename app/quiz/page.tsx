import { PublicShell } from "@/app/components/public/shell";
import { pageMeta } from "@/lib/site";
import QuizClient from "./quiz-client";
export const metadata = pageMeta({ title: "Quiz: qual é o seu próximo destino de viagem?", description: "Cinco perguntas rápidas para descobrir para onde viajar, com um roteiro completo no final. Sem cadastro.", path: "/quiz" });
export default function QuizPage() { return <PublicShell><QuizClient /></PublicShell>; }
