import { getBadgerScore } from "@/data/badger-scores";
import {
  getFeatureSet,
  type FeatureKey,
  type FeatureStatus,
} from "@/data/provider-features";
import type { Provider } from "@/data/providers";

/**
 * The tick-and-cross features table. Every mark is worked out from the
 * provider's own entry, its Badger Score and its day-to-day features, so the
 * table can't drift from the cards. This file only adds the few words shown
 * under a mark when a plain tick or cross would mislead.
 */

export type GridColumn =
  | "yearEnd"
  | "bankFeeds"
  | "bridging"
  | "freeViaBank"
  | FeatureKey;

/**
 * "yes" is included, "part" has a catch (named in the note, such as a higher
 * plan), "no" means the provider or HMRC's finder says it is not included,
 * and "unknown" means the provider's pages did not say.
 */
export type GridStatus = "yes" | "part" | "no" | "unknown";

export type GridCell = { status: GridStatus; note?: string };

export const gridColumns: { key: GridColumn; label: string }[] = [
  { key: "yearEnd", label: "Year-end return" },
  { key: "bankFeeds", label: "Bank feeds" },
  { key: "bridging", label: "Keep your spreadsheet" },
  { key: "freeViaBank", label: "Free via a bank" },
  { key: "mobileApp", label: "Mobile app" },
  { key: "receiptPhotos", label: "Receipt photos" },
  { key: "invoicing", label: "Invoicing" },
  { key: "mileage", label: "Mileage" },
  { key: "cis", label: "CIS" },
];

/**
 * Short versions of facts already sourced in `providers.ts`,
 * `provider-features.ts` and `badger-tests.ts`. Update them together. A
 * `status` here replaces the worked-out one where the detail changes it.
 */
const details: Record<string, Partial<Record<GridColumn, Partial<GridCell>>>> = {
  flonancial: { mobileApp: { note: "Browser only" } },
  "my-tax-digital": {
    mobileApp: { note: "Browser only" },
    cis: { note: "At year end" },
  },
  "sage-sole-trader": {
    bankFeeds: { note: "1 bank on free plan" },
    receiptPhotos: { note: "£7 plan" },
    invoicing: { note: "5 a month on free plan" },
    cis: { note: "£7 plan" },
  },
  xero: {
    invoicing: { note: "10 a month on Simple" },
    mileage: { note: "Grow plan" },
  },
  freeagent: {
    freeViaBank: { note: "NatWest, RBS, Ulster, Mettle" },
    receiptPhotos: { note: "10 a month" },
  },
  quickbooks: { mileage: { note: "In the phone app" } },
  coconut: {
    yearEnd: { status: "part", note: "£49.99 extra on bridging plan" },
    bridging: { note: "£49.99 a year plan" },
    freeViaBank: { status: "part", note: "New Zempler customers, 2 years" },
    mileage: { note: "Add it by hand" },
  },
  // No bank connection was found on these two, but neither says it has none.
  provestor: { bankFeeds: { status: "unknown" } },
  getground: { bankFeeds: { status: "unknown" } },
  tide: {
    freeViaBank: { note: "Tide" },
    invoicing: { note: "3 a month on Lite" },
  },
  starling: { freeViaBank: { note: "Starling" } },
  patma: {
    bankFeeds: { status: "part", note: "Paid plans" },
    freeViaBank: { note: "Free for 1 property" },
  },
  anna: { freeViaBank: { note: "Free offer for 2026/27" } },
  "landlord-studio": {
    yearEnd: { status: "part", note: "£5 per submission on free plan" },
    bankFeeds: { status: "part", note: "Pro plan" },
  },
  monzo: {
    bankFeeds: { note: "Monzo only, others on Pro" },
    freeViaBank: { note: "Monzo" },
    invoicing: { note: "Pro plan, £9 a month" },
  },
  "lloyds-bank": {
    freeViaBank: { note: "Lloyds, £10 a month after year 1" },
    mobileApp: { note: "Online only for now" },
  },
  pandle: {
    receiptPhotos: { note: "Pro plan" },
    mileage: { note: "Pro plan" },
  },
  "clear-books": {
    bankFeeds: { status: "part", note: "£5 plan" },
    receiptPhotos: { note: "£5 plan" },
    invoicing: { note: "£5 plan" },
  },
  "zoho-books": {
    bankFeeds: { status: "part", note: "Paid plans" },
    receiptPhotos: { note: "50 a month on free plan" },
  },
  quickfile: { bankFeeds: { status: "part", note: "£15 a year extra" } },
  "iris-kashflow": {
    bankFeeds: { note: "25 entries on Starter" },
    invoicing: { note: "10 on Starter" },
  },
};

const fromFeature: Record<FeatureStatus, GridCell> = {
  yes: { status: "yes" },
  plan: { status: "part", note: "Higher plan" },
  no: { status: "no" },
  unknown: { status: "unknown" },
};

function baseCell(provider: Provider, column: GridColumn): GridCell {
  switch (column) {
    case "yearEnd":
      if (provider.yearEnd === "yes") return { status: "yes" };
      return provider.yearEnd === "quarterly-only"
        ? { status: "no", note: "Quarterly only" }
        : { status: "unknown" };
    case "bankFeeds": {
      const feeds = getBadgerScore(provider.id)?.bankFeeds;
      if (feeds === "feeds") return { status: "yes" };
      if (feeds === "own-bank") return { status: "part", note: "Its own account only" };
      return { status: feeds === "none" ? "no" : "unknown" };
    }
    case "bridging":
      return { status: provider.bridging ? "yes" : "no" };
    case "freeViaBank":
      if (provider.freeViaBank) return { status: "yes" };
      return provider.sortMonthlyExVat === 0
        ? { status: "no", note: "Has its own free plan" }
        : { status: "no" };
    default: {
      const fact = getFeatureSet(provider.id)?.[column];
      return fact ? fromFeature[fact.status] : { status: "unknown" };
    }
  }
}

export function gridCell(provider: Provider, column: GridColumn): GridCell {
  return { ...baseCell(provider, column), ...details[provider.id]?.[column] };
}
