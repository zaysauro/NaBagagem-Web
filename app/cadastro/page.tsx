import AuthShell from "@/app/components/auth-shell";
import { safeNext } from "@/lib/site";
import SignupForm from "./signup-form";
export const metadata = { title: "Criar conta grátis", description: "Crie sua conta no NaBagagem e organize roteiro, mala, gastos e lembranças em um só lugar.", alternates: { canonical: "/cadastro" } };
type Props = { searchParams: Promise<{ next?: string | string[] }> };
export default async function SignupPage({ searchParams }: Props) {
  const next = safeNext((await searchParams).next);
  return <AuthShell title="Sua próxima história." description={next.startsWith("/roteiros/") ? "Crie sua conta para levar o roteiro com você. Depois, é só escolher a data." : "Crie sua conta e comece a tirar seus planos do papel."}><SignupForm next={next} /></AuthShell>;
}
