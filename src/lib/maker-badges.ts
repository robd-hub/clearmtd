/**
 * Badger Score badges that software makers can put on their own sites.
 *
 * Every word on a badge comes from the scores data: the hands-on score
 * (src/data/badger-tests.ts) when a tool has one, otherwise the desk score
 * (src/data/badger-scores.ts). Nothing here adds a fact of its own, so a
 * badge changes as soon as we rescore a tool.
 */
import { siteConfig } from "@/config/site";
import { badgerTotal, getBadgerScore, scoreCheckedLabel } from "@/data/badger-scores";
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
    date = scoreCheckedLabel;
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

/** The copy-and-paste HTML for a badge. */
export function badgeSnippet(badge: MakerBadge) {
  const { width, height } = badgeSize(badge);
  return `<a href="${badge.profileUrl}"><img src="${badge.imageUrl}" alt="${escapeAttr(badge.alt)}" width="${width}" height="${height}" style="border:0"></a>`;
}

export function badgeSize(badge: Pick<MakerBadge, "lines">) {
  return { width: 280, height: badge.lines.length > 1 ? 96 : 80 };
}

function escapeAttr(text: string) {
  return text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}
