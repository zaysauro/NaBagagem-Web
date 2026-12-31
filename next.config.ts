import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Expõe só o nome do ambiente, para rascunhos nunca aparecerem em produção.
  env: { NEXT_PUBLIC_DEPLOY_ENV: process.env.VERCEL_ENV || "local" },
};
export default nextConfig;