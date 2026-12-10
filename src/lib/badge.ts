/**
 * Badger Score badges that software makers can put on their own websites.
 *
 * Each badge is an SVG served from our site (`/badge/<id>.svg`), so it always
 * shows the score the tool has on MTDbadger today. The score comes from the
 * same functions as the cards and profiles, never from a separate copy.
 * Affiliate links never change a badge, and every scored tool can have one.
 */
import { siteConfig } from "@/config/site";
import { badgerTotal, getBadgerScore, scoreCheckedShort } from "@/data/badger-scores";
import { audienceWord, getBadgerTest, testedScores, testKindLabel } from "@/data/badger-tests";
import { profilePath } from "@/data/provider-profiles";
import type { Provider } from "@/data/providers";

export type BadgeStyle = "light" | "dark" | "small";

export const badgeStyles: { id: BadgeStyle; label: string; width: number; height: number }[] = [
  { id: "light", label: "Card, light", width: 300, height: 112 },
  { id: "dark", label: "Card, dark", width: 300, height: 112 },
  { id: "small", label: "Small", width: 0, height: 24 },
];

export type BadgeScore = {
  /** One entry, or one per audience when the tested scores differ. */
  scores: { total: number; audience?: string }[];
  /** "Badger tested Dec 2026", "Badger checked Dec 2026" or "Desk score Nov 2026". */
  basis: string;
};

/**
 * The score a badge shows, worked out exactly as the provider card shows it:
 * hands-on scores when the tool has them, otherwise the desk score.
 */
export function badgeScore(provider: Provider): BadgeScore | null {
  const test = getBadgerTest(provider.id);
  const tested = testedScores(provider.id);
  if (test && tested.length > 0) {
    const basis = `${testKindLabel[test.kind]} ${test.short}`;
    const allSame = tested.every((entry) => entry.total === tested[0].total);
    if (tested.length === 1 || allSame) {
      const onlyOne = tested.length === 1 && provider.audiences.length > 1;
      return {
        scores: [{ total: tested[0].total, audience: onlyOne ? audienceWord[tested[0].audience] : undefined }],
        basis,
      };
    }
    return {
      scores: tested.map((entry) => ({ total: entry.total, audience: audienceWord[entry.audience] })),
      basis,
    };
  }
  const desk = getBadgerScore(provider.id);
  if (!desk) return null;
  return { scores: [{ total: badgerTotal(desk) }], basis: `Desk score ${scoreCheckedShort}` };
}

export function badgeFile(id: string, style: BadgeStyle) {
  return style === "light" ? `${id}.svg` : `${id}-${style}.svg`;
}

export function badgeUrl(id: string, style: BadgeStyle) {
  return `${siteConfig.url}/badge/${badgeFile(id, style)}`;
}

export function profileUrl(provider: Provider) {
  return `${siteConfig.url}${profilePath(provider)}`;
}

export function badgeAlt(provider: Provider, score: BadgeScore) {
  const value = score.scores
    .map((entry) => `${entry.total} out of 100${entry.audience ? ` for ${entry.audience}` : ""}`)
    .join(", ");
  return `${provider.name}: Badger Score ${value} on ${siteConfig.name}`;
}

/** The copy-and-paste HTML: the badge, linking to the tool's profile. */
export function badgeSnippet(provider: Provider, score: BadgeScore, style: BadgeStyle) {
  const size = badgeSize(provider, score, style);
  return `<a href="${profileUrl(provider)}" title="${escapeXml(provider.name)} on ${siteConfig.name}"><img src="${badgeUrl(provider.id, style)}" alt="${escapeXml(badgeAlt(provider, score))}" width="${size.width}" height="${size.height}" style="border:0"></a>`;
}

/** Markdown, for README files and docs sites. */
export function badgeMarkdown(provider: Provider, score: BadgeScore, style: BadgeStyle) {
  return `[![${badgeAlt(provider, score)}](${badgeUrl(provider.id, style)})](${profileUrl(provider)})`;
}

// --- Drawing -------------------------------------------------------------

const FONT = "'Segoe UI',Helvetica,Arial,sans-serif";

/** Site colours (the oklch values in globals.css, as hex for SVG). */
const THEMES = {
  light: { bg: "#f6f3ea", line: "#ddd8c8", fg: "#262f3a", muted: "#5f6770", accent: "#1f564d" },
  dark: { bg: "#13202a", line: "#2b3a44", fg: "#ebe8df", muted: "#a2abb2", accent: "#7fcdb9" },
};

