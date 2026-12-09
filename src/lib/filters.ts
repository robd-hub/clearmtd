import {
  providers,
  type Provider,
  type YearEnd,
} from "@/data/providers";
import { rankingScore } from "@/data/badger-tests";
import { hasFeature, type FeatureKey } from "@/data/provider-features";

export type UserTypeFilter = "all" | "sole" | "landlord" | "both";
export type SortKey = "recommended" | "price" | "landlord";

export type Filters = {
  userType: UserTypeFilter;
  yearEnd: boolean;
  freeBank: boolean;
  bridging: boolean;
  under15: boolean;
  /** Day-to-day features every result must have (yes or on a higher plan). */
  features: FeatureKey[];
  sort: SortKey;
};

export const defaultFilters: Filters = {
  userType: "all",
  yearEnd: false,
  freeBank: false,
  bridging: false,
  under15: false,
  features: [],
  sort: "recommended",
};

function yearEndRank(yearEnd: YearEnd) {
  if (yearEnd === "yes") return 0;
  if (yearEnd === "confirm") return 1;
  return 2;
}

// Tie-break for Recommended: one point for each extra shown on the card.
// Uses provider facts only, never affiliate status.
export function extrasScore(provider: Provider) {
  let score = 0;
  if (provider.bridging) score += 1;
  if (provider.freeViaBank) score += 1;
  if (
    provider.audiences.includes("sole") &&
    provider.audiences.includes("landlord")
  ) {
    score += 1;
  }
  return score;
}

function monthly(provider: Provider) {
  return provider.sortMonthlyExVat ?? Number.POSITIVE_INFINITY;
}

export function matchesFilters(provider: Provider, filters: Filters) {
  if (filters.userType === "sole" && !provider.audiences.includes("sole")) {
    return false;
  }
  if (
    filters.userType === "landlord" &&
    !provider.audiences.includes("landlord")
  ) {
    return false;
  }
  if (
    filters.userType === "both" &&
    !(
      provider.audiences.includes("sole") &&
      provider.audiences.includes("landlord")
    )
  ) {
    return false;
  }
  if (filters.yearEnd && provider.yearEnd !== "yes") return false;
  if (filters.freeBank && !provider.freeViaBank) return false;
  if (filters.bridging && !provider.bridging) return false;
  if (filters.under15 && !provider.under15) return false;
  if (filters.under15 && provider.under15Audiences) {
    const cheap = provider.under15Audiences;
    if (filters.userType === "sole" && !cheap.includes("sole")) return false;
    if (filters.userType === "landlord" && !cheap.includes("landlord")) return false;
    if (
      filters.userType === "both" &&
      !(cheap.includes("sole") && cheap.includes("landlord"))
    ) {
      return false;
    }
  }
  for (const feature of filters.features) {
    if (!hasFeature(provider.id, feature)) return false;
  }
  return true;
}

export function sortProviders(
  list: Provider[],
  sort: SortKey,
  view: UserTypeFilter = "all",
) {
  return [...list].sort((a, b) => {
    if (sort === "price") {
      const price = monthly(a) - monthly(b);
      if (price !== 0) return price;
      return a.name.localeCompare(b.name, "en-GB");
    }

    if (sort === "landlord") {
      const aLandlord = a.audiences.includes("landlord") ? 0 : 1;
      const bLandlord = b.audiences.includes("landlord") ? 0 : 1;
      if (aLandlord !== bLandlord) return aLandlord - bLandlord;
      const aSpecialist =
        a.audiences.length === 1 && a.audiences[0] === "landlord" ? 0 : 1;
      const bSpecialist =
        b.audiences.length === 1 && b.audiences[0] === "landlord" ? 0 : 1;
      if (aSpecialist !== bSpecialist) return aSpecialist - bSpecialist;
    }

    const filing = yearEndRank(a.yearEnd) - yearEndRank(b.yearEnd);
    if (filing !== 0) return filing;
    // Tools we have tested or checked come before desk-scored ones, because
    // the two scores use different weights.
    const aScore = rankingScore(a.id, view);
    const bScore = rankingScore(b.id, view);
    if (aScore.tested !== bScore.tested) return aScore.tested ? -1 : 1;
    const score = bScore.total - aScore.total;
    if (score !== 0) return score;
    const price = monthly(a) - monthly(b);
    if (price !== 0) return price;
    const extras = extrasScore(b) - extrasScore(a);
    if (extras !== 0) return extras;
    return a.name.localeCompare(b.name, "en-GB");
  });
}

export function filterProviders(
  filters: Filters,
  onlyIds?: string[],
) {
  const allowed = onlyIds ? new Set(onlyIds) : null;
  const matched = providers.filter((provider) => {
    if (allowed && !allowed.has(provider.id)) return false;
    return matchesFilters(provider, filters);
  });
  return sortProviders(matched, filters.sort, filters.userType);
}

export const sortOptions: { id: SortKey; label: string }[] = [
  { id: "recommended", label: "Recommended" },
  { id: "price", label: "Lowest price" },
  { id: "landlord", label: "Landlord-first" },
];
