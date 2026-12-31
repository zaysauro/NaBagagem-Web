import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Expõe só o nome do ambiente, para rascunhos nunca aparecerem em produção.
  env: { NEXT_PUBLIC_DEPLOY_ENV: process.env.VERCEL_ENV || "local" },
  // A rota /og lê as capas do disco para montar as imagens de compartilhamento.
  outputFileTracingIncludes: { "/og": ["./public/fotos/*-capa.jpg"] },
};
export default nextConfig;