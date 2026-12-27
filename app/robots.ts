import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
export default function robots(): MetadataRoute.Robots {
  // /compartilhar fica liberado de propósito: o noindex da página só funciona se o robô puder lê-la.
  return { rules: { userAgent: "*", allow: "/", disallow: ["/dashboard", "/api/", "/favoritos", "/feed", "/convite", "/redefinir-senha"] }, sitemap: SITE_URL + "/sitemap.xml" };
}
