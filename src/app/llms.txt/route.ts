/**
 * /llms.txt: a plain-text map of the site for AI assistants and answer
 * engines (see llmstxt.org). It is built at build time from the same data
 * files as the pages, so it never says more than the site does.
 */
import { siteConfig } from "@/config/site";
import { audiencePages, comparisonPages, guidePages, homeFaqs, segmentPages } from "@/data/launch-pages";
import { badgerPicks } from "@/lib/picks";
import { profilePath } from "@/data/provider-profiles";
import { audienceWord, scoreFor } from "@/data/badger-tests";
import { audienceLabel, lastVerifiedLabel, providers, yearEndLabel, type Provider } from "@/data/providers";

function link(path: string, title: string, note?: string) {
  const url = path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;
  return `- [${title}](${url})${note ? `: ${note}` : ""}`;
}

/** Strip Markdown links, [text](url), down to their text. */
function plain(text: string) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

/** "Badger Score: 88/100 for sole traders (Badger tested, Dec 2026), ..." */
function scores(provider: Provider) {
  const list = provider.audiences.flatMap((audience) => {
    const score = scoreFor(provider.id, audience);
    return score ? [`${score.total}/100 for ${audienceWord[audience]} (${score.how})`] : [];
  });
  return list.length ? `Badger Score: ${list.join(", ")}` : "No Badger Score yet";
}

export function GET() {
  const tools = [...providers].sort((a, b) => a.name.localeCompare(b.name));
  // The first home FAQ is the independence note, which lives on the home page.
  const facts = homeFaqs.slice(1);

  const text = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `${siteConfig.name} is an independent UK guide to Making Tax Digital (MTD) for Income Tax, written by ${siteConfig.author.name}. It checks HMRC's software list and each provider's own pricing pages, and links to GOV.UK and the provider for every fact. General information, not tax advice. ${siteConfig.verifiedLabel}.`,
    "",
    "## Key facts",
    "",
    ...facts.map((faq) => `- **${faq.question}** ${plain(faq.answer)}`),
    "",
    "## Which MTD software is best?",
    "",
    `${siteConfig.name}'s picks, one for each kind of user. Scores are Badger Scores out of 100, from our own testing and checks. Affiliate links never change a score or a pick.`,
    "",
    ...badgerPicks.map(
      (pick) =>
        `- **${pick.group.heading}:** [${pick.provider.name}](${siteConfig.url}${profilePath(pick.provider)}), ${pick.score}/100. ${pick.provider.priceLabel}. Best for: ${pick.provider.bestFor}`,
    ),
    "",
    "## Start here",
    "",
    link("/", "MTD software finder", "filter HMRC-recognised tools by income type, year-end filing, free UK bank deals and price"),
    link("/hmrc-recognised-mtd-software", "Every HMRC-recognised MTD for Income Tax product", "HMRC's full software finder list, A to Z, with what each product files and who it covers"),
    link("/how-many-free-mtd-tools-are-free", "How many free MTD tools are free all the way to the tax return?", "all the tools HMRC lists as free, checked one by one, with each maker's source"),
    link("/deadline-checker", "MTD start-date checker", "when you must start, by income band, with quarterly deadlines"),
    ...audiencePages.map((page) => link(page.path, page.h1, page.description)),
    "",
    "## Software shortlists",
    "",
    ...segmentPages.map((page) => link(page.path, page.h1, page.verdict ?? page.description)),
    "",
    "## Head-to-head comparisons",
    "",
    ...comparisonPages.map((page) => link(`/compare/${page.slug}`, page.h1, page.verdict)),
    "",
    "## Guides",
    "",
    ...guidePages.map((page) => link(page.path, page.h1, page.description)),
    link("/file-it-for-me", "Can someone file Making Tax Digital for me?", "published prices, what to hand over, how to pick a firm and what to ask"),
    "",
    "## Software profiles",
    "",
    ...tools.map((provider) =>
      link(
        profilePath(provider),
        provider.name,
        `${audienceLabel(provider.audiences)}. ${provider.priceLabel}. ${yearEndLabel(provider.yearEnd)}. ${scores(provider)}. Last verified ${lastVerifiedLabel(provider)}.`,
      ),
    ),
    "",
    "## Tools",
    "",
    link("/mtd-threshold-calculator", "MTD threshold calculator", "qualifying income is self-employed takings plus rent, before expenses; PAYE salary does not count"),
    link("/rental-income-tax-calculator", "Rental income tax calculator", "Income Tax on rent after mortgage interest relief, 2026 to 2027 and 2027 to 2028"),
    link("/take-home-pay-calculator", "Sole trader take-home pay calculator"),
    link("/what-to-charge-calculator", "What to charge calculator"),
    link("/quarterly-totals-template", "Free quarterly totals spreadsheet"),
    link("/mtd-landlord-spreadsheet", "Free landlord income and expenses spreadsheet", "HMRC property categories mapped to SA105 boxes"),
    link("/mtd-deadline-calendar", "Free MTD deadline calendar", "every quarterly update and tax return date as an .ics file"),
    "",
    "## How we work",
    "",
    link("/how-we-test", "How we test", "how HMRC status, prices and year-end filing are checked, and how the ranking works"),
    link("/badger-score", "Badger Score", "our score out of 100 for each tool, and how it is worked out"),
    link("/changelog", "Changelog", "what changed on the site and in the provider data, and when"),
    link("/about", "About", "who runs the site and how it is funded"),
    "",
  ].join("\n");

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
