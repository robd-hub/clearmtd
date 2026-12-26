/**
 * Copy for the per-provider profile pages (/software/[id]).
 *
 * Everything here is built from the checked fields in `providers.ts`, so a
 * profile can never say more than the provider's card does. Change a fact in
 * `providers.ts`, not here.
 */
import { comparisonPages, type Faq } from "@/data/launch-pages";
import { audienceLabel, lastVerifiedLabel, providers, type Provider } from "@/data/providers";
import { sortProviders } from "@/lib/filters";

export function profilePath(provider: Provider) {
  return `/software/${provider.id}`;
}

function audiencePhrase(provider: Provider) {
  const label = audienceLabel(provider.audiences);
  if (label === "Sole trader and landlord") return "sole traders and landlords";
  if (label === "Landlord") return "landlords";
  return "sole traders";
}

export function yearEndSentence(provider: Provider) {
  if (provider.yearEnd === "yes") {
    return "Listed for quarterly updates and the year-end tax return.";
  }
  if (provider.yearEnd === "quarterly-only") {
    return "Listed for quarterly updates only, so you need another product for the year-end tax return.";
  }
  return "Year-end filing was not confirmed in our checks, so ask the provider before you rely on it.";
}

/** Short form for meta descriptions, which search results cut off. */
function yearEndShort(provider: Provider) {
  if (provider.yearEnd === "yes") return "Listed for updates and the tax return";
  if (provider.yearEnd === "quarterly-only") return "Quarterly updates only";
  return "Year-end filing not confirmed";
}

/** Search results cut descriptions off at about this many characters. */
const maxDescription = 160;

export function profileMeta(provider: Provider) {
  const start = `${provider.name} for MTD: ${provider.priceLabel}. ${yearEndShort(provider)}.`;
  const end = `Checked ${lastVerifiedLabel(provider)}.`;
  const full = `${start} For ${audiencePhrase(provider)}. ${end}`;
  return {
    title: `${provider.name} for MTD: Price and HMRC Status`,
    description: full.length <= maxDescription ? full : `${start} ${end}`,
  };
}

export function profileLede(provider: Provider) {
  return `${provider.name} is MTD for Income Tax software for ${audiencePhrase(provider)}. ${yearEndSentence(provider)} Price: ${provider.priceLabel}.`;
}

export type ProfileFact = { label: string; value: string };

export function profileFacts(provider: Provider): ProfileFact[] {
  return [
    { label: "Price", value: provider.priceLabel },
    { label: "Covers", value: audienceLabel(provider.audiences) },
    {
      label: "Year-end tax return",
      value:
        provider.yearEnd === "yes"
          ? "Listed"
          : provider.yearEnd === "quarterly-only"
            ? "Not listed: quarterly updates only"
            : "Not confirmed",
    },
    { label: "Spreadsheet bridging", value: provider.bridging ? "Listed" : "Not listed" },
    { label: "Foreign property", value: provider.foreignProperty ? "Listed" : "Not in the HMRC check we used" },
    { label: "Free via a UK bank", value: provider.freeViaBank ? "Yes" : "Not on our bank list" },
    {
      label: "Established",
      value: provider.established ? String(provider.established.year) : "Not verified",
    },
    {
      label: "Price source",
      value: provider.priceVerified === "provider" ? "Provider’s own site" : "Check provider site",
    },
    { label: "Last verified", value: lastVerifiedLabel(provider) },
  ];
}

export function profileFaqs(provider: Provider): Faq[] {
  const faqs: Faq[] = [
    {
      question: `How much does ${provider.name} cost for MTD?`,
      answer: `${provider.priceLabel}. ${provider.priceDetail}`,
    },
    {
      question: `Does ${provider.name} file the year-end tax return?`,
      answer: `${yearEndSentence(provider)} ${provider.hmrc}`,
    },
    {
      question: `Who is ${provider.name} best for?`,
      answer: `${provider.bestFor} Watch out for: ${provider.watchOut}`,
    },
  ];
  if (provider.bankOffer) {
    faqs.push({
      question: `Can I get ${provider.name} free through a bank?`,
      answer: provider.bankOffer,
    });
  }
  return faqs;
}

/** Head-to-head pages that include this provider. */
export function profileComparisons(provider: Provider) {
  return comparisonPages.filter((page) => page.ids.includes(provider.id));
}

/**
 * Up to three other providers that cover at least one of the same income
 * types, in the site's normal "Recommended" order. Affiliate status plays no
 * part, as with every other list on the site.
 */
export function profileAlternatives(provider: Provider, count = 3) {
  const overlap = providers.filter(
    (other) =>
      other.id !== provider.id &&
      other.audiences.some((audience) => provider.audiences.includes(audience)),
  );
  return sortProviders(overlap, "recommended").slice(0, count);
}
