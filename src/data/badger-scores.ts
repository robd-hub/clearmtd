/**
 * Badger Score: our own desk score out of 100, from each provider's published
 * pages, checked on 30 November 2026. It is not a hands-on test.
 * Marks are 0 to 5 per criterion; see scoreWeights. Affiliate links never
 * change a mark.
 */

export type ScoreCriterion =
  | "filing"
  | "records"
  | "value"
  | "fit"
  | "support"
  | "transparency";

/**
 * How bank transactions get in, from the "Getting records in" reasons:
 * "feeds" connects to your bank (bank feeds or Open Banking), "own-bank" is
 * an app inside a bank account and uses that account's transactions, and
 * "none" means no bank connection was found (bridging tools).
 */
export type BankFeeds = "feeds" | "own-bank" | "none";

export type BadgerScore = {
  bankFeeds: BankFeeds;
  /** When bank feeds need a paid plan, which one, as shown on the card. */
  bankFeedsNote?: string;
  marks: Record<ScoreCriterion, number>;
  reasons: Record<ScoreCriterion, string>;
  sources: { label: string; url: string }[];
  /** When this score was last checked, if later than `scoreCheckedLabel`. */
  checked?: { label: string; short: string };
};

export const scoreCheckedLabel = "30 November 2026";
export const scoreCheckedShort = "Nov 2026";

/** The date to show beside one tool's desk score. */
export function scoreChecked(score: BadgerScore) {
  return score.checked ?? { label: scoreCheckedLabel, short: scoreCheckedShort };
}

export const scoreCriteria: { id: ScoreCriterion; label: string; weight: number }[] = [
  { id: "filing", label: "Filing coverage", weight: 30 },
  { id: "records", label: "Getting records in", weight: 20 },
  { id: "value", label: "Value for money", weight: 20 },
  { id: "fit", label: "Fit for its users", weight: 10 },
  { id: "support", label: "Help and support", weight: 10 },
  { id: "transparency", label: "Transparency", weight: 10 },
];

export function badgerTotal(score: BadgerScore) {
  return Math.round(
    scoreCriteria.reduce(
      (sum, criterion) => sum + (score.marks[criterion.id] / 5) * criterion.weight,
      0,
    ),
  );
}

