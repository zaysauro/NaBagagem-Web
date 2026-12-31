import { ImageResponse } from "next/og";
import { getRoteiro } from "@/lib/content/roteiros";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { coverOf } from "@/lib/content/fotos";
import { SITE_URL } from "@/lib/site";
import { parsePassport, passportStats } from "@/lib/content/passaporte";

const INK = "#12262b", GREEN = "#0a6b58", YELLOW = "#ffc940";
const HOST = new URL(SITE_URL).host;
// A fonte embutida só tem peso regular; o contorno na cor do texto dá o corpo de um título.
const bold = (px: number, color: string) => ({ WebkitTextStrokeWidth: px, WebkitTextStrokeColor: color });
const cache = { "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=604800" };

// Só aceita valores conhecidos (slug e códigos de país): ninguém consegue gerar imagem com texto próprio.
const photo = async (slug: string) => "data:image/jpeg;base64," + (await readFile(join(process.cwd(), "public/fotos", coverOf(slug).file))).toString("base64");

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const type = q.get("t"), story = q.get("f") === "story";
  const size = story ? { width: 1080, height: 1920 } : { width: 1200, height: 630 };
  const roteiro = getRoteiro(q.get("s") || "");
  const brand = <div style={{ display: "flex", fontSize: story ? 44 : 30, ...bold(1.5, type === "passaporte" ? "#fff" : INK) }}>NaBagagem</div>;

  if (type === "passaporte") {
    const codes = parsePassport(q.get("p")); const s = passportStats(codes);
    const shown = codes.slice(0, story ? 60 : 24);
    return new ImageResponse(
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: GREEN, color: "#fff", padding: story ? "150px 90px" : "54px 64px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>{brand}<div style={{ display: "flex", background: YELLOW, color: INK, padding: "10px 22px", borderRadius: 8, fontSize: story ? 34 : 24 }}>{s.level}</div></div>
        <div style={{ display: "flex", flexDirection: story ? "column" : "row", alignItems: story ? "flex-start" : "flex-end", gap: story ? 20 : 34 }}>
          <div style={{ display: "flex", fontSize: story ? 440 : 250, lineHeight: .82, color: YELLOW, letterSpacing: -6, ...bold(story ? 16 : 10, YELLOW) }}>{String(s.count)}</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: story ? 66 : 44, lineHeight: 1.2 }}><div style={{ display: "flex" }}>{s.count === 1 ? "país no passaporte" : "países no passaporte"}</div><div style={{ display: "flex", opacity: .8 }}>{`${s.percent}% do mundo`}</div></div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: story ? 16 : 10 }}>{shown.map((c) => <div key={c} style={{ display: "flex", border: "3px solid rgba(255,255,255,.55)", borderRadius: 8, padding: story ? "10px 18px" : "5px 12px", fontSize: story ? 38 : 24 }}>{c}</div>)}{codes.length > shown.length && <div style={{ display: "flex", padding: 8, fontSize: story ? 38 : 24 }}>{`+${codes.length - shown.length}`}</div>}</div>
        <div style={{ display: "flex", flexDirection: story ? "column" : "row", justifyContent: "space-between", gap: 12, fontSize: story ? 50 : 30 }}><div style={{ display: "flex" }}>E você, quantos já visitou?</div><div style={{ display: "flex", color: YELLOW, fontSize: story ? 38 : 26 }}>{HOST}</div></div>
      </div>, { ...size, headers: cache });
  }

  if (roteiro) {
    const quiz = type === "quiz", src = await photo(roteiro.slug), credit = coverOf(roteiro.slug);
    return new ImageResponse(
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: story ? "column" : "row", background: "#fff", color: INK }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src={src} width={story ? 1080 : 480} height={story ? 1080 : 630} style={{ objectFit: "cover" }} />
        <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "space-between", padding: story ? "64px 80px 130px" : "54px 56px" }}>
          <div style={{ display: "flex", fontSize: story ? 44 : 30, color: GREEN }}>{quiz ? "Meu próximo destino é" : "Roteiro pronto, dia a dia"}</div>
          <div style={{ display: "flex", fontSize: story ? 110 : 76, lineHeight: 1.05, letterSpacing: -2, ...bold(3, INK) }}>{quiz ? roteiro.name : roteiro.title}</div>
          {story && <div style={{ display: "flex", fontSize: 38, color: GREEN }}>{HOST}</div>}
          <div style={{ display: "flex", fontSize: story ? 24 : 17, color: "#52666a" }}>{`Foto: ${credit.author} (${credit.license})`}</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>{brand}<div style={{ display: "flex", background: YELLOW, padding: "10px 20px", borderRadius: 8, fontSize: story ? 36 : 24 }}>{quiz ? "Qual é o seu?" : `${roteiro.days.length} dias`}</div></div>
        </div>
      </div>, { ...size, headers: cache });
  }

  const slugs = ["japao", "rio-de-janeiro"], photos = await Promise.all(slugs.map(photo));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#fff", color: INK }}>
      <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "space-between", padding: "56px" }}>{brand}<div style={{ display: "flex", fontSize: 76, lineHeight: 1.05, letterSpacing: -2, ...bold(3, INK) }}>Escolha o roteiro. A mala é com você.</div><div style={{ display: "flex", flexDirection: "column", gap: 14 }}><div style={{ display: "flex", fontSize: 28, color: GREEN }}>Roteiros prontos, dia a dia, grátis</div><div style={{ display: "flex", fontSize: 17, color: "#52666a" }}>{`Fotos: ${slugs.map((s) => `${coverOf(s).author} (${coverOf(s).license})`).join(" e ")}`}</div></div></div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {photos.map((src, i) => <img key={i} alt="" src={src} width={290} height={630} style={{ objectFit: "cover" }} />)}
    </div>, { ...size, headers: cache });
}
