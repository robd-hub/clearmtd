/**
 * Hands-on Badger Scores, from wave 1 of our testing (3 and 4 December 2026)
 * and later checks (Landlord Vision, 18 December 2026; Coconut, Sage,
 * Clear Books sole trader, Monzo and Taxfix, 22 December 2026).
 *
 * We don't connect a tool to HMRC or link a bank account for a test, so filing
 * coverage still comes from HMRC's listing and the provider's own pages. The
 * one exception is Hammock, which we use for real and have filed through; set
 * `detail` on a test like that. "tested" means we signed up and used the app,
 * at least up to the HMRC connection step.
 * "checked" means we went through the website, pricing and help pages but did
 * not get inside the app. Affiliate links never change a mark.
 */
import { badgerTotal, getBadgerScore, scoreChecked } from "@/data/badger-scores";

export type TestedCriterion =
  | "filing"
  | "ease"
  | "records"
  | "value"
  | "fit"
  | "support"
  | "transparency";

export type TestKind = "tested" | "checked";
export type TestAudience = "sole" | "landlord";

export type TestedScore = {
  marks: Record<TestedCriterion, number>;
  reasons: Record<TestedCriterion, string>;
};

export type HandsOnTest = {
  kind: TestKind;
  /** Replaces the usual line for this kind when a test went further. */
  detail?: string;
  /** Long date, for profiles. */
  date: string;
  /** Month and year, for cards. */
  short: string;
  /** How far the test went, in one or two sentences. */
  howFar: string;
  /** Things we found in testing that a buyer should know. */
  foundInTesting: string[];
  sole?: TestedScore;
  landlord?: TestedScore;
  sources: { label: string; url: string }[];
  /** What other users say on review sites, kept apart from our own findings. */
  reviews?: UserReviews;
};

export type UserReviews = {
  /** When we read the review sites. */
  checked: string;
  /** Ratings in one or two sentences. */
  summary: string;
  good: string[];
  bad: string[];
  sources: { label: string; url: string }[];
};

export const testedCriteria: { id: TestedCriterion; label: string; weight: number }[] = [
  { id: "filing", label: "Filing coverage", weight: 25 },
  { id: "ease", label: "Ease of setup and use", weight: 15 },
  { id: "records", label: "Getting records in", weight: 15 },
  { id: "value", label: "Value for money", weight: 15 },
  { id: "fit", label: "Fit for its users", weight: 10 },
  { id: "support", label: "Help and support", weight: 10 },
  { id: "transparency", label: "Transparency", weight: 10 },
];

export const testKindLabel: Record<TestKind, string> = {
  tested: "Badger tested",
  checked: "Badger checked",
};

export const testKindDetail: Record<TestKind, string> = {
  tested: "used in the app, up to connecting to HMRC",
  checked: "from its website and help pages, not inside the app",
};

/** How a test was done, in a few words. */
export function testDetail(test: HandsOnTest) {
  return test.detail ?? testKindDetail[test.kind];
}

export const audienceWord: Record<TestAudience, string> = {
  sole: "sole traders",
  landlord: "landlords",
};

/** A 0 on filing caps the total at 40. */
export function testedTotal(score: TestedScore) {
  const total = Math.round(
    testedCriteria.reduce(
      (sum, criterion) => sum + (score.marks[criterion.id] / 5) * criterion.weight,
      0,
    ),
  );
  return score.marks.filing === 0 ? Math.min(total, 40) : total;
}

const notConnected = "We don't connect to HMRC, so this is from HMRC's listing and the provider's own pages.";

const sharedFlonancial = {
  filing: `HMRC lists it for quarterly updates and the tax return. ${notConnected}`,
  ease: "Sign-up and the template are clear, but after sign-up the dashboard is only a \"connect to HMRC\" card, so you can't try anything before handing over your Government Gateway login.",
  records: "Spreadsheet bridging only, by design. The uploader reads fixed cells in its own template, so your own layout won't upload as it is.",
  value: "Free.",
  support: "Email and FAQs only, and the FAQs are not grouped.",
  transparency: "Price, privacy terms, company and ICO numbers are published, and data export and account deletion are in settings.",
};

