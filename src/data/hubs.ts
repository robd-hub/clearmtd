/**
 * Audience hubs and "Keep reading" links. Every link here points to a page
 * that already exists; titles come from the pages themselves, so a rename in
 * `launch-pages.ts` flows through.
 */
import {
  audiencePages,
  comparisonPages,
  guidePages,
  segmentPages,
  type RelatedLink,
} from "@/data/launch-pages";

export type HubAudience = "sole" | "landlord";
export type HubGroup = { heading: string; links: { href: string; title: string }[] };

const allPages = [...audiencePages, ...segmentPages, ...guidePages];

function page(path: string) {
  const found = allPages.find((entry) => entry.path === path);
  if (!found) throw new Error(`Unknown page in hubs: ${path}`);
  return { href: found.path, title: found.h1 };
}

function compare(slug: string) {
  const found = comparisonPages.find((entry) => entry.slug === slug);
  if (!found) throw new Error(`Unknown comparison in hubs: ${slug}`);
  return { href: `/compare/${found.slug}`, title: found.h1 };
}

const tools = [
  { href: "/deadline-checker", title: "Start-date checker" },
  { href: "/mtd-threshold-calculator", title: "MTD threshold calculator" },
  { href: "/take-home-pay-calculator", title: "Take-home pay calculator" },
  { href: "/quarterly-totals-template", title: "Free quarterly totals spreadsheet" },
  { href: "/mtd-deadline-calendar", title: "Free MTD deadline calendar" },
];

const rules = [
  page("/guides/mtd-50000-threshold-april-2026"),
  page("/guides/mtd-30000-threshold-april-2027"),
  page("/guides/mtd-20000-threshold-april-2028"),
  page("/guides/mtd-quarterly-deadlines"),
  page("/guides/mtd-quarterly-updates-vs-year-end-tax-return"),
  page("/guides/sign-up-for-mtd-income-tax"),
  page("/guides/connect-mtd-software-to-hmrc"),
  page("/guides/how-much-does-mtd-cost"),
  page("/guides/mtd-exemptions"),
  page("/guides/mtd-penalties"),
  page("/guides/mtd-penalty-points-from-august-2027"),
  page("/guides/self-assessment-january-2027-and-mtd"),
  page("/guides/hmrc-mtd-letter"),
  page("/guides/mtd-digital-records"),
  page("/guides/mtd-with-an-accountant"),
  page("/guides/mtd-business-bank-account"),
  page("/guides/mtd-limited-companies-and-partnerships"),
  page("/guides/has-mtd-been-delayed"),
  page("/guides/can-hmrc-see-my-bank-account"),
  page("/guides/sign-up-clients-for-mtd"),
];

/** "What do I do now?" guides for people already using MTD. */
const nowWhat = [
  page("/guides/mtd-7-february-2027-deadline"),
  page("/guides/first-mtd-quarterly-update"),
  page("/guides/mtd-missed-quarterly-update"),
  page("/guides/change-mtd-software"),
  page("/guides/mtd-new-business-or-property"),
  page("/guides/leave-mtd-if-income-falls"),
];

