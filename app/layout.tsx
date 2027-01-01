import "./globals.css";
import type { Metadata, Viewport } from "next";
import { SITE_URL, pageMeta } from "@/lib/site";
import PwaInstall from "@/app/components/pwa-install";
import VisitAnalytics from "@/app/components/visit-analytics";
import { KumoScript } from "@/app/components/kumo";

export const viewport: Viewport = { themeColor: "#0a6b58" };
const base = pageMeta({ title: "NaBagagem: roteiros e viagens", description: "Roteiros de viagem prontos, dia a dia, e um lugar para planejar, viver e guardar as suas viagens.", path: "/" });
// Sem canonical aqui: ele seria herdado e apontaria páginas internas para a home.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL), title: { default: "NaBagagem: roteiros e viagens", template: "%s | NaBagagem" }, description: base.description,
  manifest: "/manifest.webmanifest", icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/icons/192", type: "image/png", sizes: "192x192" }], apple: { url: "/icons/180", sizes: "180x180" } },
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
  openGraph: { ...base.openGraph, url: undefined }, twitter: base.twitter,
};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="pt-BR"><body>{children}<PwaInstall />{process.env.VERCEL_ENV === "production" && <VisitAnalytics />}{(process.env.VERCEL_ENV === "production" || process.env.NEXT_PUBLIC_KUMO_SRC) && <KumoScript />}<script dangerouslySetInnerHTML={{__html:`try{if(localStorage.getItem("nabagagem:theme")==="dark"){document.documentElement.classList.add("dark")}}catch{};if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}))}`}} /></body></html>
}
