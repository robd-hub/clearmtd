import { badgerTests, rankingScore } from "@/data/badger-tests";
import { providers } from "@/data/providers";
import { defaultFilters, filterProviders, type Filters } from "@/lib/filters";
import { badgerPicks, type PickGroup } from "@/lib/picks";

export type Faq = { question: string; answer: string };
export type RelatedLink = { href: string; title: string; description: string };
export type Section = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LaunchPage = {
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  /** One sentence that answers the page's question and makes sense on its own. Shown first, in bold. */
  verdict?: string;
  /** Opens with the answer, unless there is a verdict above it. */
  lede: string;
  sections: Section[];
  faqs: Faq[];
  related: RelatedLink[];
  crumbs: { name: string; path: string }[];
  preset?: Partial<Filters>;
  onlyIds?: string[];
  explorerTitle: string;
  explorerIntro: string;
};

export type ComparisonPage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  /** Which one to choose, in a sentence or two that make sense on their own. Shown first, in bold. */
  verdict: string;
  lede: string;
  paragraphs: string[];
  pick: { name: string; text: string }[];
  ids: [string, string];
  faqs: Faq[];
  related: RelatedLink[];
};

const home: RelatedLink = {
  href: "/",
  title: "Software finder",
  description: "Filter the full shortlist by income type, year-end filing, bank deals and price.",
};

/** Capital Gains Tax on selling a rental. Checked on GOV.UK on 2 December 2026. */
const cgtGovUk =
  "https://www.gov.uk/report-and-pay-your-capital-gains-tax/if-you-sold-a-property-in-the-uk-on-or-after-6-april-2020";
const cgtAccount = "https://www.tax.service.gov.uk/capital-gains-tax-uk-property/start";

const cgtSection: Section = {
  heading: "Selling a rental property is a separate return",
  paragraphs: [
    `If you sell a UK residential property, such as a buy-to-let, and there is Capital Gains Tax to pay, GOV.UK says you must report and pay it within 60 days of completing the sale. You may have to pay interest and a penalty if you are late. [Read HMRC’s rules on GOV.UK](${cgtGovUk}).`,
    `This is not part of Making Tax Digital. It is not a quarterly update and it is not the year-end return. You report it in HMRC’s own [Capital Gains Tax on UK property account](${cgtAccount}), so do not expect your MTD software to send it. GOV.UK says a UK resident does not need to report online if their total gains are less than the tax-free allowance. [Work out your gain](https://www.gov.uk/tax-sell-property/work-out-your-gain) first. Checked on GOV.UK on 2 December 2026.`,
  ],
};

const cgtFaq: Faq = {
  question: "Do I report Capital Gains Tax on a rental sale through MTD?",
  answer:
    "No. Selling a UK residential property with Capital Gains Tax to pay needs a separate report, and the tax paid, within 60 days of completion. You do it in HMRC’s Capital Gains Tax on UK property account, not in your MTD software. Checked on GOV.UK on 2 December 2026.",
};

/** Separate property income tax rates from April 2027. Checked on GOV.UK on 31 December 2026. */
const propertyRatesPaper =
  "https://www.gov.uk/government/publications/income-tax-changes-to-tax-rates-for-property-and-savings-income/income-tax-changes-to-tax-rates-for-property-and-savings-income";

const propertyRatesSection: Section = {
  heading: "From April 2027: higher tax rates on rental profit",
  paragraphs: [
    `This is a tax rate change, not an MTD rule. From 6 April 2027, property income gets its own Income Tax rates: 24% basic, 44% higher and 49% additional, up from 20%, 40% and 45%. The 2025 Budget set them at 22%, 42% and 47%, and the October 2026 Budget added two more points. The new figures are in a Finance Bill that is not law yet. They cover England, Wales and Northern Ireland, though the Senedd still has to agree the Welsh rates. The Scottish Government has proposed its own property rates, from 25% to 54%. [Read HMRC’s policy paper](${propertyRatesPaper}). Checked on GOV.UK on 31 December 2026.`,
    "HMRC also says your personal allowance and other reliefs will be set against other income, such as wages, pensions or trading profit, before property income. It does not change what you record or what you send in your quarterly updates. It does change how much tax you pay on your rent. [Work out the tax on your rent](/rental-income-tax-calculator) for both years.",
  ],
};

const propertyRatesFaq: Faq = {
  question: "Is tax on rental income going up in April 2027?",
  answer:
    "Yes, as announced in the October 2026 Budget. From 6 April 2027, property income in England, Wales and Northern Ireland is due to be taxed at 24%, 44% and 49%, four points above the main rates. The Scottish Government has proposed its own rates, from 25% to 54%. None of this is law yet. It is separate from MTD and does not change your quarterly updates. Checked on GOV.UK on 31 December 2026.",
};

/** Renters’ Rights Act landlord register (England). Checked on GOV.UK on 12 December 2026. */
const registerGuide =
  "https://www.gov.uk/guidance/register-your-rental-property-service-guidance-for-landlords";
const registerChecked = "Checked on GOV.UK on 12 December 2026.";

const registerSection: Section = {
  heading: "England only: the new landlord register is separate from MTD",
  paragraphs: [
    `The Renters’ Rights Act means private landlords in England must register themselves and each let property on a new government service, Register your rental property. It is run by the Ministry of Housing, Communities and Local Government, not HMRC, and it is not part of Making Tax Digital. Your MTD software will not do it for you. [Read the landlord guidance on GOV.UK](${registerGuide}). ${registerChecked}`,
    "Registration opens region by region from 15 December 2026, with three months for each region. You only have to register properties that are let, or become let, during the roll-out. You can register before your region opens.",
  ],
  bullets: [
    "West Midlands: 15 December 2026 to 14 March 2027.",
    "East of England: 15 January to 14 April 2027.",
    "East Midlands: 15 February to 14 May 2027.",
    "South East: 15 March to 14 June 2027.",
    "Yorkshire and Humberside: 15 April to 14 July 2027.",
    "North West: 15 May to 14 August 2027.",
    "North East: 15 June to 14 September 2027.",
    "London: 15 July to 14 October 2027.",
    "South West: 15 August to 14 November 2027.",
    "The fee is £65 a year for each property, with no VAT. During the roll-out it is reduced for the days before 15 November 2027. GOV.UK says the fee is tax-deductible, so record it as a property cost.",
    "Joint owners each register. One registers the property and invites the others.",
    "Not registering can mean a penalty of up to £7,000.",
  ],
};

const registerFaq: Faq = {
  question: "Is the new landlord register part of Making Tax Digital?",
  answer:
    "No. The Register your rental property service comes from the Renters’ Rights Act and applies to private landlords in England. It is run by the housing ministry, not HMRC, and opens region by region from 15 December 2026. The £65 a year fee for each property is tax-deductible. Checked on GOV.UK on 12 December 2026.",
};

/** One-page printable cheat sheet for landlords. Every fact checked on GOV.UK on 18 December 2026. */
export const landlordCheatSheetFile = "/downloads/mtdbadger-2027-landlord-mtd-cheat-sheet.pdf";

const cheatSheetSection: Section = {
  heading: "Free one-page cheat sheet",
  paragraphs: [
    `Everything a landlord needs for 2027 on one printable page: start dates by income, the quarterly deadlines, what to keep, jointly owned property and the England landlord register windows. Every fact is from GOV.UK, checked on 18 December 2026. Letting agents and bookkeepers are welcome to print it or send it to their landlords. [Download the 2027 landlord cheat sheet (PDF)](${landlordCheatSheetFile}).`,
  ],
};

/**
 * Plain-English MTD sections for sole traders and landlords. Every fact is
 * from GOV.UK, linked inline, and was checked on 9 December 2026.
 */
const govUk = {
  qualifying:
    "https://www.gov.uk/guidance/work-out-your-qualifying-income-for-making-tax-digital-for-income-tax",
  records: "https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/create-digital-records",
  quarterly: "https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/send-quarterly-updates",
  vehicles: "https://www.gov.uk/simpler-income-tax-simplified-expenses/vehicles",
  allowances: "https://www.gov.uk/guidance/tax-free-allowances-on-property-and-trading-income",
  rentalIncome:
    "https://www.gov.uk/guidance/income-tax-when-you-rent-out-a-property-working-out-your-rental-income",
  softwareReady:
    "https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/get-your-software-ready",
  costPaper:
    "https://www.gov.uk/government/publications/extension-of-making-tax-digital-for-income-tax-self-assessment-to-sole-traders-and-landlords/making-tax-digital-for-income-tax-self-assessment-for-sole-traders-and-landlords",
};

/** "Get your software ready" on GOV.UK, last updated there 18 November 2026. */
const connectChecked = "Checked on GOV.UK on 14 December 2026.";
/** HMRC policy paper, updated 2 September 2025. */
const costChecked = "Checked on GOV.UK on 14 December 2026.";

/**
 * Ongoing prices of every tool listed for both submissions, A to Z.
 * Built from the provider data so it never drifts from the cards.
 */
const costList = providers
  .filter((provider) => provider.yearEnd === "yes")
  .sort((a, b) => a.name.localeCompare(b.name, "en-GB"))
  .map((provider) => `${provider.name}: ${provider.priceLabel}.`);

/** Counts for the "best MTD software" page, from the hands-on test data. */
const testedCount = Object.values(badgerTests).filter((test) => test.kind === "tested").length;
const checkedCount = Object.values(badgerTests).filter((test) => test.kind === "checked").length;
/** How many tools the summary table at the top of /best-mtd-software shows. */
export const bestTableSize = 10;
const bestTitle = `Best MTD Software 2026/27: ${providers.length} Tools, ${testedCount} Tested`;

/** Where each Badger’s pick group has its own page. */
const pickPages: Record<PickGroup, { href: string; title: string }> = {
  landlord: { href: "/best-mtd-software-for-landlords", title: "Best for landlords" },
  sole: { href: "/best-mtd-software-for-sole-traders", title: "Best for sole traders" },
  both: { href: "/best-mtd-software-for-landlord-and-sole-trader", title: "Best for mixed income" },
  bank: { href: "/free-mtd-software-via-uk-banks", title: "Free via a UK bank" },
};

const checkedOn = "Checked on GOV.UK on 9 December 2026.";

const calculatorLink: RelatedLink = {
  href: "/take-home-pay-calculator",
  title: "Take-home pay calculator",
  description: "Income Tax and National Insurance on your profit, with 2026 to 2027 rates.",
};

const checkerLink: RelatedLink = {
  href: "/deadline-checker",
  title: "Start-date checker",
  description: "Pick your income band and see when MTD starts for you.",
};

const sendSection: Section = {
  heading: "What you send, and when",
  paragraphs: [
    `You send a quarterly update for each self-employment and property business you have. Each one covers the tax year so far and holds totals for each category, not individual receipts or invoices. [GOV.UK lists the periods](${govUk.quarterly}). ${checkedOn}`,
    "The year-end tax return is still due by 31 January after the tax year ends. You cannot submit it through software until all four quarterly updates are in. [The quarterly updates and the tax return are different submissions](/guides/mtd-quarterly-updates-vs-year-end-tax-return).",
  ],
  bullets: [
    "6 April to 5 July: due 7 August.",
    "6 April to 5 October: due 7 November.",
    "6 April to 5 January: due 7 February.",
    "6 April to 5 April: due 7 May.",
  ],
};

/** Trade and situation guides. Checked on GOV.UK on 12 December 2026. */
const tradeChecked = "Checked on GOV.UK on 12 December 2026.";
const platformsPage = "https://www.gov.uk/guidance/selling-goods-or-services-on-a-digital-platform";
const cisPage = "https://www.gov.uk/what-you-must-do-as-a-cis-subcontractor";
const submitReturn = "https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/submit-your-tax-return";

/** "What do I do now" guides. Checked on GOV.UK on 16 December 2026. */
const nowChecked = "Checked on GOV.UK on 16 December 2026.";
const mtdManual = "https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax";
const nowGovUk = {
  penalties: "https://www.gov.uk/guidance/penalties-for-making-tax-digital-for-income-tax",
  firstTime: `${mtdManual}/using-making-tax-digital-for-income-tax-for-the-first-time`,
  circumstances: `${mtdManual}/if-your-circumstances-change`,
  incomeSources: `${mtdManual}/add-or-cease-income-sources`,
  onlinePlatforms:
    "https://www.gov.uk/guidance/check-if-you-need-to-tell-hmrc-about-your-income-from-online-platforms",
};

/** Tools HMRC listed for quarterly updates only, from the provider data. */
const quarterlyOnlyNames = providers
  .filter((provider) => provider.yearEnd === "quarterly-only")
  .map((provider) => provider.name)
  .sort((a, b) => a.localeCompare(b, "en-GB"));

/** Landlord tools HMRC listed for foreign property, from the provider data. */
const foreignPropertyTools = providers
  .filter((provider) => provider.foreignProperty && provider.audiences.includes("landlord"))
  .sort((a, b) => a.name.localeCompare(b.name, "en-GB"));

const hmrcListLink: RelatedLink = {
  href: "/hmrc-recognised-mtd-software",
  title: "Every HMRC-recognised product",
  description: "All the software on HMRC’s finder, with what each one files.",
};

const missedQuarterLink: RelatedLink = {
  href: "/guides/mtd-missed-quarterly-update",
  title: "Missed a quarter?",
  description: "What to do if an update is late.",
};
const rentARoom = "https://www.gov.uk/rent-room-in-your-home/the-rent-a-room-scheme";
const fhlPaper =
  "https://www.gov.uk/government/publications/furnished-holiday-lettings-tax-regime-abolition/abolition-of-the-furnished-holiday-lettings-tax-regime";

/** Long-tail guides for the January 2027 peak. Checked on GOV.UK on 28 December 2026. */
const longTailChecked = "Checked on GOV.UK on 28 December 2026.";
const januaryGovUk = {
  deadlines: "https://www.gov.uk/self-assessment-tax-returns/deadlines",
  penalties: "https://www.gov.uk/self-assessment-tax-returns/penalties",
  letters: "https://www.gov.uk/guidance/check-if-a-letter-youve-received-from-hmrc-is-genuine",
  eligible: "https://www.gov.uk/guidance/check-if-youre-eligible-for-making-tax-digital-for-income-tax",
  signedUp:
    "https://www.gov.uk/guidance/check-what-to-do-if-hmrc-has-signed-you-up-for-making-tax-digital-for-income-tax",
  exempt:
    "https://www.gov.uk/guidance/find-out-if-you-can-get-an-exemption-from-making-tax-digital-for-income-tax",
  agents: "https://www.gov.uk/guidance/choose-agents-for-making-tax-digital-for-income-tax",
  selfEmployedRecords: "https://www.gov.uk/self-employed-records/what-records-to-keep",
  chooseSoftware: "https://www.gov.uk/guidance/choose-the-right-software-for-making-tax-digital-for-income-tax",
};
const childminderPage =
  "https://www.gov.uk/guidance/claiming-expenses-and-keeping-records-if-youre-a-childminder";
const childminderCampaign = "https://www.corampacey.org.uk/coram-pacey-responds-to-budget-2026/";

/** Tools whose own pages say they handle VAT as well, checked 28 December 2026. */
const vatToolIds = ["xero", "quickbooks", "my-tax-digital", "vitaltax", "123-sheets"];

const thresholdCalculatorLink: RelatedLink = {
  href: "/mtd-threshold-calculator",
  title: "MTD threshold calculator",
  description: "Takings plus rent, before expenses, with your start date.",
};

const hmrcLetterLink: RelatedLink = {
  href: "/guides/hmrc-mtd-letter",
  title: "Had an HMRC letter?",
  description: "Check it is real, and what to do next.",
};

const digitalRecordsLink: RelatedLink = {
  href: "/guides/mtd-digital-records",
  title: "Digital records",
  description: "What each record needs, and what you can leave out.",
};

/** Search-led guides, third batch. Checked on GOV.UK and HMRC’s finder on 31 December 2026. */
const newYearChecked = "Checked on GOV.UK on 31 December 2026.";
const finderChecked = "HMRC’s finder, read on 31 December 2026";
const newYearGovUk = {
  agentSignUp: "https://www.gov.uk/guidance/sign-up-your-client-for-making-tax-digital-for-income-tax",
  agentAuthorise:
    "https://www.gov.uk/guidance/add-your-client-authorisations-for-making-tax-digital-for-income-tax",
  agentAccount: "https://www.gov.uk/guidance/apply-for-an-agent-services-account",
  budget: "https://www.gov.uk/government/publications/budget-2026-document/budget-2026-html",
  interest: "https://www.gov.uk/guidance/bank-and-building-society-interest-returns",
  bankNotice: "https://www.gov.uk/hmrc-internal-manuals/compliance-handbook/ch23120",
  bankNoticeCopy: "https://www.gov.uk/hmrc-internal-manuals/compliance-handbook/ch23140",
  tuitionVat: "https://www.gov.uk/hmrc-internal-manuals/vat-education-manual/vatedu40200",
  training: "https://www.gov.uk/hmrc-internal-manuals/business-income-manual/bim35660",
  homeRates: "https://www.gov.uk/simpler-income-tax-simplified-expenses/working-from-home",
  finder: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/",
};
const commonsBriefing = "https://commonslibrary.parliament.uk/research-briefings/cbp-10573/";
const sage50Help =
  "https://gb-kb.sage.com/portal/app/portlets/results/viewsolution.jsp?solutionid=260320141709783";
const xeroMtdPage = "https://www.xero.com/uk/programme/making-tax-digital/";
const xeroSimplePage = "https://www.xero.com/uk/pricing-plans/simple-business/";

/**
 * Tools HMRC’s finder showed as “Ready now” for PAYE, interest, dividends,
 * state and private pensions and capital gains, 31 December 2026.
 */
const wholeReturnIds = [
  "sage-sole-trader",
  "clear-books",
  "my-tax-digital",
  "pandle",
  "quickfile",
  "vitaltax",
  "quickbooks",
  "freeagent",
];

/** Tools HMRC’s finder showed as “Ready now” for agents, 31 December 2026. */
const agentToolIds = [
  "freeagent",
  "xero",
  "quickbooks",
  "sage-sole-trader",
  "clear-books",
  "pandle",
  "quickfile",
  "zoho-books",
  "my-tax-digital",
  "vitaltax",
  "123-sheets",
  "coconut",
  "taxfix",
  "hammock",
  "landlord-studio",
  "provestor",
  "iris-kashflow",
];

/** Every tool with a free route, for /free-mtd-software. */
const freeToolIds = providers
  .filter(
    (provider) =>
      provider.sortMonthlyExVat === 0 ||
      provider.freeViaBank ||
      provider.priceLabel.startsWith("£0") ||
      provider.priceLabel.startsWith("Free"),
  )
  .map((provider) => provider.id);

/**
 * The verdict for a shortlist page: the tool at the top of that list, with
 * its score and price. Built from the data so it always matches the list.
 */
function topPickVerdict(what: string, filters: Partial<Filters>, onlyIds?: string[]) {
  const [top] = filterProviders({ ...defaultFilters, ...filters }, onlyIds);
  const score = rankingScore(top.id, filters.userType ?? "all").total;
  const files =
    top.yearEnd === "yes"
      ? "HMRC lists it for the quarterly updates and the tax return"
      : "HMRC lists it for quarterly updates only";
  return `${top.name} is our top-ranked ${what}, with a Badger Score of ${score} out of 100. ${files}. Price: ${top.priceLabel.replace(/^From/, "from")}.`;
}

export const audiencePages: LaunchPage[] = [
  {
    path: "/making-tax-digital-for-sole-traders",
    title: "Making Tax Digital for Sole Traders, Explained",
    description:
      "MTD for Income Tax in sole trader terms: what counts as qualifying income, and what to record for invoices, expenses and mileage. Checked on GOV.UK.",
    eyebrow: "Sole traders",
    h1: "Making Tax Digital for sole traders, in plain English",
    lede:
      "If you are self-employed, MTD for Income Tax changes how you keep your records and how often you send them to HMRC. It does not change what is taxable or what you can claim. Here is what it means for your invoices, expenses and mileage.",
    sections: [
      {
        heading: "Your takings count, not your profit",
        paragraphs: [
          `GOV.UK says qualifying income is your total income from self-employment and property, before expenses. For a sole trader that means your sales, takings and fees. A gardener with £34,000 of takings and £12,000 of costs has £34,000 of qualifying income, not £22,000. [Read GOV.UK’s rules](${govUk.qualifying}). ${checkedOn}`,
          "HMRC reads the figure from a tax return you have already sent. Over £50,000 on the 2024 to 2025 return meant 6 April 2026. Over £30,000 on the 2025 to 2026 return means 6 April 2027. Over £20,000 on the 2026 to 2027 return means 6 April 2028. [Check your start date](/deadline-checker).",
        ],
        bullets: [
          "Counts: turnover from every trade you run, and rent if you also let property.",
          "Does not count: wages from a job, dividends, the State Pension, private pensions, or your share of profit from a partnership.",
          "A new business that traded for only part of its first year has its income scaled up to a full year. GOV.UK’s example doubles six months of takings.",
        ],
      },
      {
        heading: "Invoices: what changes and what does not",
        paragraphs: [
          "MTD does not make you send invoices from software, and HMRC does not see them. GOV.UK says a quarterly update holds category totals and not the details of individual receipts or invoices.",
          `What has to be digital is a record of each sale: the amount, the date and the category. The date is when the money was received. Keep the invoices and bank statements as well, on paper or digitally, because they back up your tax return. [GOV.UK sets out the records](${govUk.records}).`,
        ],
        bullets: [
          "Make each record as close to the date as you can, and before you send the update for that quarter.",
          "If a platform pays you after taking its fee, record the full sale and the fee separately. GOV.UK says you must not record net income only.",
          "If you sell to the public, you can record your daily gross takings instead of each sale.",
          "You can record an estimate and correct it later.",
        ],
      },
      {
        heading: "Expenses: the same categories as now",
        paragraphs: [
          "MTD uses the same income and expense categories as Self Assessment, such as stock, travel, office costs and financial costs. What you can claim has not changed.",
          `There is a simpler option. If the turnover of a self-employment business is under £90,000, you can just mark each transaction as income or an expense. Once it reaches £90,000, you have to use the full categories. ${checkedOn}`,
        ],
        bullets: [
          "Part business, part personal: you can record the full amount and adjust the total later.",
          "Part capital, part running cost: you can record the full amount and adjust it later, or record only the running cost.",
          "Bank feeds help, but GOV.UK warns that some transactions may not appear in full, so check them before each update.",
        ],
      },
      {
        heading: "Mileage and simplified expenses",
        paragraphs: [
          `If you are sure you will use simplified expenses, GOV.UK says you do not need digital records of your actual costs for them. You make the adjustment before you finalise the year. If you are not sure, record your real costs. [See GOV.UK’s mileage rates](${govUk.vehicles}). ${checkedOn}`,
        ],
        bullets: [
          "Cars and vans, first 10,000 business miles: 55p a mile for 2026 to 2027. It was 45p before 6 April 2026.",
          "Cars and vans, after 10,000 miles: 25p a mile.",
          "Motorcycles: 24p a mile.",
          "The flat rate replaces fuel, insurance, repairs and servicing. Parking and train fares can still be claimed on top.",
          "You cannot use it for a vehicle you have already claimed capital allowances on. Once you use it for a vehicle, you keep using it for as long as that vehicle is used for the business.",
        ],
      },
      sendSection,
      {
        heading: "Common worries",
        paragraphs: [],
        bullets: [
          "“I already use spreadsheets.” You can keep them. Bridging software sends the totals from your spreadsheet to HMRC. [See the bridging tools](/mtd-bridging-software-for-spreadsheets) or [get our free quarterly spreadsheet](/quarterly-totals-template).",
          "“I am also employed.” Your wages do not count towards qualifying income and stay under PAYE. Only your self-employed takings, plus any rent, are tested. The job still goes on your year-end return. [See how HMRC counts income](/guides/mtd-combined-rental-and-self-employed-income).",
          "“I have two businesses.” The takings of both are added together for the threshold. You send a quarterly update for each business, and HMRC lets you use a different product for each, as long as one product makes each submission.",
          "“What if I miss a quarter?” Each missed deadline earns one point, and four points means a £200 penalty. Two late businesses still earn only one point per deadline. If you joined in April 2026 or join in April 2027, late quarterly updates in your first year earn no points. Send it anyway, because the tax return needs all four. [How the penalties work](/guides/mtd-penalties).",
          `“My side income is tiny.” If it was under the £1,000 trading allowance and you did not put it on your last tax return, you do not need digital records for it. If you claimed the allowance on your last return, you do. [GOV.UK on the allowance](${govUk.allowances}).`,
        ],
      },
      {
        heading: "Your next steps",
        paragraphs: [
          "Check when you start with the [start-date checker](/deadline-checker). Pick your bank below to see if it comes with MTD software. Then compare the [software listed for sole traders](/best-mtd-software-for-sole-traders), or see what you keep after tax with the [take-home pay calculator](/take-home-pay-calculator).",
        ],
      },
    ],
    faqs: [
      {
        question: "Is MTD qualifying income my profit or my turnover?",
        answer:
          "Turnover. GOV.UK says qualifying income is your total self-employment and property income before expenses. Costs reduce your tax bill, but not your qualifying income.",
      },
      {
        question: "Do I have to send invoices from MTD software?",
        answer:
          "No. You need a digital record of each sale with its amount, date and category. HMRC only receives category totals in each quarterly update, not your invoices. Keep the invoices as supporting documents.",
      },
      {
        question: "Can I still claim mileage under MTD?",
        answer:
          "Yes. If you are sure you will use simplified expenses, you do not need digital records of your actual vehicle costs. For 2026 to 2027 the rate for a car or van is 55p a mile for the first 10,000 business miles and 25p after that.",
      },
      {
        question: "Does my salary count towards the MTD threshold?",
        answer:
          "No. Employment income, dividends, pensions and a partnership profit share do not count. Only self-employment and property income before expenses is tested.",
      },
      {
        question: "Do I need a quarterly update for each business?",
        answer:
          "Yes. GOV.UK says you send updates for each self-employment and property business you have. You can use a different product for each, as long as one product makes each submission.",
      },
    ],
    related: [
      checkerLink,
      calculatorLink,
      {
        href: "/best-mtd-software-for-sole-traders",
        title: "Best software for sole traders",
        description: "The shortlist of tools listed for self-employment, with prices.",
      },
      {
        href: "/free-mtd-software-via-uk-banks",
        title: "Free software via a UK bank",
        description: "Every bank deal, with the catch spelled out.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "MTD for sole traders", path: "/making-tax-digital-for-sole-traders" },
    ],
    preset: { userType: "sole", sort: "recommended" },
    explorerTitle: "Software listed for sole traders",
    explorerIntro:
      "Only tools HMRC listed for self-employment, in the same order as the main finder.",
  },
  {
    path: "/making-tax-digital-for-landlords",
    title: "Making Tax Digital for Landlords, Explained",
    description:
      "MTD for Income Tax for landlords: what counts as qualifying income, what to record for rent and costs, joint ownership and mortgage interest, from GOV.UK.",
    eyebrow: "Landlords",
    h1: "Making Tax Digital for landlords, in plain English",
    lede:
      "If you let property, MTD for Income Tax changes how you keep your records and how often you send them to HMRC. It does not change what is taxable or what you can claim. Here is what it means for your rent, your property costs and a jointly owned let.",
    sections: [
      {
        heading: "Your rent counts, not your profit",
        paragraphs: [
          `GOV.UK says qualifying income is your total income from property and self-employment, before expenses. For a landlord that means gross rent, before the mortgage, repairs or agent fees. A landlord with £32,000 of rent and £14,000 of costs has £32,000 of qualifying income. [Read GOV.UK’s rules](${govUk.qualifying}). ${checkedOn}`,
          "HMRC reads the figure from a tax return you have already sent. Over £50,000 on the 2024 to 2025 return meant 6 April 2026. Over £30,000 on the 2025 to 2026 return means 6 April 2027. Over £20,000 on the 2026 to 2027 return means 6 April 2028. [Check your start date](/deadline-checker).",
        ],
        bullets: [
          "Rent includes payments for the use of furniture and for services such as cleaning communal areas, heating and hot water.",
          "A jointly owned let counts at your share. GOV.UK’s example is a £50,000 property owned equally, which is £25,000 each.",
          "If you were UK tax resident, foreign rental income counts as well as UK rent.",
          "If you are also self-employed, your takings are added to your rent.",
          "Does not count: wages from a job, dividends, pensions, or your share of profit from a partnership.",
        ],
      },
      {
        heading: "What you have to record",
        paragraphs: [
          `Each record needs the amount, the date and the category. The date is when the rent was received or the cost was incurred. Keep the original invoices, bank statements and agent statements too, on paper or digitally, because they back up your tax return. [GOV.UK sets out the records](${govUk.records}).`,
          `There is a simpler option. If your UK property turnover is under £90,000, you can record less detail. A residential landlord still has to mark which costs are mortgage interest and other finance costs, because tax relief on those is restricted. ${checkedOn}`,
        ],
        bullets: [
          "Income categories include rent, premiums for the grant of a lease, and reverse premiums and inducements.",
          "If your letting agent pays you rent after taking its fee, record the full rent and the fee separately. GOV.UK says you must not record net income only.",
          "Make each record as close to the date as you can, and before you send the update for that quarter. You can record an estimate and correct it later.",
        ],
      },
      {
        heading: "Property costs: what you can and cannot claim",
        paragraphs: [
          `MTD does not change what you can claim. You still deduct costs that are wholly and exclusively for letting the property. [GOV.UK lists them](${govUk.rentalIncome}). ${checkedOn}`,
        ],
        bullets: [
          "Allowable: repairs and maintenance, insurance, letting and management agent fees, accountant’s fees, ground rent and service charges, and bills you pay such as council tax, water and energy.",
          "Not allowable: improvements such as an extension or a higher-spec kitchen, and the capital part of mortgage payments.",
          "Mortgage interest on a residential let: tax relief is restricted to the basic rate, so it is not a normal expense.",
          "Replacing furniture or appliances: you can claim a like-for-like replacement. If the new item is better, you can only claim what the same item as the old one would cost.",
        ],
      },
      {
        heading: "Jointly owned property",
        paragraphs: [
          `You only need digital records of your share of the income and costs. You do not have to link your records to the other owner’s. In your quarterly updates, you can send the rent only and leave the expenses out. If you do, you add them after the year ends by resending your fourth update before the tax return. [GOV.UK explains the options](${govUk.quarterly}). [Our joint property guide](/guides/mtd-jointly-owned-property) has more.`,
        ],
      },
      sendSection,
      {
        heading: "Common worries",
        paragraphs: [],
        bullets: [
          "“I already use spreadsheets.” You can keep them. Bridging software sends the totals from your spreadsheet to HMRC. [See the bridging tools](/mtd-bridging-software-for-spreadsheets) or [get our free quarterly spreadsheet](/quarterly-totals-template).",
          "“I am also employed.” Your wages do not count towards qualifying income and stay under PAYE. Only gross rent, plus any self-employed takings, is tested. The job still goes on your year-end return. [See how HMRC counts income](/guides/mtd-combined-rental-and-self-employed-income).",
          "“I am self-employed too.” Your rent and your takings are added together for the threshold, and each business gets its own quarterly update. [Software for both incomes](/best-mtd-software-for-landlord-and-sole-trader).",
          "“What if I miss a quarter?” Each missed deadline earns one point, and four points means a £200 penalty. If you joined in April 2026 or join in April 2027, late quarterly updates in your first year earn no points. Send it anyway, because the tax return needs all four. [How the penalties work](/guides/mtd-penalties).",
          `“I only let a little.” If your gross property income was under the £1,000 property allowance and you did not put it on your last tax return, you do not need digital records for it. The allowance cannot be used for a room in your own home. [GOV.UK on the allowance](${govUk.allowances}).`,
        ],
      },
      propertyRatesSection,
      cgtSection,
      registerSection,
      cheatSheetSection,
      {
        heading: "Your next steps",
        paragraphs: [
          "Check when you start with the [start-date checker](/deadline-checker). Then compare the [software listed for landlords](/best-mtd-software-for-landlords), or the [shortlist for one to three properties](/best-mtd-software-for-small-landlords). The [take-home pay calculator](/take-home-pay-calculator) shows what you keep after tax.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is MTD qualifying income for landlords the rent or the profit?",
        answer:
          "The rent. GOV.UK says qualifying income is your total property and self-employment income before expenses. Mortgage interest, repairs and agent fees reduce your tax bill, but not your qualifying income.",
      },
      {
        question: "How does a jointly owned property count for MTD?",
        answer:
          "At your share. GOV.UK’s example is a property earning £50,000, owned equally, which gives each owner £25,000 of qualifying income. You only keep digital records of your share, and you can leave the expenses out of your quarterly updates until after the year ends.",
      },
      {
        question: "Can I still deduct mortgage interest under MTD?",
        answer:
          "MTD does not change the rules. For a residential let, tax relief on mortgage interest and other finance costs is restricted to the basic rate of Income Tax. Your records need to show which costs are finance costs.",
      },
      {
        question: "Does my letting agent’s statement count as a digital record?",
        answer:
          "Not on its own. You need a digital record of each income and expense, and GOV.UK says you must not record net income only. Record the full rent and the agent’s fee separately, and keep the statement to back them up.",
      },
      propertyRatesFaq,
      cgtFaq,
      registerFaq,
    ],
    related: [
      checkerLink,
      calculatorLink,
      {
        href: "/best-mtd-software-for-landlords",
        title: "Best software for landlords",
        description: "The shortlist of tools listed for property income, with prices.",
      },
      {
        href: "/guides/mtd-jointly-owned-property",
        title: "Jointly owned property",
        description: "Shares, records and what to send when you own with someone else.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "MTD for landlords", path: "/making-tax-digital-for-landlords" },
    ],
    preset: { userType: "landlord", sort: "recommended" },
    explorerTitle: "Software listed for landlords",
    explorerIntro:
      "Only tools HMRC listed for property income, in the same order as the main finder.",
  },
];

export function requireAudiencePage(path: string): LaunchPage {
  const page = audiencePages.find((item) => item.path === path);
  if (!page) throw new Error(`Missing audience page: ${path}`);
  return page;
}

export const segmentPages: LaunchPage[] = [
  {
    path: "/best-mtd-software",
    title: bestTitle,
    description:
      `The best MTD for Income Tax software for UK sole traders and landlords, ranked by our own Badger Score. ${testedCount} tools tested in the app, ${providers.length} compared.`,
    eyebrow: "Best MTD software",
    h1: "Best MTD software for 2026/27",
    verdict:
      `Our picks for 2026/27 are ${badgerPicks
        .map((pick) => `${pick.provider.name} ${pick.group.label} (${pick.score}/100)`)
        .join(", ")
        .replace(/, ([^,]*)$/, " and $1")}. Scores are our own Badger Scores.`,
    lede:
      `Every tool here is on HMRC’s list for Making Tax Digital for Income Tax. We rank them with our own Badger Score, and we signed up and used ${testedCount} of them ourselves. The table shows the top ${bestTableSize}. The full list, with filters, is below it.`,
    sections: [
      {
        heading: "How this list is ordered",
        paragraphs: [
          "Four things decide the order, in this order. First, whether HMRC lists the tool for the year-end tax return as well as quarterly updates. Second, whether we have tested or checked it ourselves. Third, its Badger Score out of 100. Fourth, the ongoing price, ignoring short introductory offers.",
          "“Badger tested” means we signed up and used the app ourselves, at least up to the step where it connects to HMRC. “Badger checked” means we went through the tool’s website, pricing and help pages, but not inside the app. We don’t connect to HMRC to test a tool or link a bank account, so filing coverage comes from HMRC’s software list and each provider’s own pages. The one tool we have connected is Hammock, which we have used for real for five months and filed quarterly through. [How we test](/how-we-test) has the full method, and [the Badger Score page](/badger-score) shows every mark.",
          "Affiliate links never change the order, a score or a pick. MTDbadger does not sell accounting software or accounting services.",
        ],
      },
      {
        heading: "The best pick for your situation",
        paragraphs: [
          "One pick for each kind of user, from the same rules. A tool can only be picked once.",
        ],
        bullets: badgerPicks.map(
          (pick) =>
            `${pick.group.heading}: ${pick.provider.name}, Badger Score ${pick.score}. [${pickPages[pick.group.id].title}](${pickPages[pick.group.id].href}).`,
        ),
      },
      {
        heading: "Check these before you pay",
        paragraphs: [],
        bullets: [
          "Does it file the year-end tax return? Some tools only send quarterly updates, so you would need a second product or an accountant for 31 January. [Quarterly updates vs the tax return](/guides/mtd-quarterly-updates-vs-year-end-tax-return).",
          "What is the price after the offer ends? Many tools discount the first few months. We list the ongoing price.",
          "Is VAT included? Most accounting software is priced before VAT, so check the price on the provider’s own page.",
          "Do you already bank with NatWest, RBS, Ulster Bank, Mettle, Monzo or Zempler? You may get MTD software free. [Free via a UK bank](/free-mtd-software-via-uk-banks).",
          "Want to keep your spreadsheet? Bridging software sends your figures to HMRC. [Bridging software](/mtd-bridging-software-for-spreadsheets).",
        ],
      },
      {
        heading: "This list is for Income Tax, not VAT",
        paragraphs: [
          "Making Tax Digital for VAT has been running since April 2019, and HMRC keeps a separate software list for it. A tool that sends VAT returns is not automatically listed for Income Tax. Every tool on this page was checked against HMRC’s Income Tax list.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the best MTD software in 2026?",
        answer: `It depends on your income. Our picks are ${badgerPicks
          .map((pick) => `${pick.provider.name} ${pick.group.label}`)
          .join(", ")}. Each is listed by HMRC for quarterly updates and the year-end tax return, and each has a Badger Score from our own testing or checks.`,
      },
      {
        question: "Is there free MTD software?",
        answer:
          "Yes. Several tools on this list have a £0 plan, and some are free with a business bank account. Free plans usually have limits, such as a cap on transactions, so check them. Our free MTD software page sorts them by whether they also file the year-end return.",
      },
      {
        question: "How did you test the software?",
        answer: `We signed up and used ${testedCount} tools in the app, up to the step where they connect to HMRC, and checked ${checkedCount} more from their websites and help pages. We do not connect to HMRC to test a tool or link a bank, so filing coverage comes from HMRC’s list and the provider’s own pages. The one tool we have connected is Hammock, which we have used for real for five months and filed quarterly through.`,
      },
      {
        question: "Do affiliate links change the ranking?",
        answer:
          "No. The order comes from HMRC’s listing, our testing, the Badger Score and the ongoing price. Tools with no affiliate link are ranked by exactly the same rules.",
      },
    ],
    related: [
      {
        href: "/best-mtd-software-for-landlords",
        title: "Best for landlords",
        description: "Landlord-only tools first, with foreign property and joint owners.",
      },
      {
        href: "/best-mtd-software-for-sole-traders",
        title: "Best for sole traders",
        description: "Tools listed for self-employment, with ongoing prices.",
      },
      {
        href: "/free-mtd-software",
        title: "Free MTD software",
        description: "£0 plans and bank deals, and which of them file the return.",
      },
      {
        href: "/badger-score",
        title: "Every Badger Score",
        description: "Each mark, the reason for it and the page it came from.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Best MTD software", path: "/best-mtd-software" },
    ],
    preset: { sort: "recommended" },
    explorerTitle: "The full list",
    explorerIntro:
      "Every tool on our list, in Recommended order. Choose sole trader or landlord to re-rank it for you.",
  },
  {
    path: "/best-mtd-software-for-landlords",
    title: "Best MTD Software for UK Landlords",
    description:
      "Compare HMRC-recognised MTD for Income Tax software for UK landlords. Year-end filing, foreign property, free plans and prices from provider pages.",
    eyebrow: "Landlords",
    h1: "Best MTD software for UK landlords",
    verdict:
      topPickVerdict("MTD software for landlords", { userType: "landlord", sort: "landlord" }),
    lede:
      "A landlord needs software that keeps a digital record of rent and property expenses and sends quarterly updates to HMRC. The year-end tax return is a separate submission. Some of the tools below file it. Some do not, and HMRC’s own finder is the difference that matters.",
    sections: [
      {
        heading: "What “best” means on this page",
        paragraphs: [
          "There is no single winner. A one-property landlord who will file the return with an accountant has a different shortlist from someone with overseas lets who wants the final declaration in the same login.",
          "The list starts with landlord-only tools, then software that also covers self-employment. Within each group, tools that file the year-end return come before quarterly-only tools, then tools we have tested or checked, then the higher Badger Score. [Hammock](/compare/hammock-vs-landlord-studio) is not buried for being outside an affiliate programme. Neither is FreeAgent.",
        ],
      },
      {
        heading: "Quarterly updates are not the tax return",
        paragraphs: [
          "On 26 December 2026, HMRC’s finder listed PaTMa and GetGround for quarterly updates only. Landlord Studio is newly listed for the tax return as well: it was quarterly only until mid-December. Marketing about being “ready” for the final declaration is not the same as being listed to submit it, so check the finder.",
          "If the January deadline has to leave the same product, look for the Quarterly + year-end badge: Hammock, Landlord Studio, FreeAgent’s landlord plan, Xero, QuickBooks, Landlord Vision, Sage Sole Trader, Coconut’s MTD Filing plan, and the spreadsheet bridges that say they file the return. [Read the difference](/guides/mtd-quarterly-updates-vs-year-end-tax-return).",
        ],
      },
      {
        heading: "Foreign property and joint owners",
        paragraphs: [
          "Hammock, Landlord Studio, Landlord Vision and Xero were listed for foreign property on 26 December 2026. Provestor says UK property only. PaTMa was not listed for overseas lets.",
          "Joint owners do not have to share one digital record. HMRC says you are not required to link your records to the other landlord’s. FreeAgent, Landlord Studio, Landlord Vision and PaTMa each describe a way to split or share a portfolio. Confirm the one you will actually use before you put both names on an account.",
        ],
      },
      {
        heading: "What it costs to start",
        paragraphs: [
          "PaTMa is £0 for one rental unit, then £15 a month including VAT for five units. Landlord Studio’s MTD Go plan is £0 for up to three units plus £5 + VAT per submission. Hammock is £8 + VAT a month for one to three properties, or £76.80 + VAT a year. FreeAgent’s unincorporated landlord plan is £10 + VAT a month, or £100 + VAT a year, and it is £0 with a qualifying NatWest, RBS, Ulster Bank or Mettle account.",
          "Landlord Vision’s Starter plan is £19.97 + VAT a month billed yearly, or £21.97 + VAT billed monthly. Provestor’s DIY plan is £99 a year including VAT (£69 in the first year), and £249 a year if you want an accountant to check your updates and file the return, checked on 26 December 2026.",
        ],
      },
      cgtSection,
    ],
    faqs: [
      {
        question: "What is the best MTD software for a UK landlord?",
        answer:
          "It depends on whether you need the year-end tax return in the same product. Hammock files quarterly updates and the final declaration and is listed for UK and foreign property, from £8 + VAT a month for one to three properties. Landlord Studio is now listed for both too, and its entry plan is £0 plus £5 + VAT per submission for up to three units. PaTMa is £0 for one UK unit, but on 26 December 2026 HMRC listed it for quarterly updates only.",
      },
      {
        question: "Can landlords keep using a spreadsheet?",
        answer:
          "Yes. HMRC allows digital records in spreadsheets if bridging software sends the figures. Hammock, Landlord Studio and Provestor are listed as bridging as well as record-keeping tools. Dedicated bridges such as 123 Sheets, VitalTax and flonancial are on the bridging page.",
      },
      {
        question: "Does rental profit or gross rent decide the start date?",
        answer:
          "Gross rent, before expenses, added to gross self-employment income. A landlord with £40,000 of rent and £15,000 of allowable costs still has £40,000 of qualifying property income. The April 2027 guide explains the £30,000 test.",
      },
      {
        question: "I have one buy-to-let and a job. Do I need MTD software?",
        answer:
          "Employment income does not count towards the threshold. If the only qualifying income is the rent, compare that gross rent with the thresholds. You still report the job on the year-end return. If the rent is over the threshold that applies to you, you need recognised software for the property records and quarterly updates.",
      },
      cgtFaq,
    ],
    related: [
      {
        href: "/making-tax-digital-for-landlords",
        title: "MTD for landlords, explained",
        description: "Qualifying income, records, property costs and joint ownership in plain English.",
      },
      {
        href: "/mtd-software-with-year-end-filing",
        title: "Software that files the year-end return",
        description: "The shortlist with quarterly-only tools removed.",
      },
      {
        href: "/compare/hammock-vs-landlord-studio",
        title: "Hammock vs Landlord Studio",
        description: "A flat monthly price against pay-per-submission.",
      },
      {
        href: "/guides/mtd-30000-threshold-april-2027",
        title: "The £30,000 threshold",
        description: "Who starts on 6 April 2027, and the checklist before that date.",
      },
      {
        href: "/best-mtd-software-for-small-landlords",
        title: "Landlords with 1 to 3 properties",
        description: "Free and cheap plans sized for a small portfolio.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Landlords", path: "/best-mtd-software-for-landlords" },
    ],
    preset: { userType: "landlord", sort: "landlord" },
    explorerTitle: "Landlord shortlist",
    explorerIntro:
      "Landlord-only tools are listed first. Filters still work if you also need year-end filing, a bank deal, bridging, or a price under £15 a month.",
  },
  {
    path: "/best-mtd-software-for-sole-traders",
    title: "Best MTD Software for Sole Traders & Freelancers",
    description:
      "HMRC-recognised MTD for Income Tax software for UK sole traders and freelancers, with verified prices, free plans and year-end filing.",
    eyebrow: "Sole traders",
    h1: "Best MTD software for UK sole traders and freelancers",
    verdict:
      topPickVerdict("MTD software for sole traders", { userType: "sole" }),
    lede:
      "Sole traders in MTD for Income Tax keep digital records of business income and expenses and send four quarterly updates. The final declaration is still due after the year ends. The tools below are the ones listed for self-employment, with the price you actually keep paying once an introductory discount ends.",
    sections: [
      {
        heading: "A free plan is not the same as a free bank deal",
        paragraphs: [
          "Sage Sole Trader Free is £0 without opening a new bank account. It files quarterly updates and the year-end return, and it is capped at 25 auto-categorised transactions a month, one bank account and five invoices. flonancial is a free spreadsheet bridge that says the year-end return stays free.",
          "FreeAgent is £0 only while you keep a NatWest, RBS or Ulster Bank business current account, or a Mettle account with at least one transaction a month. Otherwise the sole trader plan is £19 + VAT a month, or £190 + VAT a year. Monzo, Lloyds, Tide and Starling include tools with their own accounts. [The bank deals are collected here](/free-mtd-software-via-uk-banks).",
        ],
      },
      {
        heading: "Ongoing prices, not the introductory ones",
        paragraphs: [
          "Xero Simple is £7 + VAT a month. It is for people who are not VAT registered, and it stops at 10 invoices or quotes a month. QuickBooks Sole Trader Plus is £10 + VAT a month. Coconut’s MTD Filing plan is £12.99 a month or £129.99 a year and includes the annual submission.",
          "Large “percent off” banners are introductory. This guide sorts on the price after that period. If you are VAT registered, Xero Simple and QuickBooks Sole Trader Plus are the wrong tier: Xero Ignite is £18 + VAT a month, and QuickBooks moves you to a higher plan.",
        ],
      },
      {
        heading: "If the freelance work sits next to a rental",
        paragraphs: [
          "Qualifying income adds the two gross figures together. Software does not have to be one product. HMRC lets you use a different recognised tool for each income source, with one product per submission.",
          "FreeAgent needs a second account for the second source, and the free bank licence covers one account per NatWest Group business account. QuickBooks also says each income source needs its own account. Xero says several sources can sit in one subscription. Hammock, PaTMa, Landlord Studio and Provestor are not listed for sole traders. [Mixed income is covered separately](/best-mtd-software-for-landlord-and-sole-trader).",
        ],
      },
    ],
    faqs: [
      {
        question: "What MTD software should a sole trader use?",
        answer:
          "If you want the year-end return included and you can live with Sage’s free-plan caps, Sage Sole Trader Free is £0. Xero Simple is £7 + VAT a month for non-VAT-registered businesses. QuickBooks Sole Trader Plus is £10 + VAT a month. FreeAgent’s sole trader plan is £19 + VAT a month, or £0 with a qualifying NatWest Group or Mettle account.",
      },
      {
        question: "Is there free MTD software for freelancers?",
        answer:
          "Yes. Sage Sole Trader, Pandle, Clear Books and Zoho Books have free plans that file the tax return. QuickFile’s bookkeeping is free, but MTD filing needs its £60 + VAT a year Power User plan. flonancial says its bridging software stays free. FreeAgent, Coconut, Monzo, Lloyds, Tide and Starling can be free through a bank, with conditions that are spelled out on the free-via-bank page.",
      },
      {
        question: "Do I have to leave my spreadsheet?",
        answer:
          "No. Bridging software can send a spreadsheet to HMRC. 123 Sheets, VitalTax, Coconut’s bridging plan and flonancial are built for that. Full accounting apps such as FreeAgent, Xero, QuickBooks and Sage are not bridging tools.",
      },
      {
        question: "When is the first quarterly update due?",
        answer:
          "For a standard tax year, the first update covers 6 April to 5 July and is due by 7 August. People already mandated from April 2026 had a 7 November 2026 deadline for the second update. The next one, for 6 April 2026 to 5 January 2027, is due 7 February 2027. Each update covers the tax year so far.",
      },
    ],
    related: [
      {
        href: "/making-tax-digital-for-sole-traders",
        title: "MTD for sole traders, explained",
        description: "Qualifying income, invoices, expenses and mileage in plain English.",
      },
      {
        href: "/free-mtd-software-via-uk-banks",
        title: "Free software via a UK bank",
        description: "FreeAgent, Coconut with Zempler, Monzo, Lloyds, Tide and Starling, with the conditions.",
      },
      {
        href: "/compare/freeagent-vs-coconut",
        title: "FreeAgent vs Coconut",
        description: "Two sole-trader tools with a year-end return and a bank offer.",
      },
      home,
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Sole traders", path: "/best-mtd-software-for-sole-traders" },
    ],
    preset: { userType: "sole", sort: "recommended" },
    explorerTitle: "Sole trader shortlist",
    explorerIntro:
      "Only tools listed for self-employment. Hammock, PaTMa, Landlord Studio and Provestor are not in this list because HMRC did not list them for sole traders.",
  },
  {
    path: "/best-mtd-software-for-landlord-and-sole-trader",
    title: "Best MTD Software for Sole Trader and Landlord",
    description:
      "MTD software for people with self-employed and rental income: which tools need two accounts, which cover both in one subscription, and what they cost.",
    eyebrow: "Mixed income",
    h1: "Best MTD software when you are a landlord and a sole trader",
    verdict:
      topPickVerdict("MTD software for people with both self-employed and rental income", { userType: "both" }),
    lede:
      "HMRC adds gross rental income to gross self-employment income and tests the total. You can use more than one recognised product, but each submission has to come from one product. The expensive mistake is buying a landlord app that cannot see the trade, then discovering the final declaration still needs somewhere else to live.",
    sections: [
      {
        heading: "One subscription, or two accounts",
        paragraphs: [
          "Xero says you can report more than one income source, through to the final declaration, inside one subscription. Its help has described up to five businesses connected to one organisation. Simple is £7 + VAT a month if you are not VAT registered.",
          "FreeAgent is explicit: one account per income stream. A free NatWest Group or Mettle licence covers one of them. The landlord plan is £10 + VAT a month and the sole trader plan is £19 + VAT a month, so both, paid, is £29 + VAT before you use a second free bank account.",
          "QuickBooks also says each business income source needs its own account, set up as landlord or sole trader, with the sources reviewed together at quarter end. Sole Trader Plus is £10 + VAT a month per account. [The head-to-head is here](/compare/xero-vs-quickbooks-mtd).",
        ],
      },
      {
        heading: "Landlord apps that stop at the property",
        paragraphs: [
          "Hammock, Landlord Studio, PaTMa and Provestor were not listed for sole-trader income. They can still be the property product, with Sage, FreeAgent, Xero, QuickBooks or a bridge used for the trade. Provestor tells you to use something else for self-employment.",
          "Landlord Vision is the property tool that was listed for sole traders as well as UK and foreign property, and for the tax return. The entry price is £19.97 + VAT a month billed yearly, or £21.97 + VAT billed monthly. [See it next to Landlord Studio](/compare/landlord-vision-vs-landlord-studio).",
        ],
      },
      {
        heading: "How the threshold treats the two incomes",
        paragraphs: [
          "£25,000 of gross rent plus £27,000 of gross freelance income is £52,000 of qualifying income. On the 2024 to 2025 return, that is the April 2026 group. Employment, dividends, pensions and a partnership profit share are not in the sum. [The worked example and the exclusions are in the combined-income guide](/guides/mtd-combined-rental-and-self-employed-income).",
        ],
      },
      cgtSection,
    ],
    faqs: [
      {
        question: "Can one MTD product cover rent and a sole trader business?",
        answer:
          "Some can. Xero says several income sources can sit in one subscription. Landlord Vision is listed for both sole traders and property. FreeAgent and QuickBooks can cover both, but each says you need a separate account per income source. Hammock, PaTMa, Landlord Studio and Provestor are not listed for sole traders.",
      },
      {
        question: "Do I add profit or turnover?",
        answer:
          "Turnover. Qualifying income is gross self-employment and property income before expenses. Two modest profits can still clear £50,000 if the gross takings and gross rent do.",
      },
      {
        question: "Can I use Hammock for the rental and FreeAgent for the trade?",
        answer:
          "Yes. HMRC allows different products for different income sources, provided each submission comes from a single product. Hammock was listed for property, including the tax return for that property business. FreeAgent was listed for sole traders. You would still need a plan for any other income that belongs on the final declaration.",
      },
      {
        question: "Which mixed-income option is free?",
        answer:
          "Sage Sole Trader Free can record landlord income and self-employment, with one business on the free plan and others on the £7 + VAT plan. FreeAgent can be free for one income stream per qualifying NatWest Group or Mettle account. Coconut can be free for two years with a new Zempler account opened through Coconut.",
      },
      cgtFaq,
    ],
    related: [
      {
        href: "/guides/mtd-combined-rental-and-self-employed-income",
        title: "How HMRC adds the two incomes",
        description: "The qualifying-income sum, with the official example.",
      },
      {
        href: "/compare/xero-vs-quickbooks-mtd",
        title: "Xero vs QuickBooks",
        description: "One subscription against an account per income source.",
      },
      {
        href: "/best-mtd-software-for-landlords",
        title: "Landlord-only tools",
        description: "If the property side should stay in a property app.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Mixed income", path: "/best-mtd-software-for-landlord-and-sole-trader" },
    ],
    preset: { userType: "both", sort: "recommended" },
    explorerTitle: "Tools listed for both income types",
    explorerIntro:
      "This shortlist keeps only products HMRC listed for sole traders and for UK property. A landlord-only app can still be paired with one of these for the trade.",
  },
  {
    path: "/free-mtd-software-via-uk-banks",
    title: "Free MTD Software via UK Business Bank Accounts",
    description:
      "Free MTD software with NatWest, RBS, Ulster Bank, Mettle, Zempler, Monzo, Lloyds, Tide and Starling: the conditions, and if the tax return is included.",
    eyebrow: "Free with a bank",
    h1: "Free MTD software via UK business bank accounts",
    verdict:
      topPickVerdict("MTD software you can get free through a UK bank", { freeBank: true }),
    lede:
      "Several banks include MTD software with a business account. “Free” usually lasts only as long as the account does, and it does not always include the year-end tax return. The deals below are the ones we could read on the provider or bank pages on 26 December 2026, and the HMRC listings are from its software finder on the same day.",
    sections: [
      {
        heading: "NatWest, RBS, Ulster Bank and Mettle — FreeAgent",
        paragraphs: [
          "FreeAgent is part of NatWest Group. A business current account with NatWest, Royal Bank of Scotland or Ulster Bank includes one FreeAgent licence for as long as you keep the account. Mettle includes it if you make at least one transaction a month; miss that and a subscription is charged while you still use the software. Optional add-ons, including unlimited Smart Capture above 10 items a month, can still cost £5 + VAT a month.",
          "The free licence is the full product: quarterly updates and the final declaration, for sole traders or for an unincorporated landlord. It is one licence per business account. A person with both a trade and a rental needs two FreeAgent accounts, so one free bank account does not cover both streams. Paid prices, if you do not want the bank, are £19 + VAT a month for sole traders and £10 + VAT a month for landlords.",
        ],
      },
      {
        heading: "Zempler or Revolut Pro: Coconut for two years",
        paragraphs: [
          "New Zempler customers who apply inside Coconut, pay money in and connect the account can get Coconut free for two years. Coconut values that at up to £238.",
          "After the offer, MTD Filing is £129.99 a year, or £12.99 a month, including the annual submission. Coconut’s pricing page says its prices include VAT. This is a new-customer deal, not a permanent perk of an existing Zempler account.",
          "Coconut now has a similar deal with Revolut. If you are new to both, open a Revolut Pro account through Coconut, add money and make a £5 transaction to get Coconut free for two years. Checked on Coconut’s site on 26 December 2026.",
        ],
      },
      {
        heading: "Monzo and Lloyds",
        paragraphs: [
          "Monzo includes its MTD tools with a Monzo Business account, which has a free plan. On 26 December 2026 HMRC’s finder listed Monzo for quarterly updates and the tax return, for sole traders and UK property.",
          "Lloyds includes its MTD software free for Lloyds business customers. The account has no monthly fee for the first year, then £10 a month. HMRC’s finder listed Lloyds Bank for quarterly updates only, so plan a second product for the tax return.",
        ],
      },
      {
        heading: "Tide and Starling",
        paragraphs: [
          "Tide lists free Making Tax Digital tools on every plan, including Lite with no plan fee. HMRC’s finder lists Tide Accounting for sole traders only, and for quarterly updates only. Tide’s own page says it helps you submit the final declaration, but until HMRC lists it, plan a second product for the tax return. A review of Tide’s pages in October 2026 said the free tools exclude Construction Industry Scheme sole traders; we could not find that line on Tide’s pages in December, so ask Tide if it applies to you.",
          "Starling includes Accounting Essentials with its sole trader account and is listed for sole traders and UK property. On 26 December 2026 Starling’s page still said end-of-year declarations are coming soon, and HMRC listed it for quarterly updates only. Keep a second route for the final declaration.",
        ],
      },
      {
        heading: "Free without a bank",
        paragraphs: [
          "Sage Sole Trader Free, Pandle, Clear Books, Zoho Books, GetGround’s Basic plan, PaTMa’s one-unit plan and flonancial do not require a new current account. They are excluded by the “Free via UK bank” filter on purpose, so a bank deal is not confused with a free app. Clear that filter on the [main finder](/) if you want both.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which UK banks include free MTD software?",
        answer:
          "NatWest, Royal Bank of Scotland, Ulster Bank and Mettle include FreeAgent. Mettle requires at least one transaction a month. New Zempler customers can get Coconut free for two years if they open the account through Coconut, pay money in and connect it. Monzo, Lloyds, Tide and Starling include their own tools with a business account.",
      },
      {
        question: "Is the free FreeAgent account the full product?",
        answer:
          "FreeAgent says NatWest Group-funded accounts have the same functionality as paying customers, including MTD quarterly updates and the final declaration. Add-ons can still be charged. You get one licence per business account, so a trade plus a rental needs two accounts.",
      },
      {
        question: "Does free bank software file the tax return?",
        answer:
          "FreeAgent and Monzo do. Coconut’s MTD Filing plan, which the Zempler offer covers, includes the annual submission. On 26 December 2026 HMRC listed Lloyds, Tide and Starling for quarterly updates only, and Starling’s year-end return was still “coming soon”.",
      },
      {
        question: "What happens if I close the account?",
        answer:
          "FreeAgent stops being free when you close the NatWest, RBS or Ulster account, or when a Mettle account stops seeing a monthly transaction. Coconut’s two free years end with the offer. Budget the paid price before you move banks.",
      },
    ],
    related: [
      {
        href: "/compare/freeagent-vs-coconut",
        title: "FreeAgent vs Coconut",
        description: "The two bank-linked products that file a year-end return.",
      },
      {
        href: "/best-mtd-software-for-sole-traders",
        title: "Sole trader software",
        description: "Including free tools that do not need a new bank.",
      },
      {
        href: "/how-we-test",
        title: "How we test",
        description: "Why a free bank deal does not outrank a tool that cannot file the return.",
      },
      {
        href: "/free-mtd-software",
        title: "All free MTD software",
        description: "Free plans that need no new bank account.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Free via a bank", path: "/free-mtd-software-via-uk-banks" },
    ],
    preset: { freeBank: true, sort: "recommended" },
    explorerTitle: "Free with a UK bank account",
    explorerIntro:
      "These are bank-conditional deals only. Sage’s free plan, PaTMa’s free unit and flonancial are free without a bank and stay on the main finder.",
  },
  {
    path: "/mtd-bridging-software-for-spreadsheets",
    title: "MTD Bridging Software for Excel & Spreadsheets",
    description:
      "Keep Excel or Google Sheets and still file MTD for Income Tax. Bridging software compared on price, year-end filing and HMRC listing.",
    eyebrow: "Bridging",
    h1: "MTD bridging software for Excel and spreadsheets",
    verdict:
      topPickVerdict("MTD software that can bridge a spreadsheet", { bridging: true }),
    lede:
      "HMRC does not make you throw away a spreadsheet. If the spreadsheet is your digital record, you need bridging software to send quarterly updates, and a bridge or a second product that can submit the year-end tax return. These are the bridging tools on this shortlist, with the prices published for them.",
    sections: [
      {
        heading: "Bridges that also file the return",
        paragraphs: [
          "flonancial says quarterly updates and the year-end return stay free, and that you can upload a spreadsheet. VitalTax is an Excel add-in with the first submission free; a licence is £30 + VAT a year for one taxpayer. 123 Sheets is £19.75 + VAT for the first year, a 50% discount, and works with Excel, Google Sheets, Numbers and LibreOffice. Its renewal price was not published.",
          "My Tax Digital is also free, for quarterly updates and the year-end return. Its bridging mode imports your figures from its own templates in Excel, OpenOffice, Numbers or CSV formats, and it can keep records too (checked 26 December 2026).",
          "Coconut’s MTD Bridging plan is £49.99 a year and uses Coconut’s template. The year-end declaration is a further £49.99, and the help centre also shows it as not included, so budget £99.98 for the full year. Checked 22 December 2026.",
        ],
      },
      {
        heading: "Property software that is also a bridge",
        paragraphs: [
          "On 26 December 2026 HMRC listed Hammock, Landlord Studio and Provestor as both record-keeping and bridging software. Hammock files the final declaration and covers foreign property, from £8 + VAT a month. Landlord Studio is now listed for the tax return too, with a £0 plan that charges £5 + VAT per submission. Provestor was listed for the tax return, and its DIY plan is £99 a year including VAT.",
          "FreeAgent, Xero, QuickBooks, Sage and Landlord Vision were not listed as bridging. They replace the spreadsheet rather than connect to it.",
        ],
      },
      {
        heading: "What the spreadsheet still has to do",
        paragraphs: [
          "Bridging does not relax the digital-record rules. Income and expenses for the self-employment or property business need to be in the spreadsheet, and the bridge has to be able to read the file you actually keep. VitalTax maps cells inside Excel. 123 Sheets links its worksheet to the file. Coconut wants its template. A private workbook that none of them can read is not “MTD ready” just because a bridge exists.",
          "If you are starting a spreadsheet from scratch, our free [quarterly totals spreadsheet](/quarterly-totals-template) uses HMRC’s own categories and works out the running totals for each update. Check that your chosen bridge can read its layout before you rely on it. [Read our plain guide to keeping your spreadsheet](/guides/mtd-if-you-use-spreadsheets).",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I keep Excel for MTD for Income Tax?",
        answer:
          "Yes, if bridging software sends the figures to HMRC. You do not have to move bookkeeping into an accounting app. You do have to use a recognised bridge, and you need a recognised way to submit the year-end return.",
      },
      {
        question: "What is the cheapest MTD bridging software?",
        answer:
          "flonancial and My Tax Digital say they stay free, including the year-end return. 123 Sheets is £19.75 + VAT in the first year. VitalTax is £30 + VAT a year for one taxpayer. Coconut’s bridging plan is £49.99 a year before any year-end add-on. Confirm each price on the provider’s site.",
      },
      {
        question: "Is Hammock bridging software?",
        answer:
          "HMRC’s finder on 26 December 2026 listed Hammock for landlords as software that creates digital records and as bridging software, for quarterly updates and the tax return, including foreign property.",
      },
      {
        question: "Does bridging software file the final declaration?",
        answer:
          "Some does. flonancial, VitalTax, 123 Sheets and Landlord Studio were listed for the tax return on 26 December 2026. GetGround was listed as bridging but for quarterly updates only. Coconut’s £49.99 bridging plan may charge again for the year-end declaration. Check the product, not the category.",
      },
    ],
    related: [
      {
        href: "/mtd-software-with-year-end-filing",
        title: "Year-end filing",
        description: "Bridges and full apps that submit the final declaration.",
      },
      {
        href: "/compare/hammock-vs-landlord-studio",
        title: "Hammock vs Landlord Studio",
        description: "Two property tools that HMRC also lists as bridges.",
      },
      {
        href: "/guides/mtd-quarterly-updates-vs-year-end-tax-return",
        title: "Quarterly updates vs the tax return",
        description: "Why a bridge for the quarters may still leave January unsolved.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Bridging software", path: "/mtd-bridging-software-for-spreadsheets" },
    ],
    preset: { bridging: true, sort: "price" },
    explorerTitle: "Bridging shortlist",
    explorerIntro:
      "Sorted by the lowest published ongoing price. The year-end toggle removes bridges that HMRC has not listed for the tax return.",
  },
  {
    path: "/mtd-software-with-year-end-filing",
    title: "MTD Software That Files the Year-End Tax Return",
    description:
      "Which HMRC-recognised MTD tools file both quarterly updates and the final declaration, and which stop at quarterly updates, with prices from provider pages.",
    eyebrow: "Year-end filing",
    h1: "MTD software that files quarterly updates and the year-end return",
    verdict:
      topPickVerdict("MTD software that files the year-end tax return", { yearEnd: true }),
    lede:
      "Every recognised product can send quarterly updates. Not every product is listed for the tax return. If you want one login for both, filter for year-end filing and ignore the quarterly-only badge — even when the marketing says your records will be “ready” for January.",
    sections: [
      {
        heading: "Listed for the tax return",
        paragraphs: [
          "On 26 December 2026 HMRC’s finder listed these for quarterly updates and the tax return: My Tax Digital, FreeAgent, Hammock, Landlord Studio, Xero, QuickBooks, Sage Sole Trader, Coconut’s MTD Filing plan, Landlord Vision, Provestor, 123 Sheets, VitalTax, flonancial, Monzo, ANNA, Pandle, Clear Books, Zoho Books, QuickFile, Taxfix and IRIS KashFlow.",
          "On the same day it listed PaTMa, GetGround, Lloyds, Tide and Starling for quarterly updates only. Landlord Studio moved from that group in December 2026. Starling still said “coming soon” for the year-end declaration.",
        ],
      },
      {
        heading: "You are allowed to use two products",
        paragraphs: [
          "HMRC lets you use more than one compatible product. Only one product can make each submission. A quarterly tool plus a separate tax-return product is a valid design. It is also a second subscription and a second place where the numbers have to match. [The quarterly guide explains what each submission contains](/guides/mtd-quarterly-updates-vs-year-end-tax-return).",
        ],
      },
      {
        heading: "The final declaration is wider than the quarterly update",
        paragraphs: [
          "Quarterly updates summarise self-employment and property income and expenses. The final declaration is the tax return: those figures, plus employment, pensions, dividends, reliefs and the rest of the return. A tool can be excellent at rent and still have nothing ready for the High Income Child Benefit Charge. Where HMRC’s finder shows other income types as “in development”, this guide does not call the return done. [See which tools are ready for a job, savings and capital gains](/guides/mtd-software-for-paye-savings-and-capital-gains).",
        ],
      },
    ],
    faqs: [
      {
        question: "Which MTD software files the year-end tax return?",
        answer:
          "FreeAgent, Hammock, Xero, QuickBooks, Sage Sole Trader, Coconut MTD Filing, Landlord Vision, Provestor, 123 Sheets, VitalTax, flonancial, My Tax Digital and Landlord Studio were among those listed for the tax return as well as quarterly updates on 26 December 2026. PaTMa, GetGround, Lloyds, Tide and Starling were quarterly only.",
      },
      {
        question: "Is the final declaration the same as Self Assessment?",
        answer:
          "It replaces the Self Assessment return for people inside MTD for Income Tax. It is due by 31 January after the tax year. For people who started in April 2026, the 2026 to 2027 final declaration is due by 31 January 2028. You still file an ordinary Self Assessment return for the tax year before you join.",
      },
      {
        question: "Does Landlord Studio file the final declaration now?",
        answer:
          "Yes, according to HMRC. Its finder listed Landlord Studio for quarterly updates only on 15 December 2026, and for the tax return as well on 26 December 2026. Employment (PAYE) and capital gains were still “in development”, and private pension income was not included. Check your other income is covered before you rely on it.",
      },
      {
        question: "Does year-end filing cost more?",
        answer:
          "Not as a separate HMRC fee. Some products include it in the plan you already pay, some charge an add-on (Coconut’s bridging page lists £49.99), and some do not offer it. The cheapest tools that do include it, on the prices we could verify, are the free ones: Sage Sole Trader Free and flonancial.",
      },
    ],
    related: [
      {
        href: "/guides/mtd-quarterly-updates-vs-year-end-tax-return",
        title: "Quarterly updates vs the final declaration",
        description: "What each submission is, and the deadline calendar.",
      },
      {
        href: "/compare/hammock-vs-patma",
        title: "Hammock vs PaTMa",
        description: "A year-end property tool against a free quarterly plan.",
      },
      {
        href: "/best-mtd-software-for-landlords",
        title: "Landlord software",
        description: "The same facts, sorted landlord-first.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Year-end filing", path: "/mtd-software-with-year-end-filing" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    explorerTitle: "Tools that file the year-end return",
    explorerIntro:
      "The year-end filter is on. Quarterly-only products, and bank tools whose return we could not confirm, are hidden until you clear it.",
  },
  {
    path: "/best-mtd-software-for-small-landlords",
    title: "Best MTD Software for 1–3 Property Landlords",
    description:
      "MTD for Income Tax software for landlords with one to three UK properties: free plans, pay-per-submission options, and which tools file the tax return.",
    eyebrow: "1 to 3 properties",
    h1: "MTD software for landlords with one to three properties",
    verdict:
      topPickVerdict("MTD software under £15 a month for landlords", { userType: "landlord", under15: true, sort: "landlord" }),
    lede:
      "Most landlords who join Making Tax Digital in 2027 and 2028 have a small portfolio. With one to three lets you do not need property-management software. You need a digital record, four quarterly updates a year, and a way to file the tax return by 31 January.",
    sections: [
      {
        heading: "Do you have to join yet?",
        paragraphs: [
          "The test is gross rent before expenses, added to any self-employment income. More than £30,000 on the 2025 to 2026 return means you start on 6 April 2027. More than £20,000 on the 2026 to 2027 return means 6 April 2028. Three lets at £800 a month is £28,800 a year of gross rent: under £30,000, but over £20,000.",
          "Wages and pensions do not count towards the threshold. [Check your start date](/deadline-checker) before you pay for anything.",
        ],
      },
      {
        heading: "Free and nearly free plans",
        paragraphs: [
          "Several tools price by unit or by property, so a small portfolio often fits a free or entry plan. The question is what that plan leaves out. Usually it is the year-end tax return.",
        ],
        bullets: [
          "PaTMa: £0 for one rental unit. Accounts, which PaTMa calls its MTD-focused plan, is £9 a month with unlimited units. On 26 December 2026 HMRC showed PaTMa’s tax return as in development, not ready.",
          "Landlord Studio MTD Go: £0 a month for up to three units, then £5 + VAT per MTD submission, so four quarterly updates cost £20 + VAT a year. HMRC now lists it for the tax return as well (checked 26 December 2026). Allow another £5 + VAT if that counts as a submission.",
          "GetGround Basic: £0. HMRC listed it for quarterly updates only on 26 December 2026, and GetGround says you still file the year-end return yourself.",
          "Clear Books, Pandle, Zoho Books and Sage Sole Trader each have a £0 plan, and HMRC lists each product for quarterly updates and the tax return. QuickFile’s bookkeeping is free, but filing needs its £60 + VAT a year Power User plan. Free plans have limits. Check them on the provider’s pricing page before you rely on one.",
          "flonancial: £0 for quarterly updates and the tax return, for straightforward cases under £90,000 a year before expenses. It is a spreadsheet bridge, so your spreadsheet stays the record.",
        ],
      },
      {
        heading: "Paid plans that file both",
        paragraphs: [
          "Hammock is £8 + VAT a month for one to three properties, or £76.80 + VAT a year. Every tier lists quarterly updates and the final declaration, and it was listed for foreign property. FreeAgent’s unincorporated landlord plan is £10 + VAT a month or £100 + VAT a year, and £0 with a qualifying NatWest, RBS, Ulster Bank or Mettle account.",
          "Taxfix starts at £4.99 a month including VAT, with the first three months free, and was listed for UK and foreign property. QuickBooks Sole Trader Plus is £10 + VAT a month for a single UK property business; it does not support foreign property. [Hammock vs Landlord Studio](/compare/hammock-vs-landlord-studio) shows the trade-off between paying a little each month and paying per submission.",
        ],
      },
      {
        heading: "Joint owners and a let abroad",
        paragraphs: [
          "Joint owners do not have to share one digital record. HMRC says you are not required to link your records to the other landlord’s.",
          "If one of your lets is overseas, filter for foreign property. Hammock, Xero, Clear Books, Zoho Books, Taxfix and Landlord Vision were listed for it. Clear Books’ free foreign property plan covers one property. Landlord Studio was listed for it too on 26 December 2026. PaTMa and GetGround were not listed for overseas lets.",
        ],
      },
      cgtSection,
    ],
    faqs: [
      {
        question: "What is the cheapest MTD software for one rental property?",
        answer:
          "Several plans are £0. PaTMa is free for one unit and GetGround Basic is free, but on 26 December 2026 HMRC listed both for quarterly updates only. Landlord Studio MTD Go is £0 a month plus £5 + VAT per submission, and is listed for the tax return. Clear Books, Pandle, Zoho Books and Sage Sole Trader have £0 plans and are listed for the tax return too, and flonancial is a free bridge that files both.",
      },
      {
        question: "Do I need MTD software if I only have one buy-to-let?",
        answer:
          "Only if your qualifying income is over the threshold that applies to you. Qualifying income is gross rent plus any self-employment income, before expenses. A salary does not count. More than £30,000 on the 2025 to 2026 return means starting on 6 April 2027.",
      },
      {
        question: "Which is better for two or three properties, Hammock or Landlord Studio?",
        answer:
          "HMRC lists both for quarterly updates and the tax return. Landlord Studio MTD Go is cheaper: £20 + VAT a year for four quarterly updates, or £25 + VAT if the return counts as a fifth submission. It has no bank feeds. Hammock is £8 + VAT a month for one to three properties with bank feeds included, and it scored higher when we used both.",
      },
      {
        question: "Can I keep my rental accounts in a spreadsheet?",
        answer:
          "Yes, if bridging software sends the figures. Hammock, Landlord Studio, GetGround and flonancial were listed as bridging software. The [bridging page](/mtd-bridging-software-for-spreadsheets) has the full list.",
      },
      cgtFaq,
    ],
    related: [
      {
        href: "/compare/patma-vs-landlord-studio",
        title: "PaTMa vs Landlord Studio",
        description: "The two cheapest ways to send quarterly updates for a small portfolio.",
      },
      {
        href: "/compare/hammock-vs-landlord-studio",
        title: "Hammock vs Landlord Studio",
        description: "A flat monthly price against a pay-per-submission plan.",
      },
      {
        href: "/free-mtd-software",
        title: "Free MTD software",
        description: "Every £0 plan on the shortlist, and what each one leaves out.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Landlords", path: "/best-mtd-software-for-landlords" },
      { name: "1 to 3 properties", path: "/best-mtd-software-for-small-landlords" },
    ],
    preset: { userType: "landlord", under15: true, sort: "landlord" },
    explorerTitle: "Landlord tools from under £15 a month",
    explorerIntro:
      "Filtered to landlord tools with a plan under £15 a month on the price we publish. Landlord-only tools come first. Clear the price filter to see the dearer property software.",
  },
  {
    path: "/free-mtd-software",
    title: "Free MTD Software for Sole Traders and Landlords",
    description:
      "Every free MTD for Income Tax plan on our shortlist: free for good, free with a bank account, or free for now, and which free tools file the tax return.",
    eyebrow: "Free",
    h1: "Free MTD software for sole traders and landlords",
    verdict:
      topPickVerdict("free MTD software", {}, freeToolIds),
    lede:
      "You do not have to pay to meet Making Tax Digital for Income Tax. Several HMRC-recognised products have a £0 plan. Free comes in three kinds: free for good, free while you keep a bank account, and free for now. The catch is usually the tax return, a usage cap, or the account you must keep.",
    sections: [
      {
        heading: "Free plans that file quarterly updates and the tax return",
        paragraphs: [
          "These products have a £0 plan and HMRC lists the product for both submissions. Check what the free plan includes before you rely on it.",
        ],
        bullets: [
          "Sage Sole Trader Free: £0. Sage caps it at 25 auto-categorised transactions a month, one bank account and 5 sales invoices a month. Sage treats each income source as a separate business, and only one can sit on the free plan.",
          "Pandle: £0 with no time limit. Pandle Pro is £5 + VAT a month. Also listed as bridging software.",
          "Clear Books: free plans for sole traders, UK property and foreign property (one property). Paid plans start at £5 a month.",
          "Zoho Books Free: £0, and Zoho lists MTD for Income Tax for sole traders and landlords on it. Listed for foreign property. Add-ons are not available on the free plan.",
          "QuickFile: bookkeeping is free under 1,000 entries a year, but MTD filing needs Power User at £60 + VAT a year (checked 26 December 2026). Bank feeds are an extra £15 + VAT a year.",
          "flonancial: a free spreadsheet bridge that files quarterly updates and the tax return, for straightforward cases under £90,000 a year before expenses.",
          "My Tax Digital: £0 with no paid plan (checked 26 December 2026). You can keep records in it or bridge a spreadsheet, and it covers foreign property. There are no bank feeds yet, so you type figures in or import a CSV.",
        ],
      },
      {
        heading: "Free plans that only send quarterly updates",
        paragraphs: [
          "These cost nothing for the quarters. On 26 December 2026 HMRC did not list them for the tax return, so plan a second product or an accountant for 31 January. [Why that matters](/guides/mtd-quarterly-updates-vs-year-end-tax-return).",
        ],
        bullets: [
          "PaTMa: £0 for one rental unit. The tax return was shown as in development, not ready.",
          "GetGround Basic: £0 for UK landlords. GetGround says you still file the year-end return yourself.",
        ],
      },
      {
        heading: "Free with a business bank account",
        paragraphs: [
          "FreeAgent is £0 with a NatWest, Royal Bank of Scotland or Ulster Bank business current account, or with Mettle if you make at least one transaction a month. Monzo includes its MTD tools, listed for the tax return, with a free Monzo Business plan. New Zempler customers who open the account through Coconut can get Coconut free for two years.",
          "Lloyds, Tide and Starling also include MTD tools with a business account, but HMRC listed them for quarterly updates only on 26 December 2026. The [bank deals page](/free-mtd-software-via-uk-banks) has the conditions.",
        ],
      },
      {
        heading: "Free with no card at sign-up",
        paragraphs: [
          "When we signed up ourselves in December 2026, the free plans from Pandle, flonancial, Clear Books and Zoho Books took no card. Hammock, Landlord Studio, QuickBooks and Coconut ran free trials with no card too. [Which tools asked for a card, and which did not](/guides/free-mtd-software-no-credit-card).",
        ],
      },
      {
        heading: "Free for now",
        paragraphs: [
          "ANNA says it will file your 2026/27 MTD Self Assessment free with an ANNA account. Its page did not show the price after the offer, so check it before 2027/28. Taxfix’s first three months are free, then it is £4.99 a month including VAT. Introductory offers are not treated as the ongoing price anywhere on this site.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which free MTD software files the tax return?",
        answer:
          "On our shortlist: Sage Sole Trader Free, Pandle, Clear Books, Zoho Books, flonancial and My Tax Digital, plus FreeAgent and Monzo when you have the qualifying bank account. Each free plan has limits, so check them on the provider’s site.",
      },
      {
        question: "What is the catch with free MTD software?",
        answer:
          "Usually one of four things: a cap on transactions, units or invoices; no year-end tax return; a bank account you must keep; or an offer that ends. The cards on this page show which applies to each tool.",
      },
      {
        question: "Is there free MTD software for landlords?",
        answer:
          "Yes. PaTMa is free for one unit and GetGround Basic is free, both for quarterly updates only. Clear Books has free plans for UK property and for one foreign property. Pandle, Zoho Books, Sage Sole Trader, flonancial and My Tax Digital also cover UK property on a £0 plan.",
      },
      {
        question: "Why do free tools rank above paid ones here?",
        answer:
          "Recommended sorts by year-end filing first, then by our Badger Score, which counts value for money alongside filing, records, fit, support and transparency. Affiliate links do not change that order.",
      },
    ],
    related: [
      {
        href: "/how-many-free-mtd-tools-are-free",
        title: "How many stay free?",
        description: "All 50 tools HMRC lists as free, checked through to the tax return.",
      },
      {
        href: "/free-mtd-software-via-uk-banks",
        title: "Free via a UK bank",
        description: "The conditions behind each bank deal.",
      },
      {
        href: "/best-mtd-software-for-small-landlords",
        title: "Landlords with 1 to 3 properties",
        description: "Free and cheap plans sized for a small portfolio.",
      },
      {
        href: "/guides/free-mtd-software-no-credit-card",
        title: "No card needed",
        description: "Free plans and trials we signed up to without a card.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Free software", path: "/free-mtd-software" },
    ],
    onlyIds: freeToolIds,
    preset: { sort: "recommended" },
    explorerTitle: "Free and £0-to-start software",
    explorerIntro:
      "Products with a £0 plan, a free bank deal, or a free offer for 2026/27, in the usual Recommended order: year-end filing first, then the Badger Score.",
  },
];

export const comparisonPages: ComparisonPage[] = [
  {
    slug: "hammock-vs-landlord-studio",
    title: "Hammock vs Landlord Studio for MTD",
    description:
      "Hammock and Landlord Studio compared for UK landlord MTD: price, year-end filing, bridging and foreign property, with HMRC’s listing for each.",
    h1: "Hammock vs Landlord Studio",
    verdict:
      "Hammock is the better choice if you want bank feeds and a tool we found easier to use, from £8 + VAT a month. Landlord Studio is cheaper for up to three units, at £5 + VAT per submission. HMRC now lists both for the tax return.",
    lede:
      "Both are HMRC-recognised property tools, and both were listed as bridging software on 26 December 2026. Both cover UK and foreign property, quarterly updates and the tax return. They split on how the entry price is built and what it includes.",
    paragraphs: [
      "Hammock’s 1–3 property tier is £8 + VAT a month or £76.80 + VAT a year, and every tier lists quarterly updates and the final declaration. It was listed for UK property and foreign property. It was not listed for sole traders.",
      "Landlord Studio MTD Go is £0 for up to three units and £5 + VAT per MTD submission. Four quarterly updates cost £20 + VAT, or £25 + VAT if the final declaration is charged as a fifth. Pro, which includes submissions and bank feeds, is £12 + VAT a month on an annual plan or £15 + VAT monthly. HMRC added the tax return to its listing in December 2026. Employment (PAYE) and capital gains were still “in development” on 26 December.",
      "Choose on how you keep records, not the monthly headline. MTD Go means typing in rent and costs yourself. Hammock connects to your bank on every plan. We have filed quarterly updates with Hammock. When we tried Landlord Studio on 4 December 2026 we could not find the MTD screens in the app.",
    ],
    pick: [
      {
        name: "Choose Hammock",
        text: "You want bank feeds, a UK-first landlord tool and one flat price from £8 + VAT a month, with quarterly updates and the final declaration included.",
      },
      {
        name: "Choose Landlord Studio",
        text: "You have one to three lets, you are happy to enter figures yourself, and paying £5 + VAT per submission suits you better than a monthly fee. Do not buy it for sole-trader income.",
      },
    ],
    ids: ["hammock", "landlord-studio"],
    faqs: [
      {
        question: "Does Landlord Studio file the MTD tax return?",
        answer:
          "Yes, according to HMRC’s finder on 26 December 2026, which listed Landlord Studio for quarterly updates and the tax return. It was quarterly only on 15 December. Hammock was listed for both too.",
      },
      {
        question: "Which is cheaper, Hammock or Landlord Studio?",
        answer:
          "Landlord Studio’s MTD Go plan has no monthly fee and charges £5 + VAT per submission, so four quarters are £20 + VAT. Hammock is £8 + VAT a month (£96 + VAT a year before the annual discount, or £76.80 + VAT if you pay yearly) for one to three properties, and that price includes the final declaration.",
      },
      {
        question: "Do either of them cover a sole trader business?",
        answer:
          "No. Neither was listed for sole-trader income. Someone with both needs a second product for the trade, or a tool from the mixed-income shortlist.",
      },
      {
        question: "Can I keep a spreadsheet with either?",
        answer:
          "Both were tagged as bridging software as well as products that create digital records. Confirm the import format on the provider’s site if the spreadsheet is the record you intend to keep.",
      },
    ],
    related: [
      {
        href: "/best-mtd-software-for-landlords",
        title: "All landlord tools",
        description: "PaTMa, Landlord Vision, FreeAgent and the rest of the landlord list.",
      },
      {
        href: "/compare/hammock-vs-patma",
        title: "Hammock vs PaTMa",
        description: "The other cheap landlord comparison, with a true £0 plan.",
      },
      {
        href: "/mtd-bridging-software-for-spreadsheets",
        title: "Bridging software",
        description: "If the spreadsheet, not the property app, should stay in charge.",
      },
    ],
  },
  {
    slug: "hammock-vs-patma",
    title: "Hammock vs PaTMa for MTD",
    description:
      "Hammock vs PaTMa Property Manager for landlord MTD. Free plan limits, year-end filing, VAT-inclusive pricing and what HMRC lists each one for.",
    h1: "Hammock vs PaTMa",
    verdict:
      "PaTMa is the better choice for one UK rental, at £0. Hammock is the better choice if you want the tax return filed from the same tool, or you let property abroad.",
    lede:
      "PaTMa is the £0 option for a single UK rental. Hammock is the paid option that HMRC has actually listed for the final declaration and for foreign property. They are not substitutes.",
    paragraphs: [
      "PaTMa’s free plan covers one rental unit and includes a downloadable tax report. It does not include Open Banking. Pro is £15 a month including VAT for five units, then £1.50 including VAT per extra unit, with a 14-day trial and no minimum term. On 26 December 2026 HMRC showed the tax return as in development, not ready, and did not list sole traders, foreign property or bridging.",
      "Hammock has no free tier. One to three properties are £8 + VAT a month or £76.80 + VAT a year, with quarterly updates and the final declaration on every tier. It was listed for foreign property and as bridging software.",
      "A landlord who only needs quarterly updates for one UK flat can start on PaTMa and add a return product later. A landlord who wants one product for January, or who has a property abroad, is in Hammock’s list rather than PaTMa’s.",
    ],
    pick: [
      {
        name: "Choose PaTMa",
        text: "You have one UK rental, you want a £0 property record with quarterly updates, and you already know how the tax return will be filed.",
      },
      {
        name: "Choose Hammock",
        text: "You need the final declaration submitted from the property software, you have foreign property, or you have more than one let and would rather not assemble a second product.",
      },
    ],
    ids: ["hammock", "patma"],
    faqs: [
      {
        question: "Is PaTMa really free?",
        answer:
          "The free plan is £0 for one rental unit. Pro is £15 a month including VAT for five units. The free plan does not include Open Banking. MTD quarterly updates are the part HMRC has listed; the tax return was still marked in development on 26 December 2026.",
      },
      {
        question: "Does Hammock include VAT in the £8?",
        answer:
          "No. Hammock prices are plus VAT. £8 a month is £9.60 including VAT. The annual 1–3 property price is £76.80 plus VAT.",
      },
      {
        question: "Which one files the final declaration?",
        answer:
          "Hammock. HMRC listed Hammock for the tax return. PaTMa’s return was in development, not ready, on HMRC’s finder on 26 December 2026.",
      },
      {
        question: "Can either tool record a sole trader business?",
        answer:
          "Neither was listed for sole-trader income. Use a second recognised product for the trade, or switch to a tool on the mixed-income page.",
      },
    ],
    related: [
      {
        href: "/compare/hammock-vs-landlord-studio",
        title: "Hammock vs Landlord Studio",
        description: "The other Hammock comparison, against a per-submission price.",
      },
      {
        href: "/mtd-software-with-year-end-filing",
        title: "Year-end filing",
        description: "Every tool on this site that submits the final declaration.",
      },
      {
        href: "/best-mtd-software-for-landlords",
        title: "Best for landlords",
        description: "The wider landlord shortlist, sorted landlord-first.",
      },
    ],
  },
  {
    slug: "freeagent-vs-coconut",
    title: "FreeAgent vs Coconut for MTD",
    description:
      "FreeAgent and Coconut compared for MTD for Income Tax: sole trader and landlord pricing, NatWest and Zempler free deals, and year-end filing.",
    h1: "FreeAgent vs Coconut",
    verdict:
      "FreeAgent is the better choice if you bank with NatWest, RBS, Ulster Bank or Mettle, because it is free. Otherwise Coconut is cheaper for sole traders, at £129.99 a year including VAT against £190 + VAT.",
    lede:
      "Both cover sole traders and UK property, and both can file the year-end submission on their main MTD plan. FreeAgent is the permanent bank perk. Coconut is the simpler app with a two-year Zempler offer and a spreadsheet bridge.",
    paragraphs: [
      "FreeAgent’s sole trader price is £19 + VAT a month or £190 + VAT a year. The unincorporated landlord price is £10 + VAT a month or £100 + VAT a year. It is £0 with NatWest, RBS or Ulster Bank for as long as you keep the account, or with Mettle if you transact monthly. One income stream needs one account. There is no bridging and no foreign-property listing in the checks we used.",
      "Coconut MTD Filing is £129.99 a year, or £12.99 a month, and includes quarterly updates and the annual submission. Coconut’s pricing page says its prices include VAT. Bridging is £49.99 a year, and the year-end declaration is a £49.99 add-on on that plan. New Zempler customers can get two years free if they open the account through Coconut, pay money in and connect it within seven days. Checked 22 December 2026.",
      "The Coconut link on this page is an affiliate link, so we may earn a commission if you buy. The FreeAgent link is not. The order of the two cards follows the same rules (year-end filing, then Badger Score) as the rest of the finder.",
    ],
    pick: [
      {
        name: "Choose FreeAgent",
        text: "You already bank with NatWest, RBS, Ulster Bank or Mettle, or you want a full small-business ledger with the final declaration included and you will pay £19 + VAT as a sole trader.",
      },
      {
        name: "Choose Coconut",
        text: "You want one lower published price for bookkeeping plus the annual submission, you will open a new Zempler account, or you want to keep a spreadsheet and only bridge it.",
      },
    ],
    ids: ["freeagent", "coconut"],
    faqs: [
      {
        question: "Is FreeAgent or Coconut cheaper?",
        answer:
          "For a sole trader paying the published price, Coconut MTD Filing at £129.99 a year including VAT (about £10.83 a month) is below FreeAgent’s £19 + VAT a month. FreeAgent is £0 with a qualifying NatWest Group or Mettle account, which beats both paid prices for as long as the account qualifies. Coconut can be £0 for two years with a new Zempler account. Landlord-only FreeAgent is £10 + VAT a month.",
      },
      {
        question: "Do both file the final declaration?",
        answer:
          "FreeAgent does, on the paid plans and on the bank-funded licence. Coconut’s MTD Filing plan includes the annual submission. Coconut’s £49.99 bridging plan does not: the year-end submission is another £49.99.",
      },
      {
        question: "Can I use either for a rental and a trade?",
        answer:
          "Both are listed for sole traders and UK property. FreeAgent needs a separate account for each income stream. Check Coconut’s current income-source limits in the product if you have several businesses. HMRC’s finder lists Coconut for foreign property too. FreeAgent was not listed for it in the checks behind this page.",
      },
      {
        question: "Which bank do I need?",
        answer:
          "FreeAgent is free with NatWest, Royal Bank of Scotland, Ulster Bank or Mettle. Coconut’s two-year offer is for new Zempler customers who apply through Coconut. An existing account at a different bank does not unlock either deal.",
      },
    ],
    related: [
      {
        href: "/free-mtd-software-via-uk-banks",
        title: "All free bank deals",
        description: "Monzo, Lloyds, Tide and Starling sit alongside these two.",
      },
      {
        href: "/best-mtd-software-for-sole-traders",
        title: "Sole trader software",
        description: "Sage, Xero and QuickBooks in the same price comparison.",
      },
      {
        href: "/best-mtd-software-for-landlord-and-sole-trader",
        title: "Mixed income",
        description: "What happens when one FreeAgent account is not enough.",
      },
    ],
  },
  {
    slug: "xero-vs-quickbooks-mtd",
    title: "Xero vs QuickBooks for MTD",
    description:
      "Xero Simple at £7 + VAT versus QuickBooks Sole Trader Plus at £10 + VAT for MTD for Income Tax, including multi-income and foreign property.",
    h1: "Xero vs QuickBooks for MTD",
    verdict:
      "Xero is cheaper than QuickBooks for MTD, at £7 + VAT a month against £10 + VAT, and covers several income sources in one subscription. QuickBooks suits a sole trader with one income source.",
    lede:
      "Both are HMRC-recognised for quarterly updates and the tax return, for sole traders and UK property. Xero is the one listed for foreign property and the one that keeps several income sources in a single subscription. QuickBooks is £10 + VAT on Sole Trader Plus and wants a separate account per source.",
    paragraphs: [
      "Xero Simple is £7 + VAT a month, with one month free for new customers. It is for businesses that are not VAT registered, includes up to 10 invoices or quotes, and has no annual plan at that price. VAT-registered users move to Ignite at £18 + VAT a month. Xero’s MTD page says final declarations are included. A separate note published on 20 November 2026 still called them beta for some users — confirm eligibility in your own file.",
      "QuickBooks Sole Trader Plus is £10 + VAT a month. Annual billing is £108 + VAT a year. New customers can get 90% off for six months, or half off the first year. There is a 30-day trial and no free plan. Foreign property is not supported. Two income sources means two subscriptions.",
      "Neither is a spreadsheet bridge, and neither is free with a UK bank on the evidence used here.",
    ],
    pick: [
      {
        name: "Choose Xero",
        text: "You are not VAT registered, you have a trade and a rental, or you have foreign property, and you want one subscription at £7 + VAT a month.",
      },
      {
        name: "Choose QuickBooks",
        text: "You have a single sole-trader income source, you want the £10 + VAT Sole Trader Plus plan, and you do not have overseas property.",
      },
    ],
    ids: ["xero", "quickbooks"],
    faqs: [
      {
        question: "Is Xero or QuickBooks cheaper for MTD?",
        answer:
          "Xero Simple is £7 + VAT a month. QuickBooks Sole Trader Plus is £10 + VAT a month. Those are the ongoing list prices, not the introductory discounts. VAT-registered businesses need a higher plan on both.",
      },
      {
        question: "Can I run a rental and a business in one login?",
        answer:
          "Xero says yes, inside one subscription. QuickBooks says you need a separate account for each business income source. That difference matters more than the £3 between the entry prices if you have both.",
      },
      {
        question: "Do both submit the final declaration?",
        answer:
          "HMRC lists both for the tax return. Xero’s own MTD page says final declarations are built in. Confirm you are out of any beta restriction when you connect to HMRC. QuickBooks Sole Trader Plus is the tier described as including MTD for Income Tax and the final declaration.",
      },
      {
        question: "What if I have a property overseas?",
        answer:
          "Xero was listed for foreign property. QuickBooks was not, and its help has pointed landlords with foreign property towards Hammock.",
      },
    ],
    related: [
      {
        href: "/best-mtd-software-for-landlord-and-sole-trader",
        title: "Mixed income software",
        description: "FreeAgent and Landlord Vision sit in the same decision.",
      },
      {
        href: "/best-mtd-software-for-sole-traders",
        title: "Sole trader software",
        description: "Sage’s free plan is the obvious third name.",
      },
      {
        href: "/guides/mtd-combined-rental-and-self-employed-income",
        title: "Combined income",
        description: "How HMRC adds rent to trading income before you pick a tool.",
      },
    ],
  },
  {
    slug: "landlord-vision-vs-landlord-studio",
    title: "Landlord Vision vs Landlord Studio for MTD",
    description:
      "Landlord Vision and Landlord Studio compared: tax return filing, sole-trader income, foreign property and verified 2026 prices for UK landlords.",
    h1: "Landlord Vision vs Landlord Studio",
    verdict:
      "Landlord Vision is the better choice if you also have self-employment income, because HMRC does not list Landlord Studio for it. Landlord Studio is much cheaper for up to three units, and HMRC now lists both for the tax return.",
    lede:
      "HMRC lists both for quarterly updates and the tax return, for UK and foreign property. Landlord Vision also covers sole traders. Landlord Studio costs far less to start. The price gap is the point of the comparison.",
    paragraphs: [
      "Landlord Vision prices by active tenancies and says every plan includes MTD submissions at no extra fee. On 26 December 2026 Starter was £19.97 + VAT a month billed yearly, or £21.97 + VAT billed monthly. It was not listed as bridging software. There is a two-week trial.",
      "Landlord Studio MTD Go is £0 up to three units and £5 + VAT per submission. Pro is £12 + VAT a month billed annually. On 26 December 2026 it was listed as bridging software, for UK and foreign property, with quarterly updates and the tax return.",
      "Pay for Vision if the trade has to live in the property software, or you want its fuller property management. Stay with Studio if the portfolio is small and you only let property.",
    ],
    pick: [
      {
        name: "Choose Landlord Vision",
        text: "You want self-employment income inside the landlord product, or fuller property management, and a price from £19.97 + VAT a month is acceptable.",
      },
      {
        name: "Choose Landlord Studio",
        text: "You want the lowest cost for up to three units, you only have rental income, and you are happy to enter figures yourself or bridge from a spreadsheet.",
      },
    ],
    ids: ["landlord-vision", "landlord-studio"],
    faqs: [
      {
        question: "Which one files the MTD tax return?",
        answer:
          "Both, according to HMRC’s finder on 26 December 2026. Landlord Studio is the newer of the two: it was listed for quarterly updates only until mid-December.",
      },
      {
        question: "Why is Landlord Vision so much more expensive?",
        answer:
          "You are paying for property-management software with MTD included, not for a thin filing tool. Starter is from £19.97 + VAT a month and is sized by tenancies. Landlord Studio’s entry cost is £5 + VAT per submission on a free plan. Compare the job, not only the pound figure.",
      },
      {
        question: "Can Landlord Vision record my sole trader income?",
        answer:
          "It was listed for sole traders as well as UK and foreign property. Landlord Studio was not listed for sole traders. Confirm how Vision separates a self-employed portfolio before you rely on one file for both.",
      },
      {
        question: "Does either include a free trial?",
        answer:
          "Landlord Vision offers a two-week trial. Landlord Studio offers 14 days of Pro without a card, and MTD Go can be started at £0.",
      },
    ],
    related: [
      {
        href: "/compare/hammock-vs-landlord-studio",
        title: "Hammock vs Landlord Studio",
        description: "A cheaper year-end alternative to Landlord Vision.",
      },
      {
        href: "/best-mtd-software-for-landlords",
        title: "Best for landlords",
        description: "The full landlord shortlist, including PaTMa and FreeAgent.",
      },
      {
        href: "/best-mtd-software-for-landlord-and-sole-trader",
        title: "Mixed income",
        description: "If the sole trader work is what pushed you towards Vision.",
      },
    ],
  },
  {
    slug: "freeagent-vs-xero",
    title: "FreeAgent vs Xero for MTD",
    description:
      "FreeAgent vs Xero for MTD for Income Tax: £19 or £10 + VAT against Xero Simple at £7 + VAT, the NatWest free deal, foreign property and mixed income.",
    h1: "FreeAgent vs Xero",
    verdict:
      "FreeAgent is the better choice if you bank with NatWest, RBS, Ulster Bank or Mettle, because it is free. Otherwise Xero is cheaper, at £7 + VAT a month if you are not VAT registered.",
    lede:
      "Both are full bookkeeping products that HMRC lists for quarterly updates and the tax return. Xero is cheaper at list price and was listed for foreign property. FreeAgent is free if you bank with NatWest Group or Mettle.",
    paragraphs: [
      "Xero Simple is £7 + VAT a month, with one month free for new customers. It is for businesses that are not VAT registered and includes up to 10 invoices or quotes a month. MTD for Income Tax is included. VAT-registered businesses need Ignite at £18 + VAT a month. Xero says you can report several income sources in one subscription, and HMRC listed it for sole traders, UK property and foreign property.",
      "FreeAgent’s sole trader plan is £19 + VAT a month or £190 + VAT a year. The unincorporated landlord plan is £10 + VAT a month or £100 + VAT a year. Both are £0 with a NatWest, Royal Bank of Scotland or Ulster Bank business current account, or with Mettle if you make a transaction each month. A sole trader with rental income needs a second FreeAgent account. Foreign property was not on the HMRC listing we used.",
      "If you already bank with NatWest Group, FreeAgent at £0 beats Xero at £7 + VAT. If you do not, and you have a trade and a rental, two FreeAgent accounts at list price (£29 + VAT a month) cost far more than one Xero Simple subscription.",
    ],
    pick: [
      {
        name: "Choose FreeAgent",
        text: "You bank with NatWest, RBS, Ulster Bank or Mettle, so the full product is free, and you have one income stream or will keep two accounts.",
      },
      {
        name: "Choose Xero",
        text: "You are not VAT registered, you do not have a qualifying bank account, or you want a trade, a rental and foreign property under one £7 + VAT subscription.",
      },
    ],
    ids: ["freeagent", "xero"],
    faqs: [
      {
        question: "Is FreeAgent or Xero cheaper for MTD?",
        answer:
          "At list price Xero Simple is cheaper: £7 + VAT a month against £19 + VAT for FreeAgent’s sole trader plan or £10 + VAT for its landlord plan. FreeAgent is £0 with a qualifying NatWest, RBS, Ulster Bank or Mettle account, which beats both.",
      },
      {
        question: "Do both file the final declaration?",
        answer:
          "HMRC lists both for quarterly updates and the tax return. FreeAgent says it files the final declaration from the same account. Xero’s MTD page says final declarations are built in, but a 20 November 2026 write-up still described them as beta for some users, so confirm your own eligibility when you sign up.",
      },
      {
        question: "Which one covers foreign property?",
        answer:
          "Xero was listed for foreign property. FreeAgent was not on the HMRC listing we used.",
      },
      {
        question: "Can I use Xero Simple if I am VAT registered?",
        answer:
          "No. Simple is for businesses that are not VAT registered. VAT-registered businesses need a higher plan; Ignite is £18 + VAT a month.",
      },
    ],
    related: [
      {
        href: "/compare/freeagent-vs-coconut",
        title: "FreeAgent vs Coconut",
        description: "The two bank-linked products that file the tax return.",
      },
      {
        href: "/compare/xero-vs-quickbooks-mtd",
        title: "Xero vs QuickBooks",
        description: "Xero against the other big accounting brand.",
      },
      {
        href: "/best-mtd-software-for-sole-traders",
        title: "Sole trader software",
        description: "The full sole trader shortlist, in the same order rules.",
      },
    ],
  },
  {
    slug: "patma-vs-landlord-studio",
    title: "PaTMa vs Landlord Studio for MTD",
    description:
      "PaTMa vs Landlord Studio for small landlords: £0 for one unit against £0 plus £5 + VAT per submission, the paid plans, bridging, and the tax return.",
    h1: "PaTMa vs Landlord Studio",
    verdict:
      "PaTMa is the better choice for one UK rental, because its free plan has no filing fee. Landlord Studio suits two or three, at £5 + VAT per submission. HMRC lists only Landlord Studio for the tax return.",
    lede:
      "These are two of the cheapest ways for a small UK landlord to send quarterly updates. Both have a £0 plan. They split on the tax return: on 26 December 2026 HMRC listed Landlord Studio for it, but not PaTMa.",
    paragraphs: [
      "PaTMa’s free plan is £0 for one rental unit, with no Open Banking. Accounts is £9 a month with unlimited units, and PaTMa describes it as the MTD-focused plan. Pro is £15 a month for 5 units. The plan prices do not say whether VAT is included. HMRC listed PaTMa for UK property and quarterly updates, with the tax return marked in development. It was not listed as bridging software.",
      "Landlord Studio MTD Go is £0 a month for up to three units, then £5 + VAT per MTD submission. Four quarterly updates cost £20 + VAT a year. Pro is £12 + VAT a month billed annually, or £15 + VAT monthly, with submissions included. On 26 December 2026 HMRC listed it for quarterly updates and the tax return, for UK and foreign property, as record-keeping and bridging software.",
      "For one unit, PaTMa’s free plan saves the £20 + VAT a year MTD Go charges for four updates, but you need another way to file the return. For two or three units, MTD Go is cheaper than PaTMa Accounts at £9 a month. If you want bank feeds as well as the return, [compare Hammock](/compare/hammock-vs-landlord-studio).",
    ],
    pick: [
      {
        name: "Choose PaTMa",
        text: "You have one UK rental, want £0 with no per-submission fee and will file the tax return elsewhere, or you have a larger portfolio and want a flat monthly price with unlimited units.",
      },
      {
        name: "Choose Landlord Studio",
        text: "You have two or three lets, £5 + VAT per submission suits you and you want the tax return in the same tool, or you want to keep a spreadsheet and bridge it.",
      },
    ],
    ids: ["patma", "landlord-studio"],
    faqs: [
      {
        question: "Which is cheaper for one property?",
        answer:
          "PaTMa. Its free plan is £0 for one rental unit. Landlord Studio MTD Go is £0 a month but £5 + VAT per submission, so four quarterly updates cost £20 + VAT a year.",
      },
      {
        question: "Which is cheaper for three properties?",
        answer:
          "On the published prices, Landlord Studio MTD Go: £0 a month for up to three units plus £5 + VAT per submission, £20 + VAT a year for four quarterly updates. PaTMa’s free plan covers one unit, and Accounts is £9 a month.",
      },
      {
        question: "Does either one file the tax return?",
        answer:
          "Landlord Studio does, according to HMRC’s finder on 26 December 2026. PaTMa was listed for quarterly updates only, so with PaTMa you need a second recognised product or an accountant for the final declaration.",
      },
      {
        question: "Can I keep a spreadsheet?",
        answer:
          "Landlord Studio was listed as bridging software as well as record-keeping software. PaTMa was not listed as bridging.",
      },
    ],
    related: [
      {
        href: "/best-mtd-software-for-small-landlords",
        title: "Landlords with 1 to 3 properties",
        description: "Every free and cheap plan for a small portfolio.",
      },
      {
        href: "/compare/hammock-vs-patma",
        title: "Hammock vs PaTMa",
        description: "PaTMa against a paid tool that files the return.",
      },
      {
        href: "/compare/hammock-vs-landlord-studio",
        title: "Hammock vs Landlord Studio",
        description: "Landlord Studio against a flat-price tool with bank feeds.",
      },
    ],
  },
  {
    slug: "quickbooks-vs-freeagent",
    title: "QuickBooks vs FreeAgent for MTD",
    description:
      "QuickBooks vs FreeAgent for MTD for Income Tax: £10 + VAT against £19 or £10 + VAT, the NatWest free deal, and why mixed income means two accounts on both.",
    h1: "QuickBooks vs FreeAgent",
    verdict:
      "FreeAgent is the better choice if you bank with NatWest, RBS, Ulster Bank or Mettle, because it is free. Otherwise QuickBooks is cheaper for sole traders, at £10 + VAT a month against £19 + VAT.",
    lede:
      "HMRC lists both for quarterly updates and the tax return, for sole traders and UK property. QuickBooks Sole Trader Plus is £10 + VAT a month. FreeAgent is £19 + VAT for sole traders, £10 + VAT for landlords, or £0 if you bank with NatWest Group or Mettle.",
    paragraphs: [
      "QuickBooks Sole Trader Plus is £10 a month excluding VAT, with a 30-day trial and no free plan. The “90% off for six months” offer is introductory, not the ongoing price. Annual billing is £108 + VAT a year. VAT-registered businesses need a higher plan.",
      "FreeAgent’s sole trader plan is £19 + VAT a month or £190 + VAT a year. The unincorporated landlord plan is £10 + VAT a month or £100 + VAT a year. Both are £0 with a NatWest, Royal Bank of Scotland or Ulster Bank business current account, or with Mettle if you make at least one transaction a month.",
      "Mixed income costs more on both. QuickBooks says you need a separate account for each business income source, and FreeAgent needs a second account for property income. Neither was listed for foreign property or as spreadsheet bridging software.",
    ],
    pick: [
      {
        name: "Choose QuickBooks",
        text: "You are a sole trader without a NatWest Group or Mettle account, and £10 + VAT a month beats FreeAgent’s £19 + VAT sole trader plan.",
      },
      {
        name: "Choose FreeAgent",
        text: "You bank with NatWest, RBS, Ulster Bank or Mettle, so it is free, or you are a landlord, where its £10 + VAT plan matches QuickBooks.",
      },
    ],
    ids: ["quickbooks", "freeagent"],
    faqs: [
      {
        question: "Is QuickBooks or FreeAgent cheaper for MTD?",
        answer:
          "For a sole trader at list price, QuickBooks Sole Trader Plus at £10 + VAT a month is cheaper than FreeAgent’s £19 + VAT. For a landlord both are £10 + VAT a month. FreeAgent is £0 with a qualifying NatWest, RBS, Ulster Bank or Mettle account.",
      },
      {
        question: "Do both file the MTD tax return?",
        answer:
          "Yes. HMRC lists both for quarterly updates and the tax return, for sole traders and UK property. FreeAgent says it files the final declaration from the same account.",
      },
      {
        question: "I am a sole trader with a rental. Can one account cover both?",
        answer:
          "Not on either. QuickBooks says you need a separate account for each business income source, and FreeAgent needs a second account for property income.",
      },
      {
        question: "Do QuickBooks or FreeAgent cover foreign property?",
        answer:
          "Neither was listed for foreign property in the HMRC checks we used. Look at Xero, Hammock or Landlord Vision if you let property abroad.",
      },
    ],
    related: [
      {
        href: "/compare/freeagent-vs-xero",
        title: "FreeAgent vs Xero",
        description: "FreeAgent against the cheapest big-brand plan.",
      },
      {
        href: "/compare/xero-vs-quickbooks-mtd",
        title: "Xero vs QuickBooks",
        description: "The two big accounting brands side by side.",
      },
      {
        href: "/free-mtd-software-via-uk-banks",
        title: "Free via a UK bank",
        description: "Every bank deal that makes MTD software free.",
      },
    ],
  },
  {
    slug: "hammock-vs-landlord-vision",
    title: "Hammock vs Landlord Vision for MTD",
    description:
      "Hammock vs Landlord Vision for MTD for Income Tax: from £8 + VAT against from £19.97 + VAT, foreign property on both, and which covers self-employment too.",
    h1: "Hammock vs Landlord Vision",
    verdict:
      "Hammock is the better choice if you only have rental income, from £8 + VAT a month. Choose Landlord Vision if you also have self-employment income, because HMRC does not list Hammock for it.",
    lede:
      "Both are landlord tools that HMRC lists for quarterly updates and the tax return, including foreign property. Hammock starts at £8 + VAT a month and can bridge spreadsheets. Landlord Vision starts at £19.97 + VAT and also covers self-employment income.",
    paragraphs: [
      "Hammock is priced by the number of properties: £8 + VAT a month for 1 to 3, £15 for 4 to 10, £25 for 11 to 20 and £31.50 for 21 or more, all plus VAT, with 20% off for annual billing. Every tier lists quarterly updates and the final declaration. There is a 30-day free trial. HMRC listed it as both record-keeping and bridging software.",
      "Landlord Vision is property-management software with plans sized by active tenancies. On 26 December 2026 its pricing page showed Starter at £19.97 + VAT a month billed yearly, or £21.97 + VAT billed monthly. It says every plan includes MTD for Income Tax at no extra cost. There is a two-week trial.",
      "The deciding question is usually whether you also trade. Hammock was not listed for sole trader income, so a landlord who is also self-employed needs a second product. Landlord Vision was listed for sole traders, UK property and foreign property in one place, but it was not listed as bridging software.",
    ],
    pick: [
      {
        name: "Choose Hammock",
        text: "You only let property, you want the lowest price for a small or mid-sized portfolio, or you want to keep your spreadsheet and bridge it.",
      },
      {
        name: "Choose Landlord Vision",
        text: "You also have self-employment income, or you want tenancy and property management in the same tool and will pay more for it.",
      },
    ],
    ids: ["hammock", "landlord-vision"],
    faqs: [
      {
        question: "Is Hammock or Landlord Vision cheaper?",
        answer:
          "Hammock. It starts at £8 + VAT a month for 1 to 3 properties, against £19.97 + VAT a month billed yearly, or £21.97 + VAT billed monthly, for Landlord Vision Starter. Checked on 26 December 2026.",
      },
      {
        question: "Do both cover foreign property?",
        answer:
          "Yes. On 26 December 2026 HMRC’s finder listed both for UK property and foreign property, for quarterly updates and the tax return.",
      },
      {
        question: "Which one covers self-employment income as well?",
        answer:
          "Landlord Vision was listed for sole traders as well as property. Hammock was not listed for sole trader income, so you would need another product for that.",
      },
      {
        question: "Can I keep using a spreadsheet?",
        answer:
          "With Hammock, yes: HMRC listed it as bridging software. Landlord Vision was not listed as bridging, so you keep records inside it.",
      },
    ],
    related: [
      {
        href: "/compare/hammock-vs-landlord-studio",
        title: "Hammock vs Landlord Studio",
        description: "Hammock against a landlord app listed for quarterly updates only.",
      },
      {
        href: "/compare/landlord-vision-vs-landlord-studio",
        title: "Landlord Vision vs Landlord Studio",
        description: "Two property-management tools compared.",
      },
      {
        href: "/best-mtd-software-for-landlords",
        title: "Landlord software",
        description: "The full landlord shortlist.",
      },
    ],
  },
  {
    slug: "tide-vs-starling",
    title: "Tide vs Starling for MTD",
    description:
      "Tide vs Starling for MTD for Income Tax: both free with the bank account, both listed for quarterly updates only, and which one covers rental income.",
    h1: "Tide vs Starling",
    verdict:
      "Starling is the better choice if you have rental income, because HMRC lists Tide for sole traders only. Both are free with the bank account, and neither is listed for the tax return.",
    lede:
      "Both banks include MTD tools at no extra cost with a business account. On 26 December 2026 HMRC listed both for quarterly updates only, not the tax return, so you need a second product for the final declaration. Starling also covers UK property income. Tide is for sole traders only.",
    paragraphs: [
      "Tide lists free MTD tools on every plan, including Lite, which has no plan fee. Paid plans start at £12.49 a month if you want the wider banking package. “Tide Accounting” as a named product sits on the Pro plan at £27.49 a month, separately from the free MTD tools, so confirm which one you are being offered.",
      "Starling includes its accounting tools, Accounting Essentials, free with its sole trader account (checked 26 December 2026). No separate software price is published.",
      "Neither was listed for the tax return. Tide’s MTD page says the app helps you submit the final declaration, and Starling’s page said end-of-year declarations are coming soon, but until HMRC lists them, plan to file the return with another recognised product. Neither was listed for foreign property or as bridging software.",
    ],
    pick: [
      {
        name: "Choose Tide",
        text: "You are a sole trader with no rental income who already banks with Tide, or wants a business account with no plan fee.",
      },
      {
        name: "Choose Starling",
        text: "You bank with Starling, or you have UK rental income as well as, or instead of, a trade.",
      },
    ],
    ids: ["tide", "starling"],
    faqs: [
      {
        question: "Are Tide and Starling MTD tools really free?",
        answer:
          "They come at no extra cost with the business account. Tide includes them on every plan, including Lite with no plan fee. Starling includes them with its business account. Neither is sold as a standalone free app.",
      },
      {
        question: "Can Tide or Starling file my MTD tax return?",
        answer:
          "Not according to HMRC’s finder on 26 December 2026, which listed both for quarterly updates only. Plan to file the final declaration with a second recognised product.",
      },
      {
        question: "Which one works for landlords?",
        answer:
          "Starling was listed for sole traders and UK property. Tide was listed for sole traders only, so it does not cover rental income.",
      },
      {
        question: "Can I use Tide’s free MTD tools on the Construction Industry Scheme?",
        answer:
          "A 16 October 2026 review of Tide’s pages said the free tools are not for sole traders on the Construction Industry Scheme. Check with Tide.",
      },
    ],
    related: [
      {
        href: "/free-mtd-software-via-uk-banks",
        title: "Free via a UK bank",
        description: "Every bank deal, including ones that file the return.",
      },
      {
        href: "/mtd-software-with-year-end-filing",
        title: "Year-end filing",
        description: "Products listed for the final declaration.",
      },
      {
        href: "/guides/mtd-quarterly-updates-vs-year-end-tax-return",
        title: "Quarterly updates vs the tax return",
        description: "Why a quarterly-only tool needs a partner.",
      },
    ],
  },
  {
    slug: "pandle-vs-quickfile",
    title: "Pandle vs QuickFile for MTD",
    description:
      "Pandle vs QuickFile for MTD for Income Tax: Pandle’s free plan files the tax return, while QuickFile needs its £60 + VAT a year Power User plan to file.",
    h1: "Pandle vs QuickFile",
    verdict:
      "Pandle is the better choice for most sole traders and landlords, because its free plan files both the quarterly updates and the tax return. QuickFile charges £60 + VAT a year to file.",
    lede:
      "Both are listed by HMRC for quarterly updates and the tax return, for sole traders and UK property. Pandle files on its free plan; QuickFile needs Power User to file. Pandle can also bridge a spreadsheet. QuickFile charges extra for bank feeds.",
    paragraphs: [
      "Pandle’s free plan is £0 with no time limit. Pandle Pro is £5 + VAT a month. HMRC’s finder on 26 December 2026 listed Pandle’s free version for digital records and bridging, quarterly updates and the tax return. Check which features are on the free plan and which need Pro before you rely on it.",
      "QuickFile’s bookkeeping is free under 1,000 entries a year, but its own MTD guide says you cannot submit MTD updates on the free plan (checked 26 December 2026). Power User is £60 + VAT a year, which works out at £5 + VAT a month, and does not renew automatically. Bank feeds are an extra £15 + VAT a year. HMRC’s finder on 26 December 2026 listed QuickFile for digital records, quarterly updates and the tax return. It was not listed as bridging software.",
      "Neither was listed for foreign property. To file, Pandle is £0, and Pandle Pro is £5 + VAT a month. QuickFile is £60 + VAT a year for Power User, plus £15 + VAT a year if you want bank feeds.",
    ],
    pick: [
      {
        name: "Choose Pandle",
        text: "You want to keep a spreadsheet and bridge it, or you want to start free and pay monthly only if you need Pro.",
      },
      {
        name: "Choose QuickFile",
        text: "You want long-standing UK accounting software at £60 + VAT a year to file, and you are happy to enter transactions or pay for bank feeds.",
      },
    ],
    ids: ["pandle", "quickfile"],
    faqs: [
      {
        question: "Are Pandle and QuickFile free for MTD?",
        answer:
          "Pandle files on its free plan. QuickFile’s bookkeeping is free, but MTD filing needs Power User at £60 + VAT a year. HMRC lists both for quarterly updates and the tax return.",
      },
      {
        question: "Which one can bridge a spreadsheet?",
        answer:
          "Pandle. HMRC listed it for digital records and bridging. QuickFile was not listed as bridging software.",
      },
      {
        question: "Does QuickFile charge for bank feeds?",
        answer:
          "Yes. Bank feeds are an extra £15 + VAT a year. The Power User plan is £60 + VAT a year.",
      },
      {
        question: "Do Pandle or QuickFile cover foreign property?",
        answer:
          "Neither was listed for foreign property in the HMRC checks we used.",
      },
    ],
    related: [
      {
        href: "/free-mtd-software",
        title: "Free MTD software",
        description: "Every tool with a free route, and its limits.",
      },
      {
        href: "/mtd-bridging-software-for-spreadsheets",
        title: "Bridging software",
        description: "Tools that send updates from a spreadsheet.",
      },
      {
        href: "/best-mtd-software-for-sole-traders",
        title: "Sole trader software",
        description: "The full sole trader shortlist.",
      },
    ],
  },
  {
    slug: "xero-vs-sage",
    title: "Xero vs Sage for MTD for Income Tax",
    description:
      "Xero Simple vs Sage Sole Trader for MTD: both list the tax return and start at £7 + VAT a month. Sage has a capped free plan; Xero covers foreign property.",
    h1: "Xero vs Sage",
    verdict:
      "Sage is the better choice if you have one income source that fits its free plan. Xero is the better choice if you have several income sources or foreign property, at £7 + VAT a month.",
    lede:
      "HMRC lists both for quarterly updates and the tax return. Both paid plans are £7 + VAT a month. Sage also has a free plan with caps. Xero covers foreign property and several income sources in one subscription.",
    paragraphs: [
      "Xero Simple is £7 + VAT a month, with one month free for new customers. It is for businesses that are not VAT registered and includes up to 10 invoices or quotes a month. HMRC’s finder lists Xero for quarterly updates and the tax return, for sole traders, UK property and foreign property. Xero says you can report several income sources inside one subscription.",
      "Sage Sole Trader Free is £0. Sage’s page caps it at 25 auto-categorised transactions a month, one bank account and 5 sales invoices a month. The paid Sole Trader plan is £7 a month excluding VAT. Sage says each income source is a separate business: one can sit on the free plan, and the others need the paid plan. HMRC’s finder lists it for quarterly updates and the tax return, for sole traders and UK property.",
      "Neither is listed as bridging software, so neither suits someone who wants to keep a spreadsheet as the main record.",
    ],
    pick: [
      {
        name: "Choose Xero",
        text: "You let property abroad, you have more than one income source, or you will outgrow a capped free plan. You are not VAT registered.",
      },
      {
        name: "Choose Sage",
        text: "You have one small business that fits inside the free plan’s limits, or you want £7 + VAT a month for one income source with no foreign property.",
      },
    ],
    ids: ["xero", "sage-sole-trader"],
    faqs: [
      {
        question: "Is Sage Sole Trader free for MTD?",
        answer:
          "There is a free plan, capped at 25 auto-categorised transactions a month, one bank account and 5 sales invoices a month. HMRC lists Sage Sole Trader, including a free version, for quarterly updates and the tax return.",
      },
      {
        question: "Which covers foreign property, Xero or Sage?",
        answer:
          "Xero. HMRC’s finder lists it for foreign property. Sage Sole Trader was not listed for foreign property.",
      },
      {
        question: "Can I put a trade and a rental on one plan?",
        answer:
          "Xero says you can report several income sources inside one subscription. Sage says each income source is a separate business: one can be on the free plan and the others need the paid plan.",
      },
    ],
    related: [
      {
        href: "/compare/sage-vs-quickbooks",
        title: "Sage vs QuickBooks",
        description: "The other big-brand pairing, with QuickBooks at £10 + VAT a month.",
      },
      {
        href: "/compare/zoho-books-vs-xero",
        title: "Zoho Books vs Xero",
        description: "Two tools listed for foreign property, one with a free plan.",
      },
      {
        href: "/best-mtd-software-for-landlord-and-sole-trader",
        title: "Software for mixed income",
        description: "If you have a trade and a rental.",
      },
    ],
  },
  {
    slug: "sage-vs-quickbooks",
    title: "Sage vs QuickBooks for MTD for Income Tax",
    description:
      "Sage Sole Trader vs QuickBooks Sole Trader Plus for MTD: free or £7 + VAT against £10 + VAT a month, second income sources and HMRC status.",
    h1: "Sage vs QuickBooks",
    verdict:
      "Sage is cheaper than QuickBooks for MTD. It has a free plan with monthly caps, and its paid plan is £7 + VAT a month against £10 + VAT.",
    lede:
      "HMRC lists both for quarterly updates and the tax return, for sole traders and UK property. Neither covers foreign property or bridging. The difference is the price and the free plan.",
    paragraphs: [
      "Sage Sole Trader Free is £0, capped at 25 auto-categorised transactions a month, one bank account and 5 sales invoices a month. The paid plan is £7 a month excluding VAT, billed monthly. Sage says each income source is a separate business: one can sit on the free plan, and the others need the paid plan.",
      "QuickBooks Sole Trader Plus is £10 a month excluding VAT. Its “90% off for six months” offer is introductory, not the ongoing price. Annual billing is £108 + VAT a year. QuickBooks says you need a separate account for each business income source, so a landlord who also trades pays for two. There is a 30-day trial and no free plan.",
      "HMRC’s finder lists both for quarterly updates and the tax return, for sole traders and UK property. Neither was listed for foreign property, and neither is bridging software.",
    ],
    pick: [
      {
        name: "Choose Sage",
        text: "You want to start free, your business fits the free plan’s caps, or you want the lower £7 + VAT paid price.",
      },
      {
        name: "Choose QuickBooks",
        text: "You already know QuickBooks or your accountant uses it, and £10 + VAT a month for each income source is fine.",
      },
    ],
    ids: ["sage-sole-trader", "quickbooks"],
    faqs: [
      {
        question: "Which is cheaper for MTD, Sage or QuickBooks?",
        answer:
          "Sage. It has a capped free plan and a £7 + VAT a month paid plan. QuickBooks Sole Trader Plus is £10 + VAT a month after any introductory offer.",
      },
      {
        question: "Do Sage and QuickBooks file the year-end tax return?",
        answer:
          "Yes. HMRC’s finder lists both for quarterly updates and the tax return, for sole traders and UK property.",
      },
      {
        question: "What if I have a trade and a rental?",
        answer:
          "Both treat each income source as a separate business. With Sage one can be on the free plan and the others need the paid plan. With QuickBooks you need a separate account for each.",
      },
    ],
    related: [
      {
        href: "/compare/xero-vs-sage",
        title: "Xero vs Sage",
        description: "Same £7 + VAT headline, but Xero covers foreign property.",
      },
      {
        href: "/compare/xero-vs-quickbooks-mtd",
        title: "Xero vs QuickBooks",
        description: "The two biggest names side by side.",
      },
      {
        href: "/free-mtd-software",
        title: "Free MTD software",
        description: "Every tool with a free route, and its limits.",
      },
    ],
  },
  {
    slug: "monzo-vs-starling",
    title: "Monzo vs Starling for MTD: Free Bank Software",
    description:
      "Monzo Business vs Starling for MTD: both free with the account, but in Nov 2026 HMRC listed Monzo for the tax return, Starling for quarterly updates only.",
    h1: "Monzo vs Starling",
    verdict:
      "Monzo is the better choice for MTD, because HMRC lists it for the tax return as well as quarterly updates. Starling is listed for quarterly updates only.",
    lede:
      "Both banks include MTD tools with a business account at no extra charge. The big difference is the year-end tax return: HMRC listed Monzo for it and Starling for quarterly updates only.",
    paragraphs: [
      "Monzo includes its MTD tools with a Monzo Business account, which has a free plan. Paid Pro and Team plans start at £9 a month if you want the extra banking features. On 26 December 2026 HMRC’s finder listed Monzo for digital records, quarterly updates and the tax return, for sole traders and UK property. Monzo says its MTD tool is built on Sage’s technology.",
      "Starling includes Accounting Essentials free with its sole trader account (checked 26 December 2026). No separate software price is published. On 26 December 2026 HMRC’s finder listed Starling for digital records and quarterly updates, for sole traders and UK property, and Starling’s own page said end-of-year declarations are coming soon. Plan to file the tax return with a second recognised product.",
      "Neither was listed for foreign property or as bridging software. Both are free only while you bank with them.",
    ],
    pick: [
      {
        name: "Choose Monzo",
        text: "You want the quarterly updates and the tax return from one free banking app.",
      },
      {
        name: "Choose Starling",
        text: "You already bank with Starling and are happy to file the tax return with another product until Starling is listed for it.",
      },
    ],
    ids: ["monzo", "starling"],
    faqs: [
      {
        question: "Does Starling file the MTD tax return?",
        answer:
          "Not on HMRC’s finder on 26 December 2026, which listed Starling for quarterly updates only. Starling’s page said end-of-year declarations are coming soon. Monzo was listed for the tax return.",
      },
      {
        question: "Are Monzo and Starling’s MTD tools really free?",
        answer:
          "They come with the business account at no extra charge. Monzo Business has a free plan. Neither sells the MTD tools as a separate subscription in the sources we checked.",
      },
      {
        question: "Can landlords use them?",
        answer:
          "Both were listed for UK property as well as sole traders. Neither was listed for foreign property.",
      },
    ],
    related: [
      {
        href: "/free-mtd-software-via-uk-banks",
        title: "Free software via a UK bank",
        description: "Every bank deal, with the catch spelled out.",
      },
      {
        href: "/compare/tide-vs-starling",
        title: "Tide vs Starling",
        description: "The other bank pairing, both quarterly only.",
      },
      {
        href: "/guides/mtd-quarterly-updates-vs-year-end-tax-return",
        title: "Quarterly updates vs the tax return",
        description: "Why a quarterly-only tool needs a partner in January.",
      },
    ],
  },
  {
    slug: "anna-vs-tide",
    title: "ANNA vs Tide for MTD for Sole Traders",
    description:
      "ANNA vs Tide for MTD: ANNA is free for 2026/27 and listed for the tax return, while Tide is free with an account and listed for quarterly updates only.",
    h1: "ANNA vs Tide",
    verdict:
      "ANNA is the better choice for 2026/27 if you want the tax return filed too, because HMRC lists Tide for quarterly updates only. ANNA’s free price is an offer for that year.",
    lede:
      "Both are aimed at small businesses that bank with them. On 26 December 2026 HMRC listed ANNA for the tax return and Tide for quarterly updates only. ANNA’s free price is a 2026/27 offer.",
    paragraphs: [
      "ANNA says it will file your 2026/27 MTD Self Assessment for free with an ANNA account. You connect your business bank account and ANNA’s automated accountant prepares and sends the updates. ANNA’s page did not show what it charges after the offer. HMRC’s finder on 26 December 2026 listed ANNA for digital records and bridging, quarterly updates and the tax return, for sole traders and UK property.",
      "Tide lists free MTD tools on every plan, including Lite at no plan fee. They come with a Tide account, not as a standalone app. HMRC’s finder on 26 December 2026 listed Tide Accounting for quarterly updates only, for sole traders only. Tide’s own page says the app helps you submit the final declaration, but until HMRC lists it, plan a second product for the tax return. A 16 October 2026 review of Tide’s pages said the free tools are not for sole traders on the Construction Industry Scheme.",
      "Neither was listed for foreign property.",
    ],
    pick: [
      {
        name: "Choose ANNA",
        text: "You want the tax return in the same product, you let property as well, or you want the updates prepared for you. Check the price for 2027/28 before you rely on it.",
      },
      {
        name: "Choose Tide",
        text: "You are a sole trader with Tide already, you want free quarterly updates, and you will file the tax return elsewhere.",
      },
    ],
    ids: ["anna", "tide"],
    faqs: [
      {
        question: "Is ANNA free for MTD?",
        answer:
          "For 2026/27, as an offer with an ANNA account. ANNA’s page did not show the price after that, so check it before 2027/28.",
      },
      {
        question: "Does Tide file the MTD tax return?",
        answer:
          "Not on HMRC’s finder on 26 December 2026, which listed Tide Accounting for quarterly updates only. ANNA was listed for the tax return.",
      },
      {
        question: "Can landlords use ANNA or Tide?",
        answer:
          "ANNA was listed for UK property as well as sole traders. Tide was listed for sole traders only.",
      },
    ],
    related: [
      {
        href: "/compare/tide-vs-starling",
        title: "Tide vs Starling",
        description: "Two free bank tools, both quarterly only.",
      },
      {
        href: "/free-mtd-software",
        title: "Free MTD software",
        description: "Every tool with a free route, and its limits.",
      },
      {
        href: "/best-mtd-software-for-sole-traders",
        title: "Sole trader software",
        description: "The full sole trader shortlist.",
      },
    ],
  },
  {
    slug: "coconut-vs-taxfix",
    title: "Coconut vs Taxfix for MTD for Income Tax",
    description:
      "Coconut vs Taxfix for MTD: both list the tax return, bridging and foreign property. Taxfix is from £4.99 a month inc. VAT; Coconut from £129.99 a year.",
    h1: "Coconut vs Taxfix",
    verdict:
      "Taxfix is cheaper than Coconut, from £4.99 a month including VAT. Coconut is the better choice if you can open a new Zempler account through it, because it is then free for two years.",
    lede:
      "Both are simple apps for sole traders and landlords, listed for quarterly updates and the tax return, and both can bridge a spreadsheet. Both were listed for foreign property on HMRC’s finder on 26 December 2026. Coconut has two-year free deals with Zempler and Revolut Pro.",
    paragraphs: [
      "Coconut MTD Filing is £129.99 a year, or £12.99 a month, including VAT, and includes quarterly updates and the annual submission. MTD Bridging is £49.99 a year. New Zempler customers who open the account through Coconut can get Coconut free for 2 years. Coconut describes MTD Filing as HMRC-recognised for sole traders and landlords.",
      "Taxfix says MTD starts at £4.99 a month including VAT, with the first 3 months free. HMRC’s finder on 26 December 2026 listed Taxfix for digital records and bridging, quarterly updates and the tax return, for sole traders, UK property and foreign property.",
      "HMRC’s finder on 26 December 2026 listed Coconut for foreign property too, alongside sole traders and UK property.",
    ],
    pick: [
      {
        name: "Choose Coconut",
        text: "You can use the Zempler two-year offer, or you want a bridging-only plan for a spreadsheet at £49.99 a year.",
      },
      {
        name: "Choose Taxfix",
        text: "You want the lowest clear monthly price, with VAT included, and no new bank account.",
      },
    ],
    ids: ["coconut", "taxfix"],
    faqs: [
      {
        question: "Which is cheaper, Coconut or Taxfix?",
        answer:
          "On the headline prices, Taxfix at £4.99 a month including VAT, after 3 free months. Coconut MTD Filing is from £129.99 a year. Coconut can be free for 2 years for new Zempler customers who open the account through Coconut.",
      },
      {
        question: "Do Coconut and Taxfix file the tax return?",
        answer:
          "Taxfix was listed by HMRC for quarterly updates and the tax return. Coconut says MTD Filing includes the annual submission. Check what Coconut’s bridging plan includes before you buy it.",
      },
      {
        question: "Which covers foreign property?",
        answer:
          "Both. HMRC’s finder listed both for foreign property on 26 December 2026.",
      },
    ],
    related: [
      {
        href: "/compare/freeagent-vs-coconut",
        title: "FreeAgent vs Coconut",
        description: "Coconut against a free-via-bank option.",
      },
      {
        href: "/mtd-bridging-software-for-spreadsheets",
        title: "Bridging software",
        description: "Tools that send updates from a spreadsheet.",
      },
      {
        href: "/best-mtd-software-for-landlord-and-sole-trader",
        title: "Software for mixed income",
        description: "If you have a trade and a rental.",
      },
    ],
  },
  {
    slug: "zoho-books-vs-xero",
    title: "Zoho Books vs Xero for MTD for Income Tax",
    description:
      "Zoho Books vs Xero for MTD: both are listed for the tax return and foreign property. Zoho has a free plan and bridging; Xero Simple is £7 + VAT a month.",
    h1: "Zoho Books vs Xero",
    verdict:
      "Zoho Books is the better choice if you want a free plan or want to keep a spreadsheet. Xero suits several income sources in one subscription, at £7 + VAT a month if you are not VAT registered.",
    lede:
      "Both are big accounting brands, and HMRC lists both for quarterly updates and the tax return, for sole traders, UK property and foreign property. Zoho has a free plan and was listed as bridging software. Xero was not.",
    paragraphs: [
      "Zoho’s Free plan is £0 and lists MTD for Income Tax for sole traders and landlords. Paid plans start at £10 + VAT a month billed annually, or £12 + VAT a month billed monthly (Zoho says its prices exclude VAT, checked 26 December 2026). Add-ons are not available on the Free plan. HMRC’s finder on 26 December 2026 listed Zoho for digital records and bridging, quarterly updates and the tax return.",
      "Xero Simple is £7 + VAT a month, with one month free for new customers, for businesses that are not VAT registered, with up to 10 invoices or quotes a month. VAT-registered businesses need Ignite at £18 + VAT a month. There is no free plan. Xero says you can report several income sources inside one subscription.",
      "Zoho is a large general business suite, so expect more settings than a simple tax app. Check the Free plan limits on Zoho’s pricing page.",
    ],
    pick: [
      {
        name: "Choose Zoho Books",
        text: "You want to start on a free plan, or you want to bridge a spreadsheet, and you do not mind a bigger app.",
      },
      {
        name: "Choose Xero",
        text: "You want a plan built for businesses that are not VAT registered, with several income sources in one subscription.",
      },
    ],
    ids: ["zoho-books", "xero"],
    faqs: [
      {
        question: "Is Zoho Books free for MTD?",
        answer:
          "Zoho’s Free plan is £0 and lists MTD for Income Tax for sole traders and landlords. HMRC listed Zoho’s free version for quarterly updates and the tax return. Check the plan limits on Zoho’s site.",
      },
      {
        question: "Do both cover foreign property?",
        answer:
          "Yes. HMRC’s finder listed both Zoho and Xero for foreign property as well as sole traders and UK property.",
      },
      {
        question: "Can I keep my spreadsheet?",
        answer:
          "With Zoho, which HMRC listed as bridging software. Xero was not listed as bridging.",
      },
    ],
    related: [
      {
        href: "/compare/xero-vs-sage",
        title: "Xero vs Sage",
        description: "Xero against another free plan.",
      },
      {
        href: "/compare/freeagent-vs-xero",
        title: "FreeAgent vs Xero",
        description: "Xero against a free-via-bank option.",
      },
      {
        href: "/free-mtd-software",
        title: "Free MTD software",
        description: "Every tool with a free route, and its limits.",
      },
    ],
  },
  {
    slug: "sage-vs-pandle",
    title: "Sage vs Pandle for MTD: Two Free Plans",
    description:
      "Sage vs Pandle for MTD: both have £0 plans that file quarterly updates and the tax return. Pandle can bridge a spreadsheet; Sage’s free plan has monthly caps.",
    h1: "Sage vs Pandle",
    verdict:
      "Pandle is the better choice if you keep a spreadsheet or may need a paid plan, at £5 + VAT a month. Sage’s free plan suits one income source within its monthly caps.",
    lede:
      "Both have a free plan that HMRC lists for quarterly updates and the tax return, for sole traders and UK property. The differences are the limits on the free plan, the price of the paid upgrade, and whether you can keep a spreadsheet.",
    paragraphs: [
      "Sage Sole Trader Free is £0. Sage’s page caps it at 25 auto-categorised transactions a month, one bank account and 5 sales invoices a month. The paid plan is £7 + VAT a month. Sage says each income source is a separate business: one can sit on the free plan, and the others need the paid plan.",
      "Pandle’s free plan is £0 with no time limit, and Pandle Pro is £5 + VAT a month. HMRC’s finder on 26 December 2026 listed Pandle for digital records and bridging, so you can send updates from a spreadsheet instead of keeping your books in the app.",
      "Neither was listed for foreign property on HMRC’s finder on 26 December 2026. Check on each provider’s own site which features sit on the free plan before you rely on it.",
    ],
    pick: [
      {
        name: "Choose Sage",
        text: "You have one income source, and a month of 25 bank transactions and 5 invoices is enough for you.",
      },
      {
        name: "Choose Pandle",
        text: "You want to keep a spreadsheet and send it through a bridge, or you want the cheaper paid upgrade at £5 + VAT a month.",
      },
    ],
    ids: ["sage-sole-trader", "pandle"],
    faqs: [
      {
        question: "Are Sage and Pandle really free for MTD?",
        answer:
          "Both have a £0 plan that HMRC lists for quarterly updates and the tax return. Sage caps its free plan at 25 auto-categorised transactions, one bank account and 5 sales invoices a month. Pandle’s free plan has no time limit; check which features need Pro.",
      },
      {
        question: "Can I use Sage’s free plan for a trade and a rental?",
        answer:
          "Only one of them. Sage says each income source is a separate business: one can sit on the free plan, and the others need the paid plan at £7 + VAT a month.",
      },
      {
        question: "Which one works with a spreadsheet?",
        answer:
          "Pandle. HMRC’s finder listed it as bridging software as well as for digital records. Sage was not listed for bridging.",
      },
    ],
    related: [
      {
        href: "/free-mtd-software",
        title: "Free MTD software",
        description: "Every £0 plan on the shortlist, and what each one leaves out.",
      },
      {
        href: "/compare/pandle-vs-quickfile",
        title: "Pandle vs QuickFile",
        description: "Pandle against a £60 + VAT a year filing plan.",
      },
      {
        href: "/compare/xero-vs-sage",
        title: "Xero vs Sage",
        description: "Sage against the other £7 + VAT headline price.",
      },
    ],
  },
  {
    slug: "clear-books-vs-sage",
    title: "Clear Books vs Sage for MTD: Free Plans",
    description:
      "Clear Books vs Sage for MTD: both have £0 plans listed for quarterly updates and the tax return. Clear Books also has a free plan for one foreign property.",
    h1: "Clear Books vs Sage",
    verdict:
      "Clear Books is the better choice if you let a property abroad, or want the cheaper paid plan, at £5 + VAT a month against £7 + VAT. Both have a free plan that files the tax return.",
    lede:
      "Both have a free plan and a paid plan, and HMRC lists both for quarterly updates and the tax return. HMRC’s finder also listed Clear Books for foreign property on 26 December 2026. It did not list Sage for it.",
    paragraphs: [
      "Clear Books has free plans for sole traders, UK property and foreign property. The free foreign property plan covers one property. The paid Sole Trader and Property plans are £5 + VAT a month, and Sole Trader Plus is £15 + VAT a month. HMRC lists Clear Books Free and Clear Books separately, and both file the tax return.",
      "Sage Sole Trader Free is £0, capped at 25 auto-categorised transactions a month, one bank account and 5 sales invoices a month. The paid plan is £7 + VAT a month. Sage says each income source is a separate business, so a second income source needs the paid plan.",
      "Neither was listed as bridging software, so both expect you to keep your records in the app.",
    ],
    pick: [
      {
        name: "Choose Clear Books",
        text: "You let a property abroad, or you want a paid plan at £5 + VAT a month.",
      },
      {
        name: "Choose Sage",
        text: "You have one income source in the UK, and the free plan’s monthly caps are enough for you.",
      },
    ],
    ids: ["clear-books", "sage-sole-trader"],
    faqs: [
      {
        question: "Which is better for foreign property, Clear Books or Sage?",
        answer:
          "Clear Books. HMRC’s finder listed it for foreign property on 26 December 2026, and it has a free foreign property plan for one property. Sage was not listed for foreign property.",
      },
      {
        question: "Do both free plans file the tax return?",
        answer:
          "Yes. HMRC lists Clear Books Free and Sage Sole Trader & Landlord Free for quarterly updates and the tax return.",
      },
      {
        question: "Which paid plan is cheaper?",
        answer:
          "Clear Books, at £5 + VAT a month for the Sole Trader or Property plan. Sage’s paid plan is £7 + VAT a month.",
      },
    ],
    related: [
      {
        href: "/guides/mtd-for-foreign-property-landlords",
        title: "Foreign property and MTD",
        description: "Records for each property abroad, and one quarterly update.",
      },
      {
        href: "/compare/sage-vs-pandle",
        title: "Sage vs Pandle",
        description: "Two free plans, one with spreadsheet bridging.",
      },
      {
        href: "/free-mtd-software",
        title: "Free MTD software",
        description: "Every £0 plan on the shortlist, and what each one leaves out.",
      },
    ],
  },
  {
    slug: "freeagent-vs-sage",
    title: "FreeAgent vs Sage for MTD for Sole Traders",
    description:
      "FreeAgent vs Sage for MTD: FreeAgent is £0 with a NatWest Group or Mettle account, or £19 + VAT a month; Sage has a capped free plan and £7 + VAT a month.",
    h1: "FreeAgent vs Sage",
    verdict:
      "FreeAgent is the better choice if you bank with NatWest, RBS, Ulster Bank or Mettle, because it is free. Otherwise Sage is cheaper, with a capped free plan and a paid plan at £7 + VAT a month.",
    lede:
      "Both file quarterly updates and the tax return for sole traders and UK property. Sage has a free plan anyone can use, within monthly limits. FreeAgent is free through a NatWest, Royal Bank of Scotland, Ulster Bank or Mettle account.",
    paragraphs: [
      "FreeAgent’s sole trader plan is £19 + VAT a month or £190 + VAT a year, and the unincorporated landlord plan is £10 + VAT a month or £100 + VAT a year. Both are £0 with a NatWest, Royal Bank of Scotland or Ulster Bank business current account while you keep it, or with Mettle if you make at least one transaction a month. A sole trader who also has property income needs a second FreeAgent account.",
      "Sage Sole Trader Free is £0, capped at 25 auto-categorised transactions a month, one bank account and 5 sales invoices a month. The paid plan is £7 + VAT a month. Sage says each income source is a separate business: one can sit on the free plan, and the others need the paid plan.",
      "Without a qualifying bank account, Sage’s paid plan at £7 + VAT a month costs less than FreeAgent’s sole trader plan at £19 + VAT. Neither was listed for foreign property or as bridging software on HMRC’s finder on 26 December 2026.",
    ],
    pick: [
      {
        name: "Choose FreeAgent",
        text: "You already bank with NatWest, RBS, Ulster Bank or Mettle, or you are happy to switch, so the full product is £0.",
      },
      {
        name: "Choose Sage",
        text: "You do not want to change bank, and either the free plan’s caps fit you or £7 + VAT a month is fine.",
      },
    ],
    ids: ["freeagent", "sage-sole-trader"],
    faqs: [
      {
        question: "Is FreeAgent free for MTD?",
        answer:
          "Only through a bank. It is £0 with a NatWest, Royal Bank of Scotland or Ulster Bank business current account, or with Mettle if you make a transaction each month. Otherwise the sole trader plan is £19 + VAT a month.",
      },
      {
        question: "Which is cheaper without a bank deal?",
        answer:
          "Sage. Its free plan is £0 within monthly caps, and its paid plan is £7 + VAT a month, against £19 + VAT for FreeAgent’s sole trader plan.",
      },
      {
        question: "Do both file the tax return?",
        answer:
          "Yes. HMRC’s finder on 26 December 2026 listed both for quarterly updates and the tax return, for sole traders and UK property.",
      },
    ],
    related: [
      {
        href: "/free-mtd-software-via-uk-banks",
        title: "Free via a UK bank",
        description: "Every bank deal, with the catch spelled out.",
      },
      {
        href: "/compare/freeagent-vs-xero",
        title: "FreeAgent vs Xero",
        description: "FreeAgent against the cheapest big-brand plan.",
      },
      {
        href: "/compare/sage-vs-quickbooks",
        title: "Sage vs QuickBooks",
        description: "Sage against QuickBooks at £10 + VAT a month.",
      },
    ],
  },
  {
    slug: "patma-vs-getground",
    title: "PaTMa vs GetGround for MTD: Free for Landlords",
    description:
      "PaTMa vs GetGround for MTD: both have free plans for UK landlords and both are listed for quarterly updates only, so you file the tax return elsewhere.",
    h1: "PaTMa vs GetGround",
    verdict:
      "PaTMa is the better choice for a free property record of one UK rental. GetGround is the better choice if you keep your rent in a spreadsheet. HMRC lists both for quarterly updates only.",
    lede:
      "Both are free ways for a UK landlord to send quarterly updates. HMRC’s finder on 26 December 2026 listed both for quarterly updates only, so neither files the year-end tax return. You need a second recognised product for that.",
    paragraphs: [
      "PaTMa’s free plan is £0 for one rental unit, with no Open Banking. Its Accounts plan is £9 a month with unlimited units, and PaTMa describes it as the MTD-focused plan. Pro is £15 a month for 5 units. HMRC listed PaTMa Property Manager for digital records and quarterly updates, for UK property.",
      "GetGround says its MTD tools are free on the Basic plan. HMRC listed GetGround for digital records and bridging, and for quarterly updates, for UK property. GetGround’s own page says you still file the year-end return yourself.",
      "Neither was listed for sole trader income or foreign property. If you have a trade as well as your lets, or a property abroad, look at a tool listed for both.",
    ],
    pick: [
      {
        name: "Choose PaTMa",
        text: "You have one UK let and want a free property record, or you may grow into a paid property-management plan.",
      },
      {
        name: "Choose GetGround",
        text: "You keep your rent in a spreadsheet and want to send it through a free bridge. Check the Basic plan’s limits on GetGround’s site.",
      },
    ],
    ids: ["patma", "getground"],
    faqs: [
      {
        question: "Do PaTMa or GetGround file the tax return?",
        answer:
          "No. HMRC’s finder on 26 December 2026 listed both for quarterly updates only. You need another recognised product to submit the tax return by 31 January.",
      },
      {
        question: "Which one works with a spreadsheet?",
        answer:
          "GetGround. HMRC listed it as bridging software as well as for digital records. PaTMa was listed for digital records only.",
      },
      {
        question: "Is PaTMa free for more than one property?",
        answer:
          "PaTMa’s free plan covers one rental unit. Its Accounts plan, at £9 a month, has unlimited units.",
      },
    ],
    related: [
      {
        href: "/mtd-software-with-year-end-filing",
        title: "Software that files the return",
        description: "What you need alongside a quarterly-only tool.",
      },
      {
        href: "/compare/patma-vs-landlord-studio",
        title: "PaTMa vs Landlord Studio",
        description: "PaTMa against a pay-per-submission plan.",
      },
      {
        href: "/best-mtd-software-for-small-landlords",
        title: "Landlords with 1 to 3 properties",
        description: "Free and cheap plans sized for a small portfolio.",
      },
    ],
  },
  {
    slug: "123-sheets-vs-vitaltax",
    title: "123 Sheets vs VitalTax: MTD Bridging Compared",
    description:
      "123 Sheets vs VitalTax for MTD: £19.75 + VAT in the first year or £30 + VAT a year. Which works with Google Sheets, and which has a clear price.",
    h1: "123 Sheets vs VitalTax",
    verdict:
      "VitalTax is the better choice if you use Excel, because its £30 + VAT yearly price is published in full. 123 Sheets is the better choice for Google Sheets or Numbers, at £19.75 + VAT for the first year.",
    lede:
      "Both let you keep your own spreadsheet and send it to HMRC. HMRC’s finder on 26 December 2026 listed both for quarterly updates and the tax return, for sole traders, UK property and foreign property. One licence covers all of one person’s trades and lets on either tool.",
    paragraphs: [
      "123 Sheets costs £19.75 + VAT a year for one taxpayer, and its page says that includes a 50% discount for the first year. It does not show the price after that, so ask before you buy. You add its free worksheet to your spreadsheet, then upload the file to its website. It gives instructions for Excel, Google Sheets, Numbers, LibreOffice and OpenOffice. Its own bookkeeping spreadsheet is £40 + VAT extra.",
      "VitalTax costs £30 + VAT a year for one taxpayer or £54 + VAT for two, and your first submission is free. It is an add-in that works inside Excel on Windows, Mac, the web, iOS and Android. You pick the cells in your own workbook, with no set template. It does not work in Google Sheets.",
      "Neither keeps your books or connects to your bank. Both also handle VAT. We checked both sites on 28 December 2026. We have not tested either one hands-on.",
    ],
    pick: [
      {
        name: "Choose 123 Sheets",
        text: "You use Google Sheets, Numbers or LibreOffice, or you want the lowest first-year price and will ask what year two costs.",
      },
      {
        name: "Choose VitalTax",
        text: "You use Excel, want to send from inside your own workbook, or need one licence for two people, such as a couple with a joint let.",
      },
    ],
    ids: ["123-sheets", "vitaltax"],
    faqs: [
      {
        question: "Which works with Google Sheets?",
        answer:
          "123 Sheets. It gives instructions for Google Sheets, Numbers, LibreOffice and OpenOffice as well as Excel. VitalTax is an Excel add-in.",
      },
      {
        question: "Which is cheaper?",
        answer:
          "123 Sheets in the first year, at £19.75 + VAT against £30 + VAT. Its first-year price includes a 50% discount and it does not publish the price after that.",
      },
      {
        question: "Do both file the tax return?",
        answer:
          "Yes. HMRC’s finder on 26 December 2026 listed both for quarterly updates and the tax return.",
      },
      {
        question: "Is there a free alternative?",
        answer:
          "Yes. flonancial and My Tax Digital both send figures from a spreadsheet for £0. Check their limits first.",
      },
    ],
    related: [
      {
        href: "/compare/flonancial-vs-my-tax-digital",
        title: "flonancial vs My Tax Digital",
        description: "Two free ways to send a spreadsheet.",
      },
      {
        href: "/mtd-bridging-software-for-spreadsheets",
        title: "All bridging software",
        description: "Every tool on the shortlist that links a spreadsheet.",
      },
      {
        href: "/guides/mtd-if-you-use-spreadsheets",
        title: "Keeping your spreadsheet",
        description: "What a digital link is, and which ones count.",
      },
    ],
  },
  {
    slug: "flonancial-vs-my-tax-digital",
    title: "flonancial vs My Tax Digital: Free MTD Software",
    description:
      "flonancial vs My Tax Digital: both are £0 and file the quarterly updates and tax return. Compare limits, foreign property, capital gains and records.",
    h1: "flonancial vs My Tax Digital",
    verdict:
      "Both are free and both file the tax return. My Tax Digital does more: it keeps records, covers property abroad and handles VAT. flonancial is simpler if you only want to send totals from your own spreadsheet.",
    lede:
      "Neither has a paid plan for individuals or asks for a bank connection. HMRC’s finder on 26 December 2026 listed both for quarterly updates and the tax return, for sole traders and UK property. My Tax Digital was also listed for foreign property.",
    paragraphs: [
      "flonancial is bridging software only. You upload your spreadsheet, pick the cells with your totals and send them. It is for businesses taking under £90,000 a year. Its site says it does not yet cover capital gains, foreign property or pay as a company director on the tax return, so you would need other software for that year’s return. It does cover common extras such as PAYE jobs, pensions, interest and dividends.",
      "When we tested flonancial on 3 December 2026, its uploader only read its own template. On 28 December 2026 its site said you can use your own layout and click the cells you want. We have not retested that, so try its demo with your own file first. The demo does not need an account.",
      "My Tax Digital works two ways. You can type in or import your transactions and let it keep the records, or send totals from a spreadsheet. It has no bank feeds, and support is by email only. We tested it as a landlord on 16 December 2026: setup took about eight clicks, but there is no property list, so it gets clunky with several lets.",
    ],
    pick: [
      {
        name: "Choose flonancial",
        text: "You already keep a spreadsheet, your tax is simple, each business takes under £90,000, and you want the fewest steps.",
      },
      {
        name: "Choose My Tax Digital",
        text: "You want somewhere to keep your records, have a property abroad, or are VAT registered and want one free tool for both.",
      },
    ],
    ids: ["flonancial", "my-tax-digital"],
    faqs: [
      {
        question: "Are flonancial and My Tax Digital really free?",
        answer:
          "Yes, for individuals. My Tax Digital says it is completely free with no paid plan. flonancial says the updates and tax return will always be free, and that its only paid plans are for accountants.",
      },
      {
        question: "Which one covers foreign property?",
        answer:
          "My Tax Digital. flonancial’s site says foreign property income is not included yet.",
      },
      {
        question: "Can I use either one if I sold a property this year?",
        answer:
          "Not flonancial for that year’s tax return, because its site says capital gains are not included yet. HMRC’s finder listed capital gains as ready in My Tax Digital on 28 December 2026.",
      },
      {
        question: "Do either of them connect to my bank?",
        answer:
          "No. flonancial reads a spreadsheet. My Tax Digital lets you type entries in or import a file from your bank.",
      },
    ],
    related: [
      {
        href: "/free-mtd-software",
        title: "Free MTD software",
        description: "Every £0 plan on the shortlist, and what each one leaves out.",
      },
      {
        href: "/guides/free-mtd-software-no-credit-card",
        title: "Free with no card",
        description: "What we were asked for when we signed up.",
      },
      {
        href: "/compare/123-sheets-vs-vitaltax",
        title: "123 Sheets vs VitalTax",
        description: "Two low-cost paid ways to send a spreadsheet.",
      },
    ],
  },
  {
    slug: "quickbooks-vs-coconut",
    title: "QuickBooks vs Coconut for MTD: Sole Traders",
    description:
      "QuickBooks vs Coconut for MTD: with VAT added, a year costs almost the same. Compare foreign property, several income sources, trials and other income.",
    h1: "QuickBooks vs Coconut",
    verdict:
      "They cost almost the same over a year once VAT is added. QuickBooks is the better choice for a sole trader with one business. Coconut is the better choice if you have a trade and a rental, or property abroad.",
    lede:
      "QuickBooks Sole Trader Plus is £108 + VAT a year, which is £129.60. Coconut MTD Filing is £129.99 a year, and its pricing page says that includes VAT. HMRC lists both for quarterly updates and the tax return, for sole traders and UK property.",
    paragraphs: [
      "QuickBooks Sole Trader Plus is £10 + VAT a month or £108 + VAT a year. New customers can get 90% off for six months, or half price for the first year. It is for people who are not VAT registered. QuickBooks says you need a separate account for each business income source, so a sole trader with a rental pays twice. It was not listed for foreign property.",
      "Coconut MTD Filing is £12.99 a month or £129.99 a year and covers several income sources. HMRC’s finder lists it for foreign property too. The catch is other income: on 28 December 2026 HMRC listed PAYE, interest, dividends and pensions on Coconut’s tax return as “In development”, and all four as “Ready now” for QuickBooks. That matters if you also have a job or savings. New customers can get two years free by opening a Zempler or Revolut Pro account through Coconut, with conditions.",
      "Coconut also has a £49.99 a year plan for sending a spreadsheet, but the year-end submission is another £49.99. We tested Coconut hands-on on 22 December 2026 and had trouble uploading receipts, so try yours in its 14-day trial, which needs no card. We checked QuickBooks from its website and help pages, not inside the app.",
    ],
    pick: [
      {
        name: "Choose QuickBooks",
        text: "You have one sole trader business, also have a job or savings to report, or want phone support and a big-name product.",
      },
      {
        name: "Choose Coconut",
        text: "You have a trade and a rental and want one subscription, have property abroad, or can use one of its two-year bank offers.",
      },
    ],
    ids: ["quickbooks", "coconut"],
    faqs: [
      {
        question: "Is QuickBooks or Coconut cheaper?",
        answer:
          "Over a full year at normal prices they are within 40p of each other: £129.60 with VAT for QuickBooks and £129.99 for Coconut. QuickBooks’ new customer discounts make its first year cheaper.",
      },
      {
        question: "Which is better for a landlord who also has a trade?",
        answer:
          "Coconut covers both in one subscription. QuickBooks says you need a separate account for each business income source.",
      },
      {
        question: "Can I try them before I pay?",
        answer:
          "Yes. QuickBooks has a 30-day trial and Coconut has a 14-day trial with no card. You cannot send anything to HMRC during Coconut’s trial.",
      },
    ],
    related: [
      {
        href: "/compare/xero-vs-quickbooks-mtd",
        title: "Xero vs QuickBooks",
        description: "Xero is cheaper and covers several incomes.",
      },
      {
        href: "/compare/freeagent-vs-coconut",
        title: "FreeAgent vs Coconut",
        description: "Which one your bank account decides.",
      },
      {
        href: "/best-mtd-software-for-sole-traders",
        title: "Best for sole traders",
        description: "The full sole trader shortlist, with prices.",
      },
    ],
  },
  {
    slug: "pandle-vs-xero",
    title: "Pandle vs Xero for MTD: Free or £7 a Month?",
    description:
      "Pandle vs Xero for MTD: Pandle has a free plan that files the tax return, Xero Simple is £7 + VAT a month. See when Xero is worth paying for.",
    h1: "Pandle vs Xero",
    verdict:
      "Pandle is the better choice for most simple sole traders and landlords, because its free plan files the quarterly updates and the tax return. Xero is worth £7 + VAT a month if you have property abroad.",
    lede:
      "HMRC’s finder on 26 December 2026 listed both for quarterly updates and the tax return, for sole traders and UK property. Pandle is £0, or £5 + VAT a month for Pro. Xero has no free plan and starts at £7 + VAT a month.",
    paragraphs: [
      "Pandle’s free plan has no time limit and needs no card. You can send invoices and import bank statements on it. Receipt uploads and the mileage tracker need Pro, at £5 + VAT a month. HMRC also lists Pandle as bridging software, so you can send a spreadsheet. It was not listed for foreign property.",
      "Xero Simple is £7 + VAT a month, with one month free for new customers. It is for businesses that are not VAT registered. It includes 10 invoices a month, receipt capture and Construction Industry Scheme calculations. HMRC listed it for foreign property, and Xero says you can report several income sources in one subscription. If you are VAT registered you need Ignite, at £18 + VAT a month.",
      "We tested Pandle on 3 December 2026. Sign-up was easy, but the MTD section is hard to find and needs your National Insurance number before it shows you anything. It has no property list, so landlords with several lets may prefer a landlord tool. We checked Xero from its website and help pages, not inside the app.",
    ],
    pick: [
      {
        name: "Choose Pandle",
        text: "You want to pay nothing, your income is all in the UK, and you are happy with simple bookkeeping.",
      },
      {
        name: "Choose Xero",
        text: "You have property abroad, work under the Construction Industry Scheme, or your accountant already uses Xero.",
      },
    ],
    ids: ["pandle", "xero"],
    faqs: [
      {
        question: "Is Pandle really free for MTD?",
        answer:
          "Yes. HMRC lists Pandle’s free version for quarterly updates and the tax return. Pro is £5 + VAT a month and adds extras such as receipt uploads.",
      },
      {
        question: "Does Xero have a free plan?",
        answer:
          "No. New customers can get one month free, then Xero Simple is £7 + VAT a month.",
      },
      {
        question: "Which is better for landlords?",
        answer:
          "Pandle if you have one or two simple UK lets and want it free. Xero if any property is abroad. Neither is built for landlords, so compare a landlord tool if you have several properties.",
      },
    ],
    related: [
      {
        href: "/compare/sage-vs-pandle",
        title: "Sage vs Pandle",
        description: "Two free plans that file the tax return.",
      },
      {
        href: "/compare/xero-vs-sage",
        title: "Xero vs Sage",
        description: "Two big names at £7 + VAT a month.",
      },
      {
        href: "/free-mtd-software",
        title: "Free MTD software",
        description: "Every £0 plan on the shortlist, and what each one leaves out.",
      },
    ],
  },
  {
    slug: "hammock-vs-provestor",
    title: "Hammock vs Provestor for Landlords: MTD Compared",
    description:
      "Hammock vs Provestor for MTD: similar yearly prices for 1 to 3 properties. Compare bank feeds, property abroad and accountant checks.",
    h1: "Hammock vs Provestor",
    verdict:
      "Hammock is the better choice if you want live bank feeds or have property abroad. Provestor is the better choice if you would like an accountant to check your figures, or have four or more UK properties.",
    lede:
      "Both are built for landlords, and HMRC’s finder on 26 December 2026 listed both for quarterly updates and the tax return on UK property. For one to three properties they cost about the same over a year. Neither covers sole trader income.",
    paragraphs: [
      "Hammock’s price depends on how many properties you have. One to three is £8 + VAT a month, or £76.80 + VAT a year, which is £92.16 with VAT. Four to ten is £15 + VAT a month. It connects to your bank, matches rent to tenants and was listed for foreign property. There is a 30-day free trial.",
      "Provestor’s DIY plan is £99 a year including VAT, or £69 in the first year. You upload bank statements and receipts, and its software sorts them for you to check. Assisted is £249 a year (£199 in the first year): an accountant checks each update, then prepares and sends your tax return. Done For You is £499 a year (£399 in the first year), for up to 10 properties. It covers UK property only, on the cash basis only.",
      "We use Hammock for three rental properties of our own and have sent quarterly updates through it. That is why its score says Badger tested. We have only checked Provestor from its website and help pages. We have not filed a tax return with either.",
    ],
    pick: [
      {
        name: "Choose Hammock",
        text: "You want rent to come in from your bank and match to tenants, or you have a property abroad.",
      },
      {
        name: "Choose Provestor",
        text: "You want the option of an accountant for the return, or you have four or more UK lets and want one flat yearly price.",
      },
    ],
    ids: ["hammock", "provestor"],
    faqs: [
      {
        question: "Which is cheaper, Hammock or Provestor?",
        answer:
          "For one to three properties, Hammock is £92.16 a year with VAT if you pay yearly, and Provestor DIY is £99 (£69 in the first year). From four properties Hammock goes up to £144 + VAT a year, so Provestor DIY costs less.",
      },
      {
        question: "Which one covers property abroad?",
        answer:
          "Hammock. HMRC listed it for foreign property. Provestor says it supports UK property only.",
      },
      {
        question: "Can an accountant do it for me?",
        answer:
          "Provestor sells that. Its Assisted plan has accountants check each quarterly update and file your tax return, for £249 a year including VAT.",
      },
    ],
    related: [
      {
        href: "/compare/hammock-vs-landlord-studio",
        title: "Hammock vs Landlord Studio",
        description: "Hammock against a pay-per-submission plan.",
      },
      {
        href: "/compare/hammock-vs-freeagent",
        title: "Hammock vs FreeAgent",
        description: "A landlord tool against a plan that can be free.",
      },
      {
        href: "/best-mtd-software-for-landlords",
        title: "Best for landlords",
        description: "The landlord shortlist, sorted landlord-first.",
      },
    ],
  },
  {
    slug: "hammock-vs-freeagent",
    title: "Hammock vs FreeAgent for Landlords: MTD Compared",
    description:
      "Hammock vs FreeAgent for landlords and MTD: FreeAgent can be £0 with a NatWest or Mettle account, Hammock is built for lets and covers property abroad.",
    h1: "Hammock vs FreeAgent for landlords",
    verdict:
      "FreeAgent is the better choice if you have a NatWest, RBS, Ulster Bank or Mettle business account, because it is free. Hammock is the better choice if you want software built for rentals, or have property abroad.",
    lede:
      "HMRC’s finder on 26 December 2026 listed both for quarterly updates and the tax return on UK property. FreeAgent’s landlord plan is £10 + VAT a month without a bank deal. Hammock starts at £8 + VAT a month for one to three properties.",
    paragraphs: [
      "FreeAgent’s plan for landlords without a limited company is £10 + VAT a month or £100 + VAT a year, with half price for the first six months or the first year. It is £0 with a NatWest, Royal Bank of Scotland or Ulster Bank business current account while you keep it, or with Mettle if you make at least one transaction a month. Its page shows one landlord price, with no tiers by number of properties. It was not listed for foreign property.",
      "Hammock is £8 + VAT a month for one to three properties, £15 + VAT for four to ten and £25 + VAT for 11 to 20. Paying yearly takes 20% off. It tracks rent, tenants and arrears for each property, and it was listed for foreign property. It has no free plan, only a 30-day trial.",
      "If you also have a sole trade, neither is simple. Hammock does not cover it at all. FreeAgent does, but needs a second account, and its sole trader plan is £19 + VAT a month without a bank deal. We use Hammock for our own rentals and have sent quarterly updates through it.",
    ],
    pick: [
      {
        name: "Choose Hammock",
        text: "You want to see rent, tenants and arrears by property, or you have a property abroad.",
      },
      {
        name: "Choose FreeAgent",
        text: "You can get it free through your bank, or you have four or more UK properties and want a price that does not go up.",
      },
    ],
    ids: ["hammock", "freeagent"],
    faqs: [
      {
        question: "Is FreeAgent free for landlords?",
        answer:
          "Only through a bank. It is £0 with a NatWest, Royal Bank of Scotland or Ulster Bank business current account, or with Mettle if you make a transaction each month. Otherwise it is £10 + VAT a month.",
      },
      {
        question: "Which is cheaper without a bank deal?",
        answer:
          "Hammock for one to three properties, at £76.80 + VAT a year against £100 + VAT. FreeAgent from four properties, because Hammock goes up to £144 + VAT a year.",
      },
      {
        question: "Can I use either for a rental and a sole trade?",
        answer:
          "Not in one account. Hammock covers property only. FreeAgent needs a second account for the other income.",
      },
    ],
    related: [
      {
        href: "/compare/hammock-vs-provestor",
        title: "Hammock vs Provestor",
        description: "Two tools built for landlords.",
      },
      {
        href: "/free-mtd-software-via-uk-banks",
        title: "Free via a UK bank",
        description: "Every bank deal, with the catch spelled out.",
      },
      {
        href: "/best-mtd-software-for-landlord-and-sole-trader",
        title: "Rental and a sole trade",
        description: "Tools that cover both kinds of income.",
      },
    ],
  },
  {
    slug: "pandle-vs-quickbooks",
    title: "Pandle vs QuickBooks for MTD: Free or Paid?",
    description:
      "Pandle vs QuickBooks for MTD: Pandle files the updates and tax return for £0, QuickBooks is £10 + VAT a month. See what the money buys.",
    h1: "Pandle vs QuickBooks",
    verdict:
      "Pandle is the better choice if you want to pay nothing, because its free plan files the quarterly updates and the tax return. QuickBooks is worth £10 + VAT a month if you work under the Construction Industry Scheme or want phone support.",
    lede:
      "HMRC’s finder on 31 December 2026 listed both for quarterly updates and the tax return, for sole traders and UK property. Pandle is £0, or £5 + VAT a month for Pro. QuickBooks Sole Trader Plus is £10 + VAT a month, with no free plan.",
    paragraphs: [
      "Pandle’s free plan has no time limit and needs no card. Pro is £5 + VAT a month and adds extras such as receipt uploads and a mileage tracker. HMRC also lists Pandle as bridging software, so you can send totals from a spreadsheet. QuickBooks is not listed for bridging.",
      "QuickBooks Sole Trader Plus is £10 + VAT a month or £108 + VAT a year, which is £129.60 with VAT. New customers can get 90% off for six months. It is for people who are not VAT registered. QuickBooks says you need a separate account for each business income source, so a sole trader with a rental pays twice. We last checked its price on 26 December 2026.",
      "Your other income matters at the year end. On 31 December 2026 HMRC’s finder showed PAYE, interest, dividends, pensions and capital gains as “Ready now” on both. Construction Industry Scheme deductions were “Ready now” on QuickBooks and “In development” on Pandle. Neither covers property abroad.",
      "We tested Pandle on 3 December 2026. Sign-up was easy, but the MTD section is hard to find and a long product tour got in the way. We checked QuickBooks from its website and help pages, not inside the app.",
    ],
    pick: [
      {
        name: "Choose Pandle",
        text: "You want a £0 plan that files the whole year, or you want to keep a spreadsheet and send the totals.",
      },
      {
        name: "Choose QuickBooks",
        text: "You have tax taken off under the Construction Industry Scheme, want phone support, or your accountant already uses QuickBooks.",
      },
    ],
    ids: ["pandle", "quickbooks"],
    faqs: [
      {
        question: "Is Pandle cheaper than QuickBooks for MTD?",
        answer:
          "Yes. Pandle’s free plan files the updates and the tax return for £0. QuickBooks Sole Trader Plus costs £129.60 a year with VAT at its normal yearly price.",
      },
      {
        question: "Do both file the MTD tax return?",
        answer:
          "Yes. HMRC’s finder on 31 December 2026 listed both for quarterly updates and the tax return.",
      },
      {
        question: "Which is better for landlords?",
        answer:
          "Pandle, if you want it free and your lets are in the UK. Neither has a property list, so compare a landlord tool if you have several properties.",
      },
      {
        question: "Can I use either one for a property abroad?",
        answer:
          "No. HMRC’s finder showed foreign property as not included on both. Xero, Clear Books and Zoho Books are listed for it.",
      },
    ],
    related: [
      {
        href: "/compare/pandle-vs-xero",
        title: "Pandle vs Xero",
        description: "The free plan against Xero at £7 + VAT a month.",
      },
      {
        href: "/compare/quickbooks-vs-coconut",
        title: "QuickBooks vs Coconut",
        description: "Two paid apps that cost almost the same.",
      },
      {
        href: "/free-mtd-software",
        title: "Free MTD software",
        description: "Every £0 plan on the shortlist, and what each one leaves out.",
      },
    ],
  },
  {
    slug: "freeagent-vs-tide",
    title: "FreeAgent vs Tide for MTD: Bank Deals Compared",
    description:
      "FreeAgent vs Tide for MTD: both can be £0 with a business account, but only FreeAgent is on HMRC’s list for the tax return and for landlords.",
    h1: "FreeAgent vs Tide",
    verdict:
      "FreeAgent is the better choice for most people, because HMRC lists it for the tax return and for landlords. Tide is fine for a sole trader who already banks there and will file the tax return with another product.",
    lede:
      "Both can cost nothing if you hold the right business account. FreeAgent is £0 with NatWest, Royal Bank of Scotland, Ulster Bank or Mettle. Tide’s MTD tools are £0 on every Tide plan, including the free one.",
    paragraphs: [
      "On 31 December 2026 HMRC’s finder listed FreeAgent for quarterly updates and the tax return, for sole traders and UK property. PAYE, interest, dividends, pensions, capital gains and Construction Industry Scheme deductions were all “Ready now”.",
      "On the same day it listed Tide Accounting for quarterly updates only, for sole traders only. No other type of income was ready. Tide’s own pages say its app covers landlords and the final declaration. HMRC’s finder does not show that yet, so ask Tide before you rely on it.",
      "Without a bank deal, FreeAgent is £19 + VAT a month for sole traders and £10 + VAT for landlords, with half price for the first six months. You get one free licence per NatWest Group business account, so a trade and a rental need two FreeAgent accounts. Mettle needs at least one transaction a month.",
      "Tide’s Lite plan has no plan fee, and the MTD tools can read another bank account as well as your Tide one. Its paid plans start at £12.49 a month and are not needed for MTD. We tested FreeAgent on 4 December 2026. We have not tested Tide.",
    ],
    pick: [
      {
        name: "Choose FreeAgent",
        text: "You have a rental, want one product for the whole year, or are happy to open a Mettle or NatWest account to get it free.",
      },
      {
        name: "Choose Tide",
        text: "You are a sole trader who already uses Tide, have no rental income, and will use a second product for the tax return.",
      },
    ],
    ids: ["freeagent", "tide"],
    faqs: [
      {
        question: "Is Tide or FreeAgent better for landlords?",
        answer:
          "FreeAgent. HMRC’s finder listed it for UK property on 31 December 2026. It showed UK property as not included for Tide Accounting, although Tide’s own landlord page says its app covers it.",
      },
      {
        question: "Can I get FreeAgent free with a Tide account?",
        answer:
          "No. FreeAgent’s free deal is for NatWest, Royal Bank of Scotland, Ulster Bank and Mettle business accounts.",
      },
      {
        question: "Does Tide file the MTD tax return?",
        answer:
          "Tide says it does. HMRC’s finder listed it for quarterly updates only on 31 December 2026, so plan a second product until that changes.",
      },
    ],
    related: [
      {
        href: "/compare/monzo-vs-tide",
        title: "Monzo vs Tide",
        description: "Two app-only business accounts with MTD tools built in.",
      },
      {
        href: "/compare/tide-vs-starling",
        title: "Tide vs Starling",
        description: "Two bank tools HMRC lists for quarterly updates only.",
      },
      {
        href: "/free-mtd-software-via-uk-banks",
        title: "Free via a UK bank",
        description: "Every bank deal that makes MTD software free.",
      },
    ],
  },
  {
    slug: "monzo-vs-tide",
    title: "Monzo vs Tide for MTD: Which Bank Files More?",
    description:
      "Monzo vs Tide for MTD: both tools are free with the account. HMRC lists Monzo for the tax return and landlords, and Tide for quarterly updates only.",
    h1: "Monzo vs Tide for MTD",
    verdict:
      "Monzo is the better choice for MTD, because HMRC lists it for the tax return as well as the quarterly updates, and for landlords as well as sole traders. Tide was listed for sole traders’ quarterly updates only.",
    lede:
      "Both give you MTD tools for £0 with a free business account. The difference is how much of the job they finish. We checked HMRC’s finder and both websites on 31 December 2026.",
    paragraphs: [
      "Monzo’s tool comes with every Monzo Business plan, including Lite, which is free. It sends the quarterly updates and the end-of-year return. It does not support VAT, traditional accounting or working with an accountant. Monzo says you need a separate bank account for each income source, so a trade and a rental means two accounts.",
      "Tide’s MTD tools come with every Tide plan, including Lite, which has no fee. Tide says you can connect another bank and add your accountant as a user. The free tools cover Income Tax only. VAT returns need Tide Accounting, which costs extra.",
      "Neither is ready for other income yet. HMRC’s finder showed PAYE, interest, dividends, pensions and Construction Industry Scheme deductions as “In development” on both. HMRC says that means the provider has committed to build it in time for the 2026 to 2027 return. If you have a job or savings as well, check before you rely on either.",
      "We have not opened an account with either, so this comparison comes from their websites, their help pages and HMRC’s listing.",
    ],
    pick: [
      {
        name: "Choose Monzo",
        text: "You want the tax return filed from the same app, or you have rental income in the UK.",
      },
      {
        name: "Choose Tide",
        text: "You already use Tide, want your accountant to see your figures, and will file the tax return with another product.",
      },
    ],
    ids: ["monzo", "tide"],
    faqs: [
      {
        question: "Is Monzo or Tide better for Making Tax Digital?",
        answer:
          "Monzo, on what HMRC lists. It covers quarterly updates and the tax return, for sole traders and UK property. Tide was listed for sole traders’ quarterly updates only on 31 December 2026.",
      },
      {
        question: "Do I have to pay for either?",
        answer:
          "No. Both include the MTD tools with a free business account. Monzo’s Pro plan is £9 a month and Tide’s Smart plan is £12.49 a month, and you do not need either for MTD.",
      },
      {
        question: "Can I use Monzo or Tide if I am VAT registered?",
        answer:
          "Not Monzo, because it says it will not support VAT. Tide’s free tools cover Income Tax only, and its VAT returns need the paid Tide Accounting product.",
      },
    ],
    related: [
      {
        href: "/compare/monzo-vs-starling",
        title: "Monzo vs Starling",
        description: "Monzo against another bank with a free MTD tool.",
      },
      {
        href: "/compare/freeagent-vs-tide",
        title: "FreeAgent vs Tide",
        description: "A full accounting package against a bank’s own tool.",
      },
      {
        href: "/guides/can-hmrc-see-my-bank-account",
        title: "Can HMRC see my bank account?",
        description: "What MTD sends, and what it does not.",
      },
    ],
  },
];

export const guidePages: LaunchPage[] = [
  {
    path: "/guides/mtd-30000-threshold-april-2027",
    title: "MTD £30,000 Threshold: April 2027 Checklist",
    description:
      "Who starts Making Tax Digital for Income Tax on 6 April 2027, how the £30,000 qualifying-income test works, and what to set up before that date.",
    eyebrow: "6 April 2027",
    h1: "The MTD £30,000 threshold and the April 2027 start date",
    lede:
      "If your qualifying income for the 2025 to 2026 tax year is more than £30,000, and you were not already required to join from April 2026, you start Making Tax Digital for Income Tax on 6 April 2027. The figure is gross self-employment and property income, added together, before expenses.",
    sections: [
      {
        heading: "The test HMRC actually uses",
        paragraphs: [
          "HMRC looks at the Self Assessment return for 2025 to 2026. More than £50,000 on the 2024 to 2025 return meant a start on 6 April 2026. More than £30,000 on the 2025 to 2026 return means 6 April 2027. More than £20,000 on the 2026 to 2027 return means 6 April 2028. “More than” is the word on GOV.UK: £30,000 exactly is not over £30,000.",
          "Qualifying income is total turnover from self-employment and property, before expenses. Wages, dividends, pensions, savings interest and your share of partnership profit do not count. [GOV.UK explains qualifying income](https://www.gov.uk/guidance/work-out-your-qualifying-income-for-making-tax-digital-for-income-tax) and [when you must start](https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax).",
        ],
        bullets: [
          "Add every sole trader business, not just the main one.",
          "Add UK rent and any foreign property income that belongs in the qualifying total.",
          "Use gross amounts. Allowable expenses do not bring you back under the line.",
          "Check the return HMRC will read. An estimate of next year is not the test.",
          "Add up your own figures in the [MTD threshold calculator](/mtd-threshold-calculator).",
        ],
      },
      {
        heading: "Checklist before 6 April 2027",
        paragraphs: [
          "You still send a normal Self Assessment return for the year before you join. Signing up needs a Self Assessment registration and a return filed in the last two years. HMRC says it will write to people it identifies, and that you must check even if the letter does not arrive. [How to sign up](/guides/sign-up-for-mtd-income-tax) lists what you need.",
        ],
        bullets: [
          "Work out qualifying income from the 2025 to 2026 return as soon as it is filed.",
          "Choose software that covers every self-employment and property source you must update quarterly.",
          "Decide whether that software also submits the final declaration, or name the second product now.",
          "From 6 April 2027, keep digital records. The first standard quarter, 6 April to 5 July 2027, is due by 7 August 2027.",
          "Put 7 November 2027, 7 February 2028 and 7 May 2028 in the same calendar. The final declaration for 2027 to 2028 is due by 31 January 2029.",
        ],
      },
      {
        heading: "Software that is ready for this group",
        paragraphs: [
          "Anyone in this band can use a recognised product. The practical filter is the shape of the income. Landlords who only let property can use the [landlord shortlist](/best-mtd-software-for-landlords). Freelancers use the [sole trader shortlist](/best-mtd-software-for-sole-traders). People with both should read the [mixed-income page](/best-mtd-software-for-landlord-and-sole-trader) before they buy a landlord-only app.",
          "The tools under this article are filtered to those that file the year-end return, because that is the submission people forget when they shop in 2026 for a 2027 start.",
        ],
      },
    ],
    faqs: [
      {
        question: "Who has to start MTD on 6 April 2027?",
        answer:
          "Sole traders and landlords whose qualifying income for the 2025 to 2026 tax year is more than £30,000, if they were not already required to start on 6 April 2026 because the 2024 to 2025 return was over £50,000.",
      },
      {
        question: "Does £30,000 mean profit?",
        answer:
          "No. It is gross income from self-employment and property before expenses. Two sources are added together. Employment income, dividends and pensions are not included.",
      },
      {
        question: "What if I am exactly on £30,000?",
        answer:
          "GOV.UK uses “more than £30,000”. Income of £30,000 exactly does not meet that test. If it is over £20,000 it can still be in the April 2028 group, tested on the 2026 to 2027 return.",
      },
      {
        question: "When is the first quarterly update?",
        answer:
          "For the standard tax year, 6 April to 5 July 2027 is due by 7 August 2027. You can choose calendar update periods in some software. Confirm the product supports the periods you pick.",
      },
    ],
    related: [
      {
        href: "/guides/mtd-20000-threshold-april-2028",
        title: "The £20,000 threshold",
        description: "The following year’s test, for people under £30,000.",
      },
      {
        href: "/deadline-checker",
        title: "Start-date checker",
        description: "Pick a band and see the date and the next three actions.",
      },
      {
        href: "/guides/mtd-combined-rental-and-self-employed-income",
        title: "Combined income",
        description: "Why £18,000 of rent plus £14,000 of sales can cross £30,000.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "£30,000 threshold", path: "/guides/mtd-30000-threshold-april-2027" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    explorerTitle: "Software that can carry you through the first January",
    explorerIntro:
      "Filtered to tools listed for the year-end return. Clear the filter if you already have a separate product for the final declaration.",
  },
  {
    path: "/guides/mtd-20000-threshold-april-2028",
    title: "MTD £20,000 Threshold: April 2028 Guide",
    description:
      "Making Tax Digital for Income Tax from 6 April 2028 for qualifying income over £20,000. The 2026 to 2027 test, and who is still outside MTD.",
    eyebrow: "6 April 2028",
    h1: "The MTD £20,000 threshold and April 2028",
    lede:
      "More than £20,000 of qualifying income on the 2026 to 2027 tax return means you start Making Tax Digital for Income Tax on 6 April 2028, unless an earlier return already brought you in. At £20,000 or below, HMRC has not set a start date.",
    sections: [
      {
        heading: "Where £20,000 sits in the sequence",
        paragraphs: [
          "The three published steps are more than £50,000 for 2024 to 2025 (from 6 April 2026), more than £30,000 for 2025 to 2026 (from 6 April 2027), and more than £20,000 for 2026 to 2027 (from 6 April 2028). Each test uses the return for that year. A quiet year does not undo a start date that has already passed.",
          "HMRC’s rules also stop the obligation flickering off after a single year under the line once you have been inside it. Read the [eligibility guidance](https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax) before you assume you can leave. This page is not a way to calculate an exit.",
        ],
      },
      {
        heading: "Who is not required yet",
        paragraphs: [
          "Qualifying income of £20,000 or less is an automatic exemption on GOV.UK, so you do not apply for it. It is not a promise about later years. [The exemptions guide](/guides/mtd-exemptions) covers this and the other exemptions. Partnerships are due to join on a timetable HMRC has not set. Employment income on its own never enters this calculation.",
          "If you are close to the line, keep the gross figures, not the taxable profit. A furnished let that “only makes £6,000” can still contribute £18,000 of gross rent.",
        ],
      },
      {
        heading: "What to do with the extra year",
        paragraphs: [
          "People heading for April 2028 have time to separate rental and trading records and to try software before the first update is due. The first standard quarter, 6 April to 5 July 2028, is due by 7 August 2028. Choosing in March 2028 is how records get rebuilt from bank statements.",
          "Use the checker if you are not sure which band a recent return actually hit. The [£30,000 guide](/guides/mtd-30000-threshold-april-2027) covers the group one year ahead of this one. Software below is filtered to year-end filing so the shortlist is usable on the first 31 January after you join, which for an April 2028 start is 31 January 2030 for the 2028 to 2029 year. You can still file 2027 to 2028 the ordinary way.",
        ],
      },
    ],
    faqs: [
      {
        question: "When does the £20,000 MTD threshold start?",
        answer:
          "6 April 2028, for people whose qualifying income in the 2026 to 2027 tax year is more than £20,000, if they were not already required to join under the £50,000 or £30,000 tests.",
      },
      {
        question: "What if I earn under £20,000?",
        answer:
          "MTD for Income Tax is not yet required. HMRC has not announced a start date below that line. Check again each time you file, because a later return can put you over.",
      },
      {
        question: "I started in 2026. Does £20,000 affect me?",
        answer:
          "No. If the 2024 to 2025 return was over £50,000, you were already in from 6 April 2026. The £20,000 step is for people who have not already crossed an earlier threshold.",
      },
      {
        question: "Are partnerships included in April 2028?",
        answer:
          "No date has been set for partnerships. GOV.UK says the timeline will be published later. This £20,000 rule is for sole traders and landlords.",
      },
    ],
    related: [
      {
        href: "/guides/mtd-30000-threshold-april-2027",
        title: "The £30,000 threshold",
        description: "The April 2027 group, one step higher.",
      },
      {
        href: "/deadline-checker",
        title: "Start-date checker",
        description: "Four income bands, including under £20,000.",
      },
      {
        href: "/mtd-software-with-year-end-filing",
        title: "Year-end software",
        description: "Tools that file the return as well as the quarterly updates.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "£20,000 threshold", path: "/guides/mtd-20000-threshold-april-2028" },
    ],
    preset: { yearEnd: true, sort: "price" },
    explorerTitle: "Year-end tools, lowest price first",
    explorerIntro:
      "Useful if you are planning for 2028 and want the return included. Sort and filters are live.",
  },
  {
    path: "/guides/mtd-combined-rental-and-self-employed-income",
    title: "Combined Rental and Self-Employed Income for MTD",
    description:
      "Qualifying income for MTD adds gross rent to gross self-employment income. See the GOV.UK example, what is excluded, and which software covers both.",
    eyebrow: "Qualifying income",
    h1: "How HMRC counts combined rental and self-employed income",
    lede:
      "HMRC adds your gross rent and your gross self-employment income together to test the MTD threshold. It does not look at your biggest source and ignore the other. Other income stays out of the sum and still has to be reported on the year-end return.",
    sections: [
      {
        heading: "The sum",
        paragraphs: [
          "GOV.UK’s own illustration is £25,000 of rental income plus £27,000 of self-employment income, which is £52,000 of qualifying income. On the 2024 to 2025 return, that person was in the April 2026 group. The same arithmetic at a lower level decides April 2027 and April 2028.",
          "Each figure is before expenses. A loss-making trade with £40,000 of takings still contributes £40,000. Several trades are included. Several properties are included, UK and, where they form part of your property income, foreign.",
        ],
        bullets: [
          "Counts: sole trader turnover, freelance sales, UK rent, and property income that belongs in the qualifying total.",
          "Does not count: PAYE salary, dividends including from your own company, state pension, private pensions, savings and dividends generally, and your share of partnership profit.",
          "The year-end return still reports the income that was excluded from the threshold.",
        ],
      },
      {
        heading: "Which return is read",
        paragraphs: [
          "HMRC checks the return you submitted, not a forecast. Over £50,000 for 2024 to 2025 meant 6 April 2026. Over £30,000 for 2025 to 2026 means 6 April 2027. Over £20,000 for 2026 to 2027 means 6 April 2028. If you have already started, a later dip does not automatically take you out. [Work through the band in the checker](/deadline-checker).",
        ],
      },
      {
        heading: "Software when the two sources are real",
        paragraphs: [
          "HMRC allows a different recognised product for each income source. One product has to make each submission. FreeAgent and QuickBooks both say a second income source needs a second account. Xero says one subscription can hold several. Hammock, PaTMa, Landlord Studio and Provestor are not listed for the trade. [The mixed-income shortlist](/best-mtd-software-for-landlord-and-sole-trader) keeps only the tools listed for both.",
          "Digital records are required for the self-employment and property income and expenses. You do not keep digital records of the excluded income inside MTD, but the final declaration still has to include it. That is why a quarterly-only landlord app is an incomplete answer for someone with a job, a pension or dividends.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I add rent and freelance income together for MTD?",
        answer:
          "Yes. Qualifying income is the total gross income from self-employment and property. GOV.UK’s example adds £25,000 of rent to £27,000 of self-employment income and gets £52,000.",
      },
      {
        question: "Does my salary count?",
        answer:
          "No. Employment income, dividends, pensions and a partnership profit share do not count towards the threshold. They are still reported on the year-end tax return.",
      },
      {
        question: "Is it profit after expenses?",
        answer:
          "No. It is turnover, before expenses. Allowable costs reduce the tax bill. They do not reduce qualifying income.",
      },
      {
        question: "Can I use different software for the rental and the business?",
        answer:
          "Yes. Each submission still has to come from one product. FreeAgent and QuickBooks need a separate account per income source. Xero says several sources can share one subscription. Landlord-only tools are not listed for the sole trader source.",
      },
    ],
    related: [
      {
        href: "/best-mtd-software-for-landlord-and-sole-trader",
        title: "Software for both incomes",
        description: "The shortlist of tools listed for sole traders and property.",
      },
      {
        href: "/guides/mtd-30000-threshold-april-2027",
        title: "£30,000 from April 2027",
        description: "What the combined total is tested against.",
      },
      {
        href: "/compare/xero-vs-quickbooks-mtd",
        title: "Xero vs QuickBooks",
        description: "One subscription or an account per income source.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      {
        name: "Combined income",
        path: "/guides/mtd-combined-rental-and-self-employed-income",
      },
    ],
    preset: { userType: "both", sort: "recommended" },
    explorerTitle: "Software listed for rent and self-employment",
    explorerIntro:
      "These products were listed for both income types. You can still pair a landlord-only tool with one of them.",
  },
  {
    path: "/guides/mtd-quarterly-updates-vs-year-end-tax-return",
    title: "MTD Quarterly Updates vs the Final Declaration",
    description:
      "Quarterly updates are not tax returns and not tax bills. See what the final declaration adds, the deadline calendar, and which software files both.",
    eyebrow: "Submissions",
    h1: "Quarterly updates vs the year-end tax return",
    lede:
      "Making Tax Digital for Income Tax has two different submissions. Quarterly updates summarise self-employment and property income and expenses. The final declaration is the tax return, due by 31 January, and it covers the rest of your income. Software that does the first does not automatically do the second.",
    sections: [
      {
        heading: "What a quarterly update is",
        paragraphs: [
          "It is a total of income and expenses for that business for the tax year so far, from 6 April to the end of the update period. It is not a tax return, it does not calculate the bill, and it is not an opportunity for HMRC to amend your annual position early. You can keep digital records in software or in a spreadsheet linked by bridging software.",
          "Standard update periods and their deadlines, as GOV.UK lists them:",
        ],
        bullets: [
          "6 April to 5 July — due 7 August",
          "6 April to 5 October — due 7 November",
          "6 April to 5 January — due 7 February",
          "6 April to 5 April — due 7 May",
        ],
      },
      {
        heading: "What the final declaration adds",
        paragraphs: [
          "After the fourth quarter you submit the tax return for the year. For people who joined in April 2026, the 2026 to 2027 final declaration is due by 31 January 2028. It includes the property and self-employment figures and the income that never counted towards the threshold: employment, pensions, dividends, reliefs, charges. Some products HMRC lists are still building those extra boxes. “In development” is not “ready now”.",
          "You file an ordinary Self Assessment return for the tax year before MTD starts. Joining in April 2027 does not delete the 2026 to 2027 return.",
        ],
      },
      {
        heading: "Late quarterly updates",
        paragraphs: [
          "HMRC uses penalty points for late quarterly updates. The pound amounts and the number of points that trigger a penalty are published on GOV.UK and can change, so this guide does not repeat a figure that might be stale. The practical point is that each quarter has its own deadline. A tool with a reminder is useful. A tool that cannot file the return does not remove the January deadline.",
        ],
      },
      {
        heading: "How to read the badges on this site",
        paragraphs: [
          "Quarterly + year-end means HMRC’s finder listed the product for both submissions on 26 December 2026. Quarterly only means the tax return was not listed, which is where PaTMa, GetGround and the Lloyds, Tide and Starling bank tools sat. Confirm year-end means a product whose return we could not verify. [The filtered list is here](/mtd-software-with-year-end-filing).",
        ],
      },
    ],
    faqs: [
      {
        question: "Are MTD quarterly updates tax returns?",
        answer:
          "No. HMRC describes them as summaries of self-employment and property income and expenses. They are not the annual tax return and they are not a bill.",
      },
      {
        question: "When is the final declaration due?",
        answer:
          "By 31 January following the end of the tax year. For the 2026 to 2027 year, that is 31 January 2028. People who start in April 2027 file their first MTD final declaration for 2027 to 2028 by 31 January 2029.",
      },
      {
        question: "Can one product do the quarters and another do the return?",
        answer:
          "Yes. HMRC allows more than one compatible product. Only one product can make a given submission. Plenty of people will send quarterly updates from a property app and the return from tax software or an accountant.",
      },
      {
        question: "What are calendar update periods?",
        answer:
          "An alternative to the standard 6 April quarters, running 1 April to 31 March. Not every product supports both. Check before you sign up if your accounting period is not the tax year. This guide’s deadline table is the standard tax-year calendar.",
      },
    ],
    related: [
      {
        href: "/mtd-software-with-year-end-filing",
        title: "Software that files both",
        description: "The shortlist with quarterly-only tools removed.",
      },
      {
        href: "/deadline-checker",
        title: "When you start",
        description: "The threshold decides the first year these deadlines apply.",
      },
      {
        href: "/compare/hammock-vs-landlord-studio",
        title: "Hammock vs Landlord Studio",
        description: "A concrete case of year-end versus quarterly only.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      {
        name: "Quarterly vs year-end",
        path: "/guides/mtd-quarterly-updates-vs-year-end-tax-return",
      },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    explorerTitle: "Software listed for both submissions",
    explorerIntro:
      "Turn the year-end filter off if you want to see quarterly-only tools beside these.",
  },
  {
    path: "/guides/mtd-quarterly-deadlines",
    title: "MTD Quarterly Deadlines for 2026/27 and 2027/28",
    description:
      "Every MTD for Income Tax deadline for 2026/27 and 2027/28: the four quarterly update dates, the 31 January final declaration, and your first due date.",
    eyebrow: "Deadlines",
    h1: "MTD for Income Tax deadlines for 2026/27 and 2027/28",
    lede:
      "Quarterly updates are due on 7 August, 7 November, 7 February and 7 May. The final declaration is due by 31 January after the end of the tax year. These are the actual dates for the first two MTD years, using the standard update periods. Each update covers the tax year so far, from 6 April.",
    sections: [
      {
        heading: "2026 to 2027: the first MTD year",
        paragraphs: [
          "This year applies to people whose qualifying income on the 2024 to 2025 return was more than £50,000. They started on 6 April 2026.",
        ],
        bullets: [
          "6 April to 5 July 2026 — due 7 August 2026",
          "6 April to 5 October 2026 — due 7 November 2026",
          "6 April 2026 to 5 January 2027 — due 7 February 2027",
          "6 April 2026 to 5 April 2027 — due 7 May 2027",
          "Final declaration for 2026 to 2027 — due 31 January 2028",
        ],
      },
      {
        heading: "2027 to 2028: the £30,000 group joins",
        paragraphs: [
          "Everyone already in MTD carries on. People whose qualifying income on the 2025 to 2026 return was more than £30,000 join on 6 April 2027. They still send an ordinary Self Assessment return for 2026 to 2027 first. [The £30,000 guide](/guides/mtd-30000-threshold-april-2027) has the checklist.",
        ],
        bullets: [
          "6 April to 5 July 2027 — due 7 August 2027",
          "6 April to 5 October 2027 — due 7 November 2027",
          "6 April 2027 to 5 January 2028 — due 7 February 2028",
          "6 April 2027 to 5 April 2028 — due 7 May 2028",
          "Final declaration for 2027 to 2028 — due 31 January 2029",
        ],
      },
      {
        heading: "From April 2028: the £20,000 group",
        paragraphs: [
          "People whose qualifying income on the 2026 to 2027 return is more than £20,000 join on 6 April 2028. Their first quarterly update, for 6 April to 5 July 2028, is due by 7 August 2028. [The £20,000 guide](/guides/mtd-20000-threshold-april-2028) explains the test.",
        ],
      },
      {
        heading: "Calendar update periods and late updates",
        paragraphs: [
          "Some software lets you use calendar update periods, which start on 1 April instead of 6 April. Not every product supports them. If you choose them, check the dates in your software and on GOV.UK.",
          "HMRC uses penalty points for late quarterly updates and tax returns, and four points means a £200 penalty. [The penalties guide](/guides/mtd-penalties) explains the points, the first-year grace period and late payment. Each quarter has its own deadline, so a tool with reminders helps.",
        ],
      },
    ],
    faqs: [
      {
        question: "When is my first MTD quarterly update due?",
        answer:
          "For the standard quarters, 7 August in your first MTD year: 7 August 2026 if you started in April 2026, 7 August 2027 if you start in April 2027, and 7 August 2028 if you start in April 2028.",
      },
      {
        question: "When is the MTD final declaration due?",
        answer:
          "By 31 January after the end of the tax year. For 2026 to 2027 that is 31 January 2028. For 2027 to 2028 it is 31 January 2029.",
      },
      {
        question: "Is a quarterly update a tax bill?",
        answer:
          "No. A quarterly update is a summary of self-employment and property income and expenses. It is not a tax return and not a bill.",
      },
      {
        question: "Does every MTD tool file the final declaration?",
        answer:
          "No. Some tools were listed by HMRC for quarterly updates only on 26 December 2026. The tools below are filtered to those listed for both submissions.",
      },
    ],
    related: [
      {
        href: "/deadline-checker",
        title: "Start-date checker",
        description: "Find which of these years is your first.",
      },
      {
        href: "/guides/mtd-quarterly-updates-vs-year-end-tax-return",
        title: "Quarterly updates vs the tax return",
        description: "What each submission is, and why the difference matters.",
      },
      {
        href: "/mtd-software-with-year-end-filing",
        title: "Software that files both",
        description: "The shortlist with quarterly-only tools removed.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Deadlines", path: "/guides/mtd-quarterly-deadlines" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    explorerTitle: "Software listed for both submissions",
    explorerIntro:
      "Filtered to tools listed for quarterly updates and the year-end return. Turn the filter off to see quarterly-only tools too.",
  },
  {
    path: "/guides/mtd-exemptions",
    title: "MTD Exemptions: Who Is Exempt and How to Apply",
    description:
      "Who is exempt from Making Tax Digital for Income Tax, which exemptions are automatic, what counts as digitally excluded, and how to apply to HMRC.",
    eyebrow: "Exemptions",
    h1: "Who is exempt from MTD for Income Tax, and how to apply",
    lede:
      "You are exempt from Making Tax Digital for Income Tax if your qualifying income is £20,000 or less, and HMRC exempts some other people automatically. If you cannot use digital tools, you have to apply. Exempt or not, you still send a Self Assessment tax return as normal.",
    sections: [
      {
        heading: "Automatic exemptions: no need to apply",
        paragraphs: [
          "HMRC gives these exemptions from the information it already holds. You do not contact HMRC or fill in anything. [GOV.UK lists every exemption](https://www.gov.uk/guidance/find-out-if-you-can-get-an-exemption-from-making-tax-digital-for-income-tax).",
        ],
        bullets: [
          "Qualifying income of £20,000 or less. That is gross self-employment and property income, before expenses.",
          "No National Insurance number before the start of the tax year.",
          "Partnerships, for now. HMRC will set a timetable for them later.",
          "Trustees filing a trust return (SA900), non-resident companies (SA700), and personal representatives of someone who has died. Your own trading or rental income can still bring you in.",
          "Foster and kinship carers who qualify for qualifying care relief, until further notice. See the Autumn Budget changes below.",
          "Your 2024 to 2025 return said you cannot deal with HMRC because of physical or mental incapacity, and a power of attorney, deputy, controller or guardian is in place.",
        ],
      },
      {
        heading: "New exemptions from Autumn Budget 2026",
        paragraphs: [
          "GOV.UK added these on 10 December 2026 and says more guidance will follow. You still send a Self Assessment tax return as normal. Checked on GOV.UK on 26 December 2026.",
        ],
        bullets: [
          "Exempt until further notice: people eligible for qualifying care relief, such as foster carers.",
          "Exempt until further notice: non-UK resident foreign entertainers and sportspeople.",
          "Exempt until further notice: people HMRC cannot provide a digital service for, for example if you are insolvent and blocked from signing up.",
          "Exempt until your residence status is confirmed: you become non-UK resident in the 2026 to 2027 tax year, or reasonably expect to be non-UK resident in 2027 to 2028.",
        ],
      },
      {
        heading: "Exemptions linked to your 2024 to 2025 return",
        paragraphs: [
          "Some claims or pages on the 2024 to 2025 return give an automatic exemption. A few last only until April 2027. Others last longer, and HMRC says it will publish a timetable for them later.",
        ],
        bullets: [
          "Until April 2027: averaging relief (farmers, market gardeners, and people who create literary or artistic work), the trusts page (SA107) and the residence page (SA109). If your qualifying income for 2025 to 2026 is more than £30,000, you then start on 6 April 2027. Qualifying care relief was on this list too, but the Autumn Budget extended it until further notice.",
          "Beyond April 2027: ministers of religion (SA102M), Lloyd’s members (SA103L), and anyone who received or transferred Married Couple’s Allowance or Blind Person’s Allowance.",
          "Not on your 2024 to 2025 return, but you reasonably expect it on the 2025 to 2026 or 2026 to 2027 return? Then you have to apply.",
        ],
      },
      {
        heading: "The digitally excluded exemption",
        paragraphs: [
          "You apply for this one. It means it is not reasonable for you to use software to keep digital records, send quarterly updates or submit your return. HMRC decides each case on its own facts. Its examples:",
        ],
        bullets: [
          "Your age, a health condition or a disability stops you using a computer, tablet or smartphone to keep or send records.",
          "You belong to a religious society whose beliefs rule out digital records, and you do not use these devices for business or personal use.",
          "You cannot get internet access at home or at work because of where you are, and there is no suitable alternative.",
        ],
      },
      {
        heading: "Reasons HMRC will not accept on their own",
        paragraphs: [
          "HMRC says it will refuse an application if the only reason is that you filed on paper before, you are not familiar with accounting software, you have only a few records each year, or MTD will cost you extra time or money.",
          "If an accountant keeps your records in compatible software and sends them for you, that meets the rules, so you may not need an exemption at all. If HMRC already accepted you as digitally excluded for VAT, contact HMRC to have that confirmed for Income Tax.",
        ],
      },
      {
        heading: "How to apply",
        paragraphs: [
          "Call or write to HMRC using the [Self Assessment general enquiries contacts](https://www.gov.uk/find-hmrc-contacts/self-assessment-general-enquiries). An agent, or a friend or family member you have authorised, can apply for you. If you write, use the subject “Making Tax Digital for Income Tax — digitally excluded application”, or “Making Tax Digital for Income Tax — exemption application” for any other reason. [GOV.UK sets out the steps](https://www.gov.uk/guidance/apply-for-an-exemption-from-making-tax-digital-for-income-tax).",
        ],
        bullets: [
          "Your National Insurance number, name and address.",
          "Why you think you are exempt, with anything that supports it.",
          "For digital exclusion, also: how you file now and who helps, whether you have an agent and what they do, and any extra support you need.",
          "Timing: for an April 2026 or April 2027 start you can apply now. For an April 2028 start, HMRC says apply from summer 2027.",
          "HMRC aims to reply within 28 days. If it refuses, you can appeal within 30 days of the letter. Keep your records as normal while you wait.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is everyone under £20,000 exempt from MTD?",
        answer:
          "Yes, for now. GOV.UK lists qualifying income of £20,000 or less as an automatic exemption, and HMRC has not set a start date below that line. Check each year, because a later return can put you over.",
      },
      {
        question: "Can I get an exemption because I have always filed on paper?",
        answer:
          "Not for that reason alone. HMRC says it will not accept an application whose only reason is paper filing, being unfamiliar with software, having few records, or the extra time or cost.",
      },
      {
        question: "Do I still send a tax return if I am exempt?",
        answer:
          "Yes. An exemption removes digital records and quarterly updates. You still report your income and gains on a Self Assessment return.",
      },
      {
        question: "How long does HMRC take to decide an exemption?",
        answer:
          "HMRC aims to respond within 28 calendar days, longer if it needs more information. If it refuses, the letter explains how to appeal, and you have 30 days.",
      },
    ],
    related: [
      {
        href: "/guides/mtd-20000-threshold-april-2028",
        title: "The £20,000 threshold",
        description: "The last published step, and who is still outside MTD.",
      },
      {
        href: "/guides/sign-up-for-mtd-income-tax",
        title: "How to sign up",
        description: "What you need if you are not exempt.",
      },
      {
        href: "/deadline-checker",
        title: "Start-date checker",
        description: "Find your start date from your qualifying income.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Exemptions", path: "/guides/mtd-exemptions" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    explorerTitle: "Not exempt? Software that files both submissions",
    explorerIntro:
      "Filtered to tools listed for quarterly updates and the year-end return. Turn the filter off to see quarterly-only tools too.",
  },
  {
    path: "/guides/mtd-penalties",
    title: "MTD Penalties: Points, £200 Fines, Late Payment",
    description:
      "How the new MTD for Income Tax penalties work: one point per missed deadline, £200 at four points, the first-year grace period, and late payment rates.",
    eyebrow: "Penalties",
    h1: "MTD for Income Tax penalties: points, £200 fines and late payment",
    lede:
      "Under Making Tax Digital for Income Tax, each missed deadline earns one penalty point, and four points means a £200 penalty. These rules replace the old Self Assessment penalties when you join. Late payment penalties grow the longer tax stays unpaid.",
    sections: [
      {
        heading: "When the new penalties start",
        paragraphs: [
          "They apply from the tax year you join. Earlier years keep the old Self Assessment penalties. [GOV.UK explains the changes](https://www.gov.uk/guidance/penalties-for-making-tax-digital-for-income-tax).",
        ],
        bullets: [
          "Joined 6 April 2026: new penalties from the 2026 to 2027 return, due 31 January 2028. The 2025 to 2026 return, due 31 January 2027, stays on the old rules.",
          "Joining 6 April 2027: new penalties from the 2027 to 2028 return, due 31 January 2029. The 2026 to 2027 return, due 31 January 2028, stays on the old rules.",
          "Partnership, trust and non-resident company returns stay on the old penalties.",
          "How late payment interest works does not change.",
        ],
      },
      {
        heading: "Late submission: the points system",
        paragraphs: [
          "Each missed deadline, for a quarterly update or the tax return, earns one point. At four points you get a £200 penalty, then another £200 for each further missed deadline. You get one point per deadline at most, even if you have several businesses and send several updates late.",
          "There is a first-year grace period. If you join from 6 April 2026 or 6 April 2027, late quarterly updates in your first tax year earn no points. You still have to send them before you can submit the return, and a late return still earns a point. For a 6 April 2026 start, the first quarterly deadline that can earn a point is 7 August 2027.",
          "MTD points are kept separately from any VAT penalty points. [Missed a quarter? Here is what to do](/guides/mtd-missed-quarterly-update).",
        ],
      },
      {
        heading: "Late payment penalties",
        paragraphs: [
          "These are not points based. They apply each time a balancing payment, or an amount due after an amendment or assessment, is not paid in full by the due date. They do not apply to payments on account. Late payment interest is charged from the first day late as well.",
        ],
        bullets: [
          "Up to 15 days late: no penalty.",
          "16 to 30 days late: 3% of the tax owed at day 15 for 2026 to 2027, or 4% for 2027 to 2028.",
          "31 days or more late: a further 3% (4% for 2027 to 2028) of the tax owed at day 30, plus 10% a year on the unpaid amount, charged daily from day 31 for up to 2 years.",
          "In your first year on the new penalties you have 30 days, not 15, to pay in full or set up a payment plan before penalties start.",
          "If you agree a payment plan and keep to it, penalties pause from the date you contacted HMRC.",
        ],
      },
      {
        heading: "Getting points removed",
        paragraphs: [
          "Below four points, each point is removed 24 months after the deadline you missed. At four points they stop expiring one by one. To clear them all, meet every deadline for 12 months and send anything outstanding from the previous 24 months.",
          "HMRC writes to you about each point and penalty, and the letter explains how to appeal. If you volunteered for MTD before you had to, [different penalty rules apply](https://www.gov.uk/guidance/penalties-for-income-tax-self-assessment-volunteers).",
          "From April 2027 the new penalties apply to everyone who sends a personal Self Assessment return. If you become exempt from MTD in 2027 to 2028, you stay on them, but the threshold drops from four points to two.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the MTD late submission penalty?",
        answer:
          "A £200 penalty once you reach four points, and £200 for each missed deadline after that. Each missed quarterly update or tax return deadline adds one point.",
      },
      {
        question: "Is there a penalty for a late quarterly update in my first year?",
        answer:
          "Not if you join from 6 April 2026 or 6 April 2027. Late quarterly updates in your first tax year earn no points. A late tax return still earns a point, and late payment penalties still apply.",
      },
      {
        question: "Do I get more than one point if I have two businesses?",
        answer:
          "No. You can only get one point per deadline, even if you send more than one quarterly update late.",
      },
      {
        question: "When do MTD penalty points expire?",
        answer:
          "Below four points, each one goes 24 months after the missed deadline. At four points, you clear them all by meeting every deadline for 12 months and sending anything outstanding from the last 24 months.",
      },
    ],
    related: [
      {
        href: "/guides/mtd-quarterly-deadlines",
        title: "Quarterly deadlines",
        description: "Every date for 2026/27 and 2027/28.",
      },
      {
        href: "/guides/mtd-exemptions",
        title: "Exemptions",
        description: "Who does not need MTD, and how to apply.",
      },
      {
        href: "/mtd-software-with-year-end-filing",
        title: "Software that files both",
        description: "Quarterly updates and the tax return in one product.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Penalties", path: "/guides/mtd-penalties" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    explorerTitle: "Software listed for both submissions",
    explorerIntro:
      "Filtered to tools listed for quarterly updates and the year-end return, so both deadlines sit in one product. Turn the filter off to see quarterly-only tools too.",
  },
  {
    path: "/guides/mtd-jointly-owned-property",
    title: "MTD for Jointly Owned Rental Property",
    description:
      "For MTD, only your share of jointly owned rental income counts towards qualifying income. See GOV.UK’s example, and what else is in or out of the total.",
    eyebrow: "Joint ownership",
    h1: "Jointly owned property and the MTD threshold",
    lede:
      "If you own a rental property with someone else, only your share of the income counts towards your qualifying income for Making Tax Digital. A property with £50,000 of income, owned equally, is £25,000 each.",
    sections: [
      {
        heading: "How HMRC counts a joint let",
        paragraphs: [
          "Qualifying income is gross self-employment and property income before expenses. For a jointly owned property, your share is what counts. GOV.UK’s example is a property with £50,000 of income, owned equally with a sibling, by someone with no self-employment income. Their qualifying income is £25,000. [GOV.UK’s qualifying income guidance](https://www.gov.uk/guidance/work-out-your-qualifying-income-for-making-tax-digital-for-income-tax) has the detail.",
          "There is one exception to “before expenses”. If you only receive notice of your share after expenses have been taken off, HMRC uses that figure.",
          "Your share is then added to the rest. Rent from properties you own alone and any self-employment turnover go on top. For example, a £25,000 share plus £8,000 of sole trader sales is £33,000, which is over £30,000.",
        ],
      },
      {
        heading: "Each owner is tested separately",
        paragraphs: [
          "The threshold applies to each person’s own qualifying income. One joint owner can be over the line and need MTD while the other is under it. Check your own total each year from your own return.",
          "Someone who joins keeps digital records and sends quarterly updates for their own property income, including their share of the joint let. [The combined income guide](/guides/mtd-combined-rental-and-self-employed-income) shows how property and trading income add up.",
        ],
      },
      {
        heading: "What else counts, and what does not",
        paragraphs: [],
        bullets: [
          "Counts: UK property income, foreign property income if you were UK resident, every self-employment, and property or trading income you are entitled to from a bare trust.",
          "Does not count: wages, dividends, pensions, your share of partnership profit, and income from UK REITs or property authorised investment funds.",
          "Sold a property? Its income still counts if you still have another self-employment or property source.",
          "New letting? HMRC scales up a short first period for sole traders, but landlords must annualise property income themselves.",
        ],
      },
      {
        heading: "Joint owners in England also register as landlords",
        paragraphs: [
          `Separate from MTD, the new Register your rental property service says each joint landlord of a private let in England must register. One owner registers the property and invites the others. This applies if you own part of the property and are entitled to possession, even if you are not named on the tenancy. Registration opens region by region from 15 December 2026. [Read the GOV.UK guidance](${registerGuide}). ${registerChecked}`,
        ],
      },
      {
        heading: "Joint ownership is not the partnership rule",
        paragraphs: [
          "Your share of profit from a partnership does not count towards qualifying income, and partnerships do not need MTD yet. That is a separate rule from owning a property jointly. If you are not sure whether your arrangement is a partnership, ask HMRC or an accountant before you rely on either.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does jointly owned rental income count in full for MTD?",
        answer:
          "No. Only your share counts. GOV.UK’s example is £50,000 of income split equally, giving £25,000 of qualifying income each.",
      },
      {
        question: "Is my share counted before or after expenses?",
        answer:
          "Before expenses, as with all qualifying income. The exception is if you only receive notice of your share after expenses are deducted. Then HMRC uses that figure.",
      },
      {
        question: "My partner and I own a flat together. Do we both need MTD?",
        answer:
          "It depends on each person’s own qualifying income. Your share of the rent is added to your other self-employment and property income. One owner can be over the threshold while the other is under.",
      },
      {
        question: "Does income from a property partnership count?",
        answer:
          "Your share of profit from a partnership as an individual partner does not count towards qualifying income, and partnerships do not currently need to use MTD.",
      },
    ],
    related: [
      {
        href: "/best-mtd-software-for-small-landlords",
        title: "Landlords with 1 to 3 properties",
        description: "Simple, low-cost tools for a small portfolio.",
      },
      {
        href: "/guides/mtd-30000-threshold-april-2027",
        title: "The £30,000 threshold",
        description: "Who starts on 6 April 2027.",
      },
      {
        href: "/best-mtd-software-for-landlords",
        title: "Landlord software",
        description: "The full landlord shortlist.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Joint property", path: "/guides/mtd-jointly-owned-property" },
    ],
    preset: { userType: "landlord", sort: "recommended" },
    explorerTitle: "Software for landlords",
    explorerIntro:
      "Filtered to tools listed for property income. Check with the provider how it records a share of a jointly owned property before you buy.",
  },
  {
    path: "/guides/sign-up-for-mtd-income-tax",
    title: "How to Sign Up for MTD for Income Tax",
    description:
      "When and how to sign up for Making Tax Digital for Income Tax, what you need, what happens if HMRC signs you up, and when you can opt out.",
    eyebrow: "Signing up",
    h1: "How to sign up for MTD for Income Tax",
    lede:
      "If you start on 6 April 2027, sign up before that date. You need your Self Assessment sign-in details and a tax return sent in the last two years. HMRC has also started signing people up itself, using only what it already holds.",
    sections: [
      {
        heading: "Before you start",
        paragraphs: [],
        bullets: [
          "You must be registered for Self Assessment and have sent a return in the last 2 years.",
          "Sign in with the same user ID and password you use for Self Assessment. You may be asked to prove your identity with a phone app and your passport or driving licence.",
          "Check you are not [exempt](/guides/mtd-exemptions). If you are, you do not sign up.",
          "Choose your software. GOV.UK says to check with the provider that it covers what you need.",
          "You still send a normal Self Assessment return for the year before you join.",
        ],
      },
      {
        heading: "What the sign-up asks for",
        paragraphs: [
          "Other income, such as wages or dividends, is not asked for here. You add it in your software before you send the tax return. [Sign up on GOV.UK](https://www.gov.uk/guidance/sign-up-for-making-tax-digital-for-income-tax).",
        ],
        bullets: [
          "Every self-employment and property income source, including any that have stopped since your last return.",
          "The start date of a business or letting, if it began in the last 2 tax years.",
          "The tax year you will start using MTD.",
          "For sole traders: your business name as it appears on invoices, your business address and your trade.",
        ],
      },
      {
        heading: "If HMRC signs you up",
        paragraphs: [
          "From September 2026, HMRC began signing up people who need MTD for 2026 to 2027 and had not done it themselves. It uses only the information it holds, which may miss recent changes, so check your income sources afterwards. [GOV.UK explains what to do next](https://www.gov.uk/guidance/check-what-to-do-if-hmrc-has-signed-you-up-for-making-tax-digital-for-income-tax).",
          "If all your self-employment and property income has stopped since your last return, tell HMRC before the next tax year starts. Otherwise you will still be expected to use MTD.",
        ],
      },
      {
        heading: "Signing up early, and opting out",
        paragraphs: [
          "You can volunteer for the current or the next tax year. If you join part way through a year, you send the quarterly updates you have missed so far. Volunteers have [their own penalty rules](https://www.gov.uk/guidance/penalties-for-income-tax-self-assessment-volunteers).",
          "Once you are in, you can opt out only if an amended return takes you under the threshold, or your qualifying income has been under it for 3 tax years in a row. The option appears in your HMRC online account only when you qualify. [GOV.UK covers changes of circumstance](https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/if-your-circumstances-change).",
          "You can change software at any time, though GOV.UK says the end of a tax year is easier. Keep your digital records for at least 5 years from each year’s submission deadline.",
        ],
      },
    ],
    faqs: [
      {
        question: "When should I sign up for MTD if I start in April 2027?",
        answer:
          "Before 6 April 2027. You still send your 2026 to 2027 return the normal way first.",
      },
      {
        question: "What do I need to sign up for MTD?",
        answer:
          "Your Self Assessment sign-in details, all your self-employment and property income sources (including any that have stopped since your last return), start dates for anything begun in the last 2 tax years, and, for sole traders, your business name, address and trade.",
      },
      {
        question: "Can HMRC sign me up without asking?",
        answer:
          "Yes. From September 2026, HMRC started signing up people who need MTD for 2026 to 2027 and had not signed up. It uses the information it already holds, so check the details afterwards.",
      },
      {
        question: "Can I leave MTD once I have joined?",
        answer:
          "Only in set cases: an amended return that takes you under the threshold, or qualifying income under the threshold for 3 tax years in a row. Otherwise you stay in, or carry on voluntarily.",
      },
    ],
    related: [
      {
        href: "/guides/mtd-exemptions",
        title: "Exemptions",
        description: "Check whether you need to sign up at all.",
      },
      {
        href: "/guides/mtd-30000-threshold-april-2027",
        title: "The £30,000 threshold",
        description: "The April 2027 group and its checklist.",
      },
      home,
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Signing up", path: "/guides/sign-up-for-mtd-income-tax" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    explorerTitle: "Choose software before you sign up",
    explorerIntro:
      "Filtered to tools listed for quarterly updates and the year-end return. Turn the filter off to see quarterly-only tools too.",
  },
  {
    path: "/guides/new-mtd-apps-will-they-last",
    title: "New MTD Apps: How to Check a Tool Will Last",
    description:
      "Lots of new MTD apps, some quickly built with AI. Six checks to see who runs a tool, whether you can get your records out, and what to do if it closes.",
    eyebrow: "Choosing safely",
    h1: "New MTD apps: how to check a tool will still be there",
    lede:
      "Before you rely on a new Making Tax Digital app, check who runs it, whether you can take your records with you, and what you would do if it closed. Plenty of new apps have appeared, and some are built fast, often with AI coding tools. That alone is not a problem.",
    sections: [
      {
        heading: "Why this matters for MTD",
        paragraphs: [
          "Under MTD your software holds your tax records, not just a spreadsheet you can open anywhere. GOV.UK says you must keep your digital records for at least 5 years from each year’s submission deadline. For 2026 to 2027, that means until at least 31 January 2033. [GOV.UK sets this out](https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/if-your-circumstances-change).",
          "So the question is not only “does it work today?” It is “will I still have my records, and a way to file, in a few years?” A tool that closes is fixable. A tool that closes with your only copy of your records is harder.",
        ],
      },
      {
        heading: "What HMRC’s list does and does not tell you",
        paragraphs: [
          "Start with HMRC’s software finder. GOV.UK says all software listed there has been through HMRC’s recognition process. It also says HMRC does not recommend any product or software provider. [Read GOV.UK’s software page](https://www.gov.uk/guidance/find-software-thats-compatible-with-making-tax-digital-for-income-tax).",
          "Being listed tells you the tool can send the submissions it is listed for. GOV.UK does not say the process checks how long a company has been trading, how it is funded, or how long it plans to run. Those checks are yours. Every tool in our finder was on HMRC’s list when we checked it, and each card shows which submissions it is listed for.",
        ],
      },
      {
        heading: "Six checks before you sign up",
        paragraphs: [
          "None of these need special knowledge. Most take a few minutes on the provider’s own website.",
        ],
        bullets: [
          "It is on HMRC’s list, for the submissions you need. Check both quarterly updates and the year-end tax return. Some tools are listed for the quarters only.",
          "You can see who runs it. Look for a company name and registered address on the website or in the terms. You can look up any UK company free on the [Companies House register](https://find-and-update.company-information.service.gov.uk/), including when it was set up and whether its accounts are filed on time.",
          "You can get your records out. Look for an export to a spreadsheet or CSV file in the help pages. Try it in a free trial before you commit a year of records.",
          "There is a real way to get help. A help centre, an email address or chat, and some sign of when they reply.",
          "Prices and cancellation are published. You should be able to see what you will pay, whether VAT is included, and how to leave.",
          "You know the plan B. If the tool closed tomorrow, which other product, or which accountant, would you move to?",
        ],
      },
      {
        heading: "Protect yourself, whichever tool you choose",
        paragraphs: [
          "Export your records at the end of each quarter and keep the file somewhere you control. It takes a minute and means you never depend on one company for your history.",
          "You can change MTD software at any time. GOV.UK says the end of a tax year is easier: you do not need to import earlier years into the new product. Part way through a year, you import or recreate the current year’s records in the new software. If you used bridging software, you must remove the link between the old tool and your records. [GOV.UK explains how to switch](https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/if-your-circumstances-change).",
          "If you keep records in a spreadsheet and use a bridging tool to send them, your records stay in your own file. Changing bridge is then mostly about the link, not the data. [Read about spreadsheet bridging](/mtd-bridging-software-for-spreadsheets).",
        ],
      },
      {
        heading: "Fair to new tools",
        paragraphs: [
          "New does not mean bad. Some of the most useful MTD tools are small and young, and established names have closed products before too. Being built quickly or with AI does not make a tool unsafe, and an older brand does not make it safe. The checks above work the same for both.",
          "Our scores already look at some of this. The Badger Score marks support and transparency, including a clear price, whether you can export your data and whether cancelling is explained. [See how the Badger Score works](/badger-score).",
        ],
      },
    ],
    faqs: [
      {
        question: "Is software on HMRC’s list safe to use?",
        answer:
          "It has passed HMRC’s recognition process for the submissions it is listed for. GOV.UK says HMRC does not recommend any product or provider, and it does not say the process checks how long a company will be around. Check who runs it and how to export your records too.",
      },
      {
        question: "What happens to my records if my MTD software closes?",
        answer:
          "That depends on the provider. You still have to keep your digital records for at least 5 years from each submission deadline, so export them regularly and keep a copy you control. You can then move to other software, as GOV.UK lets you change at any time.",
      },
      {
        question: "Is software built with AI a problem for MTD?",
        answer:
          "Not on its own. What matters is whether it is on HMRC’s list for the submissions you need, who runs it, whether you can export your records, and whether there is real support.",
      },
      {
        question: "Can I switch MTD software part way through the year?",
        answer:
          "Yes. GOV.UK says you can change at any time, though the end of a tax year is easier. Mid-year, you import or recreate the current year’s records in the new software. Only one product can make each submission.",
      },
    ],
    related: [
      {
        href: "/badger-score",
        title: "The Badger Score",
        description: "How we mark support, transparency and data export.",
      },
      {
        href: "/mtd-bridging-software-for-spreadsheets",
        title: "Spreadsheet bridging",
        description: "Keep your records in your own file and send them through a bridge.",
      },
      {
        href: "/guides/sign-up-for-mtd-income-tax",
        title: "How to sign up",
        description: "Choose software first, then sign up.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "New MTD apps", path: "/guides/new-mtd-apps-will-they-last" },
    ],
    preset: { sort: "recommended" },
    explorerTitle: "Tools we have checked against HMRC’s list",
    explorerIntro:
      "Sorted by our Recommended order. Each card shows which submissions the tool is listed for. Check the six points above on the provider’s own site before you sign up.",
  },
  {
    path: "/guides/mtd-if-you-use-spreadsheets",
    title: "MTD and Spreadsheets: Can I Keep Using Excel?",
    description:
      "Yes, you can keep your spreadsheet for MTD for Income Tax. What HMRC says it must hold, why you need bridging software, and the copy-and-paste rule.",
    eyebrow: "Common worry",
    h1: "“I already use spreadsheets.” Can I keep them for MTD?",
    lede:
      "Yes, you can keep using spreadsheets for MTD for Income Tax, as long as you add bridging software. GOV.UK says you can carry on using them. The bridging software reads the spreadsheet and sends your quarterly updates and tax return to HMRC.",
    sections: [
      {
        heading: "What changes",
        paragraphs: [
          "Your spreadsheet becomes your digital record. HMRC does not accept a spreadsheet on its own, because a spreadsheet cannot talk to HMRC. Bridging software connects to it and does the sending. [GOV.UK explains bridging software](https://www.gov.uk/guidance/choose-the-right-software-for-making-tax-digital-for-income-tax).",
          "You need this only for self-employment and property income and expenses. Your salary, pension or savings stay out of the spreadsheet.",
        ],
      },
      {
        heading: "What each row needs",
        paragraphs: [
          "GOV.UK asks for three things for every bit of income and every expense:",
        ],
        bullets: [
          "the amount",
          "the date you received the income or paid the expense",
          "a category, such as rent, repairs, sales or travel",
        ],
      },
      {
        heading: "The copy-and-paste rule",
        paragraphs: [
          "The spreadsheet and the bridging software must be digitally linked. Linked cells, importing a CSV file, uploading a file or an automatic transfer all count. [See HMRC’s list of digital links](https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/create-digital-records).",
          "Once a record has gone to HMRC in a quarterly update, you must not move it by hand. That means no retyping it into another cell or app, and no copy and paste. If you spot a mistake, fix it in the spreadsheet and let the link carry the change to your bridging software.",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "Starting from scratch? Our free [quarterly totals spreadsheet](/quarterly-totals-template) uses HMRC’s own categories and adds up each quarter for you. Then pick a bridge from the [bridging software shortlist](/mtd-bridging-software-for-spreadsheets) that can read your file. Check that it can also send the year-end tax return, or plan how you will send that.",
          "Not sure you need MTD yet? [Check your start date](/deadline-checker) first. Checked on GOV.UK on 9 December 2026.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I keep using Excel or Google Sheets for MTD for Income Tax?",
        answer:
          "Yes. GOV.UK says you can carry on using spreadsheets. You also need bridging software that links to them, so you can send quarterly updates and your tax return.",
      },
      {
        question: "Can I copy and paste figures into my MTD software?",
        answer:
          "Not once a record has been sent to HMRC in a quarterly update. GOV.UK says you must not move it by hand, by retyping or by copy and paste. Use a digital link such as linked cells, a CSV import or a file upload.",
      },
      {
        question: "Do I need a spreadsheet for each property?",
        answer:
          "No, not for UK property. GOV.UK treats all your UK properties as one UK property business, so one set of records covers them. Foreign properties need a separate record for each property.",
      },
    ],
    related: [
      {
        href: "/mtd-bridging-software-for-spreadsheets",
        title: "Bridging software",
        description: "Tools that read your spreadsheet and send it to HMRC.",
      },
      {
        href: "/quarterly-totals-template",
        title: "Free quarterly spreadsheet",
        description: "HMRC’s categories, with the quarter totals worked out.",
      },
      {
        href: "/guides/mtd-quarterly-deadlines",
        title: "Quarterly deadlines",
        description: "When each update is due.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Spreadsheets", path: "/guides/mtd-if-you-use-spreadsheets" },
    ],
    preset: { bridging: true, sort: "recommended" },
    explorerTitle: "Software that works with a spreadsheet",
    explorerIntro:
      "Filtered to bridging software. Turn on year-end filing to keep only bridges that can also send the tax return.",
  },
  {
    path: "/guides/mtd-if-you-are-also-employed",
    title: "Does My Salary Count Towards the MTD Threshold?",
    description:
      "No. Your PAYE salary stays out of the £30,000 and £20,000 MTD tests. Only self-employed takings and rent count, before expenses. Try the calculator.",
    eyebrow: "Common worry",
    h1: "Does my PAYE salary count towards the £30,000 MTD threshold?",
    lede:
      "No, a PAYE salary does not count towards the MTD threshold. HMRC adds up only your self-employment and rental income, before expenses. If that total is more than the threshold, you use MTD for that income. Your job carries on as normal through PAYE.",
    sections: [
      {
        heading: "What counts towards the threshold",
        paragraphs: [
          "GOV.UK calls it qualifying income: your total income from self-employment and property, before expenses. [Read HMRC’s rules](https://www.gov.uk/guidance/work-out-your-qualifying-income-for-making-tax-digital-for-income-tax).",
        ],
        bullets: [
          "Counts: sole trader takings and rent you receive.",
          "Does not count: your PAYE salary, dividends (including from your own company), the State Pension and private pensions.",
          "Expenses are not taken off. HMRC tests your takings and rent, not your profit.",
        ],
      },
      {
        heading: "Check your figures this January",
        paragraphs: [
          "The 2025 to 2026 tax return you send by 31 January 2027 is the one HMRC uses for the £30,000 test. If your self-employed takings plus rent on it are more than £30,000, you start MTD on 6 April 2027. Your salary is on the same return, but it is not part of the sum. [GOV.UK lists the thresholds by tax year](https://www.gov.uk/guidance/check-if-youre-eligible-for-making-tax-digital-for-income-tax). Checked on GOV.UK on 18 December 2026.",
          "The [MTD threshold calculator](/mtd-threshold-calculator) adds up your qualifying income from your takings, rent and salary, and shows your start date.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "Sam earns £45,000 from a job and £18,000 a year from a side business. Sam’s qualifying income is £18,000, not £63,000. The salary is left out.",
          "The £20,000 limit for April 2028 is tested on the 2026 to 2027 tax return. If Sam’s side business takes more than £20,000 that year, Sam starts MTD on 6 April 2028. [Check your own start date](/deadline-checker).",
        ],
      },
      {
        heading: "What you send, and what you do not",
        paragraphs: [
          "Your quarterly updates only cover your business or rental income and expenses. Your salary never goes in them. [GOV.UK explains quarterly updates](https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/send-quarterly-updates).",
          "At the end of the year you still send one tax return through your software, and it covers all your income. HMRC adds the PAYE details it already holds from your employer. You check those figures and add anything else, such as savings interest, before you submit.",
          "You can add your salary to your software during the year if you like. It is not sent in the quarterly updates, but it gives you a better estimate of your tax bill.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does my salary count towards the MTD £20,000 or £30,000 threshold?",
        answer:
          "No. GOV.UK says employment income taxed through PAYE does not count. Only gross self-employment and property income count.",
      },
      {
        question: "Is it my profit or my takings that count?",
        answer:
          "Your takings. Qualifying income is self-employment and property income before expenses, so £24,000 of takings with £6,000 of costs is £24,000, not £18,000.",
      },
      {
        question: "Do I include my salary in quarterly updates?",
        answer:
          "No. Quarterly updates cover only your self-employment and property income and expenses. Your salary is included in the year-end tax return, where HMRC adds the PAYE details it already holds.",
      },
      {
        question: "I have a job and a small rental. Do I need MTD?",
        answer:
          "Only if your gross rent, plus any self-employment income, is over the threshold for your year. Your salary is left out of the sum.",
      },
    ],
    related: [
      {
        href: "/mtd-threshold-calculator",
        title: "MTD threshold calculator",
        description: "Takings plus rent, before expenses, with your salary left out.",
      },
      {
        href: "/guides/mtd-combined-rental-and-self-employed-income",
        title: "Combined income",
        description: "How rent and self-employment are added together.",
      },
      {
        href: "/guides/mtd-20000-threshold-april-2028",
        title: "£20,000 from April 2028",
        description: "The threshold most side businesses will meet first.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Salary and MTD", path: "/guides/mtd-if-you-are-also-employed" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    explorerTitle: "Software that also sends the tax return",
    explorerIntro:
      "Your year-end return has to include your salary as well, so these tools are filtered to ones listed for the tax return. Turn the filter off to see quarterly-only tools too.",
  },
  {
    path: "/guides/mtd-two-businesses",
    title: "MTD With Two Businesses or Income Sources",
    description:
      "Two businesses, or a business and rentals? MTD needs separate records and quarterly updates for each, but one tax return and one point per missed deadline.",
    eyebrow: "Common worry",
    h1: "“I have two businesses.” What does MTD mean for me?",
    lede:
      "With two businesses under MTD for Income Tax, you keep separate records and send separate quarterly updates for each one, but still just one tax return a year. Both businesses are added together to decide whether you need MTD at all.",
    sections: [
      {
        heading: "One set of records per business",
        paragraphs: [
          "GOV.UK’s example is someone who is an electrician and a driving instructor. They keep one set of digital records for each, and send separate quarterly updates for each. [Read HMRC’s rules on records](https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/create-digital-records).",
        ],
        bullets: [
          "Each sole trader business: its own records and its own quarterly updates.",
          "UK rentals: all your UK properties count as one UK property business. One set of records and one update covers them.",
          "Foreign rentals: all count as one foreign property business, but you keep separate records for each foreign property.",
        ],
      },
      {
        heading: "Is it more work at deadline time?",
        paragraphs: [
          "Every update has the same four deadlines: 7 August, 7 November, 7 February and 7 May. Your software adds up each business and you send an update for each on the same day. [See every date](/guides/mtd-quarterly-deadlines).",
          "At the end of the year there is one tax return, covering everything.",
        ],
      },
      {
        heading: "The threshold adds them together",
        paragraphs: [
          "HMRC adds the gross income of all your businesses and rentals. Two businesses taking £12,000 each make £24,000, which is over the £20,000 limit for April 2028. [Read how it is added up](/guides/mtd-combined-rental-and-self-employed-income).",
        ],
      },
      {
        heading: "Can I use different software for each?",
        paragraphs: [
          "Yes. GOV.UK says you can use different products for different businesses, but only one product for each submission. Landlords cannot split their property updates across two products. [Read HMRC’s guidance on choosing software](https://www.gov.uk/guidance/choose-the-right-software-for-making-tax-digital-for-income-tax).",
          "Some apps charge for each business, others cover several on one plan. Check on the provider’s own site before you sign up. [Compare tools listed for both incomes](/best-mtd-software-for-landlord-and-sole-trader).",
        ],
      },
      {
        heading: "Penalties do not double up",
        paragraphs: [
          "If you miss a deadline, you get one penalty point for that deadline, even if updates for two businesses are late. [Read how points work](/guides/mtd-penalties). Checked on GOV.UK on 9 December 2026.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I send separate MTD quarterly updates for each business?",
        answer:
          "Yes. GOV.UK says you keep separate digital records and send separate quarterly updates for each self-employment business. All your UK rental properties count as one business.",
      },
      {
        question: "Do I get two penalty points if both updates are late?",
        answer:
          "No. You can only get one penalty point per deadline, even if you have more than one business and send more than one update late.",
      },
      {
        question: "Do I need two tax returns?",
        answer: "No. You send one tax return each year, covering all your income.",
      },
      {
        question: "Can I use one app for my business and another for my rentals?",
        answer:
          "Yes. HMRC allows a different product for each business, as long as one product makes each submission.",
      },
    ],
    related: [
      {
        href: "/best-mtd-software-for-landlord-and-sole-trader",
        title: "Software for both incomes",
        description: "Tools listed for self-employment and property.",
      },
      {
        href: "/guides/mtd-combined-rental-and-self-employed-income",
        title: "Combined income",
        description: "How HMRC adds your incomes together.",
      },
      {
        href: "/guides/mtd-jointly-owned-property",
        title: "Jointly owned property",
        description: "What to do when you share a rental with someone.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Two businesses", path: "/guides/mtd-two-businesses" },
    ],
    preset: { userType: "both", sort: "recommended" },
    explorerTitle: "Software listed for both income types",
    explorerIntro:
      "Filtered to tools HMRC lists for self-employment and property. Check each provider’s own site for how many businesses one plan covers.",
  },
  {
    path: "/guides/mtd-missed-quarterly-update",
    title: "Missed an MTD Quarterly Update? What to Do",
    description:
      "Missed an MTD quarterly update? Send it soon. No penalty points for late updates in your first year. After that, one point per deadline, and £200 at four.",
    eyebrow: "Common worry",
    h1: "“What if I miss a quarter?” What happens next",
    lede:
      "If you miss an MTD quarterly update, send it as soon as you can. If you joined in April 2026 or join in April 2027, late updates earn no penalty point in your first tax year. After that, a missed deadline earns one point, and only at four points do you get a £200 penalty.",
    sections: [
      {
        heading: "In your first tax year",
        paragraphs: [
          "If you join from 6 April 2026 or 6 April 2027, there are no penalty points for late quarterly updates in your first tax year. You still need to send every update before you can submit your tax return. A late tax return still earns a point. [Read HMRC’s penalty rules](https://www.gov.uk/guidance/penalties-for-making-tax-digital-for-income-tax).",
          "For a 6 April 2026 start, that covers the update due on 7 February 2027, for 6 April 2026 to 5 January 2027. The first quarterly deadline that can earn a point is 7 August 2027. [When penalty points start](/guides/mtd-penalty-points-from-august-2027). Checked on GOV.UK on 18 December 2026.",
        ],
      },
      {
        heading: "After your first year",
        paragraphs: [
          "One late update is a point, not a fine. HMRC writes to you about each point, and the letter explains how to appeal if you think it is wrong.",
        ],
        bullets: [
          "Each missed deadline earns one penalty point.",
          "Nothing is charged until you reach 4 points. Then you get a £200 penalty, and £200 for each missed deadline after that.",
          "You only get one point per deadline, even if updates for two businesses are late.",
          "Below 4 points, each point is removed 24 months after the deadline you missed.",
        ],
      },
      {
        heading: "Fixing a mistake is not the same as missing a deadline",
        paragraphs: [
          "Each update shows your totals from 6 April to the end of the quarter. So if you got a figure wrong, correct it in your records and it is picked up in your next update. You do not need to resend the old one. [GOV.UK explains quarterly updates](https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/send-quarterly-updates).",
          "If you had no income or costs that quarter, you still need to send an update to tell HMRC.",
        ],
      },
      {
        heading: "Make it hard to miss",
        paragraphs: [
          "Every update is due on the 7th: 7 August, 7 November, 7 February and 7 May. You can send it any time after the quarter ends, so there is no need to wait for the deadline. [See every date](/guides/mtd-quarterly-deadlines), or [check when you start](/deadline-checker). Checked on GOV.UK on 9 December 2026.",
        ],
      },
    ],
    faqs: [
      {
        question: "What happens if I miss an MTD quarterly update?",
        answer:
          "In your first MTD tax year, nothing: there are no penalty points for late quarterly updates, but you must send them before your tax return. After that, each missed deadline earns one point, and a £200 penalty starts at 4 points.",
      },
      {
        question: "Is there a fine for one late quarterly update?",
        answer:
          "No. One late update earns one penalty point. A £200 penalty only applies once you reach 4 points.",
      },
      {
        question: "Do I need to resend an update if I made a mistake?",
        answer:
          "Usually not. Each update covers the tax year so far, so correct your records and the change goes into the next update. You may need to resend your fourth update if you change your records after sending it.",
      },
      {
        question: "Do I send an update if I earned nothing that quarter?",
        answer: "Yes. GOV.UK says you must still send a quarterly update to tell HMRC.",
      },
    ],
    related: [
      {
        href: "/guides/mtd-penalties",
        title: "MTD penalties in full",
        description: "Points, £200 penalties and late payment rates.",
      },
      {
        href: "/guides/mtd-quarterly-deadlines",
        title: "Quarterly deadlines",
        description: "Every date for 2026/27 and 2027/28.",
      },
      {
        href: "/deadline-checker",
        title: "Start-date checker",
        description: "When your first update is due.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Missed a quarter", path: "/guides/mtd-missed-quarterly-update" },
    ],
    preset: { sort: "recommended" },
    explorerTitle: "Software that sends your quarterly updates",
    explorerIntro:
      "Sorted by our Recommended order. Before you sign up, check on the provider’s own site how it reminds you when an update is due.",
  },
  {
    path: "/guides/mtd-for-uber-and-taxi-drivers",
    title: "MTD for Uber, Bolt and Taxi Drivers",
    description:
      "MTD for self-employed taxi, private hire and ride-hailing drivers: fares count before the app’s fee, 2026 to 2027 mileage rates, and what apps tell HMRC.",
    eyebrow: "Trade guide",
    h1: "MTD for Uber, Bolt and taxi drivers",
    lede:
      "Self-employed taxi, private hire and ride-hailing drivers count their full fares towards the MTD threshold, before the app takes its fee. Otherwise MTD for Income Tax works the same way as for any sole trader. The parts that catch drivers out are the app’s fee, mileage and what the app reports to HMRC.",
    sections: [
      {
        heading: "Your fares count, before the app’s fee",
        paragraphs: [
          `GOV.UK says qualifying income is your total self-employment and property income before expenses. For a driver that means every fare, before the app or the operator takes its cut. [Read GOV.UK’s rules](${govUk.qualifying}). ${tradeChecked}`,
          `If the app pays you after taking its fee, GOV.UK says to find out the full amount of income before expenses were taken off, and make a digital record of that full amount. Record the fee as an expense. [GOV.UK sets out the records](${govUk.records}).`,
          "An example: a driver takes £36,000 in fares in a year and the app keeps £9,000 in fees. Qualifying income is £36,000, not £27,000. Over £30,000 on the 2025 to 2026 tax return means MTD starts on 6 April 2027. [Check your start date](/deadline-checker).",
        ],
      },
      {
        heading: "Mileage and car costs",
        paragraphs: [
          `You can claim your actual car costs, or use simplified expenses with a flat rate per business mile. If you are sure you will use the flat rate, GOV.UK says you do not need digital records of your actual vehicle costs. [See GOV.UK’s mileage rates](${govUk.vehicles}). ${tradeChecked}`,
        ],
        bullets: [
          "Cars and vans, first 10,000 business miles: 55p a mile for 2026 to 2027. It was 45p before 6 April 2026.",
          "Cars and vans, after 10,000 miles: 25p a mile.",
          "Motorcycles: 24p a mile.",
          "You cannot use the flat rate for a vehicle you have already claimed capital allowances on, or already included as an expense.",
        ],
      },
      {
        heading: "What the apps tell HMRC",
        paragraphs: [
          `GOV.UK says digital platforms collect details of the people who provide services through them, such as driving a taxi, and send them to HMRC each year by the following January. GOV.UK also says a platform reporting you does not on its own mean you owe tax. If you drive as a business, your fares go on your tax return as they always have. [Read GOV.UK’s page on platforms](${platformsPage}).`,
          "Your own records should match what the app pays out once fees are added back, so keep the app’s weekly or monthly statements.",
        ],
      },
      sendSection,
    ],
    faqs: [
      {
        question: "Does MTD count my Uber earnings before or after Uber’s fee?",
        answer:
          "Before. GOV.UK says qualifying income is income before expenses, and to record the full amount of income when someone pays you after taking a fee. The fee is an expense.",
      },
      {
        question: "Can I still use the mileage rate under MTD?",
        answer:
          "Yes. For 2026 to 2027 a car or van is 55p a mile for the first 10,000 business miles and 25p after that. You cannot use it for a vehicle you have already claimed capital allowances on.",
      },
      {
        question: "Does Uber tell HMRC what I earn?",
        answer:
          "GOV.UK says digital platforms send HMRC details of people who provide services through them, such as driving a taxi, each year by the following January. That does not on its own mean you owe tax.",
      },
    ],
    related: [
      checkerLink,
      {
        href: "/making-tax-digital-for-sole-traders",
        title: "MTD for sole traders",
        description: "Records, expenses and mileage in plain English.",
      },
      calculatorLink,
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Taxi and app drivers", path: "/guides/mtd-for-uber-and-taxi-drivers" },
    ],
    preset: { userType: "sole", features: ["mobileApp", "mileage"], sort: "recommended" },
    explorerTitle: "Software with a phone app and mileage tracking",
    explorerIntro:
      "Tools listed for sole traders that publish a phone app and mileage tracking. Turn the feature filters off to see the rest.",
  },
  {
    path: "/guides/mtd-for-cis-subcontractors",
    title: "MTD for CIS Subcontractors and Builders",
    description:
      "MTD for self-employed CIS subcontractors: why pay before CIS deductions counts, how deductions reach your tax return, and software that tracks them.",
    eyebrow: "Trade guide",
    h1: "MTD for CIS subcontractors",
    lede:
      "Self-employed subcontractors in the Construction Industry Scheme (CIS) count their full pay towards the MTD threshold, before the contractor’s deduction. Otherwise MTD for Income Tax applies to you like any other sole trader.",
    sections: [
      {
        heading: "Your pay before deductions counts",
        paragraphs: [
          `GOV.UK says qualifying income is your total self-employment and property income before expenses. Under CIS, GOV.UK also says a self-employed subcontractor records total pay before deductions as income. So the threshold is tested on what you earned, not what landed in your bank. [Read GOV.UK’s rules](${govUk.qualifying}). ${tradeChecked}`,
          "An example: you invoice £40,000 in a year and your contractors deduct 20%, so £32,000 reaches your bank. Your qualifying income is £40,000. Over £30,000 on the 2025 to 2026 tax return means MTD starts on 6 April 2027. [Check your start date](/deadline-checker).",
        ],
        bullets: [
          "Registered subcontractors: a contractor deducts 20% and passes it to HMRC.",
          "Not registered: contractors deduct 30% instead.",
          "With gross payment status, contractors take no deduction in advance.",
        ],
      },
      {
        heading: "What happens to the deductions",
        paragraphs: [
          `GOV.UK says CIS deductions are advance payments towards your tax. [Read GOV.UK’s CIS guidance](${cisPage}).`,
          `Under MTD, the year-end tax return is sent from your software. GOV.UK lists CIS subcontractor deductions as information HMRC will add to it. Check those figures against the statements your contractors gave you before you submit. [GOV.UK on the tax return](${submitReturn}).`,
          "Through the year, keep a digital record of each payment at its full amount before the deduction. Keep your contractors’ statements too, because they back up your tax return.",
        ],
      },
      {
        heading: "Choosing software",
        paragraphs: [
          "Most MTD software can record income and expenses for a trade. Some also track CIS deductions for you, which saves adding them up at the year end. The list below is filtered to tools that publish CIS features. Check the provider’s own page for the detail.",
          "Not every free bank tool suits CIS. A 16 October 2026 review of Tide’s pages said its free MTD tools are not for sole traders on the Construction Industry Scheme.",
        ],
      },
      sendSection,
    ],
    faqs: [
      {
        question: "Is my MTD qualifying income before or after CIS deductions?",
        answer:
          "Before. GOV.UK says qualifying income is income before expenses, and a CIS subcontractor records total pay before deductions as income.",
      },
      {
        question: "Do I still get my CIS deductions back under MTD?",
        answer:
          "GOV.UK says CIS deductions are advance payments towards your tax. Under MTD, HMRC adds your CIS subcontractor deductions to the year-end tax return you send from your software. Check them before you submit.",
      },
      {
        question: "Can I use free bank MTD software for CIS work?",
        answer:
          "Check first. A 16 October 2026 review of Tide’s pages said its free MTD tools are not for sole traders on the Construction Industry Scheme. The software list on this page is filtered to tools that publish CIS features.",
      },
    ],
    related: [
      checkerLink,
      {
        href: "/making-tax-digital-for-sole-traders",
        title: "MTD for sole traders",
        description: "Records, expenses and mileage in plain English.",
      },
      {
        href: "/guides/mtd-quarterly-updates-vs-year-end-tax-return",
        title: "Quarterly updates vs the tax return",
        description: "What goes in each submission.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "CIS subcontractors", path: "/guides/mtd-for-cis-subcontractors" },
    ],
    preset: { userType: "sole", features: ["cis"], sort: "recommended" },
    explorerTitle: "Software that publishes CIS features",
    explorerIntro:
      "Tools listed for sole traders that say they track CIS deductions. Turn the CIS filter off to see the rest.",
  },
  {
    path: "/guides/mtd-for-airbnb-hosts",
    title: "MTD for Airbnb Hosts and Short-Term Lets",
    description:
      "MTD for Airbnb and short-let hosts: whole-property lets, the £7,500 Rent a Room scheme, when room income needs digital records, and platform reports.",
    eyebrow: "Trade guide",
    h1: "MTD for Airbnb hosts",
    lede:
      "Income from Airbnb or another booking site is property income, and it counts towards the MTD threshold before the site’s fees. How MTD affects you depends on whether you let a whole place or a room in your own home.",
    sections: [
      {
        heading: "Letting a whole property",
        paragraphs: [
          `Rent from a whole flat, house or holiday home counts towards your qualifying income, before expenses, like any other rent. [Read GOV.UK’s rules](${govUk.qualifying}). Since 6 April 2025 there are no special tax rules for furnished holiday lets, so a short let is taxed in line with other property income. [Our holiday lets guide](/guides/mtd-for-holiday-lets) has more. ${tradeChecked}`,
          `If the booking site pays you after taking its service fee, GOV.UK says to find out the full amount before expenses were taken off and make a digital record of that. Record the fee as an expense. [GOV.UK sets out the records](${govUk.records}).`,
        ],
      },
      {
        heading: "Letting a room in your own home",
        paragraphs: [
          `The Rent a Room scheme lets you earn up to £7,500 a year tax-free from letting furnished accommodation in your home. GOV.UK says the exemption is automatic if you earn less than the threshold, and you must fill in a tax return if you earn more. You cannot use it for a home converted into separate flats. [Read GOV.UK’s Rent a Room rules](${rentARoom}).`,
          `GOV.UK says you need digital records for all your property income, including your Rent a Room income, in either of these cases. The relief is then applied automatically. [GOV.UK sets out the records](${govUk.records}).`,
        ],
        bullets: [
          "You used Rent a Room relief and had income from another UK property on your last tax return.",
          "You had no other UK property income, but your gross UK property income on your last return was over the Rent a Room threshold.",
          "If you decide to claim Rent a Room relief after the tax year ends, GOV.UK says you record it when you resend your fourth quarterly update.",
          "The £1,000 property allowance cannot be used for a room in your own home.",
        ],
      },
      {
        heading: "What booking sites tell HMRC",
        paragraphs: [
          `GOV.UK says digital platforms collect details of people who rent out property through them, including each property’s address, and send them to HMRC each year by the following January. A platform reporting you does not on its own mean you owe tax. [Read GOV.UK’s page on platforms](${platformsPage}).`,
        ],
      },
      sendSection,
    ],
    faqs: [
      {
        question: "Does Airbnb income count towards the MTD threshold?",
        answer:
          "Yes, it is property income. GOV.UK says qualifying income is your total property and self-employment income before expenses, so the full booking income counts, not what is left after fees.",
      },
      {
        question: "I only let a room in my home. Do I need MTD?",
        answer:
          "Rent a Room income of up to £7,500 a year is tax-free and automatic. GOV.UK says you need digital records of it if you also had other UK property income on your last return, or if your gross UK property income on your last return was over the threshold.",
      },
      {
        question: "Does Airbnb report my income to HMRC?",
        answer:
          "GOV.UK says digital platforms send HMRC details of people who rent out property through them each year by the following January. That does not on its own mean you owe tax.",
      },
    ],
    related: [
      checkerLink,
      {
        href: "/making-tax-digital-for-landlords",
        title: "MTD for landlords",
        description: "Rent, property costs and joint ownership in plain English.",
      },
      {
        href: "/guides/mtd-for-holiday-lets",
        title: "MTD for holiday lets",
        description: "What changed when the holiday let rules ended.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Airbnb hosts", path: "/guides/mtd-for-airbnb-hosts" },
    ],
    preset: { userType: "landlord", sort: "recommended" },
    explorerTitle: "Software listed for landlords",
    explorerIntro:
      "Only tools HMRC listed for property income, in the same order as the main finder.",
  },
  {
    path: "/guides/mtd-for-holiday-lets",
    title: "MTD for Holiday Lets After the FHL Rules Ended",
    description:
      "MTD for holiday let owners: the furnished holiday lettings rules ended on 6 April 2025, so holiday lets now count towards MTD like other rent.",
    eyebrow: "Trade guide",
    h1: "MTD for holiday lets",
    lede:
      "Income from a holiday let counts towards the MTD threshold in the same way as your other rent. The special tax rules for furnished holiday lettings ended for Income Tax from 6 April 2025, so a holiday let is now treated like your other property income.",
    sections: [
      {
        heading: "What changed in April 2025",
        paragraphs: [
          `GOV.UK says the furnished holiday lettings rules stopped applying for Income Tax from 6 April 2025. A former holiday let business now forms part of your UK or overseas property business and is treated in line with all other property income and gains. [Read GOV.UK’s policy paper](${fhlPaper}). ${tradeChecked}`,
        ],
        bullets: [
          "Mortgage interest and other finance costs are now restricted to basic rate relief, as for other residential lets.",
          "A UK holiday let and an ordinary UK let are now part of the same UK property business.",
          "A holiday let abroad is part of an overseas property business.",
        ],
      },
      {
        heading: "How it counts for MTD",
        paragraphs: [
          `Your holiday let income counts towards qualifying income before expenses, added to any other rent and any self-employment income. A jointly owned holiday let counts at your share. [Read GOV.UK’s rules](${govUk.qualifying}). [Check your start date](/deadline-checker).`,
          "If the booking site or agent pays you after taking a fee, record the full booking income and the fee separately.",
          "If you let a holiday home abroad, choose software that HMRC lists for foreign property. The cards below say “Foreign property listed” where that applies.",
        ],
      },
      sendSection,
      cgtSection,
    ],
    faqs: [
      {
        question: "Do furnished holiday lettings still have special tax rules?",
        answer:
          "No. GOV.UK says the furnished holiday lettings rules stopped applying for Income Tax from 6 April 2025. Holiday lets are now part of your UK or overseas property business.",
      },
      {
        question: "Does holiday let income count towards the MTD threshold?",
        answer:
          "Yes. It is property income, and GOV.UK says qualifying income is your total property and self-employment income before expenses.",
      },
      {
        question: "Do I send separate updates for a holiday let and a normal let?",
        answer:
          "Not if both are in the UK. GOV.UK says a former holiday let business forms part of your UK property business, and you send quarterly updates for each property business. A holiday let abroad is part of an overseas property business.",
      },
      cgtFaq,
    ],
    related: [
      {
        href: "/best-mtd-software-for-landlords",
        title: "Best software for landlords",
        description: "The shortlist of tools listed for property income, with prices.",
      },
      {
        href: "/guides/mtd-for-airbnb-hosts",
        title: "MTD for Airbnb hosts",
        description: "Short lets and the Rent a Room scheme.",
      },
      {
        href: "/guides/mtd-jointly-owned-property",
        title: "Jointly owned property",
        description: "Shares, records and what to send when you own with someone else.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Holiday lets", path: "/guides/mtd-for-holiday-lets" },
    ],
    preset: { userType: "landlord", sort: "recommended" },
    explorerTitle: "Software listed for landlords",
    explorerIntro:
      "Only tools HMRC listed for property income. Look for “Foreign property listed” if your holiday let is abroad.",
  },
  {
    path: "/guides/connect-mtd-software-to-hmrc",
    title: "How to Connect Your MTD Software to HMRC",
    description:
      "How to authorise MTD for Income Tax software with HMRC, which sign-in to use, why you reconnect every 18 months, and the accounting period check.",
    eyebrow: "Getting started",
    h1: "How to connect your MTD software to HMRC",
    lede:
      "You connect MTD software to HMRC by authorising it, after you sign up for Making Tax Digital for Income Tax and before you start your records. It takes a few minutes, and you repeat it every 18 months.",
    sections: [
      {
        heading: "The steps",
        paragraphs: [
          `GOV.UK gives these steps for a sole trader or landlord. [Read HMRC’s guidance](${govUk.softwareReady}). ${connectChecked}`,
        ],
        bullets: [
          "In your software, choose the option to connect with HMRC.",
          "Sign in with the user ID and password you used when you signed up for Making Tax Digital for Income Tax.",
          "Pass the identity check, if you are asked to, with personal details and details from your identity documents.",
          "Give your software permission to connect with HMRC.",
        ],
      },
      {
        heading: "Reconnect every 18 months",
        paragraphs: [
          "GOV.UK says you need to repeat these steps every 18 months, but you will not need to pass the identity check again. Your software should remind you when it is time to reconnect. Do not ignore that reminder near a quarterly deadline.",
          "If an accountant or agent sends your updates, their firm connects its own software with its agent services account. They also reconnect every 18 months.",
        ],
      },
      {
        heading: "Check your accounting period before the first update",
        paragraphs: [
          "Your software will start with update periods that follow the tax year, 6 April to 5 April. If your accounting period runs from 1 April to 31 March, choose calendar periods in your software before you send your first quarterly update.",
          "GOV.UK says you cannot change your update periods after you have sent a quarterly update, so check this while you set up. [Quarterly deadlines](/guides/mtd-quarterly-deadlines) shows both sets of dates.",
        ],
      },
      {
        heading: "Why our testing stops at this step",
        paragraphs: [
          "When we test software, we use the app up to this screen and stop. We do not hand our own HMRC sign-in to a tool we are reviewing. So the filing marks in our Badger Scores come from HMRC’s software list and the provider’s own pages, not from a live submission. [How we test](/how-we-test).",
        ],
      },
    ],
    faqs: [
      {
        question: "Which sign-in do I use to connect MTD software to HMRC?",
        answer:
          "The user ID and password you used when you signed up for Making Tax Digital for Income Tax. You may also be asked to pass an identity check the first time.",
      },
      {
        question: "How often do I have to reconnect my MTD software?",
        answer:
          "Every 18 months. GOV.UK says you will not need to pass the identity check again, and your software should remind you when it is due.",
      },
      {
        question: "Can my accountant connect the software for me?",
        answer:
          "An agent connects their own firm’s software with the firm’s agent services account. They also need to repeat it every 18 months.",
      },
      {
        question: "I use 1 April to 31 March. What do I change?",
        answer:
          "Choose calendar update periods in your software before your first quarterly update. You cannot change them after you have sent an update.",
      },
    ],
    related: [
      {
        href: "/guides/sign-up-for-mtd-income-tax",
        title: "How to sign up",
        description: "What you need before you connect any software.",
      },
      {
        href: "/guides/mtd-quarterly-deadlines",
        title: "Quarterly deadlines",
        description: "Standard and calendar update periods, with due dates.",
      },
      home,
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Connecting software", path: "/guides/connect-mtd-software-to-hmrc" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    explorerTitle: "Software to connect",
    explorerIntro:
      "Filtered to tools listed for quarterly updates and the year-end return. Turn the filter off to see quarterly-only tools too.",
  },
  {
    path: "/guides/how-much-does-mtd-cost",
    title: "How Much Does MTD for Income Tax Cost?",
    description:
      "HMRC’s own estimate of what MTD for Income Tax costs a sole trader or landlord, what the software costs, the free routes, and what you can claim.",
    eyebrow: "Costs",
    h1: "How much does MTD for Income Tax cost?",
    lede:
      "HMRC estimates an average one-off cost of £320 and an extra £110 a year for each business that has to join. Your own cost can be £0 if you use a free plan or a bank deal, or more if you pay an accountant to switch you over.",
    sections: [
      {
        heading: "HMRC’s own estimate",
        paragraphs: [
          `HMRC’s policy paper on MTD for sole traders and landlords gives these averages for each business that has to join. [Read the policy paper on GOV.UK](${govUk.costPaper}). ${costChecked}`,
        ],
        bullets: [
          "Everyone who has to join: about £320 one-off and £110 a year.",
          "Qualifying income over £50,000: about £285 one-off and £115 a year.",
          "Qualifying income from £30,000 to £50,000: about £350 one-off and £110 a year.",
        ],
      },
      {
        heading: "What those figures include",
        paragraphs: [
          "The one-off cost covers time getting used to digital records and quarterly updates, training, new hardware for a small minority, and extra accountant or agent fees. The yearly cost covers software subscriptions for people moving from paper or spreadsheets, time spent on quarterly updates, bridging software for people who keep spreadsheets, and price rises on software they already use.",
          "HMRC says people already using digital tools may pay relatively little. It also says costs will differ from business to business.",
        ],
      },
      {
        heading: "What the software costs",
        paragraphs: [
          "Ongoing list prices for every tool on our list that HMRC lists for quarterly updates and the year-end return, A to Z. Short introductory offers are left out. Most accounting software is priced before VAT, so check the provider’s own page for the final figure.",
        ],
        bullets: costList,
      },
      {
        heading: "Ways to pay nothing",
        paragraphs: [
          "Several tools have a £0 plan that files the whole year, and some banks include MTD software free with a business account. If you want to keep your spreadsheet, a bridging tool can cost less than full accounting software. [Free MTD software](/free-mtd-software), [Free via a UK bank](/free-mtd-software-via-uk-banks) and [Bridging software](/mtd-bridging-software-for-spreadsheets) have the details.",
        ],
      },
      {
        heading: "You can claim the cost",
        paragraphs: [
          "HMRC’s policy paper says software and agent costs for business purposes are tax deductible, and that the one-off costs can be set against the business’s profits. Keep the receipts with your records.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does HMRC say MTD will cost me?",
        answer:
          "On average about £320 one-off and £110 a year for each business that has to join. For qualifying income over £50,000 it estimates £285 and £115. For £30,000 to £50,000 it estimates £350 and £110. These are averages, not a bill.",
      },
      {
        question: "Is MTD software free?",
        answer:
          "Some is. Several HMRC-listed tools have a £0 plan that files quarterly updates and the year-end return, and some banks include MTD software with a business account. Free plans usually have limits, so check them.",
      },
      {
        question: "Can I claim MTD software as a business expense?",
        answer:
          "Yes. HMRC’s policy paper says software and agent costs for business purposes are tax deductible.",
      },
    ],
    related: [
      {
        href: "/free-mtd-software",
        title: "Free MTD software",
        description: "£0 plans, and which of them file the tax return.",
      },
      {
        href: "/best-mtd-software",
        title: "Best MTD software",
        description: "The full list, ranked by our Badger Score.",
      },
      home,
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Costs", path: "/guides/how-much-does-mtd-cost" },
    ],
    preset: { yearEnd: true, sort: "price" },
    explorerTitle: "Software by price",
    explorerIntro:
      "Tools listed for quarterly updates and the year-end return, lowest ongoing price first.",
  },
  {
    path: "/guides/mtd-penalty-points-from-august-2027",
    title: "MTD Penalty Points Start 7 August 2027",
    description:
      "Joined MTD in April 2026? Late quarterly updates earn no points until 7 August 2027. From then it is one point per missed deadline, and £200 at four points.",
    eyebrow: "Common worry",
    h1: "Penalty points for late updates start on 7 August 2027",
    lede:
      "If you started MTD for Income Tax on 6 April 2026, the first deadline where a late quarterly update can earn you a penalty point is 7 August 2027. GOV.UK gives your first tax year no points for late updates, and that ends with the 2027 to 2028 tax year.",
    sections: [
      {
        heading: "Who this is for",
        paragraphs: [
          `You joined on 6 April 2026 if your 2024 to 2025 tax return showed more than £50,000 of qualifying income. GOV.UK says there are no penalty points for late quarterly updates in your first tax year, and that points for missed updates start after the last update deadline of that year. Its own example: for an April 2026 start, the first point you could get is for missing 7 August 2027. [Read HMRC’s penalty rules](${nowGovUk.penalties}). ${nowChecked}`,
          "If you join on 6 April 2027, the same rule gives you a first year with no points for late updates. Your first point-earning update deadline would then be 7 August 2028.",
        ],
      },
      {
        heading: "How the points work",
        paragraphs: ["A late update is a point, not a fine. HMRC writes to you about each point, and the letter tells you how to appeal."],
        bullets: [
          "Each missed quarterly update or tax return deadline earns one point.",
          "At 4 points you get a £200 penalty, and another £200 each time you miss a deadline after that.",
          "You only get one point per deadline, even if updates for two businesses are late.",
          "Below 4 points, each point is removed 24 months after the deadline you missed.",
          "At 4 points, all your points are removed once you have sent everything on time for 12 months, and sent anything outstanding from the 24 months before.",
          "MTD points are separate from any VAT penalty points.",
        ],
      },
      {
        heading: "The tax return can earn a point in your first year",
        paragraphs: [
          "The first-year break is for quarterly updates only. A late tax return earns a point from your first MTD year. For an April 2026 start, the new penalties apply to the 2026 to 2027 return, due by 31 January 2028. The 2025 to 2026 return, due by 31 January 2027, is still under the old penalties.",
        ],
      },
      {
        heading: "Paying late is a separate penalty",
        paragraphs: [
          "Late payment penalties are not points. They depend on how long you take to pay. In your first year of the new penalties you have 30 days from the due date before they start; after that it is 15 days.",
        ],
        bullets: [
          "For the 2027 to 2028 tax year: 4% of the tax owed at day 15, another 4% at day 30, then 10% a year on what is still owed, from day 31.",
          "For the 2026 to 2027 tax year the two steps are 3% each.",
          "Payments on account do not get late payment penalties. Late payment interest still applies.",
          "If you contact HMRC and agree a payment plan, penalties pause from the day you got in touch, as long as you keep to it.",
        ],
      },
      {
        heading: "Before 7 August 2027",
        paragraphs: [
          `Your first update of the 2027 to 2028 tax year covers 6 April to 5 July 2027. You can send it any time after 5 July, so there is no need to wait for the deadline. If you had no income or costs that quarter, you still send an update. [See every deadline](/guides/mtd-quarterly-deadlines). ${nowChecked}`,
          "Check that your software reminds you before each 7th. If it does not, put the four dates in your calendar: 7 August, 7 November, 7 February and 7 May.",
        ],
      },
    ],
    faqs: [
      {
        question: "When do MTD penalty points start?",
        answer:
          "For people who joined on 6 April 2026, late quarterly updates can earn points from the 7 August 2027 deadline, the first of their second MTD year. A late tax return can earn a point from the first year.",
      },
      {
        question: "How much is the MTD late submission penalty?",
        answer:
          "Nothing until you reach 4 points. Then you get a £200 penalty, and £200 for each missed deadline after that.",
      },
      {
        question: "Do points for late quarterly updates apply in 2026 to 2027?",
        answer:
          "No. GOV.UK says HMRC will not apply penalty points for late quarterly updates in the 2026 to 2027 tax year. You must still send them before you can submit your tax return.",
      },
      {
        question: "How do I get rid of penalty points?",
        answer:
          "Below 4 points, each point goes 24 months after the missed deadline. At 4 points, all points go once you have been on time for 12 months and sent anything outstanding from the previous 24 months.",
      },
    ],
    related: [
      missedQuarterLink,
      {
        href: "/guides/mtd-penalties",
        title: "MTD penalties in full",
        description: "Points, £200 penalties and late payment rates.",
      },
      {
        href: "/guides/mtd-quarterly-deadlines",
        title: "Quarterly deadlines",
        description: "Every date for 2026/27 and 2027/28.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Points from August 2027", path: "/guides/mtd-penalty-points-from-august-2027" },
    ],
    preset: { sort: "recommended" },
    explorerTitle: "Software that sends your quarterly updates",
    explorerIntro:
      "Sorted by our Recommended order. Before you sign up, check on the provider’s own site how it reminds you when an update is due.",
  },
  {
    path: "/guides/first-mtd-quarterly-update",
    title: "Your First MTD Quarterly Update, Step by Step",
    description:
      "Starting MTD in April 2027? Your first quarterly update covers 6 April to 5 July and is due by 7 August 2027. What goes in it, and how to send it.",
    eyebrow: "Common worry",
    h1: "Your first quarterly update, step by step",
    lede:
      "If MTD starts for you on 6 April 2027, your first quarterly update covers 6 April to 5 July 2027 and is due by 7 August 2027. It is a summary of totals, not a tax return, and your software works it out from your records.",
    sections: [
      {
        heading: "1. Check your update period before you send anything",
        paragraphs: [
          `Your software starts on standard update periods, which follow the tax year from 6 April. If your accounts run from 1 April to 31 March, GOV.UK says to use calendar update periods instead. You must choose that before your first update, because you cannot change it for the rest of the tax year once an update is sent. The deadlines are the same either way. [GOV.UK explains both](${govUk.quarterly}). ${nowChecked}`,
        ],
        bullets: [
          "Standard: 6 April to 5 July, due 7 August.",
          "Calendar: 1 April to 30 June, due 7 August.",
        ],
      },
      {
        heading: "2. Know what goes in it",
        paragraphs: [
          "An update holds totals for each income and expense category, the same categories as Self Assessment. HMRC does not see individual receipts or invoices. You do not need to make accounting or tax adjustments first.",
        ],
        bullets: [
          "One update for each business: each sole trader business, your UK property business and any foreign property business.",
          "Each update covers the tax year so far, so a mistake you fix in your records goes into the next one.",
          "No income or costs that quarter? You still send an update to tell HMRC.",
          "Jointly let property: you can send income only, and add your share of expenses after the year ends.",
        ],
      },
      {
        heading: "3. Send it once the quarter ends",
        paragraphs: [
          "You can send it any time from the day after the period ends up to and including 7 August. GOV.UK also lets you send it up to 10 days before the period ends if you know nothing else will come in, for example before a holiday. You can send updates more often if you like, as long as the last one covers the full period.",
          "If you have not connected your software to HMRC yet, do that first. [Our guide walks through it](/guides/connect-mtd-software-to-hmrc).",
        ],
      },
      {
        heading: "4. What you see afterwards",
        paragraphs: [
          "Your HMRC online account will say “You sent a quarterly update”. You can then see an estimate of your tax bill for the year so far, in your software and in your HMRC account. It will be less accurate if you have other income HMRC does not know about yet.",
        ],
      },
      {
        heading: "If you started in April 2026",
        paragraphs: [
          `Your first year is 2026 to 2027: updates by 7 August 2026, 7 November 2026, 7 February 2027 and 7 May 2027, then the tax return by 31 January 2028. GOV.UK says there are no penalty points for late quarterly updates that year, but you must send them all before your tax return. [Read when points start](/guides/mtd-penalty-points-from-august-2027). [See GOV.UK’s first-year timetable](${nowGovUk.firstTime}).`,
        ],
      },
    ],
    faqs: [
      {
        question: "When is my first MTD quarterly update due?",
        answer:
          "If you start on 6 April 2027, it covers 6 April to 5 July 2027 and is due by 7 August 2027. If you started on 6 April 2026, it was due by 7 August 2026.",
      },
      {
        question: "Is a quarterly update a tax return?",
        answer:
          "No. GOV.UK calls quarterly updates summaries, not tax returns. You still submit one tax return a year, by 31 January after the tax year ends.",
      },
      {
        question: "Can I send my first update early?",
        answer:
          "Yes, once the period has ended. You can also send it up to 10 days before the end if you do not expect any more income or costs in that period.",
      },
      {
        question: "Can I switch to calendar quarters later?",
        answer:
          "Not in the same tax year. You must choose calendar update periods in your software before you send your first update.",
      },
    ],
    related: [
      {
        href: "/guides/connect-mtd-software-to-hmrc",
        title: "Connect your software",
        description: "Link the software to HMRC before your first update.",
      },
      {
        href: "/quarterly-totals-template",
        title: "Free quarterly spreadsheet",
        description: "HMRC’s categories, with the quarter totals worked out.",
      },
      missedQuarterLink,
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "First quarterly update", path: "/guides/first-mtd-quarterly-update" },
    ],
    preset: { sort: "recommended" },
    explorerTitle: "Software that sends your quarterly updates",
    explorerIntro: "Sorted by our Recommended order: tools that also file the tax return come first.",
  },
  {
    path: "/guides/change-mtd-software",
    title: "Changing MTD Software: Mid-Year or Year End",
    description:
      "You can switch MTD software at any time, but GOV.UK says year end may be easier. What to move, what to keep for 5 years, and how a bridge changes.",
    eyebrow: "Common worry",
    h1: "Switching MTD software without losing your records",
    lede:
      "GOV.UK says you can change your MTD software at any time, but it may be easier at the end of the tax year. Mid-year, you bring this year’s records with you. Either way, you keep your old records for at least 5 years.",
    sections: [
      {
        heading: "Switching at the end of the tax year",
        paragraphs: [
          `This is the simple route. You do not need to import past years into the new software. You do need to store your old records securely and be able to get at them, so export them from the old software before you cancel it. [Read GOV.UK’s rules](${nowGovUk.circumstances}). ${nowChecked}`,
        ],
      },
      {
        heading: "Switching during the tax year",
        paragraphs: [
          "Each quarterly update covers the tax year so far, so the new software needs every record since 6 April. GOV.UK says you either import this year’s records into the new software, or create them again there.",
          "If you use bridging software with a spreadsheet, link the new bridge to your spreadsheet and remove the link between the old bridge and your records.",
        ],
      },
      {
        heading: "How long to keep the old records",
        paragraphs: [
          "At least 5 years from the submission deadline for each tax year. GOV.UK’s example: the 2026 to 2027 return is due by 31 January 2028, so you keep that year’s digital records until at least 31 January 2033.",
        ],
      },
      {
        heading: "Things that make a switch easier",
        paragraphs: ["These are our suggestions, not HMRC rules."],
        bullets: [
          "Before you pick a tool, check that it lets you export your records, for example as a spreadsheet. Our Badger Score marks data export for this reason.",
          "GOV.UK says you can use different software for different income sources, so you could move one business and leave the other.",
          "After switching, connect the new software to HMRC and check it shows your businesses before your next deadline.",
          "If you have an accountant, records do not move between agents on their own. Make sure the new agent can see past years.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I change MTD software mid-year?",
        answer:
          "Yes. GOV.UK says you can change at any time. Mid-year, you either import this tax year’s records into the new software or create them again there.",
      },
      {
        question: "Do I need to move old years into the new software?",
        answer:
          "No. If you switch at the end of a tax year you do not need to import earlier years, but you must keep those records safe and be able to get at them.",
      },
      {
        question: "How long must I keep MTD records?",
        answer:
          "At least 5 years from the submission deadline for each tax year. For 2026 to 2027, that is until at least 31 January 2033.",
      },
      {
        question: "Can I use two different MTD products?",
        answer:
          "Yes. GOV.UK says you may use different compatible software for different income sources.",
      },
    ],
    related: [
      {
        href: "/badger-score",
        title: "The Badger Score",
        description: "How we mark support, transparency and data export.",
      },
      {
        href: "/guides/connect-mtd-software-to-hmrc",
        title: "Connect your software",
        description: "Link new software to HMRC before your next update.",
      },
      {
        href: "/guides/new-mtd-apps-will-they-last",
        title: "Will a new app last?",
        description: "How to check a tool before you rely on it.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Changing software", path: "/guides/change-mtd-software" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    explorerTitle: "Software that files the tax return as well",
    explorerIntro:
      "If you are switching, a tool that does the quarterly updates and the tax return saves a second move in January.",
  },
  {
    path: "/guides/leave-mtd-if-income-falls",
    title: "Can I Leave MTD If My Income Falls?",
    description:
      "You can opt out of MTD for Income Tax after 3 years in a row below the threshold, or if an amended return takes you under it. How it works, from GOV.UK.",
    eyebrow: "Common worry",
    h1: "Can I leave MTD if my income drops?",
    lede:
      "You cannot leave MTD for Income Tax as soon as your income drops. GOV.UK says that once you are in, you can opt out if your qualifying income is below the threshold for 3 tax years in a row, or if you amend last year’s return and it takes you below. If you stop trading and letting altogether, you leave after that tax year.",
    sections: [
      {
        heading: "Three years in a row below the threshold",
        paragraphs: [
          `HMRC checks the third year using your fourth quarterly update, so you do not have to wait for that year’s tax return. [Read GOV.UK’s rules](${nowGovUk.circumstances}). ${nowChecked}`,
          "GOV.UK’s example: you started in April 2026. You can opt out after the 2028 to 2029 tax year if your qualifying income is £20,000 or less on your 2026 to 2027 return, on your 2027 to 2028 return, and on your fourth quarterly update for 2028 to 2029, sent by 7 May 2029. You would then not need MTD for 2029 to 2030.",
        ],
      },
      {
        heading: "If an amended return takes you below the threshold",
        paragraphs: [
          `You can also opt out if you amend the previous year’s return and it takes your qualifying income below the threshold. GOV.UK says a change made after the tax year starts that takes you below means you do not need MTD for that year. [GOV.UK explains how amendments count](${govUk.qualifying}).`,
        ],
      },
      {
        heading: "How opting out works",
        paragraphs: [
          "If you can opt out, the option appears in your HMRC online account. It only shows if you are eligible. If you opt out:",
        ],
        bullets: [
          "You stop keeping digital records and sending quarterly updates.",
          "Any updates already sent for that tax year are deleted.",
          "You still send a Self Assessment tax return for that year. You can use your MTD software for it, but you do not have to.",
          "You can stay in voluntarily instead. Your HMRC account will then show that you use MTD voluntarily.",
        ],
      },
      {
        heading: "If you stop trading or letting altogether",
        paragraphs: [
          `Tell HMRC the date in your online account, send the final quarterly update for the period that includes that date, and include the income in that year’s tax return, sent with MTD software. After that tax year you do not need MTD. Keep your records. [GOV.UK sets out the steps](${nowGovUk.incomeSources}).`,
          "Selling one rental while you keep others does not count: your UK lets are one property business, so you carry on as normal.",
        ],
      },
      {
        heading: "Exemptions are a different route",
        paragraphs: [
          "If using software is not reasonable for you, for example because of your age, health or where you live, you can apply for an exemption at any time. [See who is exempt](/guides/mtd-exemptions). GOV.UK says that if you become exempt in the 2027 to 2028 tax year you stay under the new penalties, with a 2-point threshold instead of 4.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I opt out of MTD if my income drops below £20,000?",
        answer:
          "Not after one year. GOV.UK says you can opt out once your qualifying income has been below the threshold for 3 tax years in a row, or if an amended return for last year takes you below it.",
      },
      {
        question: "What happens to my updates if I opt out?",
        answer:
          "Updates already sent for the tax year you opt out are deleted, and you send a normal Self Assessment return for that year.",
      },
      {
        question: "Do I need MTD if I stop being self-employed?",
        answer:
          "If all your self-employment and property income stops, you tell HMRC, send the final quarterly update and the tax return for that year with MTD software. After that tax year you do not need MTD.",
      },
    ],
    related: [
      {
        href: "/guides/mtd-exemptions",
        title: "Exemptions",
        description: "Who does not need MTD, and how to apply.",
      },
      {
        href: "/guides/mtd-new-business-or-property",
        title: "Starting or stopping a business",
        description: "When a new or ended income source changes your updates.",
      },
      checkerLink,
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Leaving MTD", path: "/guides/leave-mtd-if-income-falls" },
    ],
    preset: { sort: "price" },
    explorerTitle: "Software by price",
    explorerIntro:
      "If your income is falling, a free or cheap tool keeps the cost down while you still need MTD. Lowest ongoing price first.",
  },
  {
    path: "/guides/mtd-new-business-or-property",
    title: "MTD When You Start or Stop a Business or Let",
    description:
      "Started a new trade or rental while on MTD? Updates for it start after its first tax return. Stopped one? Tell HMRC by that quarter’s deadline.",
    eyebrow: "Common worry",
    h1: "Starting or stopping a business or a let under MTD",
    lede:
      "Another rental in the UK is not a new business: it joins your UK property business straight away. A brand new trade, or your first let, is a new income source, and GOV.UK gives you until after its first tax return before quarterly updates start.",
    sections: [
      {
        heading: "A new property is usually not a new income source",
        paragraphs: [
          `GOV.UK says all your UK lets are one UK property business, and all your lets abroad are one foreign property business. If you are already a UK landlord and let another UK property, you record its rent and costs from the day the rent starts, in the same quarterly update. [Read GOV.UK’s rules](${nowGovUk.incomeSources}). ${nowChecked}`,
        ],
      },
      {
        heading: "A new trade, or your first let",
        paragraphs: [
          "Add it in your HMRC online account, with its start date, before you submit the tax return that includes it. Check your software can report it. Quarterly updates for it start after that first tax return.",
          "GOV.UK’s example: a new business starts on 1 July 2026. It goes on the 2026 to 2027 tax return, due by 31 January 2028. Quarterly updates for it start from 6 April 2028. If you prefer, you can choose in your HMRC account to send updates for it from the day the income starts.",
        ],
        bullets: [
          "Income from a partnership, a limited company or a job is not added as an income source, but it still goes on your tax return.",
          "After you add a source, refresh your software if it does not show up.",
        ],
      },
      {
        heading: "When one business or let stops",
        paragraphs: [
          "Tell HMRC the date in your online account by the quarterly update deadline for the period it stopped, and send any updates still due for it. Keep sending updates for everything that carries on.",
          "GOV.UK’s example: income that stops in May 2026 needs the update due by 7 August 2026, and no more after that. It then goes on the 2026 to 2027 tax return.",
          "If you stop letting one UK property but still let others, your property business carries on and you do not need to tell HMRC.",
        ],
      },
      {
        heading: "When everything stops",
        paragraphs: [
          "Tell HMRC the date, send the final update for the period that includes it, and send that year’s tax return with MTD software. After that tax year you do not need MTD. [Read about leaving MTD](/guides/leave-mtd-if-income-falls).",
          "If a job, pension, dividends or savings interest stops, you do nothing in your HMRC account. It goes on your tax return.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I send updates for a business I started this year?",
        answer:
          "Not straight away. GOV.UK says you start updates for a new income source after you have submitted a tax return that includes it, unless you choose to start sooner.",
      },
      {
        question: "Is a second rental property a new business for MTD?",
        answer:
          "No. All your UK lets are one UK property business, so you record the new property’s rent and costs in the same updates from when the rent starts.",
      },
      {
        question: "How do I tell HMRC a business has stopped?",
        answer:
          "Enter the date it stopped in your HMRC online account, by the quarterly update deadline for the period it stopped, and send any updates still due for it.",
      },
    ],
    related: [
      {
        href: "/guides/mtd-two-businesses",
        title: "Two businesses",
        description: "Separate records and updates for each trade.",
      },
      {
        href: "/guides/mtd-combined-rental-and-self-employed-income",
        title: "Combined income",
        description: "How HMRC adds rent to trading income.",
      },
      {
        href: "/best-mtd-software-for-landlord-and-sole-trader",
        title: "Software for both incomes",
        description: "Tools listed for self-employment and property.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "New or stopped business", path: "/guides/mtd-new-business-or-property" },
    ],
    preset: { userType: "both", sort: "recommended" },
    explorerTitle: "Software for a trade and a rental",
    explorerIntro:
      "Tools listed for sole traders and landlords, so a new income source can sit in the same product. Check each provider’s plan for more than one business.",
  },
  {
    path: "/guides/mtd-pension-and-rental-income",
    title: "MTD for Retired Landlords: Do Pensions Count?",
    description:
      "Your State Pension and private pensions do not count towards MTD qualifying income. Only your rent and self-employment do. Worked examples from GOV.UK rules.",
    eyebrow: "Common worry",
    h1: "Retired with rental income? Your pension does not count",
    lede:
      "A State Pension or private pension does not count towards the MTD threshold. GOV.UK says qualifying income is your self-employment and property income before expenses. So it is your rent, not your pension, that decides whether and when MTD starts for you.",
    sections: [
      {
        heading: "What counts and what does not",
        paragraphs: [
          `HMRC looks at your previous year’s tax return. [Read GOV.UK’s rules](${govUk.qualifying}). ${nowChecked}`,
        ],
        bullets: [
          "Counts: rent before expenses, from UK lets and, if you are UK resident, lets abroad. Your share if you own jointly.",
          "Counts: any self-employed turnover, for example consultancy in retirement.",
          "Does not count: State Pension and private pensions.",
          "Does not count: wages, dividends and your share of a partnership’s profit.",
        ],
      },
      {
        heading: "Two worked examples",
        paragraphs: ["These use the dates GOV.UK publishes."],
        bullets: [
          "£15,000 of pensions and £26,000 of rent on your 2025 to 2026 return: qualifying income is £26,000, under £30,000, so MTD does not start in April 2027. If your 2026 to 2027 return also shows more than £20,000, it starts on 6 April 2028.",
          "A couple who own a let jointly, with £36,000 of rent split equally: each has £18,000 of qualifying income from it.",
        ],
      },
      {
        heading: "Your pension still goes on the tax return",
        paragraphs: [
          "MTD changes how you report the rent, not what you report. Your pension income still goes on your yearly tax return. HMRC adds information it already holds, such as PAYE, and you add the rest in your software before you submit.",
        ],
      },
      {
        heading: "If software is not realistic for you",
        paragraphs: [
          "HMRC accepts that age, a health condition or a disability can stop some people using a computer, tablet or phone for their records. You can apply to be exempt as digitally excluded. HMRC decides each case on its facts, and having only a few records is not enough on its own. [See who is exempt](/guides/mtd-exemptions).",
          "If a family member or an accountant keeps your records in MTD software and sends them for you, that meets the rules.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does my State Pension count towards MTD?",
        answer:
          "No. GOV.UK lists the State Pension and private pensions as income that does not count towards qualifying income. Only self-employment and property income before expenses count.",
      },
      {
        question: "I am retired and let one property. Do I need MTD?",
        answer:
          "Only if your rent, before expenses, is over the threshold: more than £30,000 on your 2025 to 2026 return means 6 April 2027, and more than £20,000 on your 2026 to 2027 return means 6 April 2028.",
      },
      {
        question: "Can I be exempt from MTD because of my age?",
        answer:
          "Age is one of HMRC’s examples for the digitally excluded exemption, if it stops you using a computer, tablet or phone to keep records. You have to apply, and HMRC decides case by case.",
      },
    ],
    related: [
      {
        href: "/guides/mtd-if-you-are-also-employed",
        title: "Also employed?",
        description: "Why your salary does not count either.",
      },
      {
        href: "/best-mtd-software-for-small-landlords",
        title: "Landlords with 1 to 3 properties",
        description: "Free and cheap plans sized for a small portfolio.",
      },
      {
        href: "/guides/mtd-exemptions",
        title: "Exemptions",
        description: "Who is exempt, and how to apply.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Pensions and rent", path: "/guides/mtd-pension-and-rental-income" },
    ],
    preset: { userType: "landlord", sort: "recommended" },
    explorerTitle: "Software for landlords",
    explorerIntro: "Tools listed for property income, in our Recommended order.",
  },
  {
    path: "/guides/mtd-for-online-sellers",
    title: "MTD for Online Sellers: eBay, Etsy, Vinted",
    description:
      "Selling online? Clearing out your loft is not trading. Buying or making things to sell usually is, and those sales count towards the MTD threshold.",
    eyebrow: "Trade guide",
    h1: "MTD for online sellers",
    lede:
      "Selling your own unwanted things online is not usually a business, and MTD does not come into it. Buying or making things to sell for a profit usually is trading, and if your sales are over the threshold, MTD applies to you like any sole trader.",
    sections: [
      {
        heading: "Personal items or trading?",
        paragraphs: [
          `GOV.UK says you probably do not pay Income Tax on personal possessions you sell, such as clothes or furniture, however many you sell. If you buy things intending to sell them for a profit, or make things to sell, you are probably trading. [Read GOV.UK’s guidance on online income](${nowGovUk.onlinePlatforms}). ${nowChecked}`,
        ],
        bullets: [
          "Selling one personal item for more than £6,000 may mean Capital Gains Tax.",
          "Trading income of £1,000 or less in a tax year can be covered by the trading allowance.",
          "Over £1,000 of trading income means you register for Self Assessment.",
        ],
      },
      {
        heading: "When MTD starts for a seller",
        paragraphs: [
          `Qualifying income is your sales before expenses, added to any other self-employment and rent. If the platform pays you after taking its fees, GOV.UK says to record the full amount of the sale and record the fees as an expense. [GOV.UK sets out the records](${govUk.records}).`,
          "An example: £34,000 of sales on your 2025 to 2026 return, before postage and fees. That is over £30,000, so MTD starts on 6 April 2027. [Check your start date](/deadline-checker).",
        ],
      },
      {
        heading: "What the platforms tell HMRC",
        paragraphs: [
          `Since 1 January 2024, UK digital platforms report sellers’ details and income to HMRC each year, by the following January. They do not report you if you make fewer than 30 sales of goods in a calendar year and receive less than 2,000 euros (about £1,700). [Read GOV.UK’s page on platforms](${platformsPage}).`,
          "GOV.UK says a report does not on its own mean you owe tax. The platform sends you a copy, by calendar year and after fees. Your tax year runs from 6 April to 5 April, so you still need your own records.",
        ],
      },
      sendSection,
    ],
    faqs: [
      {
        question: "Do I need MTD if I sell on eBay or Vinted?",
        answer:
          "Only if you are trading and your sales, with any other self-employment and rent, are over the threshold: more than £30,000 on your 2025 to 2026 return means 6 April 2027. Selling your own unwanted things is not usually trading.",
      },
      {
        question: "Does MTD count my sales before or after the platform’s fees?",
        answer:
          "Before. Qualifying income is income before expenses. Record the full sale and the fees as an expense.",
      },
      {
        question: "Will the platform tell HMRC about my sales?",
        answer:
          "If you make 30 or more sales of goods, or receive 2,000 euros or more, in a calendar year, the platform reports your details and income to HMRC. That does not on its own mean you owe tax.",
      },
    ],
    related: [
      checkerLink,
      {
        href: "/making-tax-digital-for-sole-traders",
        title: "MTD for sole traders",
        description: "Records, expenses and mileage in plain English.",
      },
      calculatorLink,
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Online sellers", path: "/guides/mtd-for-online-sellers" },
    ],
    preset: { userType: "sole", sort: "recommended" },
    explorerTitle: "Software for sole traders",
    explorerIntro:
      "Tools listed for sole traders. Check on each provider’s site whether it can import your platform’s sales report.",
  },
  {
    path: "/guides/mtd-for-foreign-property-landlords",
    title: "MTD for Landlords With Property Abroad",
    description:
      "Let a property abroad? If you are UK resident its rent counts towards MTD. You keep records for each property and send one foreign property update.",
    eyebrow: "Trade guide",
    h1: "MTD for landlords with property abroad",
    lede:
      "If you are UK tax resident, rent from a property abroad counts towards MTD, just like UK rent. You keep records for each foreign property, and send one quarterly update for all of them. Not every MTD tool can do it.",
    sections: [
      {
        heading: "Does foreign rent count?",
        paragraphs: [
          `If you are UK tax resident, yes. GOV.UK’s example is a UK sole trader who lets a property in France: both incomes count towards qualifying income. If you are not UK tax resident, only UK property income and self-employment declared on your UK return count. [Read GOV.UK’s rules](${govUk.qualifying}). ${nowChecked}`,
          "If you filled in the residence pages (SA109) on your 2024 to 2025 return, read the exemptions first: that was an automatic exemption until April 2027. Autumn Budget 2026 also added an exemption for people who become non-UK resident. [See exemptions](/guides/mtd-exemptions).",
        ],
      },
      {
        heading: "Records and updates",
        paragraphs: [
          `All your lets abroad are one foreign property business, separate from your UK property business. [GOV.UK explains the records](${govUk.records}).`,
        ],
        bullets: [
          "Keep separate digital records for each foreign property.",
          "If you let a foreign property jointly, record your share.",
          "Your software adds them together into one foreign property update each quarter.",
          "If you also let in the UK, that is a second update for the UK property business, on the same dates.",
          "Another property abroad joins the same foreign property business. It is not a new income source.",
        ],
      },
      {
        heading: "Software that is listed for foreign property",
        paragraphs: [
          `HMRC’s finder shows foreign property as a separate income source. Of the tools on this site, these were listed for it: ${foreignPropertyTools.map((tool) => tool.name).join(", ")}. [See every product on HMRC’s list](/hmrc-recognised-mtd-software).`,
        ],
      },
    ],
    faqs: [
      {
        question: "Does rent from a property abroad count for MTD?",
        answer:
          "Yes, if you are UK tax resident. It counts towards qualifying income with your UK rent and self-employment. If you are not UK resident, only UK property income and UK-declared self-employment count.",
      },
      {
        question: "Do I send a separate update for each foreign property?",
        answer:
          "No. You keep separate records for each property, but all your lets abroad are one foreign property business with one quarterly update.",
      },
      {
        question: "Can every MTD tool handle foreign property?",
        answer:
          "No. HMRC’s finder lists foreign property as its own income source, and some tools are listed for UK property only. Check the listing before you buy.",
      },
    ],
    related: [
      hmrcListLink,
      {
        href: "/compare/clear-books-vs-sage",
        title: "Clear Books vs Sage",
        description: "A free plan for one foreign property against one without.",
      },
      {
        href: "/best-mtd-software-for-landlords",
        title: "Best for landlords",
        description: "The landlord shortlist, sorted landlord-first.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Property abroad", path: "/guides/mtd-for-foreign-property-landlords" },
    ],
    onlyIds: foreignPropertyTools.map((tool) => tool.id),
    preset: { userType: "landlord", sort: "recommended" },
    explorerTitle: "Landlord software listed for foreign property",
    explorerIntro: "Only tools HMRC’s finder listed for foreign property, in our Recommended order.",
  },  {
    path: "/guides/free-mtd-software-no-credit-card",
    title: "Free MTD Software With No Credit Card Needed",
    description:
      "Free MTD software you can sign up to without a card, from our own sign-ups: Pandle, flonancial, Clear Books, Zoho Books, and trials that skip the card.",
    eyebrow: "Hands-on findings",
    h1: "Free MTD software with no credit card needed",
    lede:
      "Pandle, flonancial, Clear Books and Zoho Books all have £0 plans that file the quarterly updates and the tax return without asking for a card. We signed up to them ourselves in December 2026. Several paid tools also run a free trial with no card. One trial, Landlord Vision’s, went straight to a card checkout.",
    sections: [
      {
        heading: "Free plans we signed up to",
        paragraphs: [
          "Each of these has a £0 plan, HMRC lists the product for quarterly updates and the tax return, and none asked for a card at sign-up. [How we test](/how-we-test).",
        ],
        bullets: [
          "Pandle: easy sign-up with no card and a short setup wizard. Bank imports work on the free plan. Pro is £5 + VAT a month if you want more. Tested 3 December 2026.",
          "flonancial: no card. You confirm your email and go straight to the dashboard, which fills up once you connect to HMRC. A free spreadsheet bridge with no paid plan, for straightforward cases under £90,000 a year. Tested 3 December 2026.",
          "Clear Books: no card. We signed up for the £0 Free Property plan, confirmed the email and went straight into the app. There are free plans for sole traders and one foreign property too, and bank feeds come with the £5 + VAT plan. Tested 3 December 2026.",
          "Zoho Books: no card on the sign-up form, which asks for a mobile number instead. A £0 plan that files both submissions, with bank feeds on paid plans. Tested 3 December 2026.",
        ],
      },
      {
        heading: "Free trials with no card",
        paragraphs: [
          "These are paid tools, so the trial ends and you choose a plan. None asked for a card to start.",
        ],
        bullets: [
          "Hammock: a 30-day trial with a short sign-up and no card. Landlords only, from £8 + VAT a month. Tested 4 December 2026.",
          "Landlord Studio: a 14-day Pro trial with no card. Its MTD Go plan is £0 a month for up to three units, plus £5 + VAT per submission. Tested 4 December 2026.",
          "QuickBooks: a 30-day trial with no card. It needs a phone number for a text code. Checked 4 December 2026.",
          "Coconut: a 14-day trial with no card. It needs a mobile number, and you can’t skip the welcome survey. Tested 22 December 2026.",
          "QuickFile: a short sign-up with no card. Bookkeeping is free under 1,000 entries a year, and MTD filing is £60 + VAT a year on Power User. Checked 26 December 2026.",
        ],
      },
      {
        heading: "The trial that asked for a card",
        paragraphs: [
          "Landlord Vision’s “try for free” button went straight to a card checkout. We were asked for £115.03, to be taken automatically when the 14-day trial ends. Landlord Vision offers a 60-day money-back period on new subscriptions. If you try it, set a reminder for day 13. [Our Landlord Vision review](/software/landlord-vision). Checked 18 December 2026.",
        ],
      },
      {
        heading: "Also free: My Tax Digital",
        paragraphs: [
          "My Tax Digital is a free web app with no paid plan. HMRC lists it for quarterly updates and the tax return, for sole traders and UK and foreign property. We tried it on 16 December 2026: it has no upsells and uses HMRC’s own categories. You add your National Insurance number before you start, and there is no bank feed, so you type or import your figures. [Our My Tax Digital review](/software/my-tax-digital).",
        ],
      },
      {
        heading: "What you do give at sign-up",
        paragraphs: [
          "A free plan with no card still asks for a few things. Expect an email address, often a mobile number, and your National Insurance number before the MTD screens open. Every tool then asks you to sign in to HMRC once to give it permission to send your updates. [How connecting to HMRC works](/guides/connect-mtd-software-to-hmrc).",
        ],
      },
    ],
    faqs: [
      {
        question: "Which free MTD software needs no credit card?",
        answer:
          "In our sign-ups in December 2026, Pandle, flonancial, Clear Books and Zoho Books took no card, and all four have £0 plans that file quarterly updates and the tax return. My Tax Digital is free too, with no paid plan at all.",
      },
      {
        question: "Which MTD software trials need no card?",
        answer:
          "Hammock (30 days), Landlord Studio (14 days), QuickBooks (30 days) and Coconut (14 days) started without a card when we checked in December 2026. Landlord Vision’s trial went to a card checkout for £115.03.",
      },
      {
        question: "Why does Landlord Vision ask for a card?",
        answer:
          "Its free trial is set up as a paid subscription that starts when the 14 days end. When we tried it on 18 December 2026 the checkout asked for £115.03, taken automatically at the end of the trial.",
      },
    ],
    related: [
      {
        href: "/free-mtd-software",
        title: "All free MTD software",
        description: "Every £0 plan, bank deal and free offer on our shortlist.",
      },
      {
        href: "/badger-score",
        title: "Every Badger Score",
        description: "How each tool did when we signed up and used it.",
      },
      {
        href: "/mtd-threshold-calculator",
        title: "MTD threshold calculator",
        description: "Check you need MTD before you sign up to anything.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "No card needed", path: "/guides/free-mtd-software-no-credit-card" },
    ],
    onlyIds: ["pandle", "flonancial", "clear-books", "zoho-books"],
    preset: { sort: "recommended" },
    explorerTitle: "Free plans we signed up to",
    explorerIntro: "The four £0 plans from our own sign-ups, in our Recommended order.",
  },
  {
    path: "/guides/self-assessment-january-2027-and-mtd",
    title: "January 2027 Tax Return: What It Means for MTD",
    description:
      "Your 2025 to 2026 tax return, due 31 January 2027, decides whether MTD starts for you in April 2027. How to file it, and what to check first.",
    eyebrow: "Common worry",
    h1: "Your January 2027 tax return and MTD",
    lede:
      "You send the tax return due on 31 January 2027 the normal way, not through MTD. It covers 2025 to 2026, and it is the one HMRC uses to decide whether you start Making Tax Digital on 6 April 2027. The test is more than £30,000 of self-employed and rental income, before expenses.",
    sections: [
      {
        heading: "What is due by 31 January 2027",
        paragraphs: [
          `Your online return for 2025 to 2026 and the tax you owe are both due by 11:59pm on 31 January 2027. If you make payments on account, the first one towards your 2026 to 2027 bill is due the same day. [GOV.UK lists the deadlines](${januaryGovUk.deadlines}). ${longTailChecked}`,
          "This is true even if you already use MTD. GOV.UK says you still send a Self Assessment tax return as normal for the tax year before you started.",
        ],
      },
      {
        heading: "Why this return matters for April",
        paragraphs: [
          `HMRC adds up the self-employment and property income on this return, before expenses. More than £30,000 means MTD starts for you on 6 April 2027. [Read GOV.UK’s rules on qualifying income](${govUk.qualifying}).`,
          "An example: a decorator takes £24,000 and has £8,000 of rent. That is £32,000, so MTD starts in April 2027, even if the profit is far lower. [Add up your own figures](/mtd-threshold-calculator).",
        ],
        bullets: [
          "£30,000 or less this time? The next test is more than £20,000 on your 2026 to 2027 return, for a start on 6 April 2028.",
          "Wages, dividends and pensions are on the return but are not part of the sum.",
          "Your share of a jointly owned rental counts, not the whole rent.",
        ],
      },
      {
        heading: "Check the figures before you send it",
        paragraphs: [
          `A mistake can put you in the wrong group. GOV.UK says that if you correct the return before the tax year starts, and the change takes you above or below the threshold, that decides whether you need MTD for the coming year. After the year has started, a correction that takes you below the threshold means you do not need MTD that year. One that takes you above it is not considered for that year. [GOV.UK explains changes to a return](${govUk.qualifying}).`,
        ],
        bullets: [
          "Enter your full takings and rent, before any fees or costs are taken off.",
          "Show the date a business or letting stopped, if it did.",
          "If all your self-employment and rental income has stopped, tell HMRC before the next tax year starts.",
        ],
      },
      {
        heading: "Late? The old penalties still apply",
        paragraphs: [
          `MTD’s points system does not cover this return. A late one costs £100 straight away. After 3 months it is £10 a day, up to £900, with more to pay after 6 and 12 months. [See GOV.UK’s penalties](${januaryGovUk.penalties}).`,
        ],
      },
      {
        heading: "What to do next",
        paragraphs: [
          "If you are over £30,000, choose software and sign up before 6 April 2027. Your first quarterly update is then due by 7 August 2027. [How to sign up](/guides/sign-up-for-mtd-income-tax).",
          "If you joined MTD in April 2026, you also have a quarterly update due by 7 February 2027, one week after this return.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I send my January 2027 tax return through MTD software?",
        answer:
          "No, you do not have to. The 2025 to 2026 return is a normal Self Assessment return. If you start MTD in April 2027, the first return you must send through MTD software is for 2027 to 2028, due by 31 January 2029.",
      },
      {
        question: "Which tax return decides if I start MTD in April 2027?",
        answer:
          "The 2025 to 2026 return, due by 31 January 2027. If it shows more than £30,000 of self-employment and property income before expenses, you start on 6 April 2027.",
      },
      {
        question: "Do I still send a return for 2026 to 2027?",
        answer:
          "Yes. If you start MTD on 6 April 2027, you send your 2026 to 2027 return the normal way by 31 January 2028.",
      },
    ],
    related: [
      thresholdCalculatorLink,
      {
        href: "/guides/mtd-30000-threshold-april-2027",
        title: "The £30,000 threshold",
        description: "The April 2027 group and its checklist.",
      },
      hmrcLetterLink,
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "January 2027 return", path: "/guides/self-assessment-january-2027-and-mtd" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    explorerTitle: "Software to have ready for April",
    explorerIntro: "Filtered to tools HMRC lists for the quarterly updates and the tax return.",
  },
  {
    path: "/guides/hmrc-mtd-letter",
    title: "HMRC Letter About Making Tax Digital: What to Do",
    description:
      "Had an HMRC letter about Making Tax Digital for Income Tax? How to check it is real, what it means, and what to do if you think HMRC is wrong.",
    eyebrow: "Common worry",
    h1: "Had an HMRC letter about Making Tax Digital?",
    lede:
      "A letter saying you need Making Tax Digital means HMRC has seen self-employment and property income over the threshold on your tax return. Check the letter is real, check the figure, then sign up before 6 April. If you have had no letter, you still have to check for yourself.",
    sections: [
      {
        heading: "1. Check the letter is real",
        paragraphs: [
          `GOV.UK keeps a list of letters HMRC is sending. [Check your letter against the list](${januaryGovUk.letters}). On 28 December 2026 it had one for MTD for Income Tax: a payment letter for people who started in April 2026, sent between 9 November and 31 December 2026. HMRC says that letter does not ask for personal or financial information.`,
          "A real letter may not be on the list yet. If yours is missing, do not use the links or phone numbers in it. Go to GOV.UK yourself and sign in to your HMRC account from there.",
        ],
      },
      {
        heading: "2. Work out which letter you have",
        paragraphs: [],
        bullets: [
          "“You need to use MTD”: HMRC has checked your tax return and your income is over the threshold. For a start on 6 April 2027 that is the 2025 to 2026 return and more than £30,000.",
          "“We have signed you up”: from September 2026 HMRC began signing up people who had to start in April 2026 and had not done it. The letter may be in your online account rather than in the post.",
          "“How to check your tax bill”: the payment letter above. It tells you where to find your bill after the move to MTD.",
        ],
      },
      {
        heading: "3. Check HMRC’s figure",
        paragraphs: [
          `HMRC looks at income before expenses, from self-employment and property together. Wages, dividends, pensions and a share of partnership profit are left out. [Read GOV.UK’s rules](${govUk.qualifying}), or [use our calculator](/mtd-threshold-calculator). ${longTailChecked}`,
          `If you do not think you need MTD, GOV.UK says to contact HMRC. [See who has to use it](${januaryGovUk.eligible}). You may also be [exempt](/guides/mtd-exemptions).`,
        ],
      },
      {
        heading: "4. Do what it asks, before the date",
        paragraphs: [
          "If HMRC is right, choose your software first, then sign up. For April 2027, sign up before 6 April 2027. If you have an accountant, show them the letter, because they can sign you up instead. [Our sign-up guide has the steps](/guides/sign-up-for-mtd-income-tax).",
          `If HMRC has already signed you up, sign in and check the businesses and properties it has for you. It used the details it already held, so anything that has started or stopped since may be missing. [GOV.UK has the steps](${januaryGovUk.signedUp}).`,
        ],
      },
      {
        heading: "No letter? You still have to check",
        paragraphs: [
          "GOV.UK says it is your responsibility to check whether you need MTD, even if HMRC has not written to you. A missing letter does not move your start date.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is the HMRC letter about Making Tax Digital genuine?",
        answer:
          "HMRC does write to people about it. Check yours against GOV.UK’s list of genuine letters, and go to GOV.UK yourself rather than using a link in the letter.",
      },
      {
        question: "I did not get a letter. Do I still need MTD?",
        answer:
          "You might. GOV.UK says it is still your responsibility to check. If your 2025 to 2026 return shows more than £30,000 of self-employment and property income before expenses, you start on 6 April 2027.",
      },
      {
        question: "What if I think HMRC is wrong?",
        answer:
          "Check the income on your return first, before expenses. If you still do not think you need MTD, contact HMRC. If the return itself is wrong, correct it.",
      },
    ],
    related: [
      thresholdCalculatorLink,
      {
        href: "/guides/sign-up-for-mtd-income-tax",
        title: "How to sign up",
        description: "What you need and what happens if HMRC signs you up.",
      },
      {
        href: "/guides/mtd-exemptions",
        title: "Exemptions",
        description: "Who does not have to use MTD.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "HMRC letters", path: "/guides/hmrc-mtd-letter" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    explorerTitle: "Choose software before you sign up",
    explorerIntro: "Filtered to tools HMRC lists for the quarterly updates and the tax return.",
  },
  {
    path: "/guides/mtd-limited-companies-and-partnerships",
    title: "MTD for Limited Companies and Partnerships",
    description:
      "MTD for Income Tax does not cover limited companies, and partnerships are not in yet. When directors and partners still need it for their own income.",
    eyebrow: "Who is in",
    h1: "Does MTD apply to limited companies or partnerships?",
    lede:
      "No, not for the business itself. Making Tax Digital for Income Tax is for sole traders and landlords. Limited companies are outside it, and partnerships do not have to use it yet. But a director or partner who also has their own trade or rental may still need it for that income.",
    sections: [
      {
        heading: "Limited companies",
        paragraphs: [
          `GOV.UK says you need MTD for Income Tax if you are a sole trader or landlord registered for Self Assessment and your qualifying income is over the threshold. A limited company is neither. It sends a Company Tax Return and pays Corporation Tax. [See who needs MTD](${januaryGovUk.eligible}). ${longTailChecked}`,
          "If the company is registered for VAT, Making Tax Digital for VAT is a separate set of rules and does apply to it.",
        ],
      },
      {
        heading: "Company directors",
        paragraphs: [
          `Your salary and dividends do not count towards the threshold, including dividends from your own company. [GOV.UK lists what is left out](${govUk.qualifying}). What does count is anything you earn in your own name.`,
        ],
        bullets: [
          "A rental you own personally counts. A rental the company owns is the company’s income, not yours.",
          "A sole trade you run beside the company counts.",
          "An example: a director has a £12,570 salary, £30,000 in dividends and £22,000 of rent on a flat in their own name. Only the £22,000 counts. That is under £30,000, but over the £20,000 limit that starts in April 2028.",
          "If you do join MTD, your salary and dividends still go on your year-end tax return, so check your software can add them.",
        ],
      },
      {
        heading: "Partnerships",
        paragraphs: [
          `GOV.UK says partnerships do not currently need to use MTD for Income Tax, and that the timeline will be set out later. [See GOV.UK’s exemptions page](${januaryGovUk.exempt}). The partnership carries on sending its own tax return.`,
          "Your share of the profit does not count towards your own threshold, and you do not keep MTD records or send quarterly updates for it. If you use MTD for something else, you add your share to your tax return through your software. Not every tool can do that. On 28 December 2026, HMRC’s finder showed partnership income as “Not included” in QuickBooks and “In development” in My Tax Digital and Coconut, so check before you choose.",
        ],
      },
      {
        heading: "Owning a rental with someone else is not always a partnership",
        paragraphs: [
          "Many couples and siblings simply own a property together. In that case each person counts their own share of the rent. [Our jointly owned property guide](/guides/mtd-jointly-owned-property) has the example. If you are not sure which you have, ask an accountant.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do limited companies need MTD for Income Tax?",
        answer:
          "No. It is for sole traders and landlords who file Self Assessment. Limited companies pay Corporation Tax and send a Company Tax Return.",
      },
      {
        question: "Do dividends from my own company count towards the MTD threshold?",
        answer:
          "No. GOV.UK says dividends do not count, including those from your own company. Salary does not count either.",
      },
      {
        question: "When do partnerships have to join MTD?",
        answer:
          "There is no date yet. GOV.UK says partnerships will need to use it in the future and that the timeline will be set out later.",
      },
    ],
    related: [
      thresholdCalculatorLink,
      {
        href: "/guides/mtd-if-you-are-also-employed",
        title: "Salary and MTD",
        description: "Why PAYE income stays out of the sum.",
      },
      {
        href: "/guides/mtd-jointly-owned-property",
        title: "Jointly owned property",
        description: "Only your share of the rent counts.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Companies and partnerships", path: "/guides/mtd-limited-companies-and-partnerships" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    explorerTitle: "Software for your own trade or rental",
    explorerIntro: "Filtered to tools HMRC lists for the quarterly updates and the tax return.",
  },
  {
    path: "/guides/mtd-with-an-accountant",
    title: "MTD With an Accountant: Who Does What",
    description:
      "Can your accountant do MTD for you? Yes. How main and supporting agents work, what a bookkeeper can and cannot do, and what to agree before April.",
    eyebrow: "Common worry",
    h1: "Can my accountant do Making Tax Digital for me?",
    lede:
      "Yes. An accountant or bookkeeper can sign you up, keep your digital records, send your quarterly updates and file your tax return. You can also split the work, such as a bookkeeper for the updates and an accountant for the return. You need to agree who does each part before April.",
    sections: [
      {
        heading: "Main agent or supporting agent",
        paragraphs: [
          `HMRC has two kinds of agent for MTD. You can have one main agent and any number of supporting agents. [GOV.UK compares them](${januaryGovUk.agents}). ${longTailChecked}`,
        ],
        bullets: [
          "A main agent can do almost everything you can, including your tax return. This is usually your accountant.",
          "A supporting agent can sign you up, keep records and send quarterly updates. This may suit a bookkeeper.",
          "A supporting agent cannot file your tax return, see your tax calculation or see your other income.",
          "Neither can set up a Direct Debit for you.",
        ],
      },
      {
        heading: "If you already have an accountant",
        paragraphs: [
          "Do not assume they have signed you up. GOV.UK says an agent can carry over an existing Self Assessment authorisation and become your main agent, but you still have to be signed up for MTD, either by them or by you.",
          "Only one main agent can act at a time. If you authorise a different one, the first loses access, and GOV.UK says it is up to you to tell them.",
        ],
      },
      {
        heading: "Five things to agree now",
        paragraphs: [],
        bullets: [
          "Who signs you up, and by when. For April 2027 it must be before 6 April 2027.",
          "Who keeps the digital records: you, them, or you with their check.",
          "Which software you both use, and who pays for it.",
          "When they need your figures. Updates are due by 7 August, 7 November, 7 February and 7 May.",
          "What the extra work costs. There are now four updates a year as well as the return, so ask for one yearly price.",
        ],
      },
      {
        heading: "Doing part of it yourself",
        paragraphs: [
          "Many people can send the quarterly updates themselves, because they are totals from your records and need no tax adjustments. You could then pay an accountant for the year-end return only.",
          "Some software sells both together. Provestor, for UK landlords, lists an Assisted plan at £249 a year including VAT (£199 in the first year). Its accountants check each update, then prepare and send the return. We checked that price on 28 December 2026.",
          `If you change accountant, GOV.UK says old digital records do not move across by themselves. Keep your own copy, and remove the old agent’s access in your HMRC account. [Read GOV.UK’s advice](${nowGovUk.circumstances}).`,
        ],
      },
    ],
    faqs: [
      {
        question: "Can my accountant submit my MTD quarterly updates?",
        answer:
          "Yes. Both a main agent and a supporting agent can send quarterly updates for you, once you have authorised them.",
      },
      {
        question: "Do I still need software if I have an accountant?",
        answer:
          "Someone does. You or your agent must use software that works with MTD to keep the digital records and send the updates. Ask your accountant which product they use and whether you need your own login.",
      },
      {
        question: "Can I have a bookkeeper and an accountant?",
        answer:
          "Yes. GOV.UK gives that as its example: a bookkeeper as a supporting agent for the quarterly updates, and an accountant as the main agent for the tax return.",
      },
      {
        question: "Do I need an accountant for MTD?",
        answer:
          "No. You can do all of it yourself with suitable software. An accountant is worth considering if your tax affairs are not simple.",
      },
    ],
    related: [
      {
        href: "/guides/how-much-does-mtd-cost",
        title: "What MTD costs",
        description: "Software prices, and what HMRC expects people to spend.",
      },
      {
        href: "/guides/sign-up-for-mtd-income-tax",
        title: "How to sign up",
        description: "What you or your agent will need.",
      },
      {
        href: "/guides/first-mtd-quarterly-update",
        title: "Your first quarterly update",
        description: "What goes in it, step by step.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Using an accountant", path: "/guides/mtd-with-an-accountant" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    explorerTitle: "Software if you do some of it yourself",
    explorerIntro: "Filtered to tools HMRC lists for the quarterly updates and the tax return.",
  },
  {
    path: "/guides/mtd-digital-records",
    title: "MTD Digital Records: What You Must Keep",
    description:
      "What counts as a digital record for MTD, the three things each one needs, the simpler option under £90,000, and what you can leave out.",
    eyebrow: "Digital records",
    h1: "What digital records do I need for MTD?",
    lede:
      "For each piece of self-employed or rental income, and each expense, you need a digital record of the amount, the date and the category. It has to be made in software that works with MTD, or in a spreadsheet linked to it. You do not have to scan every receipt.",
    sections: [
      {
        heading: "The three things in every record",
        paragraphs: [
          `The categories are the same ones Self Assessment uses. [GOV.UK sets out the records](${govUk.records}). ${longTailChecked}`,
        ],
        bullets: [
          "The amount.",
          "The date you received the income or had the expense.",
          "The category, such as sales, travel, rent or repairs.",
        ],
      },
      {
        heading: "The simpler option under £90,000",
        paragraphs: [
          "If a sole trade takes less than £90,000 a year, you only need to mark each record as income or expense. The same goes for UK property income under £90,000, with one extra: for a residential let, you must also mark which expenses are finance costs, such as mortgage interest.",
          "If you go over £90,000 later, you have to put every record for that income into full categories, back to the start of the tax year. If you may get close, use full categories from the start.",
        ],
      },
      {
        heading: "What you can leave out",
        paragraphs: [],
        bullets: [
          "Wages, dividends, pensions and savings interest. They go on the year-end return instead.",
          "Personal spending. If a bill is part business, you can record just the business part.",
          "Actual vehicle costs, if you are sure you will use the flat mileage rate.",
          "Each till sale, if you are a retailer. You can record your daily takings as one figure.",
          "Each joint-property expense during the year, if you let with someone else. You can add your share after the year ends.",
        ],
      },
      {
        heading: "When to make them, and how long to keep them",
        paragraphs: [
          "Make each record as close to the day as you can, and before the update for that quarter goes in. If you find a mistake, correct the record and it is picked up in your next update.",
          "Keep digital records for at least 5 years after the 31 January deadline for that tax year. You also need to keep the paperwork behind them, such as bank statements and invoices. It can stay on paper.",
        ],
      },
      {
        heading: "Using a spreadsheet",
        paragraphs: [
          "A spreadsheet is fine if bridging software links it to HMRC. Once a figure has gone to HMRC in an update, you must not move it by copy and paste or by retyping. [Our spreadsheet guide](/guides/mtd-if-you-use-spreadsheets) explains the links that count.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I have to scan my receipts for MTD?",
        answer:
          "No. You need a digital record of the amount, date and category. GOV.UK says to keep the original documents or copies of them, but not that they must be scanned.",
      },
      {
        question: "Can I keep paper records under MTD?",
        answer:
          "Not on their own. You need digital records of your self-employed and rental income and expenses. Supporting documents, such as invoices and bank statements, can stay on paper.",
      },
      {
        question: "How long do I keep MTD records?",
        answer:
          "At least 5 years after the 31 January deadline for the tax year. For 2026 to 2027 that means until at least 31 January 2033.",
      },
      {
        question: "Do I need a separate record for each property?",
        answer:
          "Not in the UK. All your UK properties count as one property business. For property abroad, you do need separate records for each one.",
      },
    ],
    related: [
      {
        href: "/guides/mtd-if-you-use-spreadsheets",
        title: "Keeping your spreadsheet",
        description: "What a digital link is, and which ones count.",
      },
      {
        href: "/quarterly-totals-template",
        title: "Free quarterly spreadsheet",
        description: "HMRC’s categories, with the quarter totals worked out.",
      },
      {
        href: "/guides/mtd-business-bank-account",
        title: "Do I need a business account?",
        description: "What GOV.UK says, and what makes records easier.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Digital records", path: "/guides/mtd-digital-records" },
    ],
    preset: { sort: "recommended" },
    explorerTitle: "Software that keeps your digital records",
    explorerIntro: "Sorted by our Recommended order: tools that also file the tax return come first.",
  },
  {
    path: "/guides/mtd-business-bank-account",
    title: "Do I Need a Business Bank Account for MTD?",
    description:
      "MTD does not make sole traders or landlords open a business bank account. What GOV.UK says, why a separate account helps, and which banks add free tools.",
    eyebrow: "Common worry",
    h1: "Do I need a business bank account for MTD?",
    lede:
      "No. GOV.UK’s Making Tax Digital rules ask for digital records and compatible software, not a business bank account. But check your own bank’s rules on business use, and think about a separate account anyway, because it makes the records much quicker.",
    sections: [
      {
        heading: "What GOV.UK says",
        paragraphs: [
          `GOV.UK’s advice for the self-employed is that you might be able to use a personal or a business account, and to check with your bank which type you can use for business. You must be able to pick out your business transactions. [Read the advice](${januaryGovUk.selfEmployedRecords}). ${longTailChecked}`,
          "You do not have to connect a bank account to your software either. You can type entries in, or use a spreadsheet with bridging software.",
        ],
      },
      {
        heading: "Why a separate account helps",
        paragraphs: [],
        bullets: [
          "If you connect your bank, everything that comes through is business, so there is less to sort.",
          "Your personal spending stays out of your tax software.",
          "It is easier to check your totals against the bank before each quarterly update.",
          "Landlords can do the same with one account just for rent and property costs.",
        ],
      },
      {
        heading: "Bank feeds do not finish the job",
        paragraphs: [
          `GOV.UK says you may need to add details, such as the category, to transactions that come from your bank, and that some will need a record of their own. Checking them is your job, not the software’s. [See GOV.UK on bank connections](${govUk.records}).`,
          "Watch for payments that arrive after a fee has been taken off, such as rent from a letting agent. The bank shows the smaller figure, but MTD needs the full amount and the fee.",
        ],
      },
      {
        heading: "Accounts that include MTD tools",
        paragraphs: [
          "Some banks give business customers MTD software at no extra cost. Several of those tools are listed by HMRC for quarterly updates only, so you would need something else for the tax return. [Compare free MTD software from UK banks](/free-mtd-software-via-uk-banks).",
          "Do not switch bank only for this. Some tools are free with no bank account at all. [See every free plan](/free-mtd-software).",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I use my personal bank account for MTD?",
        answer:
          "MTD does not stop you. GOV.UK says you might be able to use a personal account for your business, and to check with your bank. You need to be able to identify the business transactions.",
      },
      {
        question: "Do landlords need a business bank account for MTD?",
        answer:
          "MTD does not ask for one. A separate account for rent and property costs makes the records easier, but you should check with your bank which type it allows.",
      },
      {
        question: "Do I have to link my bank account to MTD software?",
        answer:
          "No. GOV.UK lists linking a bank account, scanning receipts and typing entries in by hand as ways to create digital records.",
      },
    ],
    related: [
      {
        href: "/free-mtd-software-via-uk-banks",
        title: "Free via a UK bank",
        description: "Every bank deal, with the catch spelled out.",
      },
      digitalRecordsLink,
      {
        href: "/compare/tide-vs-starling",
        title: "Tide vs Starling",
        description: "Two banks with MTD tools, side by side.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Bank accounts", path: "/guides/mtd-business-bank-account" },
    ],
    preset: { sort: "recommended" },
    explorerTitle: "Compare software, with or without a bank",
    explorerIntro: "Sorted by our Recommended order: tools that also file the tax return come first.",
  },
  {
    path: "/guides/mtd-for-childminders",
    title: "MTD for Childminders: Wear and Tear Changes",
    description:
      "Childminders on Making Tax Digital lose the flat 10% wear and tear claim. What you claim instead, how household costs and food work, and when it starts.",
    eyebrow: "Trade guide",
    h1: "MTD for childminders",
    lede:
      "Once you use Making Tax Digital, you can no longer claim a flat 10% of your childminding income for wear and tear. You claim what you actually spend instead. Household costs, food and receipts change too. Until MTD starts for you, the old childminder rules still apply.",
    sections: [
      {
        heading: "When it starts for you",
        paragraphs: [
          `HMRC counts your childminding income before expenses, plus any other self-employment or rental income. More than £30,000 on your 2025 to 2026 tax return means MTD starts on 6 April 2027. More than £20,000 on the 2026 to 2027 return means 6 April 2028. [Read GOV.UK’s rules](${govUk.qualifying}). ${longTailChecked}`,
          "At £20,000 or less you stay out of MTD, and you keep the old rules.",
        ],
      },
      {
        heading: "What changes in your expenses",
        paragraphs: [
          `HMRC published new guidance for childminders in March 2026. [Read it on GOV.UK](${childminderPage}).`,
        ],
        bullets: [
          "Wear and tear: no flat 10%. You claim the business share of what you spend on buying, repairing or replacing things such as sofas and carpets.",
          "Household costs: no set percentages by hours. You work out a fair business share, for example by rooms used or time spent.",
          "Food and drink: you claim what you actually spend, not an estimate. If your family shares it, claim a reasonable part.",
          "Records: the cash book and the rule on skipping receipts under £10 no longer apply. You need a digital record of each expense.",
        ],
      },
      {
        heading: "What that can mean in pounds",
        paragraphs: [
          "Take a childminder with £32,000 of income, all from care in their own home. Under the old rules, 10% is a £3,200 claim. Under MTD, they claim real costs. HMRC’s own example is a £400 sofa used 80% for childminding, which gives a £320 claim.",
          "If you spend little on furniture in a year, your claim will be smaller and your tax bill higher. If you replace a lot, it could go the other way.",
        ],
      },
      {
        heading: "Get ready before you join",
        paragraphs: [],
        bullets: [
          "Choose how you will split household bills, such as by rooms or hours, and write down how you worked it out.",
          "Keep receipts for furniture, toys, food and cleaning, including small ones.",
          "Pick software that lets you add entries on your phone.",
          "Work out the difference to your tax now. [Our take-home calculator](/take-home-pay-calculator) uses your profit after expenses.",
        ],
      },
      {
        heading: "Could the 10% come back?",
        paragraphs: [
          `The childminding charity Coram PACEY has asked the government to bring it back for childminders on MTD. It said on 29 October 2026 that the Budget had not done so. [Read its response](${childminderCampaign}). GOV.UK’s guidance had not changed when we checked on 28 December 2026.`,
        ],
      },
      sendSection,
    ],
    faqs: [
      {
        question: "Can childminders still claim 10% wear and tear under MTD?",
        answer:
          "No. HMRC’s guidance says childminders using MTD claim the actual business cost of buying, repairing or replacing household items. Childminders who are not on MTD can still claim the 10%.",
      },
      {
        question: "Do childminders have to use Making Tax Digital?",
        answer:
          "Only above the threshold. It is more than £50,000 now, more than £30,000 from 6 April 2027 and more than £20,000 from 6 April 2028. That is income before expenses.",
      },
      {
        question: "Can I still claim for food I give the children?",
        answer:
          "Yes. On MTD you claim what you actually spend, with a digital record. If the food is shared with your household, you claim a reasonable part of the cost.",
      },
      {
        question: "Can I still use my childminder cash book?",
        answer:
          "Not on its own once you are on MTD. You need digital records of your income and expenses. If you are not on MTD, you can carry on with a cash book and attendance register.",
      },
    ],
    related: [checkerLink, digitalRecordsLink, calculatorLink],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Childminders", path: "/guides/mtd-for-childminders" },
    ],
    preset: { userType: "sole", yearEnd: true, sort: "recommended" },
    explorerTitle: "Software for self-employed childminders",
    explorerIntro: "Filtered to sole trader tools HMRC lists for the quarterly updates and the tax return.",
  },
  {
    path: "/guides/mtd-for-delivery-drivers",
    title: "MTD for Delivery Drivers and Couriers",
    description:
      "MTD for self-employed couriers and food delivery riders: what counts as income, 2026 to 2027 mileage rates, working for several apps, and what apps report.",
    eyebrow: "Trade guide",
    h1: "MTD for delivery drivers and couriers",
    lede:
      "If you deliver parcels or food as self-employed, Making Tax Digital works for you as it does for any sole trader. Add up what you earn from every app and courier firm, before fees and fuel. Over £30,000 on your 2025 to 2026 tax return means you start on 6 April 2027.",
    sections: [
      {
        heading: "Check that you are self-employed",
        paragraphs: [
          "MTD is only for self-employed and rental income. If a firm pays you through PAYE, those wages do not count. Some people have both: only the self-employed part goes into the sum.",
        ],
      },
      {
        heading: "Add up every app and firm",
        paragraphs: [
          `Qualifying income is your total before expenses. If an app or a depot takes off a fee, van hire or other charge before it pays you, count the full amount and record the charge as an expense. [Read GOV.UK’s rules](${govUk.qualifying}). ${longTailChecked}`,
          "An example: a courier is paid £29,000 in a year after £4,000 of van hire is taken off. Their income is £33,000, so they are over £30,000.",
          "GOV.UK treats each different trade as its own business, with its own records and updates. Delivering for two apps is usually the same trade. If you are not sure, ask HMRC or an accountant. [Our two businesses guide](/guides/mtd-two-businesses) has more.",
        ],
      },
      {
        heading: "Mileage and vehicle costs",
        paragraphs: [
          `You can use a flat rate for each business mile instead of adding up fuel, repairs and insurance. If you are sure you will use it, you do not need digital records of those costs, but you do need a record of your miles. [See GOV.UK’s rates](${govUk.vehicles}).`,
        ],
        bullets: [
          "Cars and vans, first 10,000 business miles: 55p a mile for 2026 to 2027. It was 45p before 6 April 2026.",
          "Cars and vans, after 10,000 miles: 25p a mile.",
          "Motorcycles: 24p a mile.",
          "Once you use the flat rate for a vehicle, you stay on it for as long as you use that vehicle for the business.",
          "GOV.UK’s rates cover cars, goods vehicles and motorcycles. A bicycle is not on the list.",
        ],
      },
      {
        heading: "What the apps tell HMRC",
        paragraphs: [
          `Delivery apps have to send HMRC your details and earnings each year by the following January, and give you a copy. That report shows what you earned after the app’s fees, by calendar year. MTD uses income before fees, by tax year, so the two will not match. [Read GOV.UK’s page on platforms](${platformsPage}).`,
        ],
      },
      sendSection,
    ],
    faqs: [
      {
        question: "Do Deliveroo, Uber Eats and Just Eat riders need MTD?",
        answer:
          "Self-employed riders do if their total self-employed and rental income, before expenses, is over the threshold. That is more than £30,000 for a start in April 2027.",
      },
      {
        question: "Do I need MTD if I work for several apps?",
        answer:
          "Add them all together. HMRC tests your total self-employed income, not each app on its own.",
      },
      {
        question: "Can I claim mileage for deliveries under MTD?",
        answer:
          "Yes. For 2026 to 2027 a car or van is 55p a mile for the first 10,000 business miles and 25p after that. A motorcycle is 24p a mile.",
      },
    ],
    related: [
      {
        href: "/guides/mtd-for-uber-and-taxi-drivers",
        title: "Uber, Bolt and taxi drivers",
        description: "The same rules for people who carry passengers.",
      },
      checkerLink,
      calculatorLink,
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Delivery drivers", path: "/guides/mtd-for-delivery-drivers" },
    ],
    preset: { userType: "sole", yearEnd: true, sort: "recommended" },
    explorerTitle: "Software for self-employed drivers",
    explorerIntro: "Filtered to sole trader tools HMRC lists for the quarterly updates and the tax return.",
  },
  {
    path: "/guides/mtd-vat-registered-sole-traders",
    title: "VAT Registered? MTD for Income Tax Explained",
    description:
      "Already on MTD for VAT? MTD for Income Tax is separate. What you add, whether your VAT software covers it, and which cheap plans leave VAT out.",
    eyebrow: "VAT and MTD",
    h1: "Already on MTD for VAT? What changes for Income Tax",
    lede:
      "Being on Making Tax Digital for VAT does not put you on Making Tax Digital for Income Tax. They are separate, with their own sign-up, deadlines and penalty points. If you are a VAT-registered sole trader over the Income Tax threshold, you do both.",
    sections: [
      {
        heading: "What is different",
        paragraphs: [
          `GOV.UK says to check whether your VAT software also works with MTD for Income Tax. [Read GOV.UK’s software advice](${januaryGovUk.chooseSoftware}). ${longTailChecked}`,
        ],
        bullets: [
          "Sign-up: VAT-registered businesses are put on MTD for VAT automatically. For Income Tax, you or your agent should sign up.",
          "What you send: VAT Returns carry on as now. Income Tax adds quarterly totals of income and expenses, then a tax return.",
          "Dates: Income Tax updates are due by 7 August, 7 November, 7 February and 7 May. Your VAT dates depend on your VAT periods, so they may not line up.",
          "Penalties: GOV.UK says points for Income Tax are kept separate from points for VAT.",
        ],
      },
      {
        heading: "Does VAT count towards the threshold?",
        paragraphs: [
          `If you use the cash basis, GOV.UK says you can choose whether to include VAT when you declare your business income. If you include it, it counts towards your qualifying income. [Read GOV.UK’s rules](${govUk.qualifying}).`,
          "An example: a VAT-registered trader has £28,000 of sales and charges £5,600 of VAT. Declared without VAT, that is £28,000. Declared with VAT, it is £33,600, which is over the £30,000 limit for April 2027. Ask your accountant which way your return is done.",
        ],
      },
      {
        heading: "Records: one set can do both jobs",
        paragraphs: [
          "If your bookkeeping software handles both, you record each sale and cost once. If it does not, you can use a second product for Income Tax, but the records must be digitally linked rather than retyped.",
          "The option to record only “income” or “expense”, without full categories, is for businesses under £90,000 a year. That is also the turnover at which you must register for VAT.",
        ],
      },
      {
        heading: "Check the plan, not just the brand",
        paragraphs: [
          "The cheapest MTD for Income Tax plans often leave VAT out. We checked these on each provider’s own site on 28 December 2026. Other tools may handle VAT too.",
        ],
        bullets: [
          "Xero: Simple (£7 + VAT a month) is for businesses that are not VAT registered. Ignite, at £18 + VAT a month, sends VAT Returns.",
          "QuickBooks: Sole Trader Plus (£10 + VAT a month) is for people not registered for VAT. Simple Start is £18 + VAT a month and sends VAT Returns.",
          "My Tax Digital: free for VAT and Income Tax. You set yourself up twice, once as a business for VAT and once as an individual for Income Tax.",
          "VitalTax and 123 Sheets: spreadsheet tools that handle both VAT and Income Tax. Check whether you need a licence for each.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does MTD for VAT cover MTD for Income Tax?",
        answer:
          "No. They are separate. You sign up for Income Tax separately, keep income and expense records, and send quarterly updates as well as your VAT Returns.",
      },
      {
        question: "Can I use the same software for VAT and Income Tax?",
        answer:
          "Yes, if it covers both. Check your plan, because some low-cost Income Tax plans do not send VAT Returns.",
      },
      {
        question: "Are the penalty points shared?",
        answer:
          "No. GOV.UK says your penalty points for MTD for Income Tax are separate from your points for VAT.",
      },
    ],
    related: [
      {
        href: "/compare/xero-vs-quickbooks-mtd",
        title: "Xero vs QuickBooks",
        description: "Two big names with separate VAT plans.",
      },
      digitalRecordsLink,
      {
        href: "/guides/mtd-quarterly-deadlines",
        title: "Quarterly deadlines",
        description: "Every Income Tax date in one place.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "VAT registered", path: "/guides/mtd-vat-registered-sole-traders" },
    ],
    onlyIds: vatToolIds,
    preset: { sort: "recommended" },
    explorerTitle: "Tools that also handle VAT",
    explorerIntro:
      "The five tools named above. The price on a card may be for a plan without VAT, so check the plan first.",
  },
  {
    path: "/guides/mtd-letting-agent-landlords",
    title: "MTD if You Use a Letting Agent",
    description:
      "If a letting agent collects your rent, MTD counts the full rent, not what reaches your bank. How to record fees, and what to ask your agent for.",
    eyebrow: "Trade guide",
    h1: "MTD if a letting agent collects your rent",
    lede:
      "Making Tax Digital counts the full rent your tenant pays, before your letting agent takes its fee. What lands in your bank is not the figure to use. You need a digital record of the whole rent and a separate one for the fee, so ask your agent for a clear monthly statement.",
    sections: [
      {
        heading: "The full rent decides your start date",
        paragraphs: [
          `Qualifying income is before expenses, and an agent’s fee is an expense. [Read GOV.UK’s rules](${govUk.qualifying}). ${longTailChecked}`,
          "An example: two flats bring in £2,600 a month between them, or £31,200 a year. The agent keeps 12%, so £27,456 reaches the landlord. HMRC looks at £31,200, which is over £30,000, so MTD starts in April 2027.",
          "There is one exception. If you own the property with someone else and are only told your share after costs, GOV.UK says HMRC uses that figure for the threshold test.",
        ],
      },
      {
        heading: "What to record each month",
        paragraphs: [
          `If you only know the amount left after costs, GOV.UK says to ask for the full amount of income, make a record of that, and make a separate record of the expenses. [GOV.UK sets out the records](${govUk.records}).`,
        ],
        bullets: [
          "The full rent, with the date.",
          "The agent’s management fee.",
          "Repairs, safety checks or insurance the agent paid for you, each as its own expense.",
          "A bank feed will only show the one net payment, so you will need to correct or split it.",
        ],
      },
      {
        heading: "What to ask your agent for",
        paragraphs: [],
        bullets: [
          "A statement for each month that shows rent, fees and repairs on separate lines.",
          "A file you can import, such as a CSV, if they have one.",
          "Statements soon after each quarter ends. Updates are due by 7 August, 7 November, 7 February and 7 May.",
          "Your share worked out, if you own the property jointly.",
        ],
      },
      {
        heading: "If a statement is late",
        paragraphs: [
          "Send the update on time with the records you have. Each update covers the tax year so far, so anything you add later is picked up in the next one. If the late item comes after your fourth update, add it before you send your tax return.",
        ],
      },
      {
        heading: "Can the agent do MTD for me?",
        paragraphs: [
          "Your letting agent keeps its own records, but sending updates to HMRC is a tax agent’s job and needs your authorisation. Ask what your agent offers. You can also use an accountant or bookkeeper. [How agents work under MTD](/guides/mtd-with-an-accountant).",
          "Some landlord software can take figures from agents. Provestor says rent and fees flow straight in if your agent is one of its partners. Ask whether yours is before you choose on that basis.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does MTD count rent before or after letting agent fees?",
        answer:
          "Before. Qualifying income is income before expenses, and the agent’s fee is an expense. If you jointly own the property and are only told your share after costs, HMRC uses that figure for the threshold.",
      },
      {
        question: "Does my letting agent’s statement count as a digital record?",
        answer:
          "Not on its own. You need a digital record of each income and expense in software that works with MTD. Keep the statement to back them up.",
      },
      {
        question: "Can I still claim my letting agent’s fees?",
        answer:
          "Yes. GOV.UK lists letting agent and management fees among the costs you can deduct from rental income. Record them separately from the rent.",
      },
    ],
    related: [
      thresholdCalculatorLink,
      {
        href: "/mtd-landlord-spreadsheet",
        title: "Free landlord spreadsheet",
        description: "Rent and costs in HMRC’s property categories.",
      },
      {
        href: "/compare/hammock-vs-provestor",
        title: "Hammock vs Provestor",
        description: "Two landlord tools that file the tax return.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Letting agents", path: "/guides/mtd-letting-agent-landlords" },
    ],
    preset: { userType: "landlord", yearEnd: true, sort: "recommended" },
    explorerTitle: "Landlord software that files the return",
    explorerIntro: "Filtered to landlord tools HMRC lists for the quarterly updates and the tax return.",
  },
  {
    path: "/guides/mtd-software-for-paye-savings-and-capital-gains",
    title: "MTD Software for Jobs, Savings, Capital Gains",
    description:
      "Which MTD software is ready for your whole tax return? HMRC’s list for PAYE, interest, dividends, pensions and capital gains, tool by tool.",
    eyebrow: "The whole tax return",
    h1: "Which MTD software covers a job, savings and capital gains?",
    verdict:
      "Eight tools on our shortlist are ready for a job, savings, dividends, pensions and capital gains: Sage Sole Trader, Clear Books, My Tax Digital, Pandle, QuickFile, VitalTax, QuickBooks and FreeAgent.",
    lede:
      "Your MTD tax return covers all your income, not only your trade or rent. A tool can be on HMRC’s list for the tax return and still not be ready for a wage or savings interest. We read every listing on 31 December 2026.",
    sections: [
      {
        heading: "Why this matters",
        paragraphs: [
          `Once you are in MTD, you must send your tax return through MTD software. GOV.UK says HMRC adds some figures it already holds, such as PAYE pay, pensions and Construction Industry Scheme deductions. You check them, then add the rest yourself, such as savings interest and dividends. [Read GOV.UK’s steps](${submitReturn}). ${newYearChecked}`,
          `HMRC’s finder marks each type of income as “Ready now”, “In development” or “Not included”. “In development” means the provider has committed to build it in time for the 2026 to 2027 return, which is due by 31 January 2028. [Open HMRC’s finder](${newYearGovUk.finder}).`,
        ],
      },
      {
        heading: "Ready for all the common types",
        paragraphs: [
          `${finderChecked}, showed PAYE, UK interest, UK dividends, State Pension, private pensions and capital gains as “Ready now” on these.`,
        ],
        bullets: [
          "Sage Sole Trader, on both the free and paid plans.",
          "Clear Books, on both the free and paid plans.",
          "My Tax Digital, which is free.",
          "Pandle, on its free version. Construction Industry Scheme deductions are still in development.",
          "QuickFile, VitalTax, QuickBooks and FreeAgent.",
        ],
      },
      {
        heading: "Ready, apart from one or two things",
        paragraphs: ["Check these against your own tax return before you choose."],
        bullets: [
          "Xero, 123 Sheets and Provestor: capital gains are in development.",
          "flonancial and ANNA: capital gains are not included. ANNA also has private pension payments in development.",
          "Zoho Books: private pension income and Construction Industry Scheme deductions are in development.",
          "Landlord Studio: PAYE, capital gains and student loans are in development, and private pension income is not included.",
        ],
      },
      {
        heading: "Not ready yet for most other income",
        paragraphs: [
          "These are fine for the quarterly updates. For the tax return, HMRC’s finder showed little or no other income as ready. Ask the provider for a date if you have a job, savings or a pension.",
        ],
        bullets: [
          "Hammock, Coconut, Monzo and Taxfix: PAYE, interest, dividends, pensions and capital gains are all in development.",
          "Landlord Vision: only UK interest is ready. Capital gains and student loans are not included.",
          "IRIS KashFlow: none of these types are included.",
          "Tide, Starling, Lloyds, PaTMa and GetGround are listed for quarterly updates only.",
        ],
      },
      {
        heading: "What to do if your tool is not ready",
        paragraphs: [
          "You do not have to switch today. The first MTD tax return is not due until 31 January 2028, and HMRC lets you use one product for the updates and another for the return. Look at your last tax return, list the types of income on it, then check them against HMRC’s finder. [Switching software](/guides/change-mtd-software) explains how to move.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which MTD software handles PAYE income?",
        answer:
          "On 31 December 2026 HMRC’s finder showed PAYE as ready on Sage Sole Trader, Clear Books, My Tax Digital, Pandle, QuickFile, VitalTax, QuickBooks, FreeAgent, Xero, Zoho Books, 123 Sheets, Provestor, flonancial and ANNA.",
      },
      {
        question: "Can I report capital gains through MTD software?",
        answer:
          "Yes, with some tools. Sage Sole Trader, Clear Books, My Tax Digital, Pandle, QuickFile, VitalTax, QuickBooks, FreeAgent and Zoho Books were listed as ready. Selling a UK home with tax to pay also needs a separate report within 60 days.",
      },
      {
        question: "Can I use HMRC’s website for the tax return instead?",
        answer:
          "Not for a tax year when you are in MTD. GOV.UK says you must submit that return through MTD software. You still use the normal route for the year before you join.",
      },
      {
        question: "Does other income go in the quarterly updates?",
        answer:
          "No. Quarterly updates cover only self-employment and property. Everything else goes on the tax return.",
      },
    ],
    related: [
      {
        href: "/mtd-software-with-year-end-filing",
        title: "Software that files both",
        description: "Every tool HMRC lists for the updates and the tax return.",
      },
      {
        href: "/guides/mtd-if-you-are-also-employed",
        title: "If you also have a job",
        description: "Why your salary does not count towards the threshold.",
      },
      {
        href: "/guides/mtd-pension-and-rental-income",
        title: "Pension and rental income",
        description: "What retired landlords need to report.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Jobs, savings and capital gains", path: "/guides/mtd-software-for-paye-savings-and-capital-gains" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    onlyIds: wholeReturnIds,
    explorerTitle: "Tools ready for a job, savings, pensions and capital gains",
    explorerIntro: "HMRC’s finder showed all of these types of income as “Ready now” on 31 December 2026.",
  },
  {
    path: "/guides/sage-making-tax-digital",
    title: "Sage for Making Tax Digital: Which One to Use",
    description:
      "Sage Sole Trader, Sage Accounting or Sage 50 for MTD for Income Tax? What each one files, what the free plan covers and who should look elsewhere.",
    eyebrow: "Using Sage",
    h1: "Sage and Making Tax Digital for Income Tax",
    verdict:
      "Most sole traders and landlords need Sage Sole Trader, which has a free plan that files the quarterly updates and the tax return. If you are VAT registered, look at Sage Accounting. If you already run Sage 50, it can do MTD too, with limits.",
    lede:
      "Sage sells several products and HMRC lists them separately. None of them covers property abroad, and none of them sends figures from your own spreadsheet.",
    sections: [
      {
        heading: "Sage Sole Trader: free or £7 a month",
        paragraphs: [
          "This is the one built for MTD. The free plan has one bank connection, 25 automatically sorted transactions a month and 5 invoices a month. The paid plan is £7 + VAT a month. HMRC lists both for the quarterly updates and the tax return, and shows a job, savings, dividends, pensions and capital gains as ready.",
          "It is for people who are not VAT registered. Each income source is its own business in Sage, so if you have a trade and a rental, one can stay on the free plan and the other needs the paid plan.",
          "We tested the free plan as a sole trader on 22 December 2026. Setup was clear, it offers a practice record, and the tax summary was right to the penny. Adverts for the paid plan get in the way. [Read our Sage review](/software/sage-sole-trader).",
        ],
      },
      {
        heading: "Sage Accounting: if you are VAT registered",
        paragraphs: [
          `Sage says Sage Accounting is for VAT-registered sole traders and small businesses. ${finderChecked}, lists it for the quarterly updates, the tax return and VAT, with the same other income ready as Sage Sole Trader. We could not read a current price on Sage’s own site, so check there before you choose.`,
        ],
      },
      {
        heading: "Sage 50: yes, but only on newer versions",
        paragraphs: [
          `Sage added MTD for Income Tax to Sage 50 Accounts in 2026. [Read Sage’s help page](${sage50Help}), which we checked on 31 December 2026.`,
        ],
        bullets: [
          "Sole traders need version 33.1 or later. UK landlords need version 34 or later.",
          "You need a Sage 50 subscription. Older one-off licences are not covered.",
          "One Sage 50 company covers one income source. A trade and a rental need two companies, or Sage Sole Trader for one of them.",
          "If you own different shares of different properties, Sage says you cannot send the updates from Sage 50.",
          "HMRC’s finder shows most other income, such as a job and savings interest, as “In development”. Private pension income is not included.",
        ],
      },
      {
        heading: "When Sage is the wrong choice",
        paragraphs: ["Look at another tool if any of these is you."],
        bullets: [
          "You let a property abroad. [See tools for property abroad](/guides/mtd-for-foreign-property-landlords).",
          "You want to keep your own spreadsheet and only send totals. [See bridging software](/mtd-bridging-software-for-spreadsheets).",
          "You own different shares in different rentals. Sage Sole Trader uses one share for all your UK property.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Sage free for Making Tax Digital?",
        answer:
          "Yes. Sage Sole Trader Free is £0 and HMRC lists it for the quarterly updates and the tax return. It covers one income source and is not for VAT-registered businesses.",
      },
      {
        question: "Does Sage 50 work with MTD for Income Tax?",
        answer:
          "Yes, on a subscription. Sage says sole traders need version 33.1 or later and UK property businesses need version 34 or later. Each Sage 50 company covers one income source.",
      },
      {
        question: "Can I do my Self Assessment in Sage?",
        answer:
          "If you are in MTD, HMRC lists Sage for the MTD tax return, which replaces Self Assessment. For a tax year before you join MTD, you still send a normal Self Assessment return.",
      },
      {
        question: "Can I use Sage for foreign property?",
        answer:
          "No. HMRC’s finder showed foreign property as not included on Sage Sole Trader, Sage Accounting and Sage 50 on 31 December 2026.",
      },
    ],
    related: [
      {
        href: "/compare/xero-vs-sage",
        title: "Xero vs Sage",
        description: "Two big names at £7 + VAT a month.",
      },
      {
        href: "/compare/sage-vs-quickbooks",
        title: "Sage vs QuickBooks",
        description: "A free plan against a paid one.",
      },
      {
        href: "/compare/sage-vs-pandle",
        title: "Sage vs Pandle",
        description: "Two free plans that file the tax return.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Sage", path: "/guides/sage-making-tax-digital" },
    ],
    preset: { sort: "recommended" },
    onlyIds: ["sage-sole-trader", "pandle", "clear-books", "quickbooks", "xero"],
    explorerTitle: "Sage and the tools people compare it with",
    explorerIntro: "Sage Sole Trader next to four others that file the quarterly updates and the tax return.",
  },
  {
    path: "/guides/xero-making-tax-digital",
    title: "Xero for Making Tax Digital: Plans and Price",
    description:
      "Which Xero plan you need for MTD for Income Tax, what £7 + VAT a month includes, what it leaves out, and how landlords use it for shared property.",
    eyebrow: "Using Xero",
    h1: "Xero and Making Tax Digital for Income Tax",
    verdict:
      "Xero Simple is the plan to look at: £7 + VAT a month if you are not VAT registered, with the quarterly updates and tax return included. Over a year that is £100.80 with VAT.",
    lede:
      "Xero says every current plan supports MTD for Income Tax at no extra cost. It is on HMRC’s list for sole traders, UK property and property abroad, and it handles several income sources in one subscription.",
    sections: [
      {
        heading: "Which plan you need",
        paragraphs: [
          `If you are not VAT registered, Xero Simple is built for sole traders and landlords. [See the plan on Xero’s site](${xeroSimplePage}), which we checked on 31 December 2026. New customers can get one month free. There is no free plan.`,
          "If you are VAT registered, you need a higher plan. Ignite was £18 + VAT a month when we checked on 26 December 2026.",
        ],
      },
      {
        heading: "What Simple includes, and what it does not",
        paragraphs: ["From Xero’s own page:"],
        bullets: [
          "Included: 10 invoices a month, quotes, receipt capture, matching bank transactions, reports, and Construction Industry Scheme sums for subcontractors.",
          "Not included: VAT returns, payroll, entering supplier bills, cash flow forecasts, and claiming mileage and expenses.",
          "Extra: Xero’s automatic bank matching add-on is £3.50 a month.",
        ],
      },
      {
        heading: "Xero for landlords",
        paragraphs: [
          "HMRC lists Xero for UK property and foreign property, which many cheap tools do not cover. If you own a property with someone else, Xero says you can enter the share you own and it works out your part. You can tag income and costs by property to see how each one does.",
          "It is not built for landlords, so it does not manage tenants or certificates. [Compare landlord tools](/best-mtd-software-for-landlords) if you want that.",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          `Buying Xero does not sign you up for MTD. You sign up with HMRC first, then connect Xero to HMRC. Being signed up for MTD for VAT does not count, because Income Tax is separate. [Xero explains the order](${xeroMtdPage}), and our guides cover [signing up](/guides/sign-up-for-mtd-income-tax) and [connecting](/guides/connect-mtd-software-to-hmrc).`,
          "Before you rely on it for the tax return, check your other income. HMRC’s finder on 31 December 2026 showed a job, savings, dividends and pensions as ready, with capital gains and partnership income in development.",
          "We checked Xero from its website and help pages. The trial sign-up page did not load for us, so we have not used the app. Its help says a paid plan needs a month’s notice to cancel. [Read our Xero review](/software/xero).",
        ],
      },
    ],
    faqs: [
      {
        question: "How much is Xero for MTD?",
        answer:
          "Xero Simple is £7 + VAT a month, which is £8.40 with VAT. It is for people who are not VAT registered. VAT-registered businesses need a higher plan, from £18 + VAT a month.",
      },
      {
        question: "Is Xero ready for MTD for Income Tax?",
        answer:
          "Yes. HMRC’s finder on 31 December 2026 listed Xero for the quarterly updates and the tax return, for sole traders, UK property and foreign property.",
      },
      {
        question: "Can I use Xero for a business and a rental?",
        answer:
          "Yes. Xero says you can report several income sources and businesses inside one subscription.",
      },
      {
        question: "Can Xero file my personal tax return?",
        answer:
          "For people in MTD, yes: HMRC lists it for the MTD tax return. If you have capital gains or partnership income, check first, because HMRC showed both as in development.",
      },
    ],
    related: [
      {
        href: "/compare/xero-vs-quickbooks-mtd",
        title: "Xero vs QuickBooks",
        description: "The two big accounting brands side by side.",
      },
      {
        href: "/compare/freeagent-vs-xero",
        title: "FreeAgent vs Xero",
        description: "When a bank deal beats £7 a month.",
      },
      {
        href: "/compare/pandle-vs-xero",
        title: "Pandle vs Xero",
        description: "When a free plan is enough.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Xero", path: "/guides/xero-making-tax-digital" },
    ],
    preset: { sort: "recommended" },
    onlyIds: ["xero", "quickbooks", "freeagent", "sage-sole-trader", "clear-books"],
    explorerTitle: "Xero and the tools people compare it with",
    explorerIntro: "Xero next to four others that file the quarterly updates and the tax return.",
  },
  {
    path: "/guides/getground-alternatives",
    title: "GetGround Alternatives for MTD: 6 Compared",
    description:
      "GetGround is free but listed for quarterly updates only. Six other tools for landlords, what each costs, and which file the tax return.",
    eyebrow: "Alternatives",
    h1: "GetGround alternatives for landlords and MTD",
    verdict:
      "If you want something free that also files the tax return, look at My Tax Digital, Clear Books Free or Sage Sole Trader Free. If you want a tool built for landlords, look at Hammock, Landlord Studio or Provestor.",
    lede:
      "GetGround’s MTD tools are free on its Basic plan and need no card. The main reason to look elsewhere is the year end: HMRC lists GetGround for quarterly updates only, and GetGround says you are still responsible for sending your tax return.",
    sections: [
      {
        heading: "What GetGround does, and where it stops",
        paragraphs: [
          `GetGround’s page says it sends the quarterly updates, keeps income and expenses up to date, and shows profit for each property. ${finderChecked}, lists it for UK property only. It does not cover a trade, property abroad or the tax return. It is also not listed for agents, so an accountant may not be able to use it for you.`,
          "If you use GetGround to run a property company, MTD for Income Tax does not apply to the company. It only covers property you own in your own name. [Read our company guide](/guides/mtd-limited-companies-and-partnerships).",
        ],
      },
      {
        heading: "Free tools that also file the tax return",
        paragraphs: ["All three are listed by HMRC for UK property, the quarterly updates and the tax return."],
        bullets: [
          "My Tax Digital: £0 with no paid plan. Also covers property abroad. You type entries in or import a file, because there are no bank feeds.",
          "Clear Books Free: £0 for UK property, with a free plan for one property abroad. Entries are typed in on the free plan.",
          "Sage Sole Trader Free: £0 with one bank connection. It uses one ownership share for all your UK property.",
        ],
      },
      {
        heading: "Paid tools built for landlords",
        paragraphs: ["These cost money, and they know what a tenancy is."],
        bullets: [
          "Hammock: from £8 + VAT a month for one to three properties. Matches rent from your bank to tenants. We use it for three of our own rentals.",
          "Landlord Studio: £0 for up to three units, then £5 + VAT for each submission. Pro is from £12 + VAT a month with submissions included.",
          "Provestor: £99 a year with VAT to do it yourself (£69 in the first year), or £249 a year with an accountant checking and filing. UK property only.",
        ],
      },
      {
        heading: "Check your other income first",
        paragraphs: [
          "Your tax return includes your job, pension and savings as well as your rent. The free tools above are ready for those. HMRC’s finder shows them as “In development” on Hammock, and a job as “In development” on Landlord Studio. [See the full list](/guides/mtd-software-for-paye-savings-and-capital-gains).",
        ],
      },
      {
        heading: "Can you keep GetGround and add a second tool?",
        paragraphs: [
          "Yes. HMRC lets you use one product for the quarterly updates and another for the tax return. That can work well if you like GetGround. If you want to move fully, the start of a tax year is the simplest time. [How to switch](/guides/change-mtd-software).",
        ],
      },
    ],
    faqs: [
      {
        question: "Is GetGround free for MTD?",
        answer:
          "Yes. GetGround says its MTD tools are free on the Basic plan with no credit card required. You need something else for the tax return.",
      },
      {
        question: "Does GetGround file the MTD tax return?",
        answer:
          "No, not according to HMRC. Its finder listed GetGround for quarterly updates only on 31 December 2026.",
      },
      {
        question: "What is the best free alternative to GetGround?",
        answer:
          "My Tax Digital is the closest match for landlords, because it is fully free, files the tax return and covers property abroad. It has no bank feeds.",
      },
    ],
    related: [
      {
        href: "/compare/patma-vs-getground",
        title: "PaTMa vs GetGround",
        description: "Two free tools for quarterly updates.",
      },
      {
        href: "/compare/hammock-vs-landlord-studio",
        title: "Hammock vs Landlord Studio",
        description: "A monthly price against pay per submission.",
      },
      {
        href: "/best-mtd-software-for-landlords",
        title: "Best for landlords",
        description: "The landlord shortlist, sorted landlord-first.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "GetGround alternatives", path: "/guides/getground-alternatives" },
    ],
    preset: { userType: "landlord", sort: "recommended" },
    onlyIds: ["getground", "my-tax-digital", "clear-books", "sage-sole-trader", "hammock", "landlord-studio", "provestor"],
    explorerTitle: "GetGround and six alternatives",
    explorerIntro: "Sorted by our normal rules: tools that file the tax return come first.",
  },
  {
    path: "/guides/cheapest-mtd-software",
    title: "Cheapest MTD Software: Real Yearly Costs",
    description:
      "What the cheapest MTD software costs over a full year, with VAT added: £0 plans, tools under £75, and first-year prices that go up.",
    eyebrow: "Prices",
    h1: "The cheapest MTD software, with VAT added",
    verdict:
      "The cheapest MTD software is free. Sage Sole Trader Free, Pandle, Clear Books Free, My Tax Digital, flonancial and Zoho Books all have a £0 plan that HMRC lists for the quarterly updates and the tax return.",
    lede:
      "If a free plan does not fit, the next cheapest cost £23.70 to £72 for a year. Prices are hard to compare because some leave out VAT and some are first-year offers. Here they are as yearly totals.",
    sections: [
      {
        heading: "£0 a year",
        paragraphs: [
          "None of these needs a particular bank account. Each has a limit, so check yours. [Our free software page](/free-mtd-software) covers them in full.",
        ],
        bullets: [
          "Sage Sole Trader Free: one income source, one bank connection, not for VAT-registered businesses.",
          "Pandle: no property list, and extras such as receipt uploads need Pro.",
          "Clear Books Free: you type entries in. Bank feeds need the paid plan.",
          "My Tax Digital: no bank feeds. You type entries in or import a file.",
          "flonancial: sends totals from a spreadsheet, for businesses taking under £90,000.",
          "Zoho Books: up to 1,000 invoices a year. It was the hardest sign-up we tried.",
        ],
      },
      {
        heading: "Under £75 a year, with VAT",
        paragraphs: ["Worked out from each provider’s own price, with 20% VAT added where the price leaves it out."],
        bullets: [
          "123 Sheets: £23.70 for the first year. That includes a 50% discount, and the price after it is not published.",
          "Landlord Studio MTD Go: £30 for four updates and the tax return, at £6 each. Up to three units.",
          "VitalTax: £36 a year for one person. Works inside Excel.",
          "Taxfix: £59.88 a year at £4.99 a month. The first three months are free.",
          "QuickFile: £72 a year. Bank feeds are extra.",
          "Pandle Pro and Clear Books’ paid sole trader or property plan: £72 a year each.",
        ],
      },
      {
        heading: "£90 to £130 a year, with VAT",
        paragraphs: ["Fuller packages, mostly with bank feeds and an app."],
        bullets: [
          "Hammock: £92.16 for one to three properties, paid yearly.",
          "Provestor DIY: £99 a year, or £69 in the first year.",
          "Xero Simple and Sage Sole Trader’s paid plan: £100.80 a year each.",
          "FreeAgent for landlords: £120 a year. For sole traders it is £228. Both are £0 with some NatWest Group accounts.",
          "QuickBooks Sole Trader Plus: £129.60 a year.",
          "Coconut MTD Filing: £129.99 a year.",
        ],
      },
      {
        heading: "Four things that change the price",
        paragraphs: [],
        bullets: [
          "Two kinds of income. QuickBooks and FreeAgent need a second account for a trade and a rental. Sage needs its paid plan for the second one.",
          "First-year offers. Write down the year-two price before you sign up.",
          "Quarterly-only tools. A free tool that does not file the tax return means finding a second product.",
          "VAT. Most business software is priced without it. If you are not VAT registered, you cannot claim it back.",
        ],
      },
      {
        heading: "How we checked",
        paragraphs: [
          "Every price comes from the provider’s own site, last checked between 22 and 31 December 2026. Affiliate links never change the order. The list below puts the lowest ongoing price first.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the cheapest MTD software for sole traders?",
        answer:
          "Several cost nothing. Sage Sole Trader Free scored highest of the free plans in our testing for sole traders, at 93 out of 100.",
      },
      {
        question: "What is the cheapest MTD software for landlords?",
        answer:
          "My Tax Digital, Clear Books Free, Pandle, Sage Sole Trader Free, flonancial and Zoho Books are all £0 for UK property. Of the tools built only for landlords, Landlord Studio is cheapest at £30 a year with VAT for up to three units.",
      },
      {
        question: "What is the cheapest way to keep my spreadsheet?",
        answer:
          "flonancial and My Tax Digital send totals from a spreadsheet for £0. Paid options start at £23.70 with VAT for the first year with 123 Sheets.",
      },
      {
        question: "Does HMRC have its own free MTD software?",
        answer:
          "No. GOV.UK says HMRC does not provide software. Its finder lists free and paid products from other companies.",
      },
    ],
    related: [
      {
        href: "/free-mtd-software",
        title: "Free MTD software",
        description: "Every £0 plan, and what each one leaves out.",
      },
      {
        href: "/guides/how-much-does-mtd-cost",
        title: "What MTD costs overall",
        description: "HMRC’s estimate, including your time.",
      },
      {
        href: "/guides/free-mtd-software-no-credit-card",
        title: "Free with no card",
        description: "What we were asked for when we signed up.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Cheapest software", path: "/guides/cheapest-mtd-software" },
    ],
    preset: { yearEnd: true, sort: "price" },
    explorerTitle: "Software by price",
    explorerIntro: "Tools listed for the quarterly updates and the tax return, lowest ongoing price first.",
  },
  {
    path: "/guides/easiest-mtd-software",
    title: "Easiest MTD Software to Use: What We Found",
    description:
      "We signed up for the main MTD tools and marked how easy each was. The simplest for sole traders and landlords, and the ones that made us work.",
    eyebrow: "Hands-on findings",
    h1: "The easiest MTD software to use",
    verdict:
      "For sole traders, Sage Sole Trader, Clear Books and FreeAgent were the easiest we tried. For landlords, it was My Tax Digital, Hammock and FreeAgent. Each scored 4 out of 5 for ease, and nothing scored 5.",
    lede:
      "These are our own marks from signing up and using the apps in December 2026. We stop before connecting to HMRC, except with Hammock, which we use for our own rentals.",
    sections: [
      {
        heading: "Easiest for sole traders",
        paragraphs: ["All three scored 4 out of 5 for ease of setup and use."],
        bullets: [
          "Sage Sole Trader: a few plain questions, a practice record to try, and both our test entries saved first time. Adverts for the paid plan get in the way.",
          "Clear Books: a three-step checklist and one simple row for each entry. You can use it before you connect to HMRC.",
          "FreeAgent: the setup wizard gets UK tax dates right, and MTD is easy to find under Taxes.",
        ],
      },
      {
        heading: "Easiest for landlords",
        paragraphs: ["These also scored 4 out of 5."],
        bullets: [
          "My Tax Digital: set up in about eight clicks, and recording rent and costs was easy. With several properties it gets clunky, because there is no property list.",
          "Hammock: clear menus, and it held up over five months with three rentals. You must set up a tenant before you can save rent.",
          "FreeAgent: the same clear setup, with a section for each property. The main screen is built around invoices.",
        ],
      },
      {
        heading: "The ones that made us work",
        paragraphs: ["They may still suit you. These are the things that slowed us down."],
        bullets: [
          "Zoho Books: the hardest sign-up we tried, and it ended in a support error.",
          "Coconut: sign-up needs a mobile number, you cannot skip the welcome survey, and our first expense did not save first time.",
          "Landlord Studio: easy to join, but we could not find MTD anywhere in the app.",
          "Pandle: easy to join and free, but MTD is not in the main menus and a 37-step tour got in the way.",
          "flonancial: a clear template, but you cannot try anything until you connect to HMRC.",
        ],
      },
      {
        heading: "The ones we have not used",
        paragraphs: [
          "We checked Xero, QuickBooks, QuickFile, Monzo, Taxfix and Landlord Vision from their websites and help pages only. We cannot say how easy they are, so they get a cautious mark. [How we test](/how-we-test) explains the difference.",
        ],
      },
      {
        heading: "Test it yourself in ten minutes",
        paragraphs: ["Free plans and trials make this simple. Try the same four jobs in two tools."],
        bullets: [
          "Add one sale or one month’s rent.",
          "Add one cost, and attach a photo of the receipt.",
          "Find the MTD or tax page without searching the help.",
          "Find the button that exports your records, in case you leave.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the simplest MTD software for a sole trader?",
        answer:
          "From our testing, Sage Sole Trader. The free plan asks a few plain questions, has a practice record, and its tax summary was right to the penny.",
      },
      {
        question: "What is the simplest MTD software for a landlord?",
        answer:
          "My Tax Digital if you have one or two properties and want it free. Hammock if you want rent matched to tenants and do not mind paying from £8 + VAT a month.",
      },
      {
        question: "What if I am not good with computers?",
        answer:
          "You can ask an accountant or bookkeeper to do it for you. If using software is not reasonable for you, for example because of age or disability, you can ask HMRC for an exemption.",
      },
    ],
    related: [
      {
        href: "/badger-score",
        title: "The Badger Score",
        description: "All seven marks for every tool.",
      },
      {
        href: "/guides/mtd-with-an-accountant",
        title: "Using an accountant",
        description: "What someone else can do for you.",
      },
      {
        href: "/guides/mtd-exemptions",
        title: "Exemptions",
        description: "Who can stay out of MTD, and how to ask.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Easiest software", path: "/guides/easiest-mtd-software" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    onlyIds: ["sage-sole-trader", "clear-books", "freeagent", "my-tax-digital", "hammock"],
    explorerTitle: "The five easiest tools we tried",
    explorerIntro: "Each scored 4 out of 5 for ease of setup and use, for sole traders, landlords or both.",
  },
  {
    path: "/guides/can-hmrc-see-my-bank-account",
    title: "Can HMRC See My Bank Account? MTD Explained",
    description:
      "MTD does not give HMRC access to your bank account. What your software sends, what banks report each year, and when HMRC can ask for statements.",
    eyebrow: "Common worry",
    h1: "Can HMRC see my bank account under Making Tax Digital?",
    verdict:
      "No. Making Tax Digital does not let HMRC look inside your bank account. Your software sends totals, such as total income and total travel costs. It does not send your bank transactions.",
    lede:
      "HMRC does get some bank information in other ways, and it did before MTD. Banks report the interest they pay you each year, and HMRC can ask for statements when it is checking someone’s tax.",
    sections: [
      {
        heading: "What MTD sends to HMRC",
        paragraphs: [
          `A quarterly update has one total for each type of income and expense. GOV.UK says HMRC will not receive details of individual receipts or invoices. [Read GOV.UK’s page](${govUk.quarterly}). ${newYearChecked}`,
          "Nothing goes until you, or your agent, press send. Check the totals first.",
        ],
      },
      {
        heading: "Linking your bank to your software",
        paragraphs: [
          "Many tools offer a bank feed, which copies your transactions into the software so you do not type them in. That link is between your bank and the software company. It is not a link to HMRC.",
          "You do not have to use one. You can type entries in, import a file or send totals from a spreadsheet. If you want to keep business and personal spending apart, see [do I need a business bank account?](/guides/mtd-business-bank-account)",
        ],
      },
      {
        heading: "What banks already tell HMRC",
        paragraphs: [
          `Every year, UK banks and building societies tell HMRC how much interest they paid each customer. HMRC uses it to work out tax and to check tax returns. [Read HMRC’s guidance to banks](${newYearGovUk.interest}). The rules are the same for high street banks and app-only banks such as Monzo and Starling.`,
          `Online platforms such as Airbnb, eBay and Uber also report what sellers earn. [See GOV.UK’s page on platforms](${platformsPage}).`,
        ],
      },
      {
        heading: "When HMRC can ask for your statements",
        paragraphs: [
          `HMRC can check anyone’s tax. Its own staff manual says they should normally ask you for bank statements first. If that does not work, they can send your bank a formal notice, which a specially authorised officer has to approve. [Read the manual](${newYearGovUk.bankNotice}).`,
          `HMRC must normally send you a copy of the notice and explain why. It can only skip that if a tribunal agrees. [Read that rule](${newYearGovUk.bankNoticeCopy}).`,
        ],
      },
    ],
    faqs: [
      {
        question: "Can HMRC check my Monzo account?",
        answer:
          "The rules are the same as for any UK bank. HMRC cannot browse it. Monzo must report interest it pays, and HMRC can send a formal notice for information during a tax check.",
      },
      {
        question: "Does Monzo report to HMRC?",
        answer:
          "Like other UK banks, it has to report any interest it pays you each year. If you use Monzo’s MTD tool, it also sends the quarterly totals you approve.",
      },
      {
        question: "Does HMRC see my personal spending through MTD?",
        answer:
          "No. Only business and rental income and expenses go into your updates, and only as totals. Leave personal spending out of your records.",
      },
      {
        question: "Do I have to link my bank account to MTD software?",
        answer:
          "No. MTD needs digital records, not a bank link. You can type entries in or use a spreadsheet with bridging software.",
      },
    ],
    related: [
      digitalRecordsLink,
      {
        href: "/guides/mtd-business-bank-account",
        title: "Do I need a business account?",
        description: "Keeping work and personal money apart.",
      },
      {
        href: "/guides/new-mtd-apps-will-they-last",
        title: "Choosing a safe tool",
        description: "What to check before you trust a new app.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Can HMRC see my bank account?", path: "/guides/can-hmrc-see-my-bank-account" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    onlyIds: ["my-tax-digital", "flonancial", "vitaltax", "123-sheets", "clear-books", "pandle"],
    explorerTitle: "Tools you can use without a bank link",
    explorerIntro: "You can type your figures in, import them or send them from a spreadsheet.",
  },
  {
    path: "/guides/sign-up-clients-for-mtd",
    title: "How to Sign Up Clients for MTD: Agent Guide",
    description:
      "For accountants and bookkeepers: the agent services account, adding client authorisations, what you need to sign up each client, and April 2027 dates.",
    eyebrow: "For accountants",
    h1: "How to sign up your clients for MTD for Income Tax",
    lede:
      "You sign up each client one at a time through your agent services account. You need their permission, their National Insurance number and details of each business. Clients who start in April 2027 must be signed up before 6 April 2027.",
    sections: [
      {
        heading: "The steps, in order",
        paragraphs: [`From GOV.UK’s agent guidance. [Read it in full](${newYearGovUk.agentSignUp}). ${newYearChecked}`],
        bullets: [
          `Get an [agent services account](${newYearGovUk.agentAccount}). It is not the same as your HMRC online services for agents account.`,
          "Check that your client’s authorisation is in it, or ask them to authorise you.",
          "Work out their qualifying income from their last tax return, before expenses.",
          "Check whether they are exempt.",
          "Choose software that covers all of their income.",
          "Sign them up, checking every income source as you go.",
        ],
      },
      {
        heading: "Moving over existing clients",
        paragraphs: [
          `If a client already authorised you for Self Assessment, you do not need to ask again. Sign in to your agent services account and choose to add existing Self Assessment authorisations. You add them by agent code, so one step brings across every client linked to that code. [GOV.UK shows how](${newYearGovUk.agentAuthorise}).`,
          "This makes you their main agent. It does not sign them up. You still have to do that for each client.",
        ],
      },
      {
        heading: "What you need for each client",
        paragraphs: ["They must be registered for Self Assessment and have sent a tax return in the last two years."],
        bullets: [
          "Full name, date of birth and National Insurance number.",
          "For a sole trader: business name, business address and trade.",
          "The start date of any business or rental that began in the last two tax years.",
          "Any business or rental that has stopped since their last tax return.",
          "The tax year they will start.",
        ],
      },
      {
        heading: "Clients who should have joined in April 2026",
        paragraphs: [
          "HMRC has been signing people up itself since September 2026, in stages, using the details it already holds. Ask clients whether they have had a letter. If they have not been signed up, you can still do it, and you can make sure their income sources are right.",
          "There are no penalty points for late quarterly updates in a client’s first year, if they have to join in April 2026 or April 2027. Late tax returns and late payment still lead to penalties.",
        ],
      },
      {
        heading: "Main agent or supporting agent",
        paragraphs: [
          "Both can sign a client up and send quarterly updates. Only a main agent can send the tax return or see the client’s other income. A client can have one main agent and any number of supporting agents, which suits a bookkeeper and an accountant working together.",
          `If you are paid to deal with HMRC for other people, you may also have to register as a tax adviser. This is coming in by stages. [Check on GOV.UK](${newYearGovUk.agentAccount}).`,
        ],
      },
    ],
    faqs: [
      {
        question: "Can I sign up clients for MTD in bulk?",
        answer:
          "No. You can add authorisations in one go for each agent code, but GOV.UK says you must sign up each client individually.",
      },
      {
        question: "Can a bookkeeper sign up a client for MTD?",
        answer:
          "Yes. A supporting agent can sign a client up, keep records and send quarterly updates. They cannot send the tax return.",
      },
      {
        question: "Does adding a client’s authorisation sign them up?",
        answer: "No. GOV.UK is clear that adding authorisations and signing up are separate steps.",
      },
      {
        question: "When do I need to sign up clients for April 2027?",
        answer:
          "Before 6 April 2027, if their qualifying income on the 2025 to 2026 return is over £30,000. They can also join early.",
      },
    ],
    related: [
      {
        href: "/guides/mtd-with-an-accountant",
        title: "The client’s view",
        description: "A page to send clients about who does what.",
      },
      {
        href: "/embed",
        title: "Free tools for your website",
        description: "Add a start-date checker your clients can use.",
      },
      {
        href: "/guides/mtd-exemptions",
        title: "Exemptions",
        description: "Who is out, and how to apply for a client.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Signing up clients", path: "/guides/sign-up-clients-for-mtd" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    onlyIds: agentToolIds,
    explorerTitle: "Software HMRC lists for agents",
    explorerIntro:
      "HMRC’s finder showed agent use as “Ready now” on these on 31 December 2026, along with the quarterly updates and the tax return. Ask each provider about practice pricing.",
  },
  {
    path: "/guides/mtd-for-tutors",
    title: "MTD for Tutors: Income, Expenses, Software",
    description:
      "MTD for self-employed tutors: how to add up lessons, agency and online work, which costs you can claim, how VAT fits in, and software that suits.",
    eyebrow: "Trade guide",
    h1: "MTD for private tutors",
    lede:
      "If you tutor as self-employed, Making Tax Digital works for you as it does for any sole trader. Add up everything you are paid for lessons, before costs. Over £30,000 on your 2025 to 2026 tax return means you start on 6 April 2027.",
    sections: [
      {
        heading: "Which income counts",
        paragraphs: [
          `Only your self-employed and rental income counts. If you also teach in a school or a tuition centre through PAYE, that wage stays out of the sum. [Read GOV.UK’s rules](${govUk.qualifying}). ${newYearChecked}`,
          "If an agency or website takes a fee before it pays you, count the full lesson price and record the fee as a cost.",
          "An example: 20 lessons a week at £40, for 38 weeks, is £30,400. That is over £30,000, even if your profit is much lower.",
        ],
      },
      {
        heading: "Costs to record",
        paragraphs: ["You can claim costs that are for your tutoring. Keep a digital record of each one."],
        bullets: [
          "Books, printing, stationery and teaching software.",
          "Agency and website fees.",
          `Travel to pupils. You can use a flat rate of 55p a mile for the first 10,000 business miles in 2026 to 2027. [See the rates](${govUk.vehicles}).`,
          `Working from home. The flat rate is £10 a month for 25 to 50 hours, £18 for 51 to 100, and £26 above that. [See GOV.UK](${newYearGovUk.homeRates}).`,
          `Training that updates your skills in what you already teach. A course that leads to a different line of work is unlikely to be allowed. [HMRC’s guidance](${newYearGovUk.training}) uses a tutor who studied law as its example.`,
        ],
      },
      {
        heading: "Tutoring and VAT",
        paragraphs: [
          `HMRC treats private lessons as free of VAT when you teach on your own account and the subject is one ordinarily taught in schools or universities. Maths, English and science lessons fit that. HMRC says driving lessons do not. [Read HMRC’s guidance](${newYearGovUk.tuitionVat}).`,
          "Income that is free of VAT does not count towards the £90,000 VAT limit. It does count towards the MTD limit. If you employ other tutors, the VAT rules are different, so ask an accountant.",
        ],
      },
      sendSection,
      {
        heading: "Software that suits tutors",
        paragraphs: [
          "Most tutors have many small payments and few costs, so a free plan is often enough. Sage Sole Trader Free allows 5 invoices a month. Zoho Books allows 1,000 a year. If parents pay by bank transfer without an invoice, any of the free tools will do. [Compare free tools](/free-mtd-software).",
        ],
      },
    ],
    faqs: [
      {
        question: "Do private tutors need MTD?",
        answer:
          "Yes, if they are self-employed and their total self-employed and rental income is over the limit. That is more than £30,000 on the 2025 to 2026 return for a start in April 2027.",
      },
      {
        question: "I teach in a school and tutor in the evenings. Does my salary count?",
        answer:
          "No. Only the tutoring counts towards the MTD limit, plus any rent. Your salary still goes on your yearly tax return.",
      },
      {
        question: "Does cash for lessons count?",
        answer: "Yes. Cash, bank transfers and card payments all count, and each needs a digital record.",
      },
      {
        question: "Do I send anything in the summer if I have no lessons?",
        answer:
          "Yes. GOV.UK says you must still send the quarterly update when you had no income or costs in that period.",
      },
    ],
    related: [
      {
        href: "/guides/mtd-if-you-are-also-employed",
        title: "If you also have a job",
        description: "How a salary and self-employed work fit together.",
      },
      checkerLink,
      calculatorLink,
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Tutors", path: "/guides/mtd-for-tutors" },
    ],
    preset: { userType: "sole", yearEnd: true, sort: "recommended" },
    explorerTitle: "Software for self-employed tutors",
    explorerIntro: "Filtered to sole trader tools HMRC lists for the quarterly updates and the tax return.",
  },
  {
    path: "/guides/has-mtd-been-delayed",
    title: "Has MTD for Income Tax Been Delayed Again?",
    description:
      "No new delay. The April 2027 start for income over £30,000 still stands. What Budget 2026 changed, who is let off for now, and the past delays.",
    eyebrow: "Common worry",
    h1: "Has Making Tax Digital been delayed again?",
    verdict:
      "No. As of 31 December 2026, the next start date is still 6 April 2027 for sole traders and landlords with income over £30,000. MTD is already running for people over £50,000.",
    lede:
      "People ask because it has been delayed twice before. Budget 2026 did not move the dates. It gave people joining in April 2027 an easier first year, and let some small groups off for now.",
    sections: [
      {
        heading: "The dates that stand",
        paragraphs: [
          `These are the dates on GOV.UK. Income means self-employed takings plus rent, before expenses. [Check them on GOV.UK](${januaryGovUk.eligible}). ${newYearChecked}`,
        ],
        bullets: [
          "Over £50,000 in 2024 to 2025: started 6 April 2026.",
          "Over £30,000 in 2025 to 2026: starts 6 April 2027.",
          "Over £20,000 in 2026 to 2027: starts 6 April 2028.",
          "Partnerships: no date yet.",
        ],
      },
      {
        heading: "What Budget 2026 changed",
        paragraphs: [
          `People who join in April 2027 will not get penalty points for sending their first four quarterly updates late. The updates are still required, and late tax returns still count. [Read the Budget document](${newYearGovUk.budget}).`,
          `Some groups are now let off until further notice. [See GOV.UK’s exemption page](${januaryGovUk.exempt}).`,
        ],
        bullets: [
          "People who can claim qualifying care relief, such as foster carers.",
          "Entertainers and sportspeople who do not live in the UK.",
          "People HMRC cannot offer the digital service to, for example some people who are insolvent.",
          "People who stop being UK resident in 2026 to 2027, or expect to in 2027 to 2028, until their status is confirmed.",
        ],
      },
      {
        heading: "The delays that did happen",
        paragraphs: [`The [House of Commons Library](${commonsBriefing}) sets out the history.`],
        bullets: [
          "The first plan was to start in 2018.",
          "September 2021: the start was moved to April 2024.",
          "December 2022: it was moved again, to April 2026, and split into stages by income.",
          "April 2026: the first stage started.",
        ],
      },
      {
        heading: "Should you wait in case it moves again?",
        paragraphs: [
          "We would not. HMRC is already signing up people over £50,000 who have not joined. If you are over £30,000, pick software before April and use the free months to get used to it. Many tools cost nothing, so you lose little if the rules change. [Our April 2027 checklist](/guides/mtd-30000-threshold-april-2027) has the steps.",
        ],
      },
    ],
    faqs: [
      {
        question: "Has MTD for landlords been delayed?",
        answer:
          "No. Landlords follow the same dates as sole traders. Over £50,000 started in April 2026, over £30,000 starts in April 2027 and over £20,000 starts in April 2028.",
      },
      {
        question: "Is the £20,000 limit definitely happening?",
        answer:
          "GOV.UK gives 6 April 2028 as the start date for income over £20,000 in 2026 to 2027. We will update this page if that changes.",
      },
      {
        question: "Did Budget 2026 scrap MTD penalties?",
        answer:
          "No. It removed penalty points for late quarterly updates in the first year for people joining in April 2027. Points for a late tax return, and late payment penalties, still apply.",
      },
    ],
    related: [
      checkerLink,
      hmrcLetterLink,
      {
        href: "/guides/mtd-exemptions",
        title: "Exemptions",
        description: "Who is out, and how to apply.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "Has MTD been delayed?", path: "/guides/has-mtd-been-delayed" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    explorerTitle: "Software to try before April 2027",
    explorerIntro: "Tools HMRC lists for the quarterly updates and the tax return.",
  },
  {
    path: "/guides/mtd-50000-threshold-april-2026",
    title: "MTD £50,000 Threshold: Should You Have Joined?",
    description:
      "Income over £50,000 in 2024 to 2025? You should have started MTD on 6 April 2026. How to check, sign up late and catch up without penalty points.",
    eyebrow: "6 April 2026",
    h1: "The MTD £50,000 threshold, and what to do if you missed it",
    verdict:
      "If your self-employed takings and rent came to more than £50,000 in the 2024 to 2025 tax year, before expenses, you should have started MTD on 6 April 2026. You can still sign up now.",
    lede:
      "Missing the start is fixable. There are no penalty points for late quarterly updates in the 2026 to 2027 tax year, but you do have to catch up before you can send that year’s tax return.",
    sections: [
      {
        heading: "Check whether it applies to you",
        paragraphs: [
          `Look at your 2024 to 2025 tax return. Add your turnover from every self-employed business to your rent, before any expenses. Leave out wages, pensions, dividends and interest. [Use our calculator](/mtd-threshold-calculator) or [check on GOV.UK](${januaryGovUk.eligible}). ${newYearChecked}`,
          "HMRC should have written to you, but GOV.UK says it is your job to check even if no letter came. Exactly £50,000 is not over the limit.",
        ],
      },
      {
        heading: "HMRC may have signed you up already",
        paragraphs: [
          `Since September 2026 HMRC has been signing people up itself, in stages. It tells you by post or in your online account. To check, sign in to HMRC online services. A message shows if you are already in. [Read GOV.UK’s steps](${januaryGovUk.signedUp}).`,
          "If you see no message, sign up yourself. HMRC only uses the details it already holds, so signing up yourself is the best way to get them right.",
        ],
      },
      {
        heading: "How to catch up",
        paragraphs: [],
        bullets: [
          "Sign in and check HMRC has the right businesses and rentals. Add new ones and close any that stopped.",
          "Choose software and connect it to HMRC.",
          "Add your records from 6 April 2026. Importing bank statements or a spreadsheet can save typing.",
          "Send the overdue update as soon as you can. Each one covers the tax year so far, so the latest figures include the earlier months.",
          "Send the next ones on time: 7 February 2027 and 7 May 2027.",
        ],
      },
      {
        heading: "What it costs you to be late",
        paragraphs: [
          "Late updates in 2026 to 2027 earn no penalty points. The first deadline that can is 7 August 2027. A late tax return for 2026 to 2027, due by 31 January 2028, does earn a point, and tax paid late can lead to penalties. [Our penalties guide](/guides/mtd-penalties) has the amounts.",
          "Your 2025 to 2026 tax return is separate. It is still due the normal way by 31 January 2027.",
        ],
      },
      {
        heading: "If your income has dropped since",
        paragraphs: [
          "The test is your 2024 to 2025 return, so a quieter year now does not take you out straight away. [When you can leave MTD](/guides/leave-mtd-if-income-falls) explains the rule. If all your self-employed and rental income stopped before 6 April 2026, tell HMRC, because you will not need to use it.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I still sign up for MTD if I should have started in April 2026?",
        answer:
          "Yes. GOV.UK says you can still sign up. Then add your records from 6 April 2026 and send the overdue update.",
      },
      {
        question: "Will I be fined for joining MTD late?",
        answer:
          "There are no penalty points for late quarterly updates in 2026 to 2027. You can still get a point for a late tax return, and penalties for late payment.",
      },
      {
        question: "Is the £50,000 turnover or profit?",
        answer: "Turnover. It is your self-employed takings plus your rent, before any expenses.",
      },
      {
        question: "I was under £50,000 in 2024 to 2025. When do I start?",
        answer:
          "On 6 April 2027 if you were over £30,000 in 2025 to 2026, or 6 April 2028 if you are over £20,000 in 2026 to 2027.",
      },
    ],
    related: [
      {
        href: "/guides/mtd-7-february-2027-deadline",
        title: "The 7 February deadline",
        description: "What to send, and what happens if you are late.",
      },
      {
        href: "/guides/mtd-30000-threshold-april-2027",
        title: "The £30,000 threshold",
        description: "Who joins next, in April 2027.",
      },
      hmrcLetterLink,
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "£50,000 threshold", path: "/guides/mtd-50000-threshold-april-2026" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    explorerTitle: "Software you can start with today",
    explorerIntro: "Tools HMRC lists for the quarterly updates and the tax return.",
  },
  {
    path: "/guides/mtd-7-february-2027-deadline",
    title: "MTD Deadline 7 February 2027: What to Send",
    description:
      "The third MTD quarterly update is due by 7 February 2027. The dates it covers, how to send it, and what happens if you are late or had no income.",
    eyebrow: "Next deadline",
    h1: "The 7 February 2027 MTD deadline",
    verdict:
      "If you are already in MTD, your third quarterly update is due by Sunday 7 February 2027. It covers 6 April 2026 to 5 January 2027.",
    lede:
      "It is a set of totals from your records, not a tax return, and there is nothing to pay with it. If you do not start MTD until April 2027, this deadline is not for you.",
    sections: [
      {
        heading: "What the update covers",
        paragraphs: [
          `Your software adds up your income and expenses for the tax year so far, not only the last three months. If you found a mistake in an earlier quarter, correct the record and this update puts it right. [Read GOV.UK’s page](${govUk.quarterly}). ${newYearChecked}`,
        ],
        bullets: [
          "Standard periods: 6 April 2026 to 5 January 2027.",
          "Calendar periods: up to 31 December 2026, if you chose them in your software.",
          "Both are due by 7 February 2027.",
        ],
      },
      {
        heading: "Send it in five steps",
        paragraphs: [],
        bullets: [
          "Add any missing income and costs up to 5 January.",
          "Check for the usual gaps: cash, December rent paid late, and card payments made for the business.",
          "Open the quarterly update in your software and read the totals.",
          "Send one update for each business. All your UK rentals count as one business.",
          "Check that your software or HMRC account shows it as sent.",
        ],
      },
      {
        heading: "Do not mix it up with 31 January",
        paragraphs: [
          "Two deadlines fall a week apart. Your 2025 to 2026 Self Assessment tax return, and the tax you owe for that year, are due by 31 January 2027. The quarterly update for 2026 to 2027 is due by 7 February. If you are in MTD you need to do both. [Our January guide](/guides/self-assessment-january-2027-and-mtd) covers the first one.",
        ],
      },
      {
        heading: "If you are late, or had no income",
        paragraphs: [
          `There are no penalty points for late quarterly updates in the 2026 to 2027 tax year. You still have to send them before you can send your tax return, so send a late one as soon as you can. [Read the penalty rules](${nowGovUk.penalties}).`,
          "If you had no income and no costs, you still send the update to tell HMRC that.",
          "7 February is a Sunday, when your software’s support team may be closed. Send it in the week before.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is there anything to pay on 7 February 2027?",
        answer:
          "No. A quarterly update is not a bill. Tax for 2025 to 2026 is due by 31 January 2027, through Self Assessment.",
      },
      {
        question: "Can I send the February update early?",
        answer:
          "Yes. You can send it any time after the period ends. GOV.UK also lets you send it up to 10 days before the period ends if you expect no more transactions.",
      },
      {
        question: "What if I missed the August or November update?",
        answer:
          "Send it now. Each update covers the tax year so far, so your February figures include the earlier months. There are no penalty points for late updates in 2026 to 2027.",
      },
      {
        question: "When is the next deadline after this?",
        answer:
          "7 May 2027, for 6 April 2026 to 5 April 2027. After that, the tax return for the year is due by 31 January 2028.",
      },
    ],
    related: [
      missedQuarterLink,
      {
        href: "/guides/mtd-quarterly-deadlines",
        title: "Every MTD deadline",
        description: "All the dates for 2026/27 and 2027/28.",
      },
      {
        href: "/guides/mtd-50000-threshold-april-2026",
        title: "Not signed up yet?",
        description: "What to do if you should have joined in April 2026.",
      },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: "7 February 2027 deadline", path: "/guides/mtd-7-february-2027-deadline" },
    ],
    preset: { yearEnd: true, sort: "recommended" },
    explorerTitle: "Software that sends quarterly updates and the tax return",
    explorerIntro: "Tools HMRC lists for both jobs.",
  },
];

export function requireSegment(path: string): LaunchPage {
  const page = segmentPages.find((item) => item.path === path);
  if (!page) throw new Error(`Missing launch page: ${path}`);
  return page;
}

export type ComparisonGroup = { id: string; heading: string; intro: string; slugs: string[] };

/** Themes for the written comparisons on the compare hub. Every comparison sits in exactly one group. */
export const comparisonGroups: ComparisonGroup[] = [
  {
    id: "landlord-tools",
    heading: "Landlord tools",
    intro: "Property software for landlords, from free plans for one rental to tools that file the tax return.",
    slugs: [
      "hammock-vs-landlord-studio",
      "hammock-vs-patma",
      "patma-vs-landlord-studio",
      "landlord-vision-vs-landlord-studio",
      "hammock-vs-landlord-vision",
      "patma-vs-getground",
      "hammock-vs-provestor",
      "hammock-vs-freeagent",
    ],
  },
  {
    id: "big-names",
    heading: "Big accounting names",
    intro: "Full bookkeeping products from the best-known brands.",
    slugs: [
      "xero-vs-quickbooks-mtd",
      "freeagent-vs-xero",
      "quickbooks-vs-freeagent",
      "xero-vs-sage",
      "sage-vs-quickbooks",
      "zoho-books-vs-xero",
      "quickbooks-vs-coconut",
      "pandle-vs-xero",
      "pandle-vs-quickbooks",
    ],
  },
  {
    id: "bank-deals",
    heading: "Free with your business bank",
    intro: "MTD tools that come with a business bank account.",
    slugs: ["tide-vs-starling", "monzo-vs-starling", "anna-vs-tide", "freeagent-vs-coconut", "freeagent-vs-tide", "monzo-vs-tide"],
  },
  {
    id: "free-and-simple",
    heading: "Free plans and simple apps",
    intro: "Low-cost and free plans, and simple apps for sole traders and landlords.",
    slugs: ["pandle-vs-quickfile", "sage-vs-pandle", "clear-books-vs-sage", "freeagent-vs-sage", "coconut-vs-taxfix"],
  },
  {
    id: "spreadsheets",
    heading: "Keep your spreadsheet",
    intro: "Bridging software that sends the totals from your own spreadsheet to HMRC.",
    slugs: ["123-sheets-vs-vitaltax", "flonancial-vs-my-tax-digital"],
  },
];

/** Groups with their pages, checked so no comparison is missed or listed twice. */
export function groupedComparisons() {
  const seen = new Set<string>();
  const groups = comparisonGroups.map((group) => ({
    ...group,
    pages: group.slugs.map((slug) => {
      const found = comparisonPages.find((page) => page.slug === slug);
      if (!found) throw new Error(`Unknown comparison in groups: ${slug}`);
      if (seen.has(slug)) throw new Error(`Comparison in two groups: ${slug}`);
      seen.add(slug);
      return found;
    }),
  }));
  const missing = comparisonPages.filter((page) => !seen.has(page.slug));
  if (missing.length) throw new Error(`Comparisons with no group: ${missing.map((page) => page.slug).join(", ")}`);
  return groups;
}

export function getComparison(slug: string) {
  return comparisonPages.find((page) => page.slug === slug);
}

export function getGuide(slug: string) {
  return guidePages.find((page) => page.path === `/guides/${slug}`);
}

export const homeFaqs: Faq[] = [
  {
    question: "Is MTDbadger part of HMRC or GOV.UK?",
    answer:
      "No. MTDbadger is an independent UK guide. HMRC does not endorse this site or any product on it. Recognition in HMRC’s software finder is a technical listing, not a recommendation. The eligibility rules are summarised from GOV.UK and linked back there.",
  },
  {
    question: "When do I have to start using MTD software?",
    answer:
      "More than £50,000 of qualifying income in 2024 to 2025 meant 6 April 2026. More than £30,000 in 2025 to 2026 means 6 April 2027. More than £20,000 in 2026 to 2027 means 6 April 2028. Qualifying income is gross self-employment plus property income, before expenses. £20,000 or below is not yet required.",
  },
  {
    question: "Does every tool file the year-end tax return?",
    answer:
      `No. Quarterly updates and the tax return are different submissions. On 26 December 2026 HMRC’s finder listed ${quarterlyOnlyNames.join(", ")} for quarterly updates only. The Quarterly + year-end badge is reserved for products listed for both.`,
  },
  {
    question: "How is Recommended ordered?",
    answer:
      "Recommended sorts by year-end filing first, then by our Badger Score out of 100. Tools we have tested or checked come before tools with only a desk score from published information. Value for money is part of the score, so free tools that file the return often rank high. When scores match, the lower price comes first, then tools with more extras, then name. Affiliate links do not change that order. Hammock and FreeAgent are treated the same way whether or not a commercial link exists.",
  },
  {
    question: "Do you earn money if I click through?",
    answer:
      "Only if that provider’s button is an affiliate link. A direct link goes to the provider’s own site and pays this guide nothing. The click does not change the price you are charged.",
  },
];
