import type { Filters } from "@/lib/filters";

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

export const segmentPages: LaunchPage[] = [
  {
    path: "/best-mtd-software-for-landlords",
    title: "Best MTD Software for UK Landlords",
    description:
      "Compare HMRC-recognised MTD for Income Tax software for UK landlords. Year-end filing, foreign property, free plans and verified November 2026 prices.",
    eyebrow: "Landlords",
    h1: "Best MTD software for UK landlords",
    lede:
      "A landlord needs software that keeps a digital record of rent and property expenses and sends quarterly updates to HMRC. The year-end tax return is a separate submission. Some of the tools below file it. Some do not, and HMRC’s own finder is the difference that matters.",
    sections: [
      {
        heading: "What “best” means on this page",
        paragraphs: [
          "There is no single winner. A one-property landlord who will file the return with an accountant has a different shortlist from someone with overseas lets who wants the final declaration in the same login.",
          "The list starts with landlord-only tools, then software that also covers self-employment. Within each group, tools that file the year-end return come before quarterly-only tools, and a lower ongoing price comes before a higher one. [Hammock](/compare/hammock-vs-landlord-studio) is not buried for being outside an affiliate programme. Neither is FreeAgent.",
        ],
      },
      {
        heading: "Quarterly updates are not the tax return",
        paragraphs: [
          "On 14 November 2026, HMRC’s finder listed Landlord Studio and — for the return itself — PaTMa as quarterly tools. PaTMa’s tax return was marked intended, not available. Landlord Studio’s marketing talks about being ready for the final declaration. That is not the same as being listed to submit it.",
          "If the January deadline has to leave the same product, look for the Quarterly + year-end badge: Hammock, FreeAgent’s landlord plan, Xero, QuickBooks, Landlord Vision, Sage Sole Trader, Coconut’s MTD Filing plan, and the spreadsheet bridges that say they file the return. [Read the difference](/guides/mtd-quarterly-updates-vs-year-end-tax-return).",
        ],
      },
      {
        heading: "Foreign property and joint owners",
        paragraphs: [
          "Hammock and Landlord Vision were listed for foreign property on 14 November 2026. Xero was listed for it too. Provestor says UK property only. Landlord Studio and PaTMa were not listed for overseas lets.",
          "Joint owners do not have to share one digital record. HMRC says you are not required to link your records to the other landlord’s. FreeAgent, Landlord Studio, Landlord Vision and PaTMa each describe a way to split or share a portfolio. Confirm the one you will actually use before you put both names on an account.",
        ],
      },
      {
        heading: "What it costs to start",
        paragraphs: [
          "PaTMa is £0 for one rental unit, then £15 a month including VAT for five units. Landlord Studio’s MTD Go plan is £0 for up to three units plus £5 per submission. Hammock is £8 + VAT a month for one to three properties, or £76.80 + VAT a year. FreeAgent’s unincorporated landlord plan is £10 + VAT a month, or £100 + VAT a year, and it is £0 with a qualifying NatWest, RBS, Ulster Bank or Mettle account.",
          "Landlord Vision’s Starter price has been shown as both £19.97 and £21.97 before VAT. Treat anything above that as “check the live page”. Provestor’s service levels change the price — this site will not pretend the October catalogue figure is today’s rate.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the best MTD software for a UK landlord?",
        answer:
          "It depends on whether you need the year-end tax return in the same product. Hammock files quarterly updates and the final declaration and is listed for UK and foreign property, from £8 + VAT a month for one to three properties. PaTMa is £0 for one UK unit but, as of November 2026, HMRC listed it for quarterly updates only. Landlord Studio’s entry plan is £0 plus £5 per submission and was also listed for quarterly updates only.",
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
    ],
    related: [
      {
        href: "/mtd-software-with-year-end-filing",
        title: "Software that files the year-end return",
        description: "The shortlist with quarterly-only tools removed.",
      },
      {
        href: "/compare/hammock-vs-landlord-studio",
        title: "Hammock vs Landlord Studio",
        description: "Year-end filing against a cheaper quarterly plan.",
      },
      {
        href: "/guides/mtd-30000-threshold-april-2027",
        title: "The £30,000 threshold",
        description: "Who starts on 6 April 2027, and the checklist before that date.",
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
    title: "Best MTD Software for UK Sole Traders & Freelancers",
    description:
      "HMRC-recognised MTD for Income Tax software for UK sole traders and freelancers, with verified prices, free plans and year-end filing. Updated November 2026.",
    eyebrow: "Sole traders",
    h1: "Best MTD software for UK sole traders and freelancers",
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
        heading: "Ongoing prices, not the first six months",
        paragraphs: [
          "Xero Simple is £7 + VAT a month after six months at £0.70. It is for people who are not VAT registered, and it stops at 10 invoices or quotes a month. QuickBooks Sole Trader Plus is £10 + VAT a month. Coconut’s MTD Filing plan is £12.99 a month or £129.99 a year and includes the annual submission.",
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
          "Yes. Sage Sole Trader, Pandle, Clear Books, Zoho Books and QuickFile have free plans that file the tax return. flonancial says its bridging software stays free. FreeAgent, Coconut, Monzo, Lloyds, Tide and Starling can be free through a bank, with conditions that are spelled out on the free-via-bank page.",
      },
      {
        question: "Do I have to leave my spreadsheet?",
        answer:
          "No. Bridging software can send a spreadsheet to HMRC. 123 Sheets, VitalTax, Coconut’s bridging plan and flonancial are built for that. Full accounting apps such as FreeAgent, Xero, QuickBooks and Sage are not bridging tools.",
      },
      {
        question: "When is the first quarterly update due?",
        answer:
          "For a standard tax year, the quarter 6 April to 5 July is due by 7 August. People already mandated from April 2026 had a 7 November 2026 deadline for the second quarter. The next one after that, 6 October 2026 to 5 January 2027, is due 7 February 2027.",
      },
    ],
    related: [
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
    title: "Best MTD Software for Mixed Income: Sole Trader + Landlord",
    description:
      "MTD software for people with both self-employed and rental income. See which tools need two accounts, which cover both in one subscription, and what they cost.",
    eyebrow: "Mixed income",
    h1: "Best MTD software when you are a landlord and a sole trader",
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
          "Landlord Vision is the property tool that was listed for sole traders as well as UK and foreign property, and for the tax return. The entry price is about £21.97 + VAT a month, and the pricing page has also shown £19.97. [See it next to Landlord Studio](/compare/landlord-vision-vs-landlord-studio).",
        ],
      },
      {
        heading: "How the threshold treats the two incomes",
        paragraphs: [
          "£25,000 of gross rent plus £27,000 of gross freelance income is £52,000 of qualifying income. On the 2024 to 2025 return, that is the April 2026 group. Employment, dividends, pensions and a partnership profit share are not in the sum. [The worked example and the exclusions are in the combined-income guide](/guides/mtd-combined-rental-and-self-employed-income).",
        ],
      },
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
      "FreeAgent with NatWest, RBS, Ulster Bank and Mettle; Coconut with Zempler; Monzo, Lloyds, Tide and Starling. The conditions, and whether the year-end return is included.",
    eyebrow: "Free with a bank",
    h1: "Free MTD software via UK business bank accounts",
    lede:
      "Several banks include MTD software with a business account. “Free” usually lasts only as long as the account does, and it does not always include the year-end tax return. The deals below are the ones we could read on the provider or bank pages in November 2026.",
    sections: [
      {
        heading: "NatWest, RBS, Ulster Bank and Mettle — FreeAgent",
        paragraphs: [
          "FreeAgent is part of NatWest Group. A business current account with NatWest, Royal Bank of Scotland or Ulster Bank includes one FreeAgent licence for as long as you keep the account. Mettle includes it if you make at least one transaction a month; miss that and a subscription is charged while you still use the software. Optional add-ons, including unlimited Smart Capture above 10 items a month, can still cost £5 + VAT.",
          "The free licence is the full product: quarterly updates and the final declaration, for sole traders or for an unincorporated landlord. It is one licence per business account. A person with both a trade and a rental needs two FreeAgent accounts, so one free bank account does not cover both streams. Paid prices, if you do not want the bank, are £19 + VAT a month for sole traders and £10 + VAT a month for landlords.",
        ],
      },
      {
        heading: "Zempler — Coconut for two years",
        paragraphs: [
          "New Zempler customers who apply inside Coconut, connect the account and pay money in within seven days can get Coconut free for two years. Coconut values that at up to £238. The 14-day Coconut trial does not include MTD submissions, but the Zempler offer does.",
          "After the offer, MTD Filing is £129.99 a year, or up to £21.99 a month if billed monthly, including the annual submission. The pages do not say clearly whether VAT is extra. This is a new-customer deal, not a permanent perk of an existing Zempler account.",
        ],
      },
      {
        heading: "Monzo and Lloyds",
        paragraphs: [
          "Monzo includes its MTD tools with a Monzo Business account, which has a free plan. On 29 November 2026 HMRC’s finder listed Monzo for quarterly updates and the tax return, for sole traders and UK property.",
          "Lloyds includes its MTD software free for Lloyds business customers. The account has no monthly fee for the first year, then £10 a month. HMRC’s finder listed Lloyds Bank for quarterly updates only, so plan a second product for the tax return.",
        ],
      },
      {
        heading: "Tide and Starling",
        paragraphs: [
          "Tide lists free Making Tax Digital tools on every plan, including Lite with no plan fee. HMRC’s finder lists Tide Accounting for sole traders only, and for quarterly updates only. Tide’s own page says it helps you submit the final declaration, but until HMRC lists it, plan a second product for the tax return. Tide’s pages exclude Construction Industry Scheme sole traders.",
          "Starling includes Accounting Essentials with a business account and is listed for sole traders and UK property. On 29 November 2026 Starling’s page still said end-of-year declarations are coming soon, and HMRC listed it for quarterly updates only. Keep a second route for the final declaration.",
        ],
      },
      {
        heading: "Free without a bank",
        paragraphs: [
          "Sage Sole Trader Free, Pandle, Clear Books, Zoho Books, QuickFile, GetGround’s Basic plan, PaTMa’s one-unit plan and flonancial do not require a new current account. They are excluded by the “Free via UK bank” filter on purpose, so a bank deal is not confused with a free app. Clear that filter on the [main finder](/) if you want both.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which UK banks include free MTD software?",
        answer:
          "NatWest, Royal Bank of Scotland, Ulster Bank and Mettle include FreeAgent. Mettle requires at least one transaction a month. New Zempler customers can get Coconut free for two years if they open the account through Coconut and deposit within seven days. Monzo, Lloyds, Tide and Starling include their own tools with a business account.",
      },
      {
        question: "Is the free FreeAgent account the full product?",
        answer:
          "FreeAgent says NatWest Group-funded accounts have the same functionality as paying customers, including MTD quarterly updates and the final declaration. Add-ons can still be charged. You get one licence per business account, so a trade plus a rental needs two accounts.",
      },
      {
        question: "Does free bank software file the tax return?",
        answer:
          "FreeAgent and Monzo do. Coconut’s Zempler offer includes the MTD features that the trial withholds, including submissions. On 29 November 2026 HMRC listed Lloyds, Tide and Starling for quarterly updates only, and Starling’s year-end return was still “coming soon”.",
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
    title: "Best MTD Bridging Software for Excel & Spreadsheets",
    description:
      "Keep Excel or Google Sheets and still file MTD for Income Tax. Bridging software compared on price, year-end filing and HMRC listing. November 2026.",
    eyebrow: "Bridging",
    h1: "MTD bridging software for Excel and spreadsheets",
    lede:
      "HMRC does not make you throw away a spreadsheet. If the spreadsheet is your digital record, you need bridging software to send quarterly updates, and a bridge or a second product that can submit the year-end tax return. These are the bridging tools on this shortlist, with the prices published for them.",
    sections: [
      {
        heading: "Bridges that also file the return",
        paragraphs: [
          "flonancial says quarterly updates and the year-end return stay free, and that you can upload a spreadsheet. VitalTax is an Excel add-in with the first submission free; we could not confirm its current Income Tax price on its own site. 123 Sheets is £19.75 + VAT for the first year, a 50% discount, and works with Excel, Google Sheets, Numbers and LibreOffice. Its renewal price was not published.",
          "Coconut’s MTD Bridging plan is £49.99 a year and uses Coconut’s template. The pricing page says the year-end declaration is a further £49.99. The help centre has also described that submission as included in the 12-month bridging subscription. Check the checkout, not a review, before you assume the return is in the £49.99.",
        ],
      },
      {
        heading: "Property software that is also a bridge",
        paragraphs: [
          "On 14 November 2026 HMRC listed Hammock, Landlord Studio and Provestor as both record-keeping and bridging software. Hammock files the final declaration and covers foreign property, from £8 + VAT a month. Landlord Studio was listed for quarterly updates only. Provestor was listed for the tax return; its current price has to be checked on the provider’s site because the service level changes it.",
          "FreeAgent, Xero, QuickBooks, Sage and Landlord Vision were not listed as bridging. They replace the spreadsheet rather than connect to it.",
        ],
      },
      {
        heading: "What the spreadsheet still has to do",
        paragraphs: [
          "Bridging does not relax the digital-record rules. Income and expenses for the self-employment or property business need to be in the spreadsheet, and the bridge has to be able to read the file you actually keep. VitalTax maps cells inside Excel. 123 Sheets links its worksheet to the file. Coconut wants its template. A private workbook that none of them can read is not “MTD ready” just because a bridge exists.",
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
          "flonancial says it stays free, including the year-end return. 123 Sheets is £19.75 + VAT in the first year. VitalTax did not show a current Income Tax price we could confirm. Coconut’s bridging plan is £49.99 a year before any year-end add-on. Confirm each price on the provider’s site.",
      },
      {
        question: "Is Hammock bridging software?",
        answer:
          "HMRC’s finder on 14 November 2026 listed Hammock for landlords as software that creates digital records and as bridging software, for quarterly updates and the tax return, including foreign property.",
      },
      {
        question: "Does bridging software file the final declaration?",
        answer:
          "Some does. flonancial, VitalTax and 123 Sheets were listed for the tax return. Landlord Studio was listed as bridging but for quarterly updates only. Coconut’s £49.99 bridging plan may charge again for the year-end declaration. Check the product, not the category.",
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
    title: "MTD Software That Handles Quarterly Updates and Year-End Tax Returns",
    description:
      "Which HMRC-recognised MTD tools file both quarterly updates and the final declaration, and which stop at quarterly updates. Prices checked November 2026.",
    eyebrow: "Year-end filing",
    h1: "MTD software that files quarterly updates and the year-end return",
    lede:
      "Every recognised product can send quarterly updates. Not every product is listed for the tax return. If you want one login for both, filter for year-end filing and ignore the quarterly-only badge — even when the marketing says your records will be “ready” for January.",
    sections: [
      {
        heading: "Listed for the tax return",
        paragraphs: [
          "From the November 2026 checks behind this guide, these file quarterly updates and the year-end return: FreeAgent, Hammock, Xero, QuickBooks, Sage Sole Trader, Coconut’s MTD Filing plan, Landlord Vision, Provestor, 123 Sheets, VitalTax, flonancial, Monzo, ANNA, Pandle, Clear Books, Zoho Books, QuickFile, Taxfix and IRIS KashFlow.",
          "Landlord Studio was listed for quarterly updates only on 14 November 2026. PaTMa’s tax return was intended, not available. On 29 November 2026 HMRC listed Lloyds, Tide, Starling and GetGround for quarterly updates only. Starling still said “coming soon” for the year-end declaration.",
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
          "Quarterly updates summarise self-employment and property income and expenses. The final declaration is the tax return: those figures, plus employment, pensions, dividends, reliefs and the rest of the return. A tool can be excellent at rent and still have nothing ready for the High Income Child Benefit Charge. Where HMRC’s finder shows other income types as “in development”, this guide does not call the return done.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which MTD software files the year-end tax return?",
        answer:
          "FreeAgent, Hammock, Xero, QuickBooks, Sage Sole Trader, Coconut MTD Filing, Landlord Vision, Provestor, 123 Sheets, VitalTax and flonancial were listed for the tax return as well as quarterly updates in the November 2026 checks used here. Landlord Studio was quarterly only. PaTMa’s return was still intended, not live.",
      },
      {
        question: "Is the final declaration the same as Self Assessment?",
        answer:
          "It replaces the Self Assessment return for people inside MTD for Income Tax. It is due by 31 January after the tax year. For people who started in April 2026, the 2026 to 2027 final declaration is due by 31 January 2028. You still file an ordinary Self Assessment return for the tax year before you join.",
      },
      {
        question: "Why does Landlord Studio talk about the final declaration if it cannot file it?",
        answer:
          "Its pages describe keeping records organised for the end of the year and, in places, submitting a final declaration. HMRC’s finder on 14 November 2026 listed the product for quarterly updates only. This guide follows the finder. Check both again before you rely on one login in January.",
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
];

export const comparisonPages: ComparisonPage[] = [
  {
    slug: "hammock-vs-landlord-studio",
    title: "Hammock vs Landlord Studio for MTD",
    description:
      "Hammock and Landlord Studio compared for UK landlord MTD: price, year-end filing, bridging and foreign property. HMRC status checked 14 November 2026.",
    h1: "Hammock vs Landlord Studio",
    lede:
      "Both are HMRC-recognised property tools, and both were listed as bridging software on 14 November 2026. They split on the tax return, on foreign property, and on how the entry price is built.",
    paragraphs: [
      "Hammock’s 1–3 property tier is £8 + VAT a month or £76.80 + VAT a year, and every tier lists quarterly updates and the final declaration. It was listed for UK property and foreign property. It was not listed for sole traders.",
      "Landlord Studio MTD Go is £0 for up to three units and £5 per MTD submission, with no VAT shown on that £5. Four quarterly updates cost £20. Pro, which includes submissions, is £12 + VAT a month on an annual plan or £15 + VAT monthly. On 14 November 2026 HMRC listed it for quarterly updates only, UK property only.",
      "Choose on the January problem, not the monthly headline. A £0 plan that cannot file the return is not cheaper than £8 if you then pay someone else to file.",
    ],
    pick: [
      {
        name: "Choose Hammock",
        text: "You want the final declaration in the same product, you have foreign property, or you would rather pay £8 + VAT a month than assemble a second tool for 31 January.",
      },
      {
        name: "Choose Landlord Studio",
        text: "You have one to three UK lets, you will file the tax return elsewhere, and £5 per quarterly submission is acceptable. Do not buy it for overseas property or for sole-trader income.",
      },
    ],
    ids: ["hammock", "landlord-studio"],
    faqs: [
      {
        question: "Does Landlord Studio file the MTD tax return?",
        answer:
          "Not according to HMRC’s finder on 14 November 2026, which listed Landlord Studio for quarterly updates only. Hammock was listed for quarterly updates and the tax return.",
      },
      {
        question: "Which is cheaper, Hammock or Landlord Studio?",
        answer:
          "Landlord Studio’s MTD Go plan has no monthly fee and charges £5 per submission, so four quarters are £20. Hammock is £8 + VAT a month (£96 + VAT a year before the annual discount, or £76.80 + VAT if you pay yearly) for one to three properties, and that price includes the final declaration.",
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
      "Hammock vs PaTMa Property Manager for landlord MTD. Free plan limits, year-end filing, VAT-inclusive pricing and HMRC status in November 2026.",
    h1: "Hammock vs PaTMa",
    lede:
      "PaTMa is the £0 option for a single UK rental. Hammock is the paid option that HMRC has actually listed for the final declaration and for foreign property. They are not substitutes.",
    paragraphs: [
      "PaTMa’s free plan covers one rental unit and includes a downloadable tax report. It does not include Open Banking. Pro is £15 a month including VAT for five units, then £1.50 including VAT per extra unit, with a 14-day trial and no minimum term. In November 2026 HMRC showed the tax return as intended, not available, and did not list sole traders, foreign property or bridging.",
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
          "The free plan is £0 for one rental unit. Pro is £15 a month including VAT for five units. The free plan does not include Open Banking. MTD quarterly updates are the part HMRC has listed; the tax return was still marked intended in November 2026.",
      },
      {
        question: "Does Hammock include VAT in the £8?",
        answer:
          "No. Hammock prices are plus VAT. £8 a month is £9.60 including VAT. The annual 1–3 property price is £76.80 plus VAT.",
      },
      {
        question: "Which one files the final declaration?",
        answer:
          "Hammock. HMRC listed Hammock for the tax return. PaTMa’s return was intended, not available, on the November 2026 finder checks.",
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
    lede:
      "Both cover sole traders and UK property, and both can file the year-end submission on their main MTD plan. FreeAgent is the permanent bank perk. Coconut is the simpler app with a two-year Zempler offer and a spreadsheet bridge.",
    paragraphs: [
      "FreeAgent’s sole trader price is £19 + VAT a month or £190 + VAT a year. The unincorporated landlord price is £10 + VAT a month or £100 + VAT a year. It is £0 with NatWest, RBS or Ulster Bank for as long as you keep the account, or with Mettle if you transact monthly. One income stream needs one account. There is no bridging and no foreign-property listing in the checks we used.",
      "Coconut MTD Filing is £129.99 a year, or up to £21.99 a month billed monthly (the pricing page does not label the two figures clearly), and includes quarterly updates and the annual submission. Whether VAT is added is not stated clearly. Bridging is £49.99 a year, with the year-end declaration shown as a £49.99 add-on on the pricing page and described as included in a help article from 23 September 2026. New Zempler customers can get two years free if they open the account through Coconut and deposit within seven days.",
      "Neither link on this site is an affiliate link unless you add one in the config. The order of the two cards follows the same year-end-then-price rule as the rest of the finder.",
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
          "For a sole trader paying the published price, Coconut MTD Filing at £129.99 a year (about £10.83 a month) is below FreeAgent’s £19 + VAT a month. FreeAgent is £0 with a qualifying NatWest Group or Mettle account, which beats both paid prices for as long as the account qualifies. Coconut can be £0 for two years with a new Zempler account. Landlord-only FreeAgent is £10 + VAT a month.",
      },
      {
        question: "Do both file the final declaration?",
        answer:
          "FreeAgent does, on the paid plans and on the bank-funded licence. Coconut’s MTD Filing plan includes the annual submission. Coconut’s £49.99 bridging plan is the one where the year-end charge is ambiguous — confirm it at checkout.",
      },
      {
        question: "Can I use either for a rental and a trade?",
        answer:
          "Both are listed for sole traders and UK property. FreeAgent needs a separate account for each income stream. Check Coconut’s current income-source limits in the product if you have several businesses. Neither was listed for foreign property in the checks behind this page.",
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
    lede:
      "Both are HMRC-recognised for quarterly updates and the tax return, for sole traders and UK property. Xero is the one listed for foreign property and the one that keeps several income sources in a single subscription. QuickBooks is £10 + VAT on Sole Trader Plus and wants a separate account per source.",
    paragraphs: [
      "Xero Simple is £7 + VAT a month after an introductory £0.70 for six months. It is for businesses that are not VAT registered, includes up to 10 invoices or quotes, and has no annual plan at that price. VAT-registered users move to Ignite at £18 + VAT a month. Xero’s MTD page says final declarations are included. A separate note published on 20 November 2026 still called them beta for some users — confirm eligibility in your own file.",
      "QuickBooks Sole Trader Plus is £10 + VAT a month. Annual billing has been listed near £9; the UK price is often injected by the page and wrapped in a large new-customer discount, so confirm it. There is a 30-day trial and no free plan. Foreign property is not supported. Two income sources means two subscriptions.",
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
      "Landlord Vision and Landlord Studio compared: year-end filing, sole-trader income, foreign property and verified 2026 prices for UK landlords.",
    h1: "Landlord Vision vs Landlord Studio",
    lede:
      "Landlord Studio is the cheaper way to send UK quarterly updates. Landlord Vision is the property-management product HMRC has listed for the tax return, for sole traders and for foreign property. The price gap is the point of the comparison.",
    paragraphs: [
      "Landlord Vision prices by active tenancies and says every plan includes MTD submissions at no extra fee. Starter has been displayed as £19.97 and as £21.97 before VAT. A 1 November 2026 reading of the page took £21.97 + VAT. It was not listed as bridging software. There is a two-week trial.",
      "Landlord Studio MTD Go is £0 up to three units and £5 per submission. Pro is £12 + VAT a month billed annually. It was listed as bridging, for UK property, quarterly updates only, on 14 November 2026.",
      "Pay for Vision if the return, the trade or an overseas let has to live in the property software. Stay with Studio if the portfolio is small, UK-only, and the tax return has another home.",
    ],
    pick: [
      {
        name: "Choose Landlord Vision",
        text: "You want the final declaration, self-employment income or foreign property inside the landlord product, and a price around £22 + VAT a month is acceptable.",
      },
      {
        name: "Choose Landlord Studio",
        text: "You want the lowest cost for UK quarterly updates on up to three units, you can bridge from a spreadsheet, and another product will file the return.",
      },
    ],
    ids: ["landlord-vision", "landlord-studio"],
    faqs: [
      {
        question: "Which one files the MTD tax return?",
        answer:
          "Landlord Vision. On 14 November 2026 HMRC listed it for quarterly updates and the tax return. Landlord Studio was listed for quarterly updates only.",
      },
      {
        question: "Why is Landlord Vision so much more expensive?",
        answer:
          "You are paying for property-management software with MTD included, not for a thin filing tool. Starter is about £21.97 + VAT a month and is sized by tenancies. Landlord Studio’s entry cost is £5 per submission on a free plan. Compare the job, not only the pound figure.",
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
];

export const guidePages: LaunchPage[] = [
  {
    path: "/guides/mtd-30000-threshold-april-2027",
    title: "MTD £30,000 Threshold: April 2027 Start Date & Checklist",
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
        ],
      },
      {
        heading: "Checklist before 6 April 2027",
        paragraphs: [
          "You still send a normal Self Assessment return for the year before you join. Signing up needs a Self Assessment registration and a return filed in the last two years. HMRC says it will write to people it identifies, and that you must check even if the letter does not arrive.",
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
          "Qualifying income of £20,000 or less is outside every threshold HMRC has dated. That is not a personal exemption you apply for, and it is not a promise about later years. Partnerships are due to join on a timetable HMRC has not set. Employment income on its own never enters this calculation.",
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
    title: "How HMRC Counts Combined Rental and Self-Employed Income for MTD",
    description:
      "Qualifying income for MTD adds gross rent to gross self-employment income. See the GOV.UK example, what is excluded, and which software covers both.",
    eyebrow: "Qualifying income",
    h1: "How HMRC counts combined rental and self-employed income",
    lede:
      "The MTD threshold does not look at your biggest source and ignore the other. Gross property income and gross self-employment income are added together. Other income stays out of the sum and still has to be reported on the year-end return.",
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
    title: "MTD Quarterly Updates vs the Year-End Final Declaration",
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
          "It is a total of income and expenses for that business for that quarter. It is not a tax return, it does not calculate the bill, and it is not an opportunity for HMRC to amend your annual position early. You can keep digital records in software or in a spreadsheet linked by bridging software.",
          "Standard quarters and their deadlines:",
        ],
        bullets: [
          "6 April to 5 July — due 7 August",
          "6 July to 5 October — due 7 November",
          "6 October to 5 January — due 7 February",
          "6 January to 5 April — due 7 May",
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
          "Quarterly + year-end means the November 2026 checks listed the product for both submissions. Quarterly only means the tax return was absent or still intended, which is where Landlord Studio, PaTMa, GetGround and the Lloyds, Tide and Starling bank tools sat. Confirm year-end means a product whose return we could not verify. [The filtered list is here](/mtd-software-with-year-end-filing).",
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
];

export function requireSegment(path: string): LaunchPage {
  const page = segmentPages.find((item) => item.path === path);
  if (!page) throw new Error(`Missing launch page: ${path}`);
  return page;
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
      "No. Quarterly updates and the final declaration are different submissions. Landlord Studio was listed for quarterly updates only on 14 November 2026. PaTMa’s tax return was still intended, not available. The Quarterly + year-end badge is reserved for products listed for both.",
  },
  {
    question: "Why are free tools at the top of Recommended?",
    answer:
      "Recommended sorts by year-end filing first, then by the lower ongoing price. A free tool that files the return ranks above a paid tool that also files it. When prices match, tools with more extras (bridging, free via a bank, covering sole traders and landlords) come first, then name. Affiliate links, if you add them later, do not change that order. Hammock and FreeAgent are treated the same way whether or not a commercial link exists.",
  },
  {
    question: "Do you earn money if I click through?",
    answer:
      "Only if that provider’s button says Affiliate link. Those URLs are set in one config file and are off until you add them. A direct link goes to the provider’s own site and pays this guide nothing. The click does not change the price you are charged.",
  },
];
