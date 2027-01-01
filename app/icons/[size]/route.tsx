import { ImageResponse } from "next/og";
export const dynamicParams = false;
export const generateStaticParams = () => ["180", "192", "512"].map((size) => ({ size }));
// iOS e parte dos Androids não aceitam ícone SVG na tela inicial.
export async function GET(_: Request, { params }: { params: Promise<{ size: string }> }) {
  const n = Number((await params).size);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M38 34v-7a5 5 0 0 1 5-5h14a5 5 0 0 1 5 5v7" fill="none" stroke="#ffc940" stroke-width="6"/><rect x="22" y="34" width="56" height="42" rx="8" fill="#ffc940"/><path d="M36 34v42M64 34v42" stroke="#0a6b58" stroke-width="5"/></svg>`;
  // eslint-disable-next-line @next/next/no-img-element
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", background: "#0a6b58" }}><img alt="" width={n} height={n} src={"data:image/svg+xml;base64," + Buffer.from(svg).toString("base64")} /></div>, { width: n, height: n });
}
