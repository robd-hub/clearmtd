import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = "MTDbadger — independent UK MTD software finder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function dataUrl(file: string) {
  "use cache";
  cacheLife("max");
  const data = await readFile(join(process.cwd(), "src/assets", file));
  return `data:image/png;base64,${data.toString("base64")}`;
}

export default async function OgImage() {
  const [mark, badger] = await Promise.all([dataUrl("og-mark.png"), dataUrl("og-badger.png")]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f4f0e8",
          color: "#1b242c",
          padding: "72px",
          position: "relative",
        }}
      >
        <img src={badger} width={440} height={372} alt="" style={{ position: "absolute", right: 56, bottom: 0 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 28, letterSpacing: 6, color: "#0e4f46" }}>
          <img src={mark} width={72} height={72} alt="" />
          MTDBADGER
        </div>
        <div style={{ display: "flex", fontSize: 68, lineHeight: 1.05, maxWidth: 640 }}>
          Independent UK guide to MTD software
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#0e4f46" }}>
          {`HMRC status and pricing verified ${siteConfig.verifiedMonth}`}
        </div>
      </div>
    ),
    { ...size },
  );
}