export const audienceHubs: Record<HubAudience, { heading: string; groups: HubGroup[] }> = {
  sole: {
    heading: "Everything for sole traders",
    groups: [
      {
        heading: "Your trade",
        links: [
          page("/guides/mtd-for-uber-and-taxi-drivers"),
          page("/guides/mtd-for-cis-subcontractors"),
          page("/guides/mtd-for-online-sellers"),
          page("/guides/mtd-for-delivery-drivers"),
          page("/guides/mtd-for-childminders"),
          page("/guides/mtd-for-tutors"),
          page("/guides/mtd-vat-registered-sole-traders"),
          page("/guides/mtd-if-you-are-also-employed"),
          page("/guides/mtd-two-businesses"),
          page("/guides/mtd-if-you-use-spreadsheets"),
        ],
      },
      { heading: "Dates and rules", links: rules },
      { heading: "Already on MTD", links: nowWhat },
      {
        heading: "Choose software",
        links: [
          page("/best-mtd-software"),
          page("/best-mtd-software-for-sole-traders"),
          page("/free-mtd-software"),
          page("/guides/free-mtd-software-no-credit-card"),
          page("/guides/cheapest-mtd-software"),
          page("/guides/easiest-mtd-software"),
          page("/guides/mtd-software-for-paye-savings-and-capital-gains"),
          page("/guides/sage-making-tax-digital"),
          page("/guides/xero-making-tax-digital"),
          page("/free-mtd-software-via-uk-banks"),
          page("/mtd-bridging-software-for-spreadsheets"),
          page("/best-mtd-software-for-landlord-and-sole-trader"),
        ],
      },
      {
        heading: "Head to head",
        links: [
          compare("xero-vs-quickbooks-mtd"),
          compare("xero-vs-sage"),
          compare("sage-vs-quickbooks"),
          compare("freeagent-vs-coconut"),
          compare("anna-vs-tide"),
          compare("monzo-vs-starling"),
          compare("freeagent-vs-sage"),
          compare("sage-vs-pandle"),
          compare("quickbooks-vs-coconut"),
          compare("pandle-vs-xero"),
          compare("pandle-vs-quickbooks"),
          compare("freeagent-vs-tide"),
          compare("monzo-vs-tide"),
          compare("123-sheets-vs-vitaltax"),
          compare("flonancial-vs-my-tax-digital"),
        ],
      },
      {
        heading: "Tools",
        links: [...tools, { href: "/what-to-charge-calculator", title: "What to charge calculator" }],
      },
    ],
  },
  landlord: {
    heading: "Everything for landlords",
    groups: [
      {
        heading: "Your lets",
        links: [
          page("/guides/mtd-letting-agent-landlords"),
          page("/guides/mtd-for-airbnb-hosts"),
          page("/guides/mtd-for-holiday-lets"),
          page("/guides/mtd-for-foreign-property-landlords"),
          page("/guides/mtd-pension-and-rental-income"),
          page("/guides/mtd-jointly-owned-property"),
          page("/guides/mtd-combined-rental-and-self-employed-income"),
          page("/guides/mtd-if-you-use-spreadsheets"),
        ],
      },
      { heading: "Dates and rules", links: rules },
      { heading: "Already on MTD", links: nowWhat },
      {
        heading: "Choose software",
        links: [
          page("/best-mtd-software"),
          page("/best-mtd-software-for-landlords"),
          page("/best-mtd-software-for-small-landlords"),
          page("/free-mtd-software"),
          page("/guides/free-mtd-software-no-credit-card"),
          page("/guides/cheapest-mtd-software"),
          page("/guides/easiest-mtd-software"),
          page("/guides/mtd-software-for-paye-savings-and-capital-gains"),
          page("/guides/sage-making-tax-digital"),
          page("/guides/xero-making-tax-digital"),
          page("/guides/getground-alternatives"),
          page("/mtd-bridging-software-for-spreadsheets"),
          page("/best-mtd-software-for-landlord-and-sole-trader"),
        ],
      },
      {
        heading: "Head to head",
        links: [
          compare("hammock-vs-landlord-studio"),
          compare("hammock-vs-patma"),
          compare("patma-vs-landlord-studio"),
          compare("landlord-vision-vs-landlord-studio"),
          compare("hammock-vs-landlord-vision"),
          compare("patma-vs-getground"),
          compare("hammock-vs-provestor"),
          compare("hammock-vs-freeagent"),
          compare("clear-books-vs-sage"),
          compare("flonancial-vs-my-tax-digital"),
        ],
      },
      {
        heading: "Tools",
        links: [
          ...tools,
          { href: "/rental-income-tax-calculator", title: "Rental income tax calculator" },
          { href: "/mtd-landlord-spreadsheet", title: "Free landlord income and expenses spreadsheet" },
        ],
      },
    ],
  },
};

const soleHub: RelatedLink = {
  href: "/making-tax-digital-for-sole-traders",
  title: "MTD for sole traders",
  description: "Every sole trader guide, comparison and tool in one place.",
};
const landlordHub: RelatedLink = {
  href: "/making-tax-digital-for-landlords",
  title: "MTD for landlords",
  description: "Every landlord guide, comparison and tool in one place.",
};
const checker: RelatedLink = {
  href: "/deadline-checker",
  title: "Start-date checker",
  description: "Pick your income band and see when MTD starts for you.",
};
const guides: RelatedLink = {
  href: "/guides",
  title: "All guides",
  description: "Thresholds, deadlines, penalties, trades and common worries.",
};

/** "Keep reading" links for pages that do not carry their own related links. */
export function keepReading(audience: HubAudience | "all"): RelatedLink[] {
  if (audience === "sole") {
    return [
      soleHub,
      checker,
      {
        href: "/best-mtd-software-for-sole-traders",
        title: "Best software for sole traders",
        description: "The shortlist of tools listed for self-employment, with prices.",
      },
      guides,
    ];
  }
  if (audience === "landlord") {
    return [
      landlordHub,
      checker,
      {
        href: "/best-mtd-software-for-landlords",
        title: "Best software for landlords",
        description: "The shortlist of tools listed for property income, with prices.",
      },
      guides,
    ];
  }
  return [soleHub, landlordHub, checker, guides];
}