export const badgerScores: Record<string, BadgerScore> = {
  "pandle": {
    bankFeeds: "feeds",
    marks: { filing: 5, records: 5, value: 5, fit: 3, support: 4, transparency: 5 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return.",
      records: "Bank feeds, receipt uploads and spreadsheet bridging.",
      value: "£0 plan that files.",
      fit: "Covers sole traders and landlords, with no landlord-specific tools found.",
      support: "Live chat with bookkeepers.",
      transparency: "Publishes prices, support, data exports and cancel-any-time terms.",
    },
    sources: [
      { label: "Pandle pricing (checked 30 November 2026)", url: "https://www.pandle.com/pricing/" },
      { label: "Pandle home page (checked 30 November 2026)", url: "https://www.pandle.com/" },
    ],
  },
  "zoho-books": {
    bankFeeds: "feeds",
    marks: { filing: 5, records: 5, value: 5, fit: 3, support: 4, transparency: 4 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return.",
      records: "Bank feeds, receipt autoscans and spreadsheet bridging.",
      value: "£0 for sole traders and landlords.",
      fit: "Records business and rental income, with no landlord-specific tools found.",
      support: "UK freephone and email; chat on paid plans.",
      transparency: "Publishes prices, support and data export; cancel terms not found.",
    },
    sources: [
      { label: "Zoho Books pricing (checked 30 November 2026)", url: "https://www.zoho.com/uk/books/pricing/" },
      { label: "Zoho Books UK (checked 30 November 2026)", url: "https://www.zoho.com/uk/books/" },
    ],
  },
  "clear-books": {
    bankFeeds: "feeds",
    bankFeedsNote: "on the £5 plan",
    marks: { filing: 5, records: 4, value: 5, fit: 4, support: 4, transparency: 4 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return, on the free plan too.",
      records: "Bank feeds and receipt scanning on the £5 plan; no bridging.",
      value: "£0 plan that files; paid from £5 + VAT.",
      fit: "Sole trader, property and foreign property plans; CIS supported.",
      support: "Email support on paid plans, phone on the £15 plan; forum on free.",
      transparency: "Publishes prices ex VAT, support and cancel-any-time; export not found.",
    },
    sources: [
      { label: "Clear Books pricing (checked 30 November 2026)", url: "https://www.clearbooks.co.uk/pricing/" },
      { label: "Clear Books MTD (checked 30 November 2026)", url: "https://www.clearbooks.co.uk/making-tax-digital/" },
      { label: "Clear Books home page (checked 30 November 2026)", url: "https://www.clearbooks.co.uk/" },
    ],
  },
  "monzo": {
    bankFeeds: "own-bank",
    marks: { filing: 5, records: 4, value: 5, fit: 3, support: 5, transparency: 4 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return.",
      records: "Your Monzo transactions plus receipts attached in the app; Monzo account only.",
      value: "£0 with a Monzo Business account.",
      fit: "Sole traders and landlords, built around one bank account.",
      support: "24/7 in-app chat with people, plus phone.",
      transparency: "Publishes price, support and auto-exports; cancel terms not found.",
    },
    sources: [
      { label: "Monzo MTD (checked 30 November 2026)", url: "https://monzo.com/business-banking/features/making-tax-digital" },
      { label: "Monzo auto-exports (checked 30 November 2026)", url: "https://monzo.com/business-banking/features/auto-exports" },
    ],
  },
  "quickfile": {
    bankFeeds: "feeds",
    marks: { filing: 5, records: 4, value: 5, fit: 5, support: 3, transparency: 4 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return.",
      records: "Bank feeds and a receipt app; no bridging.",
      value: "£0 under 1,000 ledger entries a year.",
      fit: "Per-property profit and loss, joint ownership and foreign property.",
      support: "Contact form, community forum and knowledge base.",
      transparency: "Publishes prices, support, backups and API; cancel terms not found.",
    },
    sources: [
      { label: "QuickFile home page (checked 30 November 2026)", url: "https://www.quickfile.co.uk/" },
      { label: "QuickFile contact (checked 30 November 2026)", url: "https://www.quickfile.co.uk/home/contact" },
    ],
  },
  "quickbooks": {
    bankFeeds: "feeds",
    marks: { filing: 5, records: 5, value: 3, fit: 3, support: 5, transparency: 5 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return.",
      records: "Bank feeds, receipt snapping and file import.",
      value: "£10 + VAT a month.",
      fit: "Sole traders and landlords, with no landlord-specific tools found.",
      support: "Phone, live chat and screen sharing.",
      transparency: "Publishes prices, support, import/export help and cancel-any-time.",
    },
    sources: [
      { label: "QuickBooks pricing (checked 30 November 2026)", url: "https://quickbooks.intuit.com/uk/pricing/" },
      { label: "QuickBooks MTD (checked 30 November 2026)", url: "https://quickbooks.intuit.com/uk/making-tax-digital/" },
    ],
  },
  "sage-sole-trader": {
    bankFeeds: "feeds",
    marks: { filing: 5, records: 5, value: 5, fit: 3, support: 4, transparency: 5 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return, on the free plan too.",
      records: "Bank feed and spreadsheet import on the free plan; receipt scanning on the £7 plan.",
      value: "£0 plan that files.",
      fit: "Records landlord income, with no landlord-specific tools found.",
      support: "Human webchat and community on the £7 plan; 24/7 AI help on free.",
      transparency: "Publishes prices ex VAT, support, report export and how to cancel.",
    },
    sources: [
      { label: "Sage Sole Trader (checked 30 November 2026)", url: "https://www.sage.com/en-gb/products/sage-sole-trader/" },
      { label: "Sage help: export reports (checked 30 November 2026)", url: "https://gb-kb.sage.com/portal/app/portlets/results/viewsolution.jsp?solutionid=251016102903167" },
      { label: "Sage help: cancel your subscription (checked 30 November 2026)", url: "https://gb-kb.sage.com/portal/app/portlets/results/viewsolution.jsp?solutionid=222001000101018" },
    ],
  },
  "taxfix": {
    bankFeeds: "feeds",
    marks: { filing: 5, records: 5, value: 4, fit: 3, support: 4, transparency: 4 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return.",
      records: "Bank connection, receipt snapping and spreadsheet upload.",
      value: "From £4.99 a month inc. VAT.",
      fit: "Self-employment and property income, with no landlord-specific tools found.",
      support: "Setup is walked through on a call.",
      transparency: "Publishes prices and cancel-any-time; support channels and export not found.",
    },
    sources: [
      { label: "Taxfix MTD (checked 30 November 2026)", url: "https://taxfix.com/en-uk/making-tax-digital" },
    ],
  },
  "flonancial": {
    bankFeeds: "none",
    marks: { filing: 5, records: 3, value: 5, fit: 5, support: 3, transparency: 5 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return.",
      records: "Spreadsheet bridging only, which is what it is built for.",
      value: "£0, and it says the core will stay free.",
      fit: "Handles joint lets and property finance costs, for incomes under £90,000.",
      support: "Email and FAQs.",
      transparency: "Publishes price, support, how your data is handled and how to remove access.",
    },
    sources: [
      { label: "flonancial home page (checked 30 November 2026)", url: "https://www.flonancial.co.uk/" },
      { label: "flonancial about (checked 30 November 2026)", url: "https://www.flonancial.co.uk/about" },
    ],
  },
  "my-tax-digital": {
    bankFeeds: "none",
    checked: { label: "26 December 2026", short: "Dec 2026" },
    marks: { filing: 5, records: 4, value: 5, fit: 4, support: 3, transparency: 5 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return, including foreign property.",
      records: "Record-keeping, spreadsheet bridging, CSV import and receipt attachments, but no bank feeds yet.",
      value: "£0, with no paid plan.",
      fit: "Covers sole traders and landlords, including CIS, joint lets and a wide range of other income at year end.",
      support: "Email, FAQs, videos and an AI helper. No phone line.",
      transparency: "Publishes that it is free, how to get support, CSV export and how to delete your account.",
    },
    sources: [
      { label: "My Tax Digital FAQs (checked 26 December 2026)", url: "https://mytaxdigital.co.uk/docs/faqs" },
      { label: "My Tax Digital bank accounts guide (checked 26 December 2026)", url: "https://mytaxdigital.co.uk/docs/bank_accounts" },
      { label: "My Tax Digital terms (checked 16 December 2026)", url: "https://mytaxdigital.co.uk/docs/ts_and_cs" },
    ],
  },
  "hammock": {
    bankFeeds: "feeds",
    marks: { filing: 5, records: 5, value: 3, fit: 5, support: 4, transparency: 3 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return.",
      records: "Bank feeds, receipt photos and spreadsheet bridging.",
      value: "From £8 + VAT a month.",
      fit: "Built for landlords: per-property and per-tenant tracking, HMO support.",
      support: "Live chat 9am to 5pm on weekdays, plus email.",
      transparency: "Publishes prices and support; export and cancel terms not found.",
    },
    sources: [
      { label: "Hammock pricing (checked 30 November 2026)", url: "https://www.usehammock.com/pricing/" },
      { label: "Hammock contact (checked 30 November 2026)", url: "https://www.usehammock.com/contact-us/" },
    ],
  },
  "landlord-studio": {
    bankFeeds: "feeds",
    marks: { filing: 5, records: 5, value: 4, fit: 5, support: 4, transparency: 5 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return.",
      records: "Bank feeds, receipts and spreadsheet bridging.",
      value: "£0 + £5 a submission, or Pro from £12 + VAT.",
      fit: "Built for landlords.",
      support: "Email and phone; priority support on paid plans.",
      transparency: "Publishes prices, support, tax-ready exports and cancel-any-time.",
    },
    sources: [
      { label: "Landlord Studio pricing (checked 26 December 2026)", url: "https://www.landlordstudio.com/uk/pricing" },
    ],
    checked: { label: "26 December 2026", short: "Dec 2026" },
  },
  "coconut": {
    bankFeeds: "feeds",
    marks: { filing: 5, records: 5, value: 2, fit: 3, support: 4, transparency: 3 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return.",
      records: "Bank connection, receipt snapping and a bridging plan.",
      value: "From £129.99 a year (about £10.83 a month).",
      fit: "Sole traders and landlords, with no landlord-specific tools found.",
      support: "Email, in-app chat and help centre.",
      transparency: "Publishes prices and support; export and cancel terms not found.",
    },
    sources: [
      { label: "Coconut pricing (checked 30 November 2026)", url: "https://www.getcoconut.com/pricing" },
      { label: "Coconut support (checked 30 November 2026)", url: "https://www.getcoconut.com/features/tax-help-support" },
    ],
  },
  "patma": {
    bankFeeds: "feeds",
    marks: { filing: 3, records: 4, value: 5, fit: 5, support: 4, transparency: 3 },
    reasons: {
      filing: "HMRC lists the tax return as intended, not available, so you need a second tool.",
      records: "Open Banking feeds; replaces spreadsheets.",
      value: "£0 for one unit.",
      fit: "Built for property investors.",
      support: "Email and phone.",
      transparency: "Publishes prices and support; export and cancel terms not found.",
    },
    sources: [
      { label: "PaTMa MTD (checked 30 November 2026)", url: "https://www.patma.co.uk/property-manager/solutions/mtd-making-tax-digital/" },
      { label: "PaTMa home page (checked 30 November 2026)", url: "https://www.patma.co.uk/" },
    ],
  },
  "xero": {
    bankFeeds: "feeds",
    marks: { filing: 5, records: 4, value: 3, fit: 3, support: 4, transparency: 3 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return.",
      records: "Bank feeds and Hubdoc data capture.",
      value: "£7 + VAT a month (Simple).",
      fit: "Sole traders and landlords, with no landlord-specific tools found.",
      support: "Free online support 24/7.",
      transparency: "Publishes prices and support; export and cancel terms not found.",
    },
    sources: [
      { label: "Xero MTD (checked 30 November 2026)", url: "https://www.xero.com/uk/accounting-software/simplify-mtd-for-it/" },
      { label: "Xero pricing (checked 30 November 2026)", url: "https://www.xero.com/uk/pricing-plans/" },
    ],
  },
  "anna": {
    bankFeeds: "own-bank",
    marks: { filing: 5, records: 5, value: 2, fit: 3, support: 4, transparency: 2 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return.",
      records: "Bank account, receipts logged automatically, and bridging.",
      value: "Free for 2026/27; the ongoing price is not clear.",
      fit: "Sole traders and landlords, with no landlord-specific tools found.",
      support: "24/7 support by email.",
      transparency: "Publishes support only; ongoing price, export and cancel terms not found.",
    },
    sources: [
      { label: "ANNA self assessment (checked 30 November 2026)", url: "https://anna.money/plus-taxes/self-assessment/" },
      { label: "ANNA home page (checked 30 November 2026)", url: "https://anna.money/" },
    ],
  },
  "freeagent": {
    bankFeeds: "feeds",
    marks: { filing: 5, records: 4, value: 3, fit: 3, support: 4, transparency: 4 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return.",
      records: "Bank feeds and receipt capture.",
      value: "£10–£19 + VAT a month, or £0 with some banks.",
      fit: "Sole traders and landlords, with no landlord-specific tools found.",
      support: "Help centre, plus UK phone and email support on weekdays.",
      transparency: "Publishes prices, support channels and cancel-any-time; export not found.",
    },
    sources: [
      { label: "FreeAgent pricing (checked 30 November 2026)", url: "https://www.freeagent.com/pricing/" },
      { label: "FreeAgent support (checked 30 November 2026)", url: "https://support.freeagent.com/hc/en-gb" },
      { label: "FreeAgent contact page (checked 4 December 2026)", url: "https://www.freeagent.com/company/contact-us/" },
    ],
  },
  "landlord-vision": {
    bankFeeds: "feeds",
    marks: { filing: 5, records: 4, value: 1, fit: 5, support: 5, transparency: 3 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return.",
      records: "Open Banking feeds and scanned receipts.",
      value: "From £21.97 + VAT a month.",
      fit: "Built for landlords and tenancy management.",
      support: "Unlimited UK phone and email support on weekdays.",
      transparency: "Publishes prices and support; export and cancel terms not found.",
    },
    sources: [
      { label: "Landlord Vision pricing (checked 30 November 2026)", url: "https://www.landlordvision.co.uk/landlord-software-pricing.html" },
      { label: "Landlord Vision support (checked 30 November 2026)", url: "https://www.landlordvision.co.uk/lv2-landlord-software-uk-support.html" },
    ],
  },
  "123-sheets": {
    bankFeeds: "none",
    marks: { filing: 5, records: 3, value: 4, fit: 3, support: 2, transparency: 3 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return.",
      records: "Spreadsheet bridging only, which is what it is built for.",
      value: "£19.75 + VAT for the first year.",
      fit: "Sole traders and landlords who keep spreadsheets.",
      support: "No support channel found; the contact page returned an error.",
      transparency: "Publishes prices and works from your own Excel file; support and cancel terms not found.",
    },
    sources: [
      { label: "123 Sheets home page (checked 30 November 2026)", url: "https://www.123sheets.com/" },
    ],
  },
  "starling": {
    bankFeeds: "own-bank",
    marks: { filing: 3, records: 3, value: 5, fit: 3, support: 5, transparency: 4 },
    reasons: {
      filing: "HMRC lists it for quarterly updates only, so you need a second tool for the tax return.",
      records: "Starling transactions plus ones added from outside.",
      value: "£0 with a Starling business account.",
      fit: "Sole traders and landlords, built around one bank account.",
      support: "24/7 support, phone and email.",
      transparency: "Publishes prices, support and cancel terms; export not found.",
    },
    sources: [
      { label: "Starling MTD (checked 30 November 2026)", url: "https://www.starlingbank.com/features/making-tax-digital/" },
    ],
  },
  "getground": {
    bankFeeds: "none",
    marks: { filing: 3, records: 3, value: 5, fit: 4, support: 4, transparency: 3 },
    reasons: {
      filing: "HMRC lists it for quarterly updates only, so you need a second tool for the tax return.",
      records: "Spreadsheet bridging.",
      value: "£0 on the Basic plan.",
      fit: "Built for landlords and property ownership structures.",
      support: "Email and phone.",
      transparency: "Publishes price and support; export and cancel terms not found.",
    },
    sources: [
      { label: "GetGround MTD (checked 30 November 2026)", url: "https://www.getground.co.uk/features/making-tax-digital-landlords" },
      { label: "GetGround home page (checked 30 November 2026)", url: "https://www.getground.co.uk/" },
    ],
  },
  "iris-kashflow": {
    bankFeeds: "feeds",
    marks: { filing: 5, records: 4, value: 2, fit: 3, support: 3, transparency: 3 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return.",
      records: "Bank feeds and receipt capture.",
      value: "From £13.50 a month.",
      fit: "Sole traders, with no sole-trader-specific tools found.",
      support: "Support form, email and knowledge base.",
      transparency: "Publishes prices and support; export and cancel terms not found.",
    },
    sources: [
      { label: "IRIS KashFlow pricing (checked 30 November 2026)", url: "https://www.kashflow.com/pricing/" },
      { label: "IRIS KashFlow support (checked 30 November 2026)", url: "https://www.kashflow.com/support/" },
    ],
  },
  "vitaltax": {
    bankFeeds: "none",
    marks: { filing: 5, records: 3, value: 4, fit: 3, support: 5, transparency: 4 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return.",
      records: "Excel bridging only, which is what it is built for.",
      value: "£30 + VAT a year for one taxpayer, about £2.50 a month.",
      fit: "Sole traders and landlords who keep Excel records.",
      support: "Phone and email on weekdays.",
      transparency: "Publishes prices and support, and works from your own Excel file; cancel terms not found.",
    },
    sources: [
      { label: "VitalTax home page and prices (checked 26 December 2026)", url: "https://vitaltax.uk/" },
    ],
    checked: { label: "26 December 2026", short: "Dec 2026" },
  },
  "lloyds-bank": {
    bankFeeds: "own-bank",
    marks: { filing: 3, records: 3, value: 5, fit: 3, support: 3, transparency: 3 },
    reasons: {
      filing: "HMRC lists it for quarterly updates only, so you need a second tool for the tax return.",
      records: "Your Lloyds transactions and receipt photos.",
      value: "£0 for Lloyds business customers.",
      fit: "Sole traders and landlords, built around one bank account.",
      support: "General bank help and branches; no MTD-specific support found.",
      transparency: "Publishes price and general support; export and cancel terms not found.",
    },
    sources: [
      { label: "Lloyds Bank MTD (checked 30 November 2026)", url: "https://www.lloydsbank.com/business/accounting-software/making-tax-digital.html" },
    ],
  },
  "provestor": {
    bankFeeds: "none",
    checked: { label: "26 December 2026", short: "Dec 2026" },
    marks: { filing: 5, records: 3, value: 3, fit: 5, support: 5, transparency: 3 },
    reasons: {
      filing: "HMRC lists it for quarterly updates and the tax return.",
      records: "Spreadsheet bridging.",
      value: "£99 a year including VAT on the DIY plan (about £6.88 a month before VAT).",
      fit: "Built for landlords, by property tax accountants.",
      support: "Live chat, phone and email.",
      transparency: "Publishes prices with and without VAT, and support; export and cancel terms not found.",
    },
    sources: [
      { label: "Provestor MTD plans and prices (checked 26 December 2026)", url: "https://www.provestor.co.uk/tour/mtd" },
      { label: "Provestor home page (checked 30 November 2026)", url: "https://www.provestor.co.uk/" },
      { label: "Provestor contact (checked 30 November 2026)", url: "https://www.provestor.co.uk/about/contact" },
    ],
  },
  "tide": {
    bankFeeds: "own-bank",
    marks: { filing: 3, records: 3, value: 5, fit: 2, support: 4, transparency: 3 },
    reasons: {
      filing: "HMRC lists it for quarterly updates only, so you need a second tool for the tax return.",
      records: "Your Tide transactions.",
      value: "£0 with a Tide account.",
      fit: "Sole traders only, built around one bank account.",
      support: "In-app chat, phone on some plans.",
      transparency: "Publishes prices and support; export and cancel terms not found.",
    },
    sources: [
      { label: "Tide pricing (checked 30 November 2026)", url: "https://www.tide.co/pricing/" },
    ],
  },
};

export function getBadgerScore(id: string): BadgerScore | null {
  return badgerScores[id] ?? null;
}
