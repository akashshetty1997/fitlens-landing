import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { MARK_PATH } from "@/components/logo-mark";
import { CARDS, cardName, type Look } from "@/lib/cards";
import { SITE_NAME } from "@/lib/site";

// Every page's share picture, drawn once at build time from lib/cards.ts
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(CARDS).map((path) => ({ card: cardName(path) }));

const LOOKS: Record<Look, { background: string; color: string }> = {
  paper: { background: "#f1eee8", color: "#0b0b0c" },
  black: { background: "#050506", color: "#fff" },
  graphite: { background: "#1b1c1f", color: "#fff" },
  green: { background: "#12402d", color: "#fff" },
  orange: { background: "#f97316", color: "#0b0b0c" },
};

const file = (path: string) => readFile(join(process.cwd(), path));
const png = async (path: string) => `data:image/png;base64,${(await file(path)).toString("base64")}`;

export async function GET(_: Request, { params }: { params: Promise<{ card: string }> }) {
  const { card: name } = await params;
  const [, card] = Object.entries(CARDS).find(([path]) => cardName(path) === name)!;
  const { color } = LOOKS[card.look];
  const mark = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="600" height="600"><path fill="${color}" fill-rule="evenodd" d="${MARK_PATH}"/></svg>`)}`;
  const phone = card.phone && (await png(`assets/cards/${card.phone}.png`));
  const longest = Math.max(...card.lines.map((line) => line.length));

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "Inter", ...LOOKS[card.look] }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 750, padding: "56px 0 60px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36, letterSpacing: -1 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mark} width={60} height={60} alt="" />
          {SITE_NAME}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {card.lines.map((line) => (
            <span key={line} style={{ fontSize: Math.min(116, 1180 / longest), lineHeight: 1.02, letterSpacing: "-0.05em", whiteSpace: "nowrap" }}>
              {line}
            </span>
          ))}
          <span style={{ marginTop: 28, fontSize: 30, lineHeight: 1.3, letterSpacing: -0.6, maxWidth: 620, textWrap: "balance" }}>{card.sub}</span>
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={phone || mark} width={phone ? 352 : 300} height={phone ? 570 : 300} alt="" style={{ position: "absolute", ...(phone ? { left: 786, top: 60 } : { left: 810, top: 165 }) }} />
    </div>,
    { width: 1200, height: 630, fonts: [{ name: "Inter", data: await file("public/fonts/Inter-ExtraBold.ttf"), weight: 800, style: "normal" }] },
  );
}