export const badgerTests: Record<string, HandsOnTest> = {
  "flonancial": {
    kind: "tested",
    date: "3 December 2026",
    short: "Dec 2026",
    howFar: "We signed up, confirmed the account, read the template and tried the demo. We stopped at connecting to HMRC.",
    foundInTesting: [
      "You can't upload or review anything until you connect to HMRC with your National Insurance number and Government Gateway.",
      "The uploader only reads its own template, so copy your figures into it.",
      "Only for incomes under £90,000 and simple businesses.",
    ],
    sole: {
      marks: { filing: 5, ease: 3, records: 3, value: 5, fit: 5, support: 3, transparency: 5 },
      reasons: { ...sharedFlonancial, fit: "Covers what a simple sole trader needs, and the FAQ answers real questions such as monthly columns." },
    },
    landlord: {
      marks: { filing: 5, ease: 3, records: 3, value: 5, fit: 5, support: 3, transparency: 5 },
      reasons: { ...sharedFlonancial, fit: "The demo handles a 50% share of a jointly owned rental, and the FAQ covers mortgage interest." },
    },
    sources: [{ label: "flonancial (tested 3 December 2026)", url: "https://www.flonancial.co.uk/" }],
  },
  "my-tax-digital": {
    kind: "tested",
    date: "16 December 2026",
    short: "Dec 2026",
    howFar: "We signed up, set up a UK property business and recorded rent, repairs and agent fees. The quarterly update screens need a National Insurance number and an HMRC connection, so we stopped there.",
    foundInTesting: [
      "Free with no upgrade prompts anywhere in the app.",
      "No bank feeds: you type transactions in or import a spreadsheet or CSV.",
      "There is no separate property list. Each business is one property, which gets clunky with a few.",
      "You can't reach the quarterly update side without entering your National Insurance number.",
    ],
    landlord: {
      marks: { filing: 5, ease: 4, records: 4, value: 5, fit: 3, support: 3, transparency: 5 },
      reasons: {
        filing: `HMRC lists it for quarterly updates and the tax return, including foreign property. ${notConnected}`,
        ease: "Setup took about 8 clicks and recording income and expenses was easy. Dates only go in through a calendar picker, the expense list needs scrolling, and the setup page autoplays a video.",
        records: "Typing in, spreadsheet or CSV import with templates, and receipt attachments. No bank feeds yet.",
        value: "Free, with no paid plan and no upgrade prompts.",
        fit: "“UK Property (Private Landlord)” is a proper business type and the categories match HMRC’s property pages, which it fills in for you. But there is no property list, and bridging has no ownership split for joint owners.",
        support: "Email only, plus FAQs, videos and an AI helper that answered our bridging question correctly. We did not email support.",
        transparency: "Says plainly that it is free, how support works, how to export and how to delete your account.",
      },
    },
    sources: [{ label: "My Tax Digital (tested 16 December 2026)", url: "https://mytaxdigital.co.uk/" }],
  },
  "pandle": {
    kind: "tested",
    date: "3 December 2026",
    short: "Dec 2026",
    howFar: "We signed up for the free plan, ran the setup wizard and recorded a test income. MTD needs a National Insurance number to unlock, so we stopped there.",
    foundInTesting: [
      "MTD is not in the main menus, and it needs your National Insurance number before you see any quarterly update screen.",
      "No property list or landlord categories inside the app, despite the landlord marketing.",
      "A long product tour can get in the way of the first transaction.",
    ],
    sole: {
      marks: { filing: 5, ease: 3, records: 5, value: 5, fit: 3, support: 4, transparency: 5 },
      reasons: {
        filing: `HMRC lists it for quarterly updates and the tax return. ${notConnected}`,
        ease: "Easy sign-up with no card and a short setup wizard, but MTD is hidden and a 37-step tour blocked the transaction form.",
        records: "Bank imports on the free plan, and a test income showed on the profit and loss straight away.",
        value: "The free plan is genuinely usable. Pro is £5 + VAT a month.",
        fit: "Solid general bookkeeping for a simple sole trader.",
        support: "Live chat with bookkeepers is published. We did not contact support.",
        transparency: "Clear prices with VAT stated, and free and Pro features clearly marked.",
      },
    },
    landlord: {
      marks: { filing: 5, ease: 3, records: 5, value: 5, fit: 2, support: 4, transparency: 5 },
      reasons: {
        filing: `HMRC lists it for quarterly updates and the tax return. ${notConnected}`,
        ease: "Easy sign-up with no card and a short setup wizard, but MTD is hidden and a 37-step tour blocked the transaction form.",
        records: "Bank imports on the free plan, and a test income showed on the profit and loss straight away.",
        value: "The free plan is genuinely usable. Pro is £5 + VAT a month.",
        fit: "No property list and no landlord categories inside the app, just general sales and rent.",
        support: "Live chat with bookkeepers is published. We did not contact support.",
        transparency: "Clear prices with VAT stated, and free and Pro features clearly marked.",
      },
    },
    sources: [{ label: "Pandle (tested 3 December 2026)", url: "https://www.pandle.com/" }],
  },
  "zoho-books": {
    kind: "tested",
    date: "3 December 2026",
    short: "Dec 2026",
    howFar: "We signed up and reached the dashboard. Our test account then hit a \"contact support\" error, so we stopped.",
    foundInTesting: [
      "Sign-up defaults to the US, ticks the marketing box for you and needs a real mobile number.",
      "Bank feeds start on paid plans, from £10 a month billed yearly.",
      "It feels like a general small-business app, with nothing aimed at landlords up front.",
    ],
    sole: {
      marks: { filing: 5, ease: 2, records: 5, value: 5, fit: 3, support: 4, transparency: 4 },
      reasons: {
        filing: `HMRC lists it, and the free plan claims quarterly updates and the tax return. ${notConnected}`,
        ease: "The hardest sign-up we tried, ending in a support error, though the dashboard does put MTD up front.",
        records: "Bank feeds and receipt scanning, on paid plans.",
        value: "A £0 plan that files. Paid plans start at £10 + VAT a month billed yearly.",
        fit: "A general small-business app with MTD added: items, projects and time tracking come first.",
        support: "UK phone and email support are published. We did not contact support.",
        transparency: "Paid plans are clearly priced.",
      },
    },
    landlord: {
      marks: { filing: 5, ease: 2, records: 5, value: 5, fit: 2, support: 4, transparency: 4 },
      reasons: {
        filing: `HMRC lists it, and the free plan claims quarterly updates and the tax return. ${notConnected}`,
        ease: "The hardest sign-up we tried, ending in a support error, though the dashboard does put MTD up front.",
        records: "Bank feeds and receipt scanning, on paid plans.",
        value: "A £0 plan that files. Paid plans start at £10 + VAT a month billed yearly.",
        fit: "It claims UK and foreign property, but nothing landlord-specific shows up in the app.",
        support: "UK phone and email support are published. We did not contact support.",
        transparency: "Paid plans are clearly priced.",
      },
    },
    sources: [{ label: "Zoho Books UK (tested 3 December 2026)", url: "https://www.zoho.com/uk/books/" }],
  },
  "clear-books": {
    kind: "tested",
    date: "22 December 2026",
    short: "Dec 2026",
    howFar: "On 3 December 2026 we signed up for the free property plan, added a test property and recorded test rent. On 22 December 2026 we signed up for the free sole trader plan, recorded a test income and expense, and opened the reports, MTD and export screens. MTD needs a National Insurance number and HMRC permission, so we stopped there both times.",
    foundInTesting: [
      "MTD stops at a setup screen until you enter your National Insurance number and authorise HMRC.",
      "Money, contacts, bill uploads and the in-app assistant need the £5 + VAT plan, and an upgrade banner stays on screen.",
      "On the property plan, recording income means creating a contact first. On the sole trader plan you add the contact in the same row.",
      "The free sole trader plan is manual entry only. CSV import, invoices, the bills inbox and bank feeds are locked until you pay £5 + VAT a month.",
      "The profit and loss opens on 1 April to 31 March, not the 6 April tax year. You can change the dates.",
    ],
    sole: {
      marks: { filing: 5, ease: 4, records: 4, value: 5, fit: 4, support: 4, transparency: 5 },
      reasons: {
        filing: `HMRC lists it for quarterly updates and the tax return, on the free plan too, including PAYE, interest, dividends and pensions. ${notConnected}`,
        ease: "A three-step checklist and one simple row for each entry, and you can use it before connecting to HMRC. Our first expense only saved once we clicked the account code in the list, and upgrade prompts stay on screen.",
        records: "Income and expenses showed on the profit and loss at once. The free plan is manual entry only; bank feeds and receipt uploads need the £5 + VAT plan.",
        value: "A £0 plan that files. The paid plan is £5 + VAT a month.",
        fit: "Covers everyday income and expenses, with an optional tax estimate and a free CIS report. Invoices need the paid plan.",
        support: "Help articles on the free plan, with email support on paid plans. We did not contact support.",
        transparency: "Prices say they exclude VAT, locked features are clearly marked, and the export screen is open on the free plan.",
      },
    },
    landlord: {
      marks: { filing: 5, ease: 3, records: 4, value: 5, fit: 4, support: 4, transparency: 4 },
      reasons: {
        filing: `HMRC lists it for quarterly updates and the tax return. ${notConnected}`,
        ease: "Straightforward sign-up and a clear setup checklist, but MTD is locked until you connect, income needs a contact first, and a £ sign came out garbled.",
        records: "Test rent showed on the dashboard and profit and loss at once, and there's a bills inbox. Bank feeds and uploads need the £5 plan.",
        value: "A £0 property plan that files. The paid plan is £5 + VAT a month.",
        fit: "Properties come first. The reports list is full of accountant terms such as trial balance and CIS.",
        support: "Email and phone on paid plans; the in-app assistant is paid only. We did not contact support.",
        transparency: "Free and paid features are clearly marked in the app.",
      },
    },
    sources: [
      { label: "Clear Books (property plan tested 3 December 2026, sole trader plan tested 22 December 2026)", url: "https://www.clearbooks.co.uk/" },
      { label: "Clear Books pricing (checked 22 December 2026)", url: "https://www.clearbooks.co.uk/pricing/" },
    ],
  },
  "quickfile": {
    kind: "checked",
    date: "4 December 2026",
    short: "Dec 2026",
    howFar: "We went through the website, pricing and help pages and started sign-up, but did not use the app.",
    foundInTesting: [
      "MTD filing needs the Power User plan, £60 + VAT a year (£72), even on a small free account. It doesn't renew automatically.",
      "The landlord page says it's free for small to medium portfolios, which is easy to misread.",
      "Sign-up defaults to Limited Company and you can't change the business type later.",
    ],
    sole: {
      marks: { filing: 5, ease: 3, records: 4, value: 3, fit: 5, support: 3, transparency: 3 },
      reasons: {
        filing: `On HMRC's list for quarterly updates and the tax return. ${notConnected}`,
        ease: "One short sign-up page with no card, but it asks for a company number and you can't change the business type later. We did not use the app.",
        records: "Bank feeds and a receipt capture app are published. Not tried.",
        value: "Bookkeeping is free under 1,000 entries a year, but MTD filing needs Power User at £60 + VAT a year.",
        fit: "An MTD page with thresholds and a join-date checker.",
        support: "A contact form, forum and knowledge base. No phone or chat.",
        transparency: "The pricing page doesn't make clear that MTD needs Power User, and VAT is shown differently on different pages.",
      },
    },
    landlord: {
      marks: { filing: 5, ease: 3, records: 4, value: 3, fit: 5, support: 3, transparency: 3 },
      reasons: {
        filing: `On HMRC's list for quarterly updates and the tax return. ${notConnected}`,
        ease: "One short sign-up page with no card, and the landlord link picks the right business type, but you can't change it later. We did not use the app.",
        records: "Bank feeds and a receipt capture app are published. Not tried.",
        value: "Bookkeeping is free under 1,000 entries a year, but MTD filing needs Power User at £60 + VAT a year.",
        fit: "Per-property profit and loss, joint ownership, and UK and foreign property are published.",
        support: "A contact form, forum and knowledge base. No phone or chat.",
        transparency: "\"Free for small to medium portfolios\" sits next to MTD filing, which needs a paid plan, and VAT is shown differently on different pages.",
      },
    },
    sources: [
      { label: "QuickFile pricing (checked 4 December 2026)", url: "https://www.quickfile.co.uk/home/pricing" },
      { label: "QuickFile MTD for Income Tax step-by-step guide (checked 4 December 2026)", url: "https://support.quickfile.co.uk/t/mtd-for-income-tax-in-quickfile-step-by-step-guide/66541" },
      { label: "QuickFile landlord software (checked 4 December 2026)", url: "https://www.quickfile.co.uk/landlord-accounting-software" },
    ],
  },
  "hammock": {
    kind: "tested",
    detail: "five months of real use, including quarterly filing to HMRC",
    date: "22 December 2026",
    short: "Dec 2026",
    howFar: "We have used Hammock for five months to run three rental properties, with the income and expenses typed in by hand. Our quarterly filing to HMRC went through. We did not link a bank, contact support or file a year-end return.",
    foundInTesting: [
      "The Obligations screen under Tax shows each quarter's due date and whether it has been filed. The main MTD screen only shows the HMRC connection, so look under Tax instead.",
      "You can't save a rent payment until you have set up the tenant.",
      "If you say a letting agent manages the property, it insists on a fee percentage.",
      "Rent that arrives in irregular lumps is awkward to record.",
      "No free plan, only a 30-day trial. A separate trial we opened in early December 2026 didn't ask for a card, but the pricing page doesn't say that or what happens when it ends.",
    ],
    landlord: {
      marks: { filing: 5, ease: 4, records: 5, value: 3, fit: 5, support: 4, transparency: 3 },
      reasons: {
        filing: "HMRC lists it for quarterly updates and the tax return, and our own quarterly filing went through. We have not filed a year-end return with it.",
        ease: "Clear menus, and it held up over five months of real use. It loses a mark for small annoyances: no rent without a tenant set up, a compulsory letting-agent fee percentage, and awkward handling of irregular rent.",
        records: "Bank feeds, file import, receipts and mileage, marked from what Hammock publishes. We only typed entries in by hand.",
        value: "No free plan. Basic is £8 + VAT a month for 1 to 3 properties.",
        fit: "Built for landlords, and it handled all three of our properties. It tracks occupancy, arrears and rent, and produces a tax statement. Hammock says it handles joint ownership too.",
        support: "A well-organised help centre, plus weekday live chat and email. We did not contact support, so how well it answers is untested.",
        transparency: "Prices are published but shown without VAT. The terms say you can stop at any time by contacting them, but we found no refund terms, no steps for cancelling and nothing on taking your data with you.",
      },
    },
    sources: [
      { label: "Hammock pricing (checked 15 December 2026)", url: "https://www.usehammock.com/pricing/" },
      { label: "Hammock terms and conditions (copy dated 1 December 2026)", url: "https://www.usehammock.com/legal/terms-and-conditions/" },
      { label: "Hammock help: jointly owned properties (checked 22 December 2026)", url: "https://help.usehammock.com/jointly-owned-properties-for-making-tax-digital" },
    ],
  },
  "landlord-studio": {
    kind: "tested",
    date: "4 December 2026",
    short: "Dec 2026",
    howFar: "We signed up for the 14-day Pro trial and looked through the sidebar, reports, integrations and settings. We did not open the organisation menu.",
    foundInTesting: [
      "We couldn't find MTD, HMRC or any UK tax page inside the app.",
      "The app feels American: a Schedule E report and a January to December cashflow year.",
      "The free plan charges £5 per submission, has a 10-document limit and no bank feeds.",
    ],
    landlord: {
      marks: { filing: 5, ease: 2, records: 5, value: 3, fit: 3, support: 4, transparency: 4 },
      reasons: {
        filing: `HMRC lists it for quarterly updates and the tax return, as checked on 26 December 2026. It was quarterly updates only when we tested the app. ${notConnected}`,
        ease: "Easy sign-up with no card and tidy menus, but we couldn't find MTD anywhere in the app.",
        records: "Bank feeds and receipt scanning on Pro, and a rent ledger in the app.",
        value: "Free to start, but £5 per submission and no bank feeds. Pro is £12 + VAT a month billed yearly.",
        fit: "A proper landlord toolkit, but built around US tax rather than the UK tax year.",
        support: "Email and UK phone are published. We did not contact support.",
        transparency: "The Pro price differs between pages, and a \"get started for free\" button sits on a plan with no trial.",
      },
    },
    sources: [
      { label: "Landlord Studio UK (tested 4 December 2026)", url: "https://www.landlordstudio.com/uk/" },
      { label: "HMRC software finder: Landlord Studio (checked 26 December 2026)", url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3336" },
    ],
  },
  "landlord-vision": {
    kind: "checked",
    date: "18 December 2026",
    short: "Dec 2026",
    howFar: "We went through the website, pricing and terms, and started the free trial sign-up. It went straight to a card checkout, so we did not use the app.",
    foundInTesting: [
      "\"Try for free\" goes to a card checkout. We were asked for £115.03, taken automatically when the 14-day trial ends.",
      "Starter is £7.99 + VAT a month billed yearly (£8.79 monthly) for two years on a 60% offer, then £19.97 or £21.97 + VAT a month.",
      "To cancel or change billing you must tell them in writing five clear working days before a payment. Annual plans get no refund for unused months, but new subscriptions have a 60-day money-back guarantee.",
      "Few landlord reviews yet describe sending real quarterly updates with it.",
    ],
    landlord: {
      marks: { filing: 5, ease: 2, records: 3, value: 2, fit: 5, support: 5, transparency: 3 },
      reasons: {
        filing: `HMRC lists it for quarterly updates and the tax return, and every plan includes MTD. Few user reviews yet describe real quarterly submissions. ${notConnected}`,
        ease: "The trial needs a card before you see the app. Even happy reviewers mention a learning curve. We did not use the app.",
        records: "Open Banking bank feeds and receipt scanning are published, but reviewers call bank reconciliation clunky, and the new phone app has a weak start. Not tried.",
        value: "£7.99 + VAT a month billed yearly for two years on the offer, then £19.97 + VAT. Reviewers' main complaint is price rises over the years.",
        fit: "Full property management: compliance, keys, work orders, mortgages, documents and mail merge. HMOs room by room, and private and limited company lets side by side.",
        support: "Free onboarding call and unlimited UK phone and email support on every plan. Reviewers praise fast, patient help from named staff. We did not contact support.",
        transparency: "Prices, plan limits and cancel terms are published, but \"try for free\" does not say a card is needed, and the offer price hides what you pay after two years.",
      },
    },
    sources: [
      { label: "Landlord Vision pricing (checked 18 December 2026)", url: "https://www.landlordvision.co.uk/landlord-software-pricing.html" },
      { label: "Landlord Vision terms and conditions (checked 18 December 2026)", url: "https://www.landlordvision.co.uk/terms-and-conditions.html" },
    ],
    reviews: {
      checked: "18 December 2026",
      summary: "Trustpilot 4.7 from 372 reviews (26 in the last 12 months). Capterra 4.6 out of 5. G2 5.0 from 2 reviews. The iPhone app, launched in June 2026, had 1.0 from a single rating.",
      good: [
        "Support is the main reason for the high scores: reviewers keep praising fast replies, call-backs and patient help from UK staff.",
        "It does far more than tax: certificates, compliance, insurance, keys, work orders, mortgages, documents and bank feeds.",
        "It copes with complex set-ups such as HMOs and a mix of private and limited company properties.",
      ],
      bad: [
        "Price is the most common complaint, with long-time users describing big rises over the years.",
        "Several reviewers find the accounting and bank reconciliation clunky or overcomplicated. One liked the property side but said they would use other software for MTD.",
        "The new phone app has made a poor start, called clunky and confusing in its one rating.",
      ],
      sources: [
        { label: "Trustpilot: Landlord Vision (read 18 December 2026)", url: "https://uk.trustpilot.com/review/landlordvision.co.uk" },
        { label: "Capterra: Landlord Vision (read 18 December 2026)", url: "https://www.capterra.com/p/156512/Landlord-Vision/" },
        { label: "G2: Landlord Vision (read 18 December 2026)", url: "https://www.g2.com/products/landlord-vision/reviews" },
        { label: "App Store: Landlord Vision (read 18 December 2026)", url: "https://apps.apple.com/gb/app/landlord-vision/id6760894389" },
      ],
    },
  },
  "freeagent": {
    kind: "tested",
    date: "4 December 2026",
    short: "Dec 2026",
    howFar: "We started the 30-day trial, ran the setup wizard and looked through the dashboard, property, reports and tax screens. We stopped at the HMRC connect button.",
    foundInTesting: [
      "The tax screen offers MTD or Self Assessment with little guidance on which to pick.",
      "No quarterly deadlines showed before connecting to HMRC.",
      "Built around invoices and projects, so landlords get less than sole traders.",
    ],
    sole: {
      marks: { filing: 5, ease: 4, records: 4, value: 3, fit: 4, support: 4, transparency: 5 },
      reasons: {
        filing: `HMRC lists it for quarterly updates and the tax return. ${notConnected}`,
        ease: "The setup wizard gets UK tax-year dates, cash basis and VAT right, and MTD is easy to find under Taxes. A trial banner and nudges stay on screen.",
        records: "Receipt capture and mileage, with bank feeds optional.",
        value: "We scored its own price; it's free with NatWest, RBS, Mettle or Ulster.",
        fit: "A solid small-business package with reports, a cashflow forecast and a tax timeline.",
        support: "UK phone and email support are published, 9am to 5pm Monday to Thursday and 9am to 4pm Friday. We did not contact support.",
        transparency: "Clear prices with VAT shown, published support channels, one-click Excel export, and cancel any time.",
      },
    },
    landlord: {
      marks: { filing: 5, ease: 4, records: 4, value: 3, fit: 3, support: 4, transparency: 5 },
      reasons: {
        filing: `HMRC lists it for quarterly updates and the tax return. ${notConnected}`,
        ease: "The setup wizard gets UK tax-year dates, cash basis and VAT right, and MTD is easy to find under Taxes. A trial banner and nudges stay on screen.",
        records: "Receipt capture and mileage, with bank feeds optional.",
        value: "We scored its own price; it's free with NatWest, RBS, Mettle or Ulster.",
        fit: "A property section for income and costs per property, but the dashboard is built around invoices, and we saw no joint ownership or property tax report.",
        support: "UK phone and email support are published, 9am to 5pm Monday to Thursday and 9am to 4pm Friday. We did not contact support.",
        transparency: "Clear prices with VAT shown, published support channels, one-click Excel export, and cancel any time.",
      },
    },
    sources: [
      { label: "FreeAgent (tested 4 December 2026)", url: "https://www.freeagent.com/" },
      { label: "FreeAgent contact page (checked 4 December 2026)", url: "https://www.freeagent.com/company/contact-us/" },
    ],
  },
  "coconut": {
    kind: "tested",
    date: "22 December 2026",
    short: "Dec 2026",
    howFar: "We signed up for the 14-day trial, used the web version with test income, expenses, a receipt and a property, and ran the reports. The MTD section asks for a National Insurance number, so we stopped there. We did not try the phone app.",
    foundInTesting: [
      "If you have a sole trade and a property, check where your rent goes. Our £500 test rent was categorised as \"Rental income\" but went to the sole trade by default, so it was missing from the property reports. Once we moved it to the property, the property profit and loss and the SA105 report were both right.",
      "In our test, uploading a receipt took several tries, linking it to an expense never worked, and the amount on it wasn't read for us. Some of these failures may have been our own connection, so try it with your own receipts during the trial.",
      "Sign-up needs a mobile number. The six-digit code is also in the confirmation email, where it's easy to miss. You then have to answer a welcome survey, which you can't skip.",
      "The plan that files MTD is £129.99 a year. The £99.99 Bookkeeping plan is for Self Assessment only.",
      "Bridging is £49.99 a year, but the year-end submission is another £49.99. That makes £99.98, not far off full MTD Filing.",
      "The 14-day trial needs no card, but you can't send anything to HMRC during it. Use it to check your bank connects properly before you pay for a year.",
      "Check your other income before you rely on it for the tax return: HMRC's listing shows PAYE, interest, dividends, pensions and capital gains as \"In development\".",
      "We found no cancel button in the account settings. To cancel, you fill in a form and wait for Coconut's team to process it. Fees are generally non-refundable.",
      "The pricing page says prices include VAT, but the user terms say fees exclude it.",
    ],
    sole: {
      marks: { filing: 5, ease: 2, records: 4, value: 3, fit: 4, support: 4, transparency: 3 },
      reasons: {
        filing: `HMRC lists it for quarterly updates and the tax return. Other income on the return, such as PAYE, interest, dividends and pensions, is still "In development". Bridging charges extra for the year-end submission. ${notConnected}`,
        ease: "A 14-day trial with no card, and you can look round before connecting to HMRC. But sign-up needs a mobile number, the welcome survey can't be skipped, and our first expense didn't save first time.",
        records: "Typing in income and expenses worked, with 84 categories to choose from. In our test, receipt uploads needed several tries, linking one to an expense failed, and the amount wasn't read. Bank connection and spreadsheet bridging are published but we did not try them.",
        value: "Full MTD filing is £12.99 a month or £129.99 a year. Bridging is £49.99 a year, or £99.98 with the year-end submission.",
        fit: "Built for the self-employed: a phone-first app with invoicing and CIS deductions, which also works in a browser. The profit and loss report showed our test figures correctly.",
        support: "In-app chat, email and a help centre, with an AI assistant outside support hours. We found no phone number. We did not contact support.",
        transparency: "The pricing page now says prices include VAT, but the user terms say fees exclude it. Reports download as CSV, and the help centre explains exporting transactions, invoices and receipts, though we found no single download of everything. Cancelling is by form, and fees are generally non-refundable.",
      },
    },
    landlord: {
      marks: { filing: 5, ease: 2, records: 4, value: 3, fit: 3, support: 4, transparency: 3 },
      reasons: {
        filing: `HMRC lists it for quarterly updates and the tax return. Other income on the return, such as PAYE, interest, dividends and pensions, is still "In development". Bridging charges extra for the year-end submission. ${notConnected}`,
        ease: "A 14-day trial with no card, and you can look round before connecting to HMRC. But sign-up needs a mobile number, the welcome survey can't be skipped, and our first expense didn't save first time.",
        records: "Typing in income and expenses worked, with 84 categories to choose from. In our test, receipt uploads needed several tries, linking one to an expense failed, and the amount wasn't read. Bank connection and spreadsheet bridging are published but we did not try them.",
        value: "Full MTD filing is £12.99 a month or £129.99 a year. Bridging is £49.99 a year, or £99.98 with the year-end submission.",
        fit: "A landlord page covers rent, several properties, repairs, agent fees and mortgage interest, and each property gets its own income stream and reports, with your ownership share. The 84 categories include 18 for property expenses, with mortgage interest. But rent went to the sole trade by default in our test, and landlords still come second to the self-employed.",
        support: "In-app chat, email and a help centre, with an AI assistant outside support hours. We found no phone number. We did not contact support.",
        transparency: "The pricing page now says prices include VAT, but the user terms say fees exclude it. Reports download as CSV, and the help centre explains exporting transactions, invoices and receipts, though we found no single download of everything. Cancelling is by form, and fees are generally non-refundable.",
      },
    },
    sources: [
      { label: "Coconut web app (tested 22 December 2026)", url: "https://www.getcoconut.com/" },
      { label: "Coconut pricing (checked 22 December 2026)", url: "https://www.getcoconut.com/pricing" },
      { label: "HMRC software finder: Coconut (checked 22 December 2026)", url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3150" },
      { label: "Coconut for landlords (checked 22 December 2026)", url: "https://www.getcoconut.com/mtd-software/landlords" },
      { label: "Coconut user terms (checked 22 December 2026)", url: "https://www.getcoconut.com/legal/terms" },
      { label: "Coconut: cancel my subscription (checked 22 December 2026)", url: "https://help.getcoconut.com/en/articles/6550863-cancel-my-subscription" },
      { label: "Coconut: exporting your data (checked 22 December 2026)", url: "https://help.getcoconut.com/en/articles/7034864-exporting-your-data" },
      { label: "Coconut support (checked 22 December 2026)", url: "https://www.getcoconut.com/features/tax-help-support" },
    ],
    reviews: {
      checked: "22 December 2026",
      summary: "App Store 4.7 from 3,020 ratings. Google Play 4.3 from 1.11k reviews. Trustpilot 4.0 from 809 reviews.",
      good: [
        "Ratings are good on both phone app stores, and decent on Trustpilot.",
      ],
      bad: [
        "Cancelling is the biggest complaint. Several Trustpilot reviewers in October and November 2026 said they couldn't cancel. Coconut told one of them it had found a bug in the cancellation process and was fixing it.",
        "Reviewers in November 2026 said bank connections did not refresh and transactions were missing.",
        "Recent reviewers describe slow replies from support and being stuck with an AI bot.",
        "A couple of reviewers on the free Zempler deal say they were charged anyway.",
      ],
      sources: [
        { label: "Trustpilot: Coconut (read 22 December 2026)", url: "https://uk.trustpilot.com/review/getcoconut.com" },
        { label: "App Store: Coconut (read 22 December 2026)", url: "https://apps.apple.com/gb/app/coconut-tax-for-self-employed/id1318768066" },
        { label: "Google Play: Coconut (read 22 December 2026)", url: "https://play.google.com/store/apps/details?id=com.getcoconut.coconut&hl=en_GB" },
      ],
    },
  },
  "xero": {
    kind: "checked",
    date: "4 December 2026",
    short: "Dec 2026",
    howFar: "We went through the website, pricing and Xero Central help pages. The trial sign-up page didn't load, so we did not use the app.",
    foundInTesting: [
      "The Simple plan only shows when you switch the pricing page to non-VAT registered.",
      "Cancelling a paid plan has a month's notice you still pay for, and your data is deleted after a while, so export it first.",
    ],
    sole: {
      marks: { filing: 5, ease: 3, records: 4, value: 3, fit: 4, support: 4, transparency: 4 },
      reasons: {
        filing: `Quarterly updates and the final declaration on the Simple plan. ${notConnected}`,
        ease: "The trial sign-up page didn't load. Xero's help shows MTD under Tax, but you can't use it until you connect to HMRC.",
        records: "Bank feeds and Hubdoc capture are published. Not tried.",
        value: "Simple is £7 + VAT a month.",
        fit: "Xero says Simple is built for sole traders and landlords.",
        support: "24/7 online support and Xero Central. We did not contact support.",
        transparency: "Export and cancel steps are in its help pages, but the Simple plan is hidden on the default pricing view.",
      },
    },
    landlord: {
      marks: { filing: 5, ease: 3, records: 4, value: 3, fit: 4, support: 4, transparency: 4 },
      reasons: {
        filing: `Quarterly updates and the final declaration on the Simple plan. ${notConnected}`,
        ease: "The trial sign-up page didn't load. Xero's help shows MTD under Tax, but you can't use it until you connect to HMRC.",
        records: "Bank feeds and Hubdoc capture are published. Not tried.",
        value: "Simple is £7 + VAT a month.",
        fit: "A landlord page covers property tracking, joint ownership splits and rent collection, though it doesn't say which of these are on Simple.",
        support: "24/7 online support and Xero Central. We did not contact support.",
        transparency: "Export and cancel steps are in its help pages, but the Simple plan is hidden on the default pricing view.",
      },
    },
    sources: [
      { label: "Xero pricing (checked 4 December 2026)", url: "https://www.xero.com/uk/pricing/" },
      { label: "Xero landlords (checked 4 December 2026)", url: "https://www.xero.com/uk/small-businesses/landlords/" },
      { label: "Xero Central: cancel a subscription (checked 4 December 2026)", url: "https://central.xero.com/0/article/Cancel-a-subscription" },
    ],
  },
  "quickbooks": {
    kind: "checked",
    date: "4 December 2026",
    short: "Dec 2026",
    howFar: "We went through the website, pricing and help pages. The trial needs a phone number for a text code, so we did not use the app.",
    foundInTesting: [
      "Sole Trader Plus only shows when you switch the pricing page to non-VAT registered.",
      "Offers clash: 90% off for six months on most pages, a 50% yearly deal on the MTD page.",
      "No UK landlord page, and no property tracking or joint ownership that we could find.",
    ],
    sole: {
      marks: { filing: 5, ease: 3, records: 5, value: 3, fit: 4, support: 5, transparency: 4 },
      reasons: {
        filing: `Every plan sends quarterly updates and the final declaration. ${notConnected}`,
        ease: "A 30-day trial with no card, but it needs a phone number for a text code. We did not use the app.",
        records: "Bank feeds and receipt capture are published. Not tried.",
        value: "Sole Trader Plus is £10 + VAT a month after £1 a month for six months.",
        fit: "Sole Trader Plus is aimed at sole traders.",
        support: "Phone, live chat and screen sharing are published. We did not contact support.",
        transparency: "Export to Excel and a year of read-only access after cancelling are in its help, but offers clash and some pages are out of date.",
      },
    },
    landlord: {
      marks: { filing: 5, ease: 3, records: 5, value: 3, fit: 2, support: 5, transparency: 4 },
      reasons: {
        filing: `Every plan sends quarterly updates and the final declaration. ${notConnected}`,
        ease: "A 30-day trial with no card, but it needs a phone number for a text code. We did not use the app.",
        records: "Bank feeds and receipt capture are published. Not tried.",
        value: "Sole Trader Plus is £10 + VAT a month after £1 a month for six months.",
        fit: "Only \"single property landlords\" are mentioned, with no property tracking or joint ownership found.",
        support: "Phone, live chat and screen sharing are published. We did not contact support.",
        transparency: "Export to Excel and a year of read-only access after cancelling are in its help, but offers clash and some pages are out of date.",
      },
    },
    sources: [
      { label: "QuickBooks pricing (checked 4 December 2026)", url: "https://quickbooks.intuit.com/uk/pricing/" },
      { label: "QuickBooks: export data (checked 4 December 2026)", url: "https://quickbooks.intuit.com/learn-support/en-uk/help-article/list-management/export-data-reports-lists-quickbooks-online/L1xleDrLp_GB_en_GB" },
      { label: "QuickBooks: cancel a subscription (checked 4 December 2026)", url: "https://quickbooks.intuit.com/learn-support/en-uk/help-article/cancel-products-services/cancel-quickbooks-online-subscription/L0MFTXlbw_GB_en_GB" },
    ],
  },
  "sage-sole-trader": {
    kind: "tested",
    date: "22 December 2026",
    short: "Dec 2026",
    howFar: "We signed up for the free plan as a sole trader, went through setup, recorded a test income and expense, and opened the reports, income tax and settings screens. We stopped at connecting to HMRC. We did not set it up as a landlord, so that score uses the same app plus Sage's help pages.",
    foundInTesting: [
      "The free plan has a trial balance and a tax summary that follows the self-employment pages of the tax return. Profit and loss needs the £7 + VAT plan.",
      "The Sage Copilot assistant opens over the page, and most screens have a panel selling the paid plan.",
      "Each income source needs its own business in Sage. If you have a trade and a rental, one can stay on the free plan and the other needs the £7 + VAT plan.",
      "Sage uses one ownership share for all your UK property. If you own 50% of one rental and 75% of another, Sage's own help says it can't do that and points you to a specialist landlord product.",
      "You can't change the income source for a business after its first quarterly update, so pick the right one during setup.",
      "Help from a person starts on the £7 + VAT plan. The free plan has an AI assistant.",
    ],
    sole: {
      marks: { filing: 5, ease: 4, records: 5, value: 5, fit: 4, support: 4, transparency: 5 },
      reasons: {
        filing: `HMRC lists it for quarterly updates and the tax return, on the free plan too, including PAYE, interest, dividends and pensions. ${notConnected}`,
        ease: "Setup asks a few plain questions, says nothing goes to HMRC while you do it, and offers a practice record. Both test entries saved first time and the tax summary was right to the penny. Copilot and upgrade panels get in the way.",
        records: "One bank feed and spreadsheet upload on the free plan, which auto-categorises 25 transactions a month. Typing entries in was quick. Receipt scanning is on the £7 + VAT plan. We did not try the bank feed or upload.",
        value: "A £0 plan that files. The paid plan is £7 + VAT a month.",
        fit: "Built for sole traders who aren't VAT registered, with 5 invoices a month free. CIS is on the paid plan.",
        support: "Human webchat on the paid plan, an AI assistant on the free plan, and a public help site and community. We did not contact support.",
        transparency: "Prices say they exclude VAT, the free plan's limits are listed, you can export transactions and the tax summary, and the help pages show how to cancel.",
      },
    },
    landlord: {
      marks: { filing: 5, ease: 3, records: 5, value: 5, fit: 2, support: 4, transparency: 5 },
      reasons: {
        filing: `HMRC lists it for quarterly updates and the tax return, on the free plan too, for UK property only. ${notConnected}`,
        ease: "The same tidy app, but we only set it up as a sole trader, so this is our cautious mark.",
        records: "One bank feed and spreadsheet upload on the free plan, which auto-categorises 25 transactions a month. Typing entries in was quick. Receipt scanning is on the £7 + VAT plan. We did not try the bank feed or upload.",
        value: "A £0 plan that files. The paid plan is £7 + VAT a month.",
        fit: "It works out your share of jointly owned property, but only one share for everything you own. Sage says it suits landlords with straightforward needs.",
        support: "Human webchat on the paid plan, an AI assistant on the free plan, and a public help site and community. We did not contact support.",
        transparency: "Prices say they exclude VAT, the free plan's limits are listed, you can export transactions and the tax summary, and the help pages show how to cancel.",
      },
    },
    sources: [
      { label: "Sage Sole Trader (tested 22 December 2026)", url: "https://www.sage.com/en-gb/products/sage-sole-trader/" },
      { label: "Sage help: UK landlord and sole trader income (checked 22 December 2026)", url: "https://gb-kb.sage.com/portal/app/portlets/results/viewsolution.jsp?solutionid=260320114445347" },
      { label: "Sage help: export reports (checked 22 December 2026)", url: "https://gb-kb.sage.com/portal/app/portlets/results/viewsolution.jsp?solutionid=251016102903167" },
      { label: "Sage help: cancel your subscription (checked 22 December 2026)", url: "https://gb-kb.sage.com/portal/app/portlets/results/viewsolution.jsp?solutionid=222001000101018" },
      { label: "HMRC software finder: Sage Sole Trader & Landlord Free (checked 22 December 2026)", url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3473" },
    ],
  },
  "monzo": {
    kind: "checked",
    date: "22 December 2026",
    short: "Dec 2026",
    howFar: "We went through the website, the help pages and HMRC's listing. The tool sits inside a Monzo Business account, which we have not opened, so we did not use it.",
    foundInTesting: [
      "It is only for people who aren't VAT registered and who use cash basis accounting.",
      "Monzo says you need a separate bank account for each income source, so a trade and a rental means two accounts.",
      "Setup asks for your National Insurance number and Government Gateway login before you see your tax timeline.",
      "Your accountant can't send updates for you. You have to do that yourself as the account's admin.",
      "Check your other income before you rely on it for the tax return: HMRC's listing shows PAYE, interest, dividends, pensions and CIS as \"In development\".",
    ],
    sole: {
      marks: { filing: 5, ease: 3, records: 4, value: 5, fit: 3, support: 5, transparency: 4 },
      reasons: {
        filing: `HMRC lists it for quarterly updates and the tax return. Other income on the return, such as PAYE, interest, dividends and pensions, is still "In development". ${notConnected}`,
        ease: "We have not opened an account, so this is our cautious mark.",
        records: "Monzo transactions come in by themselves, and you can attach receipts. Money from elsewhere is typed in, unless you pay for Pro and connect your other bank. Not tried.",
        value: "£0 with the free Monzo Business account.",
        fit: "Simple or detailed HMRC categories and split transactions, but no VAT or accruals. Invoices need Pro, from £9 a month.",
        support: "24/7 in-app chat with people, plus phone and email. We did not contact support.",
        transparency: "The price is clear and you can stop using it at any time. Automatic exports need Pro, and we found no page on exporting your MTD records.",
      },
    },
    landlord: {
      marks: { filing: 5, ease: 3, records: 4, value: 5, fit: 3, support: 5, transparency: 4 },
      reasons: {
        filing: `HMRC lists it for quarterly updates and the tax return, for UK property only. Other income on the return, such as PAYE, interest, dividends and pensions, is still "In development". ${notConnected}`,
        ease: "We have not opened an account, so this is our cautious mark.",
        records: "Monzo transactions come in by themselves, and you can attach receipts. Money from elsewhere is typed in, unless you pay for Pro and connect your other bank. Not tried.",
        value: "£0 with the free Monzo Business account.",
        fit: "It has landlord tax categories. For a jointly owned property you split each transaction to your share by hand, and we found no records for each property.",
        support: "24/7 in-app chat with people, plus phone and email. We did not contact support.",
        transparency: "The price is clear and you can stop using it at any time. Automatic exports need Pro, and we found no page on exporting your MTD records.",
      },
    },
    sources: [
      { label: "Monzo MTD (checked 22 December 2026)", url: "https://monzo.com/business-banking/features/making-tax-digital" },
      { label: "Monzo help: setting up the tool (checked 22 December 2026)", url: "https://monzo.com/help/business-category-making-tax-digital/business-mtd-it-onboard-how" },
      { label: "Monzo help: several income sources (checked 22 December 2026)", url: "https://monzo.com/help/business-category-making-tax-digital/business-mtd-it-multiple-income-sources" },
      { label: "Monzo help: split ownership (checked 22 December 2026)", url: "https://monzo.com/help/business-category-making-tax-digital/business-mtd-it-landlord-split-ownership" },
      { label: "Monzo help: adding an accountant (checked 22 December 2026)", url: "https://monzo.com/help/business-category-making-tax-digital/business-mtd-it-add-accountant" },
      { label: "Monzo help: leaving the tool (checked 22 December 2026)", url: "https://monzo.com/help/business-category-making-tax-digital/business-mtd-it-leave-submission-tool" },
      { label: "Monzo auto-exports (checked 22 December 2026)", url: "https://monzo.com/business-banking/features/auto-exports" },
      { label: "HMRC software finder: Monzo (checked 22 December 2026)", url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3258" },
    ],
  },
  "taxfix": {
    kind: "checked",
    date: "22 December 2026",
    short: "Dec 2026",
    howFar: "We went through the website, the terms and HMRC's listing. We have not signed up yet, so we did not use the software.",
    foundInTesting: [
      "£4.99 a month is the plan where you file yourself. An accountant checking and sending your updates is £24.99 a month, and full bookkeeping is £39.99.",
      "Setup includes a call with an accountant.",
      "Check your other income before you rely on it for the tax return: HMRC's listing shows PAYE, interest, dividends, pensions and capital gains as \"In development\", and CIS as not included.",
      "We found no page explaining how to export your records.",
    ],
    sole: {
      marks: { filing: 5, ease: 3, records: 5, value: 4, fit: 3, support: 4, transparency: 3 },
      reasons: {
        filing: `HMRC lists it for quarterly updates and the tax return. Other income on the return, such as PAYE, interest, dividends and pensions, is still "In development". ${notConnected}`,
        ease: "We have not signed up, so this is our cautious mark.",
        records: "Bank connection, receipt scanning and spreadsheet upload are published. Not tried.",
        value: "£4.99 a month including VAT, after 3 free months.",
        fit: "Covers self-employment and invoicing, but HMRC's listing shows CIS as not included.",
        support: "A setup call, plus a phone number and email in the terms. More accountant help is on the dearer plans. We did not contact support.",
        transparency: "Prices include VAT and the terms show how to cancel, but the page gives both £4.99 and £24.99 as the starting price, and we found nothing on exporting your data.",
      },
    },
    landlord: {
      marks: { filing: 5, ease: 3, records: 5, value: 4, fit: 3, support: 4, transparency: 3 },
      reasons: {
        filing: `HMRC lists it for quarterly updates and the tax return, for UK and foreign property. Other income on the return, such as PAYE, interest, dividends and pensions, is still "In development". ${notConnected}`,
        ease: "We have not signed up, so this is our cautious mark.",
        records: "Bank connection, receipt scanning and spreadsheet upload are published. Not tried.",
        value: "£4.99 a month including VAT, after 3 free months.",
        fit: "Covers UK and foreign property, and the page talks about mortgage interest and repairs, but we found nothing on records for each property or joint ownership.",
        support: "A setup call, plus a phone number and email in the terms. More accountant help is on the dearer plans. We did not contact support.",
        transparency: "Prices include VAT and the terms show how to cancel, but the page gives both £4.99 and £24.99 as the starting price, and we found nothing on exporting your data.",
      },
    },
    sources: [
      { label: "Taxfix MTD (checked 22 December 2026)", url: "https://taxfix.com/en-uk/making-tax-digital" },
      { label: "Taxfix terms of service (checked 22 December 2026)", url: "https://taxfix.com/en-uk/terms-of-service/" },
      { label: "HMRC software finder: Taxfix (checked 22 December 2026)", url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3740" },
    ],
  },
};

export function getBadgerTest(id: string): HandsOnTest | null {
  return badgerTests[id] ?? null;
}

/** The tested scores a tool has, in the order sole traders, landlords. */
export function testedScores(id: string): { audience: TestAudience; total: number }[] {
  const test = getBadgerTest(id);
  if (!test) return [];
  const list: { audience: TestAudience; total: number }[] = [];
  if (test.sole) list.push({ audience: "sole", total: testedTotal(test.sole) });
  if (test.landlord) list.push({ audience: "landlord", total: testedTotal(test.landlord) });
  return list;
}

/**
 * The score to show for one kind of user, with how it was reached, such as
 * "Badger tested, Dec 2026". Uses the desk score where we have not tested or
 * checked the tool for them. Null when there is no score.
 */
export function scoreFor(id: string, audience: TestAudience): { total: number; how: string } | null {
  const test = getBadgerTest(id);
  const result = test?.[audience];
  if (test && result) {
    return { total: testedTotal(result), how: `${testKindLabel[test.kind]}, ${test.short}` };
  }
  const desk = getBadgerScore(id);
  return desk ? { total: badgerTotal(desk), how: `Desk score, ${scoreChecked(desk).short}` } : null;
}

export type ScoreView = "all" | "sole" | "landlord" | "both";

/**
 * The score a tool ranks on for a view of the finder. A tested score is used
 * when the tool has one for that view; with no audience chosen, the lower of
 * its tested scores counts. Otherwise the desk score is used.
 */
export function rankingScore(id: string, view: ScoreView = "all"): { tested: boolean; total: number } {
  const scores = testedScores(id);
  const forView =
    view === "sole" || view === "landlord"
      ? scores.filter((score) => score.audience === view)
      : scores;
  if (forView.length > 0) {
    return { tested: true, total: Math.min(...forView.map((score) => score.total)) };
  }
  const desk = getBadgerScore(id);
  return { tested: false, total: desk ? badgerTotal(desk) : 0 };
}
