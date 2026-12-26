/**
 * Badger Score badges that software makers can put on their own sites.
 *
 * Every word on a badge comes from the scores data: the hands-on score
 * (src/data/badger-tests.ts) when a tool has one, otherwise the desk score
 * (src/data/badger-scores.ts). Nothing here adds a fact of its own, so a
 * badge changes as soon as we rescore a tool.
 */
import { siteConfig } from "@/config/site";
import { badgerTotal, getBadgerScore, scoreChecked } from "@/data/badger-scores";
import { audienceWord, getBadgerTest, testedScores, testKindLabel } from "@/data/badger-tests";
import { providers } from "@/data/providers";

export type BadgeScoreLine = {
  /** "sole traders" or "landlords" when the badge shows a score per audience. */
  audience?: string;
  total: number;
};

export type MakerBadge = {
  id: string;
  name: string;
  /** "Badger tested", "Badger checked" or "Badger desk score". */
  kindLabel: string;
  /** Long date, such as "3 December 2026". */
  date: string;
  /** Short date for the badge itself, such as "3 Dec 2026". */
  shortDate: string;
  lines: BadgeScoreLine[];
  profileUrl: string;
  imageUrl: string;
  alt: string;
};

const deskLabel = "Badger desk score";

/** "3 December 2026" to "3 Dec 2026". */
function shortenDate(date: string) {
  return date.replace(/\b([A-Z][a-z]{2})[a-z]+\b/, "$1");
}

function scoreText(lines: BadgeScoreLine[]) {
  return lines
    .map((line) => `${line.total} out of 100${line.audience ? ` for ${line.audience}` : ""}`)
    .join(" and ");
}

export function getMakerBadge(id: string): MakerBadge | null {
  const provider = providers.find((entry) => entry.id === id);
  if (!provider) return null;

  const test = getBadgerTest(id);
  const tested = testedScores(id);
  let kindLabel: string;
  let date: string;
  let lines: BadgeScoreLine[];

  if (test && tested.length > 0) {
    kindLabel = testKindLabel[test.kind];
    date = test.date;
    const allSame = tested.every((entry) => entry.total === tested[0].total);
    if (tested.length > 1 && !allSame) {
      lines = tested.map((entry) => ({ audience: audienceWord[entry.audience], total: entry.total }));
    } else if (tested.length === 1 && provider.audiences.length > 1) {
      // Tested for one audience only: say which, as the profile does.
      lines = [{ audience: audienceWord[tested[0].audience], total: tested[0].total }];
    } else {
      lines = [{ total: tested[0].total }];
    }
  } else {
    const desk = getBadgerScore(id);
    if (!desk) return null;
    kindLabel = deskLabel;
    date = scoreChecked(desk).label;
    lines = [{ total: badgerTotal(desk) }];
  }

  return {
    id,
    name: provider.name,
    kindLabel,
    date,
    shortDate: shortenDate(date),
    lines,
    profileUrl: `${siteConfig.url}/software/${id}`,
    imageUrl: `${siteConfig.url}/badge/${id}.svg`,
    alt: `${provider.name}: Badger Score ${scoreText(lines)}. ${kindLabel}, ${date}. By ${siteConfig.name}.`,
  };
}

/** Every scored tool, in alphabetical order. */
export function allMakerBadges(): MakerBadge[] {
  return providers
    .map((provider) => getMakerBadge(provider.id))
    .filter((badge): badge is MakerBadge => badge !== null)
    .sort((a, b) => a.name.localeCompare(b.name, "en-GB"));
}

/** The card (light or dark) and a small one-line badge for tight spaces. */
export type BadgeStyle = "light" | "dark" | "small";

export const badgeStyles: { id: BadgeStyle; label: string }[] = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "small", label: "Small" },
];

/** pandle.svg, pandle-dark.svg, pandle-small.svg. */
export function badgeFile(id: string, style: BadgeStyle = "light") {
  return style === "light" ? `${id}.svg` : `${id}-${style}.svg`;
}

/** The badge's own address on our site. */
export function badgeImageUrl(id: string, style: BadgeStyle = "light") {
  return `${siteConfig.url}/badge/${badgeFile(id, style)}`;
}

/** The value on the small badge, such as "88/100" or "88 sole traders · 86 landlords". */
export function smallBadgeValue(badge: Pick<MakerBadge, "lines">) {
  return badge.lines
    .map((line) => `${line.total}${line.audience ? ` ${line.audience}` : "/100"}`)
    .join(" · ");
}

/** Rough width of bold 11px sans text, good enough to size the small badge. */
function smallTextWidth(text: string) {
  let units = 0;
  for (const ch of text) {
    if ("il.,:;'|!".includes(ch)) units += 0.3;
    else if ("ftjrI ".includes(ch)) units += 0.38;
    else if ("mwMW".includes(ch)) units += 0.9;
    else if (ch >= "A" && ch <= "Z") units += 0.68;
    else units += 0.6;
  }
  return Math.ceil(units * 11);
}

/** Widths of the small badge's two halves. */
export function smallBadgeParts(badge: Pick<MakerBadge, "lines">) {
  const label = "Badger Score";
  const value = smallBadgeValue(badge);
  const left = 26 + smallTextWidth(label) + 8;
  const right = smallTextWidth(value) + 16;
  return { label, value, left, right };
}

export function badgeSize(badge: Pick<MakerBadge, "lines">, style: BadgeStyle = "light") {
  if (style === "small") {
    const { left, right } = smallBadgeParts(badge);
    return { width: left + right, height: 24 };
  }
  return { width: 280, height: badge.lines.length > 1 ? 96 : 80 };
}

/** The copy-and-paste HTML for a badge. */
export function badgeSnippet(badge: MakerBadge, style: BadgeStyle = "light") {
  const { width, height } = badgeSize(badge, style);
  return `<a href="${badge.profileUrl}"><img src="${badgeImageUrl(badge.id, style)}" alt="${escapeAttr(badge.alt)}" width="${width}" height="${height}" style="border:0"></a>`;
}

/** Markdown, for a README, docs site or help centre. */
export function badgeMarkdown(badge: MakerBadge, style: BadgeStyle = "light") {
  return `[![${badge.alt.replace(/[[\]]/g, "")}](${badgeImageUrl(badge.id, style)})](${badge.profileUrl})`;
}

function escapeAttr(text: string) {
  return text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}
