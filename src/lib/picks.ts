import type { Provider } from "@/data/providers";
import { getBadgerScore } from "@/data/badger-scores";
import { rankingScore } from "@/data/badger-tests";
import { defaultFilters, filterProviders, type Filters } from "@/lib/filters";

/**
 * Badger's picks: one tool for each kind of user, chosen from provider facts
 * and Badger Scores only. Affiliate links never change a pick.
 *
 * The rules are written out in `pickRules` so the page can show exactly what
 * the code does.
 */
export type PickGroup = "landlord" | "sole" | "both" | "bank";

type GroupDefinition = {
  id: PickGroup;
  /** Ends the tag, as in "Badger’s pick for landlords". */
  label: string;
  /** Who the pick is for, for headings. */
  heading: string;
  filters: Partial<Filters>;
};

/** In the order the picks are made (see rule 4). */
export const pickGroups: GroupDefinition[] = [
  {
    id: "landlord",
    label: "for landlords",
    heading: "Landlords",
    filters: { userType: "landlord", sort: "landlord" },
  },
  {
    id: "sole",
    label: "for sole traders",
    heading: "Sole traders",
    filters: { userType: "sole" },
  },
  {
    id: "both",
    label: "for mixed income",
    heading: "Sole trader and landlord",
    filters: { userType: "both" },
  },
  {
    id: "bank",
    label: "free via a bank",
    heading: "Free via a UK bank",
    filters: { freeBank: true },
  },
];

export const pickRules: string[] = [
  "Only tools that HMRC lists for the year-end tax return as well as quarterly updates can be picked.",
  "Within each group, the highest Badger Score wins, and tools we have tested or checked come before ones with only a desk score. For landlords, tools built only for landlords come first, because they track each property.",
  "If scores match, the lower ongoing price wins, then the tool with more extras (spreadsheet bridging, free via a UK bank, covering both sole traders and landlords), then the name A to Z.",
  "A tool can be Badger’s pick only once, so each group points somewhere useful. We pick in this order: landlords, sole traders, sole traders who are also landlords, then free via a UK bank. If the top tool is already picked, the next one down gets it.",
  "Affiliate links never change a pick.",
];

export type BadgerPick = {
  group: GroupDefinition;
  provider: Provider;
  score: number;
};

function choosePicks(): BadgerPick[] {
  const taken = new Set<string>();
  const picks: BadgerPick[] = [];
  for (const group of pickGroups) {
    const ranked = filterProviders({ ...defaultFilters, ...group.filters });
    const winner = ranked.find(
      (provider) =>
        provider.yearEnd === "yes" &&
        getBadgerScore(provider.id) !== null &&
        !taken.has(provider.id),
    );
    if (!winner) continue;
    taken.add(winner.id);
    picks.push({
      group,
      provider: winner,
      score: rankingScore(winner.id, group.filters.userType ?? "all").total,
    });
  }
  return picks;
}

/** Worked out once from the static data. */
export const badgerPicks: BadgerPick[] = choosePicks();

const pickByProvider = new Map(badgerPicks.map((pick) => [pick.provider.id, pick]));

export function getPickFor(providerId: string): BadgerPick | null {
  return pickByProvider.get(providerId) ?? null;
}
