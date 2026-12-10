/**
 * Badger Score badge images, such as /badge/pandle.svg, for software makers
 * to put on their own sites (see /badges for the copy-and-paste code).
 *
 * Every badge is prerendered at build time from the scores data, so a
 * rescore changes the badge on the maker's site at the next deploy.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { siteConfig } from "@/config/site";
import { allMakerBadges, badgeSize, getMakerBadge, type MakerBadge } from "@/lib/maker-badges";

export function generateStaticParams() {
  return allMakerBadges().map((badge) => ({ file: `${badge.id}.svg` }));
}

const head = readFileSync(path.join(process.cwd(), "src/assets/badger-badge-head.webp")).toString("base64");

const colours = {
  card: "#fdfcf8",
  border: "#ddd5c6",
  text: "#2b3440",
  muted: "#5f6b78",
  green: "#25584e",
  soft: "#e3f1ea",
};

function escapeXml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const sans = `font-family="system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"`;
const serif = `font-family="Georgia,'Times New Roman',serif"`;

function badgeSvg(badge: MakerBadge) {
  const { width, height } = badgeSize(badge);
  const textX = 76;
  const scores =
    badge.lines.length === 1 && !badge.lines[0].audience
      ? `<text x="${textX}" y="52" ${serif} font-weight="700" fill="${colours.text}"><tspan font-size="28">${badge.lines[0].total}</tspan><tspan font-size="15" fill="${colours.muted}" font-weight="400">/100</tspan></text>`
      : badge.lines
          .map(
            (line, index) =>
              `<text x="${textX}" y="${46 + index * 20}" ${serif} fill="${colours.text}"><tspan font-size="17" font-weight="700">${line.total}</tspan><tspan font-size="12" fill="${colours.muted}">/100</tspan><tspan font-size="13"> for ${escapeXml(line.audience ?? "")}</tspan></text>`,
          )
          .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(badge.alt)}">
<title>${escapeXml(badge.alt)}</title>
<rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="12" fill="${colours.card}" stroke="${colours.border}"/>
<rect x="8" y="8" width="58" height="${height - 16}" rx="9" fill="${colours.soft}"/>
<image x="11" y="${(height - 46) / 2}" width="52" height="42" href="data:image/webp;base64,${head}"/>
<text x="${textX}" y="24" ${sans} font-size="10.5" font-weight="700" letter-spacing="1.1" fill="${colours.green}">BADGER SCORE</text>
<text x="${width - 12}" y="24" ${sans} font-size="10.5" font-weight="600" text-anchor="end" fill="${colours.muted}">${escapeXml(siteConfig.name)}</text>
${scores}
<text x="${textX}" y="${height - 13}" ${sans} font-size="11" fill="${colours.muted}">${escapeXml(badge.kindLabel)} · ${escapeXml(badge.shortDate)}</text>
</svg>`;
}

export async function GET(_request: Request, { params }: RouteContext<"/badge/[file]">) {
  const { file } = await params;
  const badge = file.endsWith(".svg") ? getMakerBadge(file.slice(0, -4)) : null;
  if (!badge) return new Response("Not found", { status: 404 });
  return new Response(badgeSvg(badge), {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
