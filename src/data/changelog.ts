/**
 * Public changelog: what changed on the site and in the provider data, newest
 * first. Add an entry whenever a provider fact, score, rule or page changes.
 * Plain English only, and link to the page that changed where there is one.
 */
export type ChangeKind = "Provider data" | "Scores" | "Rules and dates" | "New page" | "Site";

export type ChangeEntry = {
  /** YYYY-MM-DD */
  date: string;
  kind: ChangeKind;
  text: string;
  href?: string;
};

export const changelog: ChangeEntry[] = [
  {
    date: "2027-01-01",
    kind: "New page",
    text: "New page for people who would rather hand over a spreadsheet than use software: what it costs to have someone file MTD for you, what to give them, how to pick a firm and eight things to ask.",
    href: "/file-it-for-me",
  },
  {
    date: "2027-01-01",
    kind: "New page",
    text: "New research: we checked all 50 tools HMRC lists as free. 20 stay free through to the tax return, 17 are listed for quarterly updates only, and 13 have a price, an end date, a low limit or a bank account attached. Checked on 31 December 2026.",
    href: "/how-many-free-mtd-tools-are-free",
  },
  {
    date: "2026-12-31",
    kind: "Rules and dates",
    text: "Corrected the tax rates on rent from 6 April 2027. We gave 22%, 42% and 47%, but the October 2026 Budget raised them to 24%, 44% and 49%. The new rates are not law yet. Checked on GOV.UK on 31 December 2026.",
    href: "/making-tax-digital-for-landlords",
  },
  {
    date: "2026-12-31",
    kind: "New page",
    text: "New rental income tax calculator: the tax on your rent after mortgage interest relief, this year and at the rates planned from April 2027. Accountants and letting agents can put it on their own websites for free.",
    href: "/rental-income-tax-calculator",
  },
  {
    date: "2026-12-31",
    kind: "New page",
    text: "New guide to the whole tax return: which MTD tools are ready for a job, savings, dividends, pensions and capital gains, read from HMRC’s software finder on 31 December 2026.",
    href: "/guides/mtd-software-for-paye-savings-and-capital-gains",
  },
  {
    date: "2026-12-31",
    kind: "New page",
    text: "Eleven more guides, checked on GOV.UK the same day: Sage for MTD, Xero for MTD, GetGround alternatives, the cheapest and easiest software, whether HMRC can see your bank account, signing up clients, tutors, whether MTD has been delayed, the £50,000 threshold and the 7 February 2027 deadline.",
    href: "/guides",
  },
  {
    date: "2026-12-31",
    kind: "New page",
    text: "Three new comparisons: Pandle vs QuickBooks, FreeAgent vs Tide, and Monzo vs Tide.",
    href: "/compare",
  },
  {
    date: "2026-12-28",
    kind: "New page",
    text: "New deposit guides for landlords: the rules in England, Wales, Scotland and Northern Ireland, a deadline calculator, 15 common questions and a page for each approved scheme. Every rule comes from the official government page, read on 28 December 2026. They have not yet been checked by a solicitor.",
    href: "/deposits",
  },
  {
    date: "2026-12-28",
    kind: "New page",
    text: "Ten new guides, checked on GOV.UK the same day: the January 2027 tax return, HMRC’s letters, limited companies and partnerships, using an accountant, digital records, business bank accounts, childminders, delivery drivers, VAT-registered sole traders, and landlords with a letting agent.",
    href: "/guides",
  },
  {
    date: "2026-12-28",
    kind: "New page",
    text: "Six new comparisons, with prices rechecked on each provider’s own site: 123 Sheets vs VitalTax, flonancial vs My Tax Digital, QuickBooks vs Coconut, Pandle vs Xero, Hammock vs Provestor, and Hammock vs FreeAgent.",
    href: "/compare",
  },
  {
    date: "2026-12-26",
    kind: "Provider data",
    text: "HMRC’s software finder now lists Landlord Studio for the year-end tax return as well as quarterly updates. It was quarterly only on 15 December 2026. We updated its profile, our three comparisons and the landlord pages. We also took five short comparison videos off the site until they are re-made, because they give old listings, prices or scores.",
    href: "/software/landlord-studio",
  },
  {
    date: "2026-12-26",
    kind: "Scores",
    text: "Landlord Studio’s landlord score goes from 67 to 77. Our marking guide gives 5 for filing to any tool HMRC lists for quarterly updates and the tax return. No other mark changed.",
    href: "/software/landlord-studio",
  },
  {
    date: "2026-12-26",
    kind: "Provider data",
    text: "VitalTax publishes its Income Tax price, so we show it: £30 + VAT a year for one taxpayer. It used to say “Check provider site”. Its desk score goes from 72 to 82.",
    href: "/software/vitaltax",
  },
  {
    date: "2026-12-26",
    kind: "Provider data",
    text: "Read HMRC’s software finder again: it now shows 201 products, up from 194. We rechecked prices for the tools on our shortlist too. Xero’s 90% introductory offer has gone, and it now offers one month free. Coconut has added a two-year free deal with Revolut Pro.",
    href: "/hmrc-recognised-mtd-software",
  },
  {
    date: "2026-12-26",
    kind: "Rules and dates",
    text: "Added the new exemptions from Autumn Budget 2026, including foster carers and people HMRC cannot offer a digital service. Rechecked start dates, thresholds and quarterly deadlines on GOV.UK: no changes.",
    href: "/guides/mtd-exemptions",
  },
  {
    date: "2026-12-26",
    kind: "Provider data",
    text: "Added My Tax Digital, a free tool from Open Answers that files quarterly updates and the year-end return for sole traders and landlords. We tested it as a landlord on 16 December 2026 and rechecked its own pages and HMRC’s software finder on 26 December. It has no bank feeds yet. The shortlist now has 26 tools.",
    href: "/software/my-tax-digital",
  },
  {
    date: "2026-12-26",
    kind: "Provider data",
    text: "Provestor now publishes its prices, so we show them: £99 a year including VAT for the DIY plan, £69 in the first year. It used to say “Check provider site”.",
    href: "/software/provestor",
  },
  {
    date: "2026-12-26",
    kind: "Scores",
    text: "Provestor’s desk score goes from 68 to 80. Its price is now published, and we corrected its filing mark from 4 to 5, because our marking guide gives 5 to any tool HMRC lists for quarterly updates and the tax return.",
    href: "/software/provestor",
  },
  {
    date: "2026-12-26",
    kind: "Provider data",
    text: "Rechecked QuickBooks and GetGround against their own pages and HMRC’s software finder. QuickBooks Sole Trader Plus is still £10 + VAT a month, and we added its annual price of £108 + VAT. GetGround is still free, for quarterly updates only.",
    href: "/software/quickbooks",
  },
  {
    date: "2026-12-22",
    kind: "Scores",
    text: "Hammock’s Badger Score stays at 85, now backed by five months of our own use, including quarterly filing to HMRC. We corrected one point: it does show each quarter’s due date and whether it has been filed, on the Obligations screen under Tax.",
    href: "/software/hammock",
  },
  {
    date: "2026-12-22",
    kind: "Scores",
    text: "Corrected the value mark for Clear Books (landlords) and Zoho Books from 4 to 5, because our marking guide gives 5 to any £0 plan that files. Clear Books is now 85 for landlords (was 82), and Zoho Books is 83 for sole traders (was 80) and 81 for landlords (was 78).",
    href: "/badger-score",
  },
  {
    date: "2026-12-22",
    kind: "Scores",
    text: "Tested Sage Sole Trader and Clear Books’ sole trader plan ourselves, up to connecting to HMRC. Sage moves from a desk score of 94 to Badger tested: 93 for sole traders and 86 for landlords. Clear Books keeps its landlord score of 82 and gets a sole trader score of 90, the same as its desk score.",
    href: "/badger-score",
  },
  {
    date: "2026-12-22",
    kind: "Scores",
    text: "Monzo and Taxfix move from a desk score to Badger checked, using the same seven criteria as our tested tools. Monzo scores 85 (was 90) and Taxfix 81 (was 88). We have not used either app, so ease of use has our cautious 3.",
    href: "/badger-score",
  },
  {
    date: "2026-12-22",
    kind: "Provider data",
    text: "Added PaTMa’s discount to its profile: £10 a month off for the first three months when you sign up through our affiliate link.",
    href: "/software/patma",
  },
  {
    date: "2026-12-22",
    kind: "Site",
    text: "Every comparison and shortlist now opens with a short verdict, and Badger Scores sit in plain tables on comparisons, shortlists, software profiles and the Badger Score page.",
    href: "/badger-score",
  },
  {
    date: "2026-12-22",
    kind: "Provider data",
    text: "Brought Landlord Vision’s price up to date on our comparison and landlord pages: Starter is £19.97 + VAT a month billed yearly, or £21.97 + VAT billed monthly, as checked on 18 December 2026.",
    href: "/compare/hammock-vs-landlord-vision",
  },
  {
    date: "2026-12-22",
    kind: "Site",
    text: "Four more free tools you can put on your own website: the MTD threshold calculator, a countdown to the next quarterly deadline, the take-home pay calculator and the day rate calculator. They join the start-date checker.",
    href: "/embed",
  },
  {
    date: "2026-12-22",
    kind: "Scores",
    text: "Tested Coconut ourselves, up to connecting to HMRC, so it moves from Badger checked to Badger tested. Its Badger Score is now 74 for sole traders (was 80) and 72 for landlords (was 78). Ease of setup and getting records in each lost a mark, mainly for a welcome survey you can’t skip and trouble with receipts. Its property reports were right once we moved test rent to the property.",
    href: "/software/coconut",
  },
  {
    date: "2026-12-22",
    kind: "Site",
    text: "Each tool now shows its own icon beside its name, in place of its initials.",
    href: "/software",
  },
  {
    date: "2026-12-22",
    kind: "Site",
    text: "Added a dated picture of each provider’s homepage to its profile page.",
    href: "/software",
  },
  {
    date: "2026-12-22",
    kind: "Scores",
    text: "Re-checked Coconut from its public pages. Its Badger Score is now 80 for sole traders (was 78) and 78 for landlords (was 76), because the pricing page now says prices include VAT and the cancel terms are published. Its profile now shows how to cancel, which income types HMRC lists as still in development and what users say on review sites.",
    href: "/software/coconut",
  },
  {
    date: "2026-12-18",
    kind: "New page",
    text: "Added a free MTD deadline calendar: every quarterly update and tax return date for the 2026 to 2027, 2027 to 2028 and 2028 to 2029 tax years, with a reminder a week before each one. Dates checked on GOV.UK on 18 December 2026.",
    href: "/mtd-deadline-calendar",
  },
  {
    date: "2026-12-18",
    kind: "New page",
    text: "Added a free landlord income and expenses spreadsheet. It uses HMRC’s UK property categories, keeps totals for each property, adds up each quarterly update and links every category to its SA105 tax return box (2025 to 2026 form, checked 18 December 2026).",
    href: "/mtd-landlord-spreadsheet",
  },
  {
    date: "2026-12-18",
    kind: "Site",
    text: "Added a free one-page 2027 Landlord MTD Cheat Sheet to print or forward: start dates, quarterly deadlines, what to keep, jointly owned property and the England landlord register windows. Checked on GOV.UK on 18 December 2026.",
    href: "/making-tax-digital-for-landlords",
  },
  {
    date: "2026-12-18",
    kind: "New page",
    text: "Added an MTD threshold calculator. It adds up your qualifying income, self-employed takings plus rent before expenses, leaves your PAYE salary out, and shows when you start. Checked on GOV.UK on 18 December 2026.",
    href: "/mtd-threshold-calculator",
  },
  {
    date: "2026-12-18",
    kind: "New page",
    text: "Added a guide to free MTD software you can sign up to without a card, from our own sign-ups: Pandle, flonancial, Clear Books and Zoho Books all took no card, plus the trials that skip the card, and Landlord Vision’s £115.03 card checkout.",
    href: "/guides/free-mtd-software-no-credit-card",
  },
  {
    date: "2026-12-18",
    kind: "Rules and dates",
    text: "The salary guide now answers “does my PAYE salary count towards the £30,000 threshold?” up front, and explains that the 2025 to 2026 return you send by 31 January 2027 decides an April 2027 start. The missed-update guide now says the 7 February 2027 update earns no point for April 2026 joiners.",
    href: "/guides/mtd-if-you-are-also-employed",
  },
  {
    date: "2026-12-18",
    kind: "Scores",
    text: "Landlord Vision now has a hands-on Badger Score for landlords: 72 out of 100, down from its desk score of 76. We checked its pricing and terms and started the trial, which asks for a card. Its profile now shows the two-year 60% offer, the full price after it, the cancel terms, and what users say on review sites.",
    href: "/software/landlord-vision",
  },
  {
    date: "2026-12-16",
    kind: "New page",
    text: "Added a page listing every product on HMRC’s Making Tax Digital for Income Tax software finder (194 on 16 December 2026), with what each one files and who it covers.",
    href: "/hmrc-recognised-mtd-software",
  },
  {
    date: "2026-12-16",
    kind: "New page",
    text: "Added eight guides, checked on GOV.UK on 16 December 2026: when penalty points for late updates start (7 August 2027 for April 2026 joiners), your first quarterly update, changing software, leaving MTD if your income falls, starting or stopping a business or let, pensions and rental income, online sellers, and property abroad.",
    href: "/guides",
  },
  {
    date: "2026-12-16",
    kind: "New page",
    text: "Added four comparisons: Sage vs Pandle, Clear Books vs Sage, FreeAgent vs Sage and PaTMa vs GetGround. Every comparison now opens with a quick verdict and the side-by-side table.",
    href: "/compare",
  },
  {
    date: "2026-12-16",
    kind: "Site",
    text: "Added a countdown clock to the next Making Tax Digital quarterly update deadline on the home page, with the badger and the next start date. Start dates checked on GOV.UK on 16 December 2026.",
    href: "/",
  },
  {
    date: "2026-12-15",
    kind: "Provider data",
    text: "Re-checked HMRC’s software finder (194 products) and provider pricing pages on 15 December 2026. Updated the bank deals: Coconut’s prices include VAT and MTD Filing is £12.99 a month or £129.99 a year, and Starling’s tool comes with its sole trader account. HMRC now lists Coconut, 123 Sheets and VitalTax for foreign property. Landlord Studio’s £5 submission fee is plus VAT, and Clear Books and Zoho prices are plus VAT.",
    href: "/free-mtd-software-via-uk-banks",
  },
  {
    date: "2026-12-15",
    kind: "Site",
    text: "Removed the waiting list for our own filing tool. We have decided not to build one and will stay an independent guide.",
    href: "/privacy",
  },
  {
    date: "2026-12-14",
    kind: "New page",
    text: "Added a Best MTD software page with the top 10 in a table, and guides on connecting your software to HMRC and what MTD costs, checked on GOV.UK on 14 December 2026.",
    href: "/best-mtd-software",
  },
  {
    date: "2026-12-14",
    kind: "Site",
    text: "Pages that rank software now say how we tested.",
  },
  {
    date: "2026-12-14",
    kind: "Site",
    text: "Guides, comparisons and software shortlists now show the date their content was last updated.",
    href: "/guides",
  },
  {
    date: "2026-12-13",
    kind: "Rules and dates",
    text: "Added a note on the separate property income tax rates (22%, 42% and 47%) from 6 April 2027, checked on GOV.UK on 13 December 2026.",
    href: "/making-tax-digital-for-landlords",
  },
  {
    date: "2026-12-12",
    kind: "Rules and dates",
    text: "Added a note on England’s new landlord register, which opens region by region from 15 December 2026 and is separate from MTD, checked on GOV.UK on 12 December 2026.",
    href: "/making-tax-digital-for-landlords",
  },
  {
    date: "2026-12-12",
    kind: "New page",
    text: "Added head-to-head pages for Xero vs Sage, Sage vs QuickBooks, Monzo vs Starling, ANNA vs Tide, Coconut vs Taxfix and Zoho Books vs Xero.",
    href: "/compare",
  },
  {
    date: "2026-12-12",
    kind: "New page",
    text: "Added guides for taxi and app drivers, CIS subcontractors, Airbnb hosts and holiday lets, checked on GOV.UK on 12 December 2026.",
    href: "/guides",
  },
  {
    date: "2026-12-12",
    kind: "Site",
    text: "Every software card and profile now shows when its price and HMRC status were last verified.",
    href: "/software",
  },
  {
    date: "2026-12-10",
    kind: "New page",
    text: "Added Badger Score badges that software makers can put on their own websites.",
    href: "/badges",
  },
  {
    date: "2026-12-10",
    kind: "New page",
    text: "Added guides for common worries: keeping spreadsheets, also being employed, two businesses and a missed quarterly update.",
    href: "/guides",
  },
  {
    date: "2026-12-10",
    kind: "Site",
    text: "Added trade shortcuts and day-to-day feature filters (phone app, receipts, invoicing, mileage and CIS) to the software finder. Each feature links to the provider’s own page.",
    href: "/",
  },
  {
    date: "2026-12-10",
    kind: "New page",
    text: "Added plain-English MTD pages for sole traders and for landlords, checked on GOV.UK on 9 December 2026.",
    href: "/making-tax-digital-for-sole-traders",
  },
  {
    date: "2026-12-10",
    kind: "New page",
    text: "Added a what to charge calculator for sole traders, using the same 2026 to 2027 rates as the take-home pay calculator.",
    href: "/what-to-charge-calculator",
  },
  {
    date: "2026-12-09",
    kind: "Rules and dates",
    text: "Reviewed the start-date checker: GOV.UK’s quarterly update periods, the band labels and the wording on exemptions.",
    href: "/deadline-checker",
  },
  {
    date: "2026-12-09",
    kind: "New page",
    text: "Added a take-home pay calculator with 2026 to 2027 rates from GOV.UK.",
    href: "/take-home-pay-calculator",
  },
  {
    date: "2026-12-09",
    kind: "Site",
    text: "Added a bank account picker to the free-via-bank page.",
    href: "/free-mtd-software-via-uk-banks",
  },
  {
    date: "2026-12-08",
    kind: "Provider data",
    text: "Added the year each provider’s company was established, from Companies House or the provider’s own site.",
    href: "/software",
  },
  {
    date: "2026-12-08",
    kind: "New page",
    text: "Added a guide on checking whether a new MTD app will last.",
    href: "/guides/new-mtd-apps-will-they-last",
  },
  {
    date: "2026-12-04",
    kind: "Provider data",
    text: "Landlord Studio: HMRC’s finder now lists foreign property. Rechecked on 4 December 2026.",
    href: "/software/landlord-studio",
  },
  {
    date: "2026-12-04",
    kind: "Provider data",
    text: "FreeAgent: added its published UK phone and email support to the score.",
    href: "/software/freeagent",
  },
  {
    date: "2026-12-04",
    kind: "Scores",
    text: "Published hands-on Badger Scores for 11 tools, from testing on 3 and 4 December 2026, and a page explaining how the score works.",
    href: "/badger-score",
  },
  {
    date: "2026-12-02",
    kind: "Rules and dates",
    text: "Added a note on reporting Capital Gains Tax within 60 days when you sell a rental, checked on GOV.UK on 2 December 2026.",
    href: "/making-tax-digital-for-landlords",
  },
  {
    date: "2026-12-01",
    kind: "Scores",
    text: "Sage Sole Trader: rechecked its desk score against sage.com.",
    href: "/software/sage-sole-trader",
  },
  {
    date: "2026-12-01",
    kind: "New page",
    text: "Added a free quarterly totals spreadsheet using HMRC’s update categories, checked on GOV.UK on 30 November 2026.",
    href: "/quarterly-totals-template",
  },
  {
    date: "2026-12-01",
    kind: "Scores",
    text: "Added desk Badger Scores to every card and profile, from each provider’s published information.",
    href: "/how-we-test",
  },
  {
    date: "2026-11-29",
    kind: "Provider data",
    text: "Checked prices and HMRC status for Tide, Starling, Monzo, Lloyds Bank, ANNA, Pandle, Clear Books, Zoho Books, QuickFile, Taxfix, IRIS KashFlow and GetGround against their own pages and HMRC’s software finder.",
    href: "/software",
  },
];
