import AuthShell from "@/app/components/auth-shell";
import { safeNext } from "@/lib/site";
import LoginForm from "./login-form";
export const metadata = { title: "Entrar", robots: { index: false, follow: true } };
type Props = { searchParams: Promise<{ next?: string | string[] }> };
export default async function LoginPage({ searchParams }: Props) {
  const next = safeNext((await searchParams).next);
  return <AuthShell title="Que bom ter você de volta." description={next.startsWith("/roteiros/") ? "Entre para levar o roteiro para a sua conta." : "Entre para continuar planejando sua próxima viagem."}><LoginForm next={next} /></AuthShell>;
}