export function escapeXml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Rough text width for the fonts above, good enough to size a badge. */
function textWidth(text: string, size: number, bold = false) {
  let units = 0;
  for (const ch of text) {
    if ("il.,:;'|!".includes(ch)) units += 0.28;
    else if ("ftjrI ".includes(ch)) units += 0.36;
    else if ("mwMW".includes(ch)) units += 0.86;
    else if (ch >= "A" && ch <= "Z") units += 0.66;
    else if (ch >= "0" && ch <= "9") units += 0.56;
    else units += 0.54;
  }
  return units * size * (bold ? 1.06 : 1);
}

function fit(text: string, size: number, max: number, bold = false) {
  if (textWidth(text, size, bold) <= max) return text;
  let cut = text;
  while (cut.length > 1 && textWidth(`${cut}…`, size, bold) > max) cut = cut.slice(0, -1);
  return `${cut.trimEnd()}…`;
}

function scoreValue(score: BadgeScore) {
  return score.scores
    .map((entry) => `${entry.total}${entry.audience ? ` ${entry.audience}` : "/100"}`)
    .join(" · ");
}

function smallWidths(score: BadgeScore) {
  const label = "Badger Score";
  const value = scoreValue(score);
  const left = 26 + Math.ceil(textWidth(label, 11, true)) + 8;
  const right = Math.ceil(textWidth(value, 11, true)) + 16;
  return { label, value, left, right };
}

export function badgeSize(provider: Provider, score: BadgeScore, style: BadgeStyle) {
  if (style === "small") {
    const { left, right } = smallWidths(score);
    return { width: left + right, height: 24 };
  }
  return { width: 300, height: 112 };
}

function head(x: number, y: number, height: number, image: string | null) {
  if (!image) return "";
  const width = Math.round((height * 177) / 144);
  return `<image x="${x}" y="${y}" width="${width}" height="${height}" href="${image}"/>`;
}

/**
 * Draw a badge. `image` is the badger head as a data URI, or null to leave it
 * out. Everything shown comes from `badgeScore`.
 */
export function badgeSvg(provider: Provider, score: BadgeScore, style: BadgeStyle, image: string | null) {
  const alt = escapeXml(badgeAlt(provider, score));
  if (style === "small") {
    const { label, value, left, right } = smallWidths(score);
    const width = left + right;
    const t = THEMES.light;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="24" viewBox="0 0 ${width} 24" role="img" aria-label="${alt}">
<title>${alt}</title>
<rect x=".5" y=".5" width="${width - 1}" height="23" rx="5" fill="${t.bg}" stroke="${t.line}"/>
<path d="M${left} .5h${right - 5.5}a4.5 4.5 0 0 1 4.5 4.5v14a4.5 4.5 0 0 1-4.5 4.5h-${right - 5.5}z" fill="${t.accent}"/>
${head(5, 4, 16, image)}
<text x="26" y="16.2" font-family="${FONT}" font-size="11" font-weight="700" fill="${t.fg}">${label}</text>
<text x="${left + right / 2}" y="16.2" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="700" fill="#ffffff">${escapeXml(value)}</text>
</svg>
`;
  }

  const t = THEMES[style];
  const name = escapeXml(fit(provider.name, 13, 186, true));
  const basis = escapeXml(score.basis);
  let scoreText: string;
  if (score.scores.length === 1) {
    const [entry] = score.scores;
    scoreText = `<text x="20" y="62" font-family="${FONT}" font-size="32" font-weight="800" fill="${t.accent}">${entry.total}<tspan font-size="14" font-weight="600" fill="${t.muted}"> /100${entry.audience ? ` for ${escapeXml(entry.audience)}` : ""}</tspan></text>`;
  } else {
    let x = 20;
    scoreText = score.scores
      .map((entry) => {
        const number = String(entry.total);
        const word = ` ${entry.audience ?? ""}`;
        const svg = `<text x="${x}" y="58" font-family="${FONT}" font-size="24" font-weight="800" fill="${t.accent}">${number}<tspan font-size="11" font-weight="600" fill="${t.muted}">${escapeXml(word)}</tspan></text>`;
        x += Math.ceil(textWidth(number, 24, true) + textWidth(word, 11, true)) + 12;
        return svg;
      })
      .join("\n");
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="112" viewBox="0 0 300 112" role="img" aria-label="${alt}">
<title>${alt}</title>
<rect x=".5" y=".5" width="299" height="111" rx="14" fill="${t.bg}" stroke="${t.line}"/>
<text x="20" y="26" font-family="${FONT}" font-size="10.5" font-weight="700" letter-spacing="1.3" fill="${t.muted}">BADGER SCORE</text>
${scoreText}
<text x="20" y="82" font-family="${FONT}" font-size="13" font-weight="700" fill="${t.fg}">${name}</text>
<text x="20" y="99" font-family="${FONT}" font-size="11" fill="${t.muted}">${basis} · ${escapeXml(siteConfig.name)}</text>
${head(222, 26, 56, image)}
</svg>
`;
}
