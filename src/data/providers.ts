/**
 * Verified MTD for Income Tax shortlist.
 *
 * Prices, year-end filing, free-via-bank notes and HMRC status are taken from
 * provider pages and from HMRC software-finder checks, most recently on
 * 28 December 2026 (each provider's `lastVerified` gives its own date).
 * Introductory discounts (for example "90% off for six months") are not
 * treated as the ongoing price. If a figure was not on a provider page we
 * could rely on, the card says "Check provider site" or "Pricing varies".
 *
 * HMRC recognition is a technical listing, not a recommendation.
 */

export type Audience = "sole" | "landlord";
export type YearEnd = "yes" | "quarterly-only" | "confirm";

export type ProviderSource = {
  label: string;
  url: string;
};

export type Provider = {
  id: string;
  name: string;
  url: string;
  audiences: Audience[];
  yearEnd: YearEnd;
  bridging: boolean;
  freeViaBank: boolean;
  bankOffer: string | null;
  /** True when an HMRC finder check listed foreign property. */
  foreignProperty: boolean;
  priceLabel: string;
  priceDetail: string;
  /**
   * Ongoing monthly equivalent in pounds, before VAT where the provider
   * prices ex VAT, ignoring short introductory discounts and bank deals.
   * Null means we will not sort it as a known price.
   */
  sortMonthlyExVat: number | null;
  /** Lowest listed plan is under £15 a month on the figure we publish. */
  under15: boolean;
  /**
   * When the under-£15 plan only covers some audiences, list them here.
   * The "From under £15/mo" filter then leaves this provider out when the
   * finder is set to an audience the cheap plan does not cover.
   */
  under15Audiences?: Audience[];
  priceVerified: "provider" | "check";
  /**
   * When the price and HMRC status were last checked against the provider's
   * own pages and HMRC's finder. A full date (YYYY-MM-DD) where the source
   * records the day, otherwise the month (YYYY-MM). Shown on cards as
   * "Last verified". Update it whenever you recheck the provider.
   */
  lastVerified: string;
  bestFor: string;
  watchOut: string;
  hmrc: string;
  /**
   * When the company behind the tool was founded or incorporated, as a rough
   * sign of how long it has been around. Only set when Companies House or the
   * provider's own site gives the year; the matching page goes in `sources`.
   * Leave it out rather than guess.
   */
  established?: {
    year: number;
    detail: string;
  };
  /**
   * A discount the provider gives people who sign up through our affiliate
   * link. Shown on the profile only while the provider has an affiliate link.
   * It is never part of the price we list or sort by.
   */
  linkOffer?: string;
  sources: ProviderSource[];
};

export const providers: Provider[] = [
  {
    id: "flonancial",
    name: "flonancial",
    url: "https://flonancial.co.uk/",
    audiences: ["sole", "landlord"],
    yearEnd: "yes",
    bridging: true,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: false,
    priceLabel: "£0",
    priceDetail:
      "flonancial says quarterly updates and the year-end tax return “will always be free”, and “not just for the first year”. It is designed for straightforward sole traders and UK landlords with less than £90,000 a year before expenses for each business. It says its only paid plans are for accountants. Checked on flonancial’s site on 28 December 2026.",
    sortMonthlyExVat: 0,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Spreadsheet keepers who want a free bridge that files both quarterly updates and the year-end return.",
    watchOut:
      "It is a smaller product than the high-street accounting brands, and it is aimed at simple cases under £90,000 a year. Foreign property was not in the finder extract we used. If you have property finance costs, read its FAQ first.",
    hmrc: "HMRC finder, 28 December 2026: flonancial, free version, bridging software, quarterly updates and the tax return, for sole traders and UK property.",
    established: {
      year: 2026,
      detail:
        "Companies House shows Flonancial Ltd (company 17090724), the company behind it, was incorporated on 13 March 2026. Checked on 7 December 2026.",
    },
    sources: [
      { label: "flonancial (free terms, checked 28 December 2026)", url: "https://www.flonancial.co.uk/" },
      {
        label: "Companies House: Flonancial Ltd (incorporated 13 March 2026, checked 7 December 2026)",
        url: "https://find-and-update.company-information.service.gov.uk/company/17090724",
      },
    ],
  },
  {
    id: "my-tax-digital",
    name: "My Tax Digital",
    url: "https://mytaxdigital.co.uk/",
    audiences: ["sole", "landlord"],
    yearEnd: "yes",
    bridging: true,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: true,
    priceLabel: "£0",
    priceDetail:
      "My Tax Digital says it is “completely free” for MTD for Income Tax and VAT, including record-keeping and submissions, with no hidden charges or subscriptions. There is no paid plan. Checked on My Tax Digital’s site on 28 December 2026.",
    sortMonthlyExVat: 0,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Landlords and sole traders who are happy to type in their figures or upload a spreadsheet, and want quarterly updates and the year-end return for free.",
    watchOut:
      "No bank feeds yet: you type transactions in or import a CSV. Support is by email only, with no phone line. Each business is one property, with no separate property list. Bridging has no ownership split, so joint owners enter their own share. It only files under MTD, not the old-style return, and Income Tax deadline reminders are not available yet.",
    hmrc: "HMRC finder, 28 December 2026: My Tax Digital (Free), record-keeping and bridging software, quarterly updates and the tax return, for sole traders, UK property and foreign property. Partner income is listed as in development.",
    sources: [
      { label: "My Tax Digital (checked 28 December 2026)", url: "https://mytaxdigital.co.uk/" },
      {
        label: "HMRC finder: My Tax Digital (Free) (checked 28 December 2026)",
        url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3255",
      },
      {
        label: "Companies House: Open Answers Limited (incorporated 25 October 1993, checked 16 December 2026)",
        url: "https://find-and-update.company-information.service.gov.uk/company/02865597",
      },
      {
        label: "My Tax Digital FAQs (checked 28 December 2026)",
        url: "https://mytaxdigital.co.uk/docs/faqs",
      },
    ],
  },
  {
    id: "sage-sole-trader",
    name: "Sage Sole Trader",
    url: "https://www.sage.com/en-gb/products/sage-sole-trader/",
    audiences: ["sole", "landlord"],
    yearEnd: "yes",
    bridging: false,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: false,
    priceLabel: "£0, or £7 + VAT/month",
    priceDetail:
      "Sole Trader Free is £0. Sage’s page caps it at 25 auto-categorised transactions a month, one bank account and 5 sales invoices a month. The paid Sole Trader plan is £7 a month excluding VAT (promotions can change the amount you are shown). Sage bills monthly; an annual price was not listed.",
    sortMonthlyExVat: 0,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Sole traders and landlords who want a free, HMRC-recognised app that submits quarterly updates and the year-end return, and who can live inside the free-plan caps.",
    watchOut:
      "The free plan is easy to outgrow if you have a busy bank feed or more than one income source. Sage says each income source is a separate business: one can sit on the free plan, and the others need the paid plan. Not listed for foreign property or spreadsheet bridging. Not a bank deal — it is free without opening an account.",
    hmrc: "HMRC finder, 28 December 2026: Sage Sole Trader & Landlord, with a separate free version, digital records, quarterly updates and the tax return, for sole traders and UK property.",
    established: {
      year: 1981,
      detail:
        "Sage says it was formed in 1981. Checked on 7 December 2026.",
    },
    sources: [
      {
        label: "Sage Sole Trader (checked 28 December 2026)",
        url: "https://www.sage.com/en-gb/products/sage-sole-trader/",
      },
      { label: "Sage pricing (checked 26 December 2026)", url: "https://www.sage.com/en-gb/pricing/" },
      {
        label: "Sage: how we started (checked 7 December 2026)",
        url: "https://www.sage.com/en-ie/company/about-sage/how-we-started/",
      },
    ],
  },
  {
    id: "123-sheets",
    name: "123 Sheets",
    url: "https://www.123sheets.com/",
    audiences: ["sole", "landlord"],
    yearEnd: "yes",
    bridging: true,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: true,
    priceLabel: "£19.75 + VAT for the first year",
    priceDetail:
      "123 Sheets lists £19.75 a year excluding VAT per taxpayer (£23.70 including VAT), and says this includes a first-year 50% discount. It does not publish the full price or the renewal price. One licence covers several self-employments and lets for one taxpayer. Its own bookkeeping spreadsheet is an extra £40 + VAT; you can use your own instead. It links a worksheet to Excel, Google Sheets, Numbers or LibreOffice. Checked on 123 Sheets’ pricing pages on 28 December 2026.",
    sortMonthlyExVat: 19.75 / 12,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "People who already keep Excel or Google Sheets and want a low-cost bridge that also files the year-end return.",
    watchOut:
      "Treat £19.75 as a first-year price, not a promise for year two. Its landlord page still invites people to join an Income Tax beta, so confirm the product is generally available and files the year-end return before you subscribe.",
    hmrc: "HMRC finder, 28 December 2026: 123 Sheets, paid version, digital records and bridging, quarterly updates and the tax return, for sole traders, UK property and foreign property.",
    established: {
      year: 2020,
      detail:
        "Companies House shows 123 Sheets UK Ltd (company 12952264), the company behind it, was incorporated on 14 October 2020. Checked on 7 December 2026.",
    },
    sources: [
      { label: "123 Sheets pricing: self-employed (checked 28 December 2026)", url: "https://123sheets.com/self-employed.aspx" },
      { label: "123 Sheets pricing: landlords", url: "https://123sheets.com/landlords.aspx" },
      {
        label: "Companies House: 123 Sheets UK Ltd (incorporated 14 October 2020, checked 7 December 2026)",
        url: "https://find-and-update.company-information.service.gov.uk/company/12952264",
      },
    ],
  },
  {
    id: "vitaltax",
    name: "VitalTax",
    url: "https://vitaltax.uk/",
    audiences: ["sole", "landlord"],
    yearEnd: "yes",
    bridging: true,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: true,
    priceLabel: "£30 + VAT/year",
    priceDetail:
      "VitalTax’s licence is £30 + VAT a year for one taxpayer (one National Insurance number), and £54 + VAT for two. It covers all of that person’s quarterly updates, however many businesses they have. The first submission is free. It is an Excel add-in (Windows, Mac, web and mobile) rather than a full bookkeeping app.",
    sortMonthlyExVat: 30 / 12,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Excel users who want to map their own workbook and file both quarterly updates and the year-end return.",
    watchOut:
      "It is Excel-only, so a Google Sheets workbook needs to move. It connects a spreadsheet you already keep, so it does not keep your records or connect to your bank.",
    hmrc: "HMRC finder, 28 December 2026: VitalTax, paid version, bridging software, quarterly updates and the tax return, for sole traders, UK property and foreign property.",
    established: {
      year: 2015,
      detail:
        "Companies House shows Vital Code Ltd (company 09394521), the company behind it, was incorporated on 19 January 2015. Checked on 7 December 2026.",
    },
    sources: [
      { label: "VitalTax Income Tax prices (checked 28 December 2026)", url: "https://vitaltax.uk/" },
      {
        label: "Companies House: Vital Code Ltd (incorporated 19 January 2015, checked 7 December 2026)",
        url: "https://find-and-update.company-information.service.gov.uk/company/09394521",
      },
    ],
  },
  {
    id: "hammock",
    name: "Hammock",
    url: "https://www.usehammock.com/pricing/",
    audiences: ["landlord"],
    yearEnd: "yes",
    bridging: true,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: true,
    priceLabel: "From £8 + VAT/month",
    priceDetail:
      "For 1–3 properties: £8 + VAT a month, or £76.80 + VAT a year (20% off annual billing). 4–10 properties: £15 + VAT/month or £144 + VAT/year. 11–20: £25 + VAT/month or £240 + VAT/year. 21+: £31.50 + VAT/month or £302.40 + VAT/year. Every tier lists quarterly updates and the final declaration. 30-day free trial.",
    sortMonthlyExVat: 76.8 / 12,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Landlords, including those with foreign property, who want quarterly updates and the final declaration in one property tool and are happy to pay from £8 + VAT a month.",
    watchOut:
      "Not listed for sole-trader income. If you also trade, you need another product for that source. Hammock is not a free-via-bank tool. We have no affiliate arrangement that changes its place in the list.",
    hmrc: "HMRC finder, 28 December 2026: Hammock for landlords, paid version, digital records and bridging, quarterly updates and the tax return, for UK property and foreign property.",
    established: {
      year: 2019,
      detail:
        "Companies House shows Hammock Financial Services Ltd (company 11787213), the company behind it, was incorporated on 25 January 2019. Checked on 7 December 2026.",
    },
    sources: [
      { label: "Hammock pricing (checked 28 December 2026)", url: "https://www.usehammock.com/pricing/" },
      {
        label: "Companies House: Hammock Financial Services Ltd (incorporated 25 January 2019, checked 7 December 2026)",
        url: "https://find-and-update.company-information.service.gov.uk/company/11787213",
      },
    ],
  },
  {
    id: "xero",
    name: "Xero",
    url: "https://www.xero.com/uk/accounting-software/simplify-mtd-for-it/",
    audiences: ["sole", "landlord"],
    yearEnd: "yes",
    bridging: false,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: true,
    priceLabel: "£7 + VAT/month (Simple)",
    priceDetail:
      "Xero Simple is £7 + VAT a month, and new customers can get one month free. It is for businesses that are not VAT registered, and it includes up to 10 invoices or quotes a month. MTD for Income Tax is included, with no separate MTD add-on. VAT-registered businesses need a higher plan — Ignite is £18 + VAT a month. There is no free plan and no annual billing on these prices.",
    sortMonthlyExVat: 7,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Sole traders and landlords who are not VAT registered and want full bookkeeping, foreign property and more than one income source in a single subscription.",
    watchOut:
      "Xero’s MTD page says quarterly updates and final declarations are built in. A 20 November 2026 write-up still described final declarations as beta for some users, so confirm your own eligibility when you sign up. Simple is the wrong plan if you are VAT registered. No spreadsheet bridging.",
    hmrc: "HMRC’s finder on 28 December 2026 listed Xero for quarterly updates and the tax return, for sole traders, UK property and foreign property. Xero says you can report several income sources inside one subscription.",
    established: {
      year: 2006,
      detail:
        "Xero says it has been going since 2006. Checked on 7 December 2026.",
    },
    sources: [
      {
        label: "Xero Simple (checked 28 December 2026)",
        url: "https://www.xero.com/uk/pricing-plans/simple-business/",
      },
      {
        label: "Xero MTD for Income Tax",
        url: "https://www.xero.com/uk/accounting-software/simplify-mtd-for-it/",
      },
      {
        label: "Xero: about us (checked 7 December 2026)",
        url: "https://www.xero.com/uk/about/",
      },
    ],
  },
  {
    id: "freeagent",
    name: "FreeAgent",
    url: "https://www.freeagent.com/pricing/",
    audiences: ["sole", "landlord"],
    yearEnd: "yes",
    bridging: false,
    freeViaBank: true,
    bankOffer:
      "£0 with a NatWest, Royal Bank of Scotland or Ulster Bank business current account (while you keep it), or with Mettle if you make at least one transaction a month. One free licence per NatWest Group business account. Optional add-ons can still be charged.",
    foreignProperty: false,
    priceLabel: "£0 via a bank, or £10–£19 + VAT/month",
    priceDetail:
      "Unincorporated landlord plan: £10 + VAT/month or £100 + VAT/year, with an introductory £5 + VAT/month for six months. Sole trader plan: £19 + VAT/month or £190 + VAT/year, with 50% off for the first six months (£9.50 + VAT/month). A sole trader who also has property income needs a second FreeAgent account. The bank deal funds one account per NatWest Group business account.",
    sortMonthlyExVat: 100 / 12,
    under15: true,
    under15Audiences: ["landlord"],
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Sole traders and unincorporated landlords who want quarterly updates and the final declaration, especially if they already bank with NatWest, RBS, Ulster Bank or Mettle.",
    watchOut:
      "The sole trader plan is £19 + VAT/month, which is over £15. Foreign property is not on the HMRC listing we used. There is no spreadsheet bridging. Mixed income means two accounts, and the free bank perk covers one licence per business account. FreeAgent is included here with no affiliate link, on the same rules as every other tool.",
    hmrc: "On 28 December 2026 HMRC’s finder listed FreeAgent, and a separate free listing for Mettle, NatWest and RBS, for quarterly updates and the tax return, for sole traders and UK property. FreeAgent says it files the final declaration from the same account.",
    established: {
      year: 2007,
      detail:
        "Companies House shows FreeAgent Central Ltd (company SC316774), the company behind it, was incorporated on 19 February 2007. Checked on 7 December 2026.",
    },
    sources: [
      { label: "FreeAgent pricing (checked 28 December 2026)", url: "https://www.freeagent.com/pricing/" },
      {
        label: "Free with a business account (checked 28 December 2026)",
        url: "https://www.freeagent.com/pricing/free-accounting-software/",
      },
      {
        label: "Companies House: FreeAgent Central Ltd (incorporated 19 February 2007, checked 7 December 2026)",
        url: "https://find-and-update.company-information.service.gov.uk/company/SC316774",
      },
    ],
  },
  {
    id: "quickbooks",
    name: "QuickBooks",
    url: "https://quickbooks.intuit.com/uk/",
    audiences: ["sole", "landlord"],
    yearEnd: "yes",
    bridging: false,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: false,
    priceLabel: "£10 + VAT/month (Sole Trader Plus)",
    priceDetail:
      "Sole Trader Plus is £10 a month or £108 a year, excluding VAT. New customers can get 90% off for six months on monthly billing, or 50% off the first year on annual billing. It is for people who are not VAT registered. VAT-registered businesses need Simple Start at £18 + VAT a month. 30-day trial. No free plan.",
    sortMonthlyExVat: 10,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Sole traders, and landlords with a single UK property business, who want MTD for Income Tax including the year-end return on a £10 + VAT plan.",
    watchOut:
      "QuickBooks says you need a separate account for each business income source, so a landlord who also trades pays for two. Foreign property is not supported, and Intuit’s help points those landlords to Hammock. Not bridging software.",
    hmrc: "HMRC’s finder on 28 December 2026 listed QuickBooks for quarterly updates and the tax return, for sole traders and UK property. It was not listed for foreign property.",
    established: {
      year: 1983,
      detail:
        "Intuit, which makes QuickBooks, says it started in 1983. Checked on 7 December 2026.",
    },
    sources: [
      {
        label: "QuickBooks MTD software and prices (checked 28 December 2026)",
        url: "https://quickbooks.intuit.com/uk/making-tax-digital/software/",
      },
      {
        label: "QuickBooks sole trader plans (checked 26 December 2026)",
        url: "https://quickbooks.intuit.com/uk/pricing/sole-trader/",
      },
      {
        label: "QuickBooks help: set up MTD for Income Tax (checked 28 December 2026)",
        url: "https://quickbooks.intuit.com/learn-support/en-uk/help-article/sole-proprietorship/set-making-tax-digital-income-tax-quickbooks/L4x3723oJ_GB_en_GB",
      },
      {
        label: "HMRC software finder: QuickBooks (checked 28 December 2026)",
        url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3204",
      },
      {
        label: "Intuit: origins (checked 7 December 2026)",
        url: "https://www.intuit.com/company/origins/",
      },
    ],
  },
  {
    id: "coconut",
    name: "Coconut",
    url: "https://www.getcoconut.com/pricing",
    audiences: ["sole", "landlord"],
    yearEnd: "yes",
    bridging: true,
    freeViaBank: true,
    bankOffer:
      "New Zempler customers who open the account through Coconut, pay money in and connect it within seven days can get Coconut free for 2 years (Coconut values the offer at up to £238). There is a similar 2-year offer if you are new to Coconut and Revolut and open a Revolut Pro account through Coconut. Existing Revolut Pro customers can get one year free through Pro Perks in the Revolut app.",
    foreignProperty: true,
    priceLabel: "£129.99/year inc. VAT, or £49.99/year for spreadsheet bridging",
    priceDetail:
      "MTD Filing includes quarterly updates and the annual submission. It is £12.99 a month, or £129.99 a year. MTD Bridging is £49.99 a year (no monthly option) for spreadsheet quarterly updates; the year-end submission is a £49.99 add-on on that plan, and Coconut’s help centre also shows it as not included. Coconut’s pricing page says its prices include VAT. The 14-day trial needs no card, but you can’t send anything to HMRC during it. Checked 28 December 2026.",
    sortMonthlyExVat: 129.99 / 1.2 / 12,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Sole traders, freelancers and landlords who like doing their books on their phone and want the year-end submission included.",
    watchOut:
      "The £49.99 bridging plan covers the quarterly updates but not the year-end submission, which is another £49.99. Cancelling is by form, so use the 14-day trial to check your bank connects before you pay for a year. The Zempler deal is for new Zempler customers and ends after two years.",
    hmrc: "HMRC finder, 28 December 2026: Coconut is listed for digital records and bridging, with quarterly updates ready now for sole traders, UK property and foreign property. Other income on the tax return, including PAYE, interest, dividends, pensions, CIS, student loan and capital gains, is “In development”, which HMRC says means the provider has committed to build it in time for the 2026 to 2027 return. A separate Coconut Free version was also listed.",
    established: {
      year: 2015,
      detail:
        "Companies House shows @Coconut Platform Ltd (company 09904418), the company behind it, was incorporated on 7 December 2015. Checked on 7 December 2026.",
    },
    sources: [
      { label: "Coconut pricing (checked 28 December 2026)", url: "https://www.getcoconut.com/pricing" },
      {
        label: "Two years with Zempler or Revolut Pro (checked 28 December 2026)",
        url: "https://www.getcoconut.com/free-making-tax-digital-software",
      },
      {
        label: "HMRC software finder: Coconut (checked 28 December 2026)",
        url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3150",
      },
      {
        label: "Which MTD features each plan includes (checked 28 December 2026)",
        url: "https://help.getcoconut.com/en/articles/16404866-which-mtd-features-are-included-in-my-coconut-plan",
      },
      {
        label: "Companies House: @Coconut Platform Ltd (incorporated 7 December 2015, checked 7 December 2026)",
        url: "https://find-and-update.company-information.service.gov.uk/company/09904418",
      },
    ],
  },
  {
    id: "landlord-vision",
    name: "Landlord Vision",
    url: "https://www.landlordvision.co.uk/landlord-software-pricing.html",
    audiences: ["sole", "landlord"],
    yearEnd: "yes",
    bridging: false,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: true,
    priceLabel: "From £19.97 + VAT/month",
    priceDetail:
      "On 28 December 2026 the pricing page showed Starter (up to 4 active tenancies) at £19.97 + VAT a month billed yearly, or £21.97 + VAT billed monthly. A launch offer takes 60% off for two years with a two-year price guarantee: £7.99 + VAT a month billed yearly, or £8.79 + VAT monthly. After two years it goes back to the full price. Larger plans are £29.97 (10 tenancies), £39.97 (15) and £84.97 (25) + VAT a month. Every plan includes MTD for Income Tax at no extra cost. Two-week trial, and the terms give new subscriptions a 60-day money-back guarantee.",
    sortMonthlyExVat: 19.97,
    under15: false,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Landlords with five or more properties, HMOs, or a mix of private and limited company lets who want full property management with UK phone support, not just MTD.",
    watchOut:
      "Too much tool, and too much money, if you only want simple MTD bookkeeping for a few lets. The 60% offer lasts two years, then Starter goes back to £19.97–£21.97 + VAT a month. The free trial asks for a card and bills when it ends, and you must cancel in writing five clear working days before a payment. Not listed as bridging software.",
    hmrc: "On 28 December 2026 HMRC’s finder listed Landlord Vision for quarterly updates and the tax return, for sole traders, UK property and foreign property. It creates digital records; it was not listed as bridging.",
    established: {
      year: 2013,
      detail:
        "Companies House shows Landlord Vision Ltd (company 08657841), the company behind it, was incorporated on 20 August 2013. Checked on 7 December 2026.",
    },
    sources: [
      {
        label: "Landlord Vision pricing (checked 28 December 2026)",
        url: "https://www.landlordvision.co.uk/landlord-software-pricing.html",
      },
      {
        label: "Landlord Vision terms and conditions (checked 18 December 2026)",
        url: "https://www.landlordvision.co.uk/terms-and-conditions.html",
      },
      {
        label: "Companies House: Landlord Vision Ltd (incorporated 20 August 2013, checked 7 December 2026)",
        url: "https://find-and-update.company-information.service.gov.uk/company/08657841",
      },
    ],
  },
  {
    id: "provestor",
    name: "Provestor",
    url: "https://www.provestor.co.uk/",
    audiences: ["landlord"],
    yearEnd: "yes",
    bridging: true,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: false,
    priceLabel: "£99/year inc. VAT (DIY plan)",
    priceDetail:
      "Provestor sells the same software at three service levels, all priced here including VAT. DIY is £99 a year (£69 in the first year). Assisted is £249 a year (£199 in the first year): an accountant checks each quarterly update, then prepares and sends the tax return. Done For You is £499 a year (£399 in the first year), for up to 10 properties. DIY without VAT is £82.50 a year, about £6.88 a month.",
    sortMonthlyExVat: 6.88,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "UK landlords who want quarterly updates and the tax return, with the option of an accountant checking the figures rather than a pure DIY app.",
    watchOut:
      "Not listed for sole-trader income. Provestor says it supports UK property only and the cash basis only, so trading income and foreign lets need another product. The first-year prices are a discount, so budget for the full price from year two.",
    hmrc: "On 28 December 2026 HMRC’s finder listed Provestor for Landlords for quarterly updates and the tax return, for UK property, as record-keeping and bridging software.",
    established: {
      year: 2016,
      detail:
        "Companies House shows Provestor Accounts Ltd (company 10510713), the company behind it, was incorporated on 5 December 2016. Checked on 7 December 2026.",
    },
    sources: [
      {
        label: "Provestor MTD plans and prices (checked 28 December 2026)",
        url: "https://www.provestor.co.uk/tour/mtd",
      },
      {
        label: "Provestor help: self-employment and foreign property (checked 28 December 2026)",
        url: "https://www.provestor.co.uk/help/mtd/advanced-topics/other-business-types",
      },
      {
        label: "Provestor help: cash basis (checked 26 December 2026)",
        url: "https://www.provestor.co.uk/help/mtd/key-concepts-rules/cash-basis-accounting",
      },
      {
        label: "HMRC software finder: Provestor (checked 28 December 2026)",
        url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3294",
      },
      {
        label: "Companies House: Provestor Accounts Ltd (incorporated 5 December 2016, checked 7 December 2026)",
        url: "https://find-and-update.company-information.service.gov.uk/company/10510713",
      },
    ],
  },
  {
    id: "tide",
    name: "Tide",
    url: "https://www.tide.co/pricing/",
    audiences: ["sole"],
    yearEnd: "quarterly-only",
    bridging: false,
    freeViaBank: true,
    bankOffer:
      "Tide lists free Making Tax Digital tools on every plan, including Lite at no plan fee. The tools come with a Tide account, not as a standalone free app.",
    foreignProperty: false,
    priceLabel: "£0 with a Tide account",
    priceDetail:
      "Lite has no plan fee. Paid Tide plans start at £12.49 a month if you want the wider banking package. “Tide Accounting” as a named bookkeeping product is listed on the Pro plan (£27.49 a month), which is separate from the free MTD tools line. Confirm which one you are being offered.",
    sortMonthlyExVat: 0,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Sole traders opening or already using Tide who want the bank’s free quarterly updates and do not have rental income to file.",
    watchOut:
      "On 28 December 2026 HMRC’s finder listed Tide Accounting for quarterly updates only, not the tax return. Tide’s own MTD page says the app helps you submit the final declaration, but until HMRC lists it, plan to file the tax return with a second recognised product. Sole traders only: not listed for UK or foreign property. A 16 October 2026 review of Tide’s pages said the free tools are not for sole traders on the Construction Industry Scheme.",
    hmrc: "HMRC finder, 28 December 2026: Tide Accounting, free version, digital records, quarterly updates, sole trader only. The tax return was not listed.",
    established: {
      year: 2015,
      detail:
        "Companies House shows Tide Platform Ltd (company 09595646), the company behind it, was incorporated on 18 May 2015. Checked on 7 December 2026.",
    },
    sources: [
      { label: "Tide plans (checked 28 December 2026)", url: "https://www.tide.co/pricing/" },
      { label: "Tide MTD (checked 28 December 2026)", url: "https://www.tide.co/making-tax-digital/" },
      {
        label: "HMRC software finder: Tide Accounting (checked 28 December 2026)",
        url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3306",
      },
      {
        label: "Companies House: Tide Platform Ltd (incorporated 18 May 2015, checked 7 December 2026)",
        url: "https://find-and-update.company-information.service.gov.uk/company/09595646",
      },
    ],
  },
  {
    id: "starling",
    name: "Starling",
    url: "https://www.starlingbank.com/features/making-tax-digital/",
    audiences: ["sole", "landlord"],
    yearEnd: "quarterly-only",
    bridging: false,
    freeViaBank: true,
    bankOffer:
      "Starling includes its accounting tools with a Starling business account. It is not sold as a separate subscription in the sources we checked.",
    foreignProperty: false,
    priceLabel: "£0 with a Starling sole trader account",
    priceDetail:
      "No separate software price is published. Starling’s page says Accounting Essentials is included free with its sole trader account, and that end-of-year declarations are coming soon. Checked 28 December 2026.",
    sortMonthlyExVat: 0,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Starling business customers who want quarterly updates inside the banking app and will file the tax return with another product.",
    watchOut:
      "On 28 December 2026 Starling’s MTD page still said end-of-year declarations are coming soon, and HMRC’s finder listed it for quarterly updates only. Plan to file the tax return with a second recognised product. Not listed for foreign property or as bridging software.",
    hmrc: "HMRC finder, 28 December 2026: Starling, free version, digital records, quarterly updates, for sole traders and UK property. The tax return was not listed.",
    established: {
      year: 2014,
      detail:
        "Companies House shows Starling Bank Ltd (company 09092149), the company behind it, was incorporated on 18 June 2014. Checked on 7 December 2026.",
    },
    sources: [
      {
        label: "Starling MTD (checked 28 December 2026)",
        url: "https://www.starlingbank.com/features/making-tax-digital/",
      },
      {
        label: "HMRC software finder: Starling (checked 28 December 2026)",
        url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3243",
      },
      {
        label: "Companies House: Starling Bank Ltd (incorporated 18 June 2014, checked 7 December 2026)",
        url: "https://find-and-update.company-information.service.gov.uk/company/09092149",
      },
    ],
  },
  {
    id: "patma",
    name: "PaTMa",
    url: "https://www.patma.co.uk/property-manager/solutions/mtd-making-tax-digital/",
    audiences: ["landlord"],
    yearEnd: "quarterly-only",
    bridging: false,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: false,
    priceLabel: "£0 for 1 unit, then from £9/month",
    priceDetail:
      "Free plan: £0 for one rental unit. Accounts is £9 a month with unlimited units, and PaTMa describes it as the MTD-focused plan. Pro is £15 a month for 5 units, then £1.50 a month including VAT for each extra unit (£1.20 above 101 units). PaTMa states VAT is included on the extra-unit price; the plan prices do not say either way. 14-day Pro trial, no card required, no minimum term. The free plan has no Open Banking. Both plans can record a tax report; that report is not the same as sending the return.",
    sortMonthlyExVat: 0,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "A landlord with one UK rental who wants a free property record and quarterly updates, and who will file the tax return somewhere else.",
    watchOut:
      "HMRC’s finder on 28 December 2026 listed it for quarterly updates only, not the tax return. You need a second recognised product for the final declaration. Not listed for sole-trader income or as bridging software. No bank feed on the free plan.",
    // Terms confirmed to Rob by PaTMa Support by email, 22 December 2026.
    linkOffer:
      "Sign up through our affiliate link and PaTMa takes £10 a month off for your first three months. The link applies it for you, with no code to enter. Sign up on the same device and browser you clicked from, so PaTMa can match the discount to you.",
    hmrc: "HMRC finder, 28 December 2026: PaTMa Property Manager, free version, digital records, quarterly updates, UK property only. The tax return was not listed.",
    established: {
      year: 2006,
      detail:
        "Companies House shows Pither Technologies Ltd (company 05892222), the company behind it, was incorporated on 31 July 2006. Checked on 7 December 2026.",
    },
    sources: [
      {
        label: "PaTMa MTD (checked 28 December 2026)",
        url: "https://www.patma.co.uk/property-manager/solutions/mtd-making-tax-digital/",
      },
      {
        label: "Companies House: Pither Technologies Ltd (incorporated 31 July 2006, checked 7 December 2026)",
        url: "https://find-and-update.company-information.service.gov.uk/company/05892222",
      },
    ],
  },
  {
    id: "landlord-studio",
    name: "Landlord Studio",
    url: "https://www.landlordstudio.com/uk/pricing",
    audiences: ["landlord"],
    yearEnd: "yes",
    bridging: true,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: true,
    priceLabel: "£0 + £5 + VAT per submission, or Pro from £12 + VAT/month",
    priceDetail:
      "MTD Go is £0 a month for up to 3 units, then £5 + VAT per MTD submission. Four quarterly updates are £20 + VAT in a tax year, or £25 + VAT if the final declaration is charged as a fifth submission. Pro is £15 + VAT a month, or £12 + VAT a month billed annually (£144 + VAT a year), with submissions included, 3 units, then £1 + VAT per extra unit. Pro Plus is £30 + VAT a month, or £24 + VAT a month billed annually (£288 + VAT a year). 14-day Pro trial, no card to start.",
    sortMonthlyExVat: 25 / 12,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Landlords with one to three UK properties who want a free-to-start record and will pay £5 + VAT for each submission, with the year-end return in the same app.",
    watchOut:
      "HMRC’s finder only recently added the tax return: it was quarterly updates only on 15 December 2026. It still shows employment (PAYE), capital gains and student loans as in development, and private pension income as not included, so check your other income is covered. Not listed for sole-trader income. The free plan has no bank feeds.",
    hmrc: "HMRC finder, 28 December 2026: Landlord Studio, paid version, digital records and bridging, quarterly updates and the tax return, for UK property and foreign property.",
    sources: [
      {
        label: "HMRC software finder: Landlord Studio (checked 28 December 2026)",
        url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3336",
      },
      {
        label: "Landlord Studio pricing (checked 28 December 2026)",
        url: "https://www.landlordstudio.com/uk/pricing",
      },
      {
        label: "Landlord Studio MTD (checked 28 December 2026)",
        url: "https://www.landlordstudio.com/uk/making-tax-digital",
      },
    ],
  },
  {
    id: "monzo",
    name: "Monzo",
    url: "https://monzo.com/business-banking/features/making-tax-digital",
    audiences: ["sole", "landlord"],
    yearEnd: "yes",
    bridging: false,
    freeViaBank: true,
    bankOffer: 
      "Monzo includes its MTD tools with a Monzo Business account, which has a free plan. Paid Pro and Team plans start at £9 a month and add tax pots.",
    foreignProperty: false,
    priceLabel: "£0 with a Monzo Business account",
    priceDetail:
      "The MTD tools come with the free Monzo Business plan. Paid plans start at £9 a month if you want the extra banking features. Monzo does not sell the MTD tools as a separate subscription.",
    sortMonthlyExVat: 0,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Monzo Business customers who want quarterly updates and the tax return filed from the banking app.",
    watchOut:
      "Free only while you bank with Monzo Business. Not listed for foreign property or as bridging software, so a spreadsheet keeper needs a different tool.",
    hmrc: "HMRC finder, 28 December 2026: Monzo, free version, digital records, quarterly updates and the tax return, for sole traders and UK property.",
    established: {
      year: 2015,
      detail:
        "Companies House shows Monzo Bank Ltd (company 09446231), the company behind it, was incorporated on 18 February 2015. Monzo says its MTD tool is built on Sage’s technology. Checked on 7 December 2026.",
    },
    sources: [
      {
        label: "Monzo MTD (checked 28 December 2026)",
        url: "https://monzo.com/business-banking/features/making-tax-digital",
      },
      {
        label: "HMRC software finder: Monzo (checked 28 December 2026)",
        url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3258",
      },
      {
        label: "Companies House: Monzo Bank Ltd (incorporated 18 February 2015, checked 7 December 2026)",
        url: "https://find-and-update.company-information.service.gov.uk/company/09446231",
      },
    ],
  },
  {
    id: "lloyds-bank",
    name: "Lloyds Bank",
    url: "https://www.lloydsbank.com/business/accounting-software/making-tax-digital.html",
    audiences: ["sole", "landlord"],
    yearEnd: "quarterly-only",
    bridging: false,
    freeViaBank: true,
    bankOffer: 
      "Lloyds includes its MTD software free for Lloyds business customers. Lloyds says the business account has no monthly fee for the first year, then £10 a month. Apply by 31 January 2027 and it can be two years, with conditions.",
    foreignProperty: false,
    priceLabel: "£0 for Lloyds business customers",
    priceDetail:
      "The MTD software is free with a Lloyds business account. The account itself has no fee for the first year, then £10 a month, so the real ongoing cost is the account fee.",
    sortMonthlyExVat: 0,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Existing Lloyds business customers who want quarterly updates in their banking and will file the tax return with another product.",
    watchOut:
      "On 28 December 2026 HMRC’s finder listed Lloyds Bank for quarterly updates only, not the tax return. Plan a second recognised product for the final declaration. Budget for the £10 a month account fee after the first year. Not listed for foreign property or bridging.",
    hmrc: "HMRC finder, 28 December 2026: Lloyds Bank, free version, digital records, quarterly updates, for sole traders and UK property. The tax return was not listed.",
    established: {
      year: 1765,
      detail:
        "Lloyds Banking Group says Lloyds Bank started as Taylors & Lloyds in Birmingham in 1765. Checked on 7 December 2026.",
    },
    sources: [
      {
        label: "Lloyds Bank MTD (checked 28 December 2026)",
        url: "https://www.lloydsbank.com/business/accounting-software/making-tax-digital.html",
      },
      {
        label: "HMRC software finder: Lloyds Bank (checked 28 December 2026)",
        url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3375",
      },
      {
        label: "Lloyds Banking Group: history of Lloyds Bank (checked 7 December 2026)",
        url: "https://www.lloydsbankinggroup.com/who-we-are/our-heritage/lloyds-bank.html",
      },
    ],
  },
  {
    id: "anna",
    name: "ANNA",
    url: "https://anna.money/plus-taxes/self-assessment/",
    audiences: ["sole", "landlord"],
    yearEnd: "yes",
    bridging: true,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: false,
    priceLabel: "Free for 2026/27 (ANNA offer)",
    priceDetail:
      "ANNA says it will file your 2026/27 MTD Self Assessment for free with an ANNA account, and your 2025/26 return too if you sign up for the offer. You connect your business bank account and ANNA’s automated accountant prepares and sends the updates. ANNA’s page did not show what it charges after the offer, so check the price before 2027/28.",
    sortMonthlyExVat: null,
    under15: false,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Sole traders and landlords who want the quarterly updates and the tax return done for them, free for the 2026/27 tax year.",
    watchOut:
      "The free price is an offer for 2026/27, not a published ongoing price. Read the offer terms on ANNA’s site before you sign up. Not listed for foreign property.",
    hmrc: "HMRC finder, 28 December 2026: ANNA Self Assessment, free version, digital records and bridging, quarterly updates and the tax return, for sole traders and UK property.",
    established: {
      year: 2016,
      detail:
        "Companies House shows Absolutely No Nonsense Admin Ltd (company 10149389), the company behind it, was incorporated on 27 April 2016. Checked on 7 December 2026.",
    },
    sources: [
      {
        label: "ANNA MTD (checked 28 December 2026)",
        url: "https://anna.money/plus-taxes/self-assessment/",
      },
      {
        label: "HMRC software finder: ANNA Self Assessment (checked 28 December 2026)",
        url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3321",
      },
      {
        label: "Companies House: Absolutely No Nonsense Admin Ltd (incorporated 27 April 2016, checked 7 December 2026)",
        url: "https://find-and-update.company-information.service.gov.uk/company/10149389",
      },
    ],
  },
  {
    id: "pandle",
    name: "Pandle",
    url: "https://www.pandle.com/pricing/",
    audiences: ["sole", "landlord"],
    yearEnd: "yes",
    bridging: true,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: false,
    priceLabel: "£0, or Pro £5 + VAT/month",
    priceDetail:
      "Pandle’s free plan is £0 with no time limit. Pandle Pro is £5 + VAT a month.",
    sortMonthlyExVat: 0,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Sole traders and landlords who want free bookkeeping that files quarterly updates and the tax return, with an option to send a spreadsheet instead.",
    watchOut:
      "Not listed for foreign property. Check which features sit on the free plan and which need Pro before you rely on it.",
    hmrc: "HMRC finder, 28 December 2026: Pandle, free version, digital records and bridging, quarterly updates and the tax return, for sole traders and UK property.",
    established: {
      year: 2009,
      detail:
        "Companies House shows Pandle Ltd (company 07083629), the company behind it, was incorporated on 23 November 2009. It was called TheAccountancyPartnership.com Ltd until 2017. Checked on 7 December 2026.",
    },
    sources: [
      {
        label: "Pandle pricing (checked 28 December 2026)",
        url: "https://www.pandle.com/pricing/",
      },
      {
        label: "HMRC software finder: Pandle (checked 28 December 2026)",
        url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3402",
      },
      {
        label: "Companies House: Pandle Ltd (incorporated 23 November 2009, checked 7 December 2026)",
        url: "https://find-and-update.company-information.service.gov.uk/company/07083629",
      },
    ],
  },
  {
    id: "clear-books",
    name: "Clear Books",
    url: "https://www.clearbooks.co.uk/pricing/",
    audiences: ["sole", "landlord"],
    yearEnd: "yes",
    bridging: false,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: true,
    priceLabel: "£0, or from £5 + VAT/month",
    priceDetail:
      "Clear Books has free plans for sole traders, UK property and foreign property (one property). The paid Sole Trader and Property plans are £5 + VAT a month, and Sole Trader Plus is £15 + VAT a month.",
    sortMonthlyExVat: 0,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Sole traders and landlords, including landlords with a foreign property, who want a free plan that files quarterly updates and the tax return.",
    watchOut:
      "The free foreign property plan covers one property. Clear Books Free and the paid plans are listed separately by HMRC; both file the tax return. Not listed as bridging software.",
    hmrc: "HMRC finder, 28 December 2026: Clear Books Free and Clear Books, digital records, quarterly updates and the tax return, for sole traders, UK property and foreign property.",
    established: {
      year: 2008,
      detail:
        "Companies House shows Clear Books Ltd (company 06636109), the company behind it, was incorporated on 2 July 2008. Checked on 7 December 2026.",
    },
    sources: [
      {
        label: "Clear Books pricing (checked 28 December 2026)",
        url: "https://www.clearbooks.co.uk/pricing/",
      },
      {
        label: "Clear Books MTD (checked 29 November 2026)",
        url: "https://clearbooks.co.uk/making-tax-digital/",
      },
      {
        label: "HMRC software finder: Clear Books (checked 28 December 2026)",
        url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3141",
      },
      {
        label: "Companies House: Clear Books Ltd (incorporated 2 July 2008, checked 7 December 2026)",
        url: "https://find-and-update.company-information.service.gov.uk/company/06636109",
      },
    ],
  },
  {
    id: "zoho-books",
    name: "Zoho Books",
    url: "https://www.zoho.com/uk/books/pricing/",
    audiences: ["sole", "landlord"],
    yearEnd: "yes",
    bridging: true,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: true,
    priceLabel: "£0, or from £10 + VAT/month billed annually",
    priceDetail:
      "Zoho’s Free plan is £0 and lists MTD for Income Tax for sole traders and landlords. Paid plans start at £10 a month billed annually, or £12 a month billed monthly. Zoho says its prices exclude VAT. Add-ons are not available on the Free plan.",
    sortMonthlyExVat: 0,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Sole traders and landlords, including foreign property, who want a free plan from a large accounting brand.",
    watchOut:
      "Zoho is a big general business suite, so it has more settings than a simple tax app. Check the Free plan limits on Zoho’s pricing page.",
    hmrc: "HMRC finder, 28 December 2026: Zoho, free version, digital records and bridging, quarterly updates and the tax return, for sole traders, UK property and foreign property.",
    established: {
      year: 1996,
      detail:
        "Zoho says the company began as AdventNet in 1996. Checked on 7 December 2026.",
    },
    sources: [
      {
        label: "Zoho Books pricing (checked 28 December 2026)",
        url: "https://www.zoho.com/uk/books/pricing/",
      },
      {
        label: "HMRC software finder: Zoho (checked 28 December 2026)",
        url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3210",
      },
      {
        label: "Zoho: about us (checked 7 December 2026)",
        url: "https://www.zoho.com/aboutus.html",
      },
    ],
  },
  {
    id: "quickfile",
    name: "QuickFile",
    url: "https://www.quickfile.co.uk/home/pricing",
    audiences: ["sole", "landlord"],
    yearEnd: "yes",
    bridging: false,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: false,
    priceLabel: "£60 + VAT/year to file MTD",
    priceDetail:
      "Bookkeeping is free under 1,000 ledger entries a year, but MTD for Income Tax filing needs Power User, £60 + VAT a year (£72 including VAT), which covers quarterly updates and the final declaration. QuickFile’s own MTD guide says you cannot submit on the free plan. Power User does not renew automatically. Bank feeds are an extra £15 + VAT a year. Checked 28 December 2026.",
    sortMonthlyExVat: 5,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Sole traders and UK landlords who want low-cost UK accounting software that files the tax return.",
    watchOut:
      "MTD filing needs the £60 + VAT a year Power User plan, even on a small free account, and it does not renew automatically. Bank feeds cost extra. Not listed for foreign property or as bridging software.",
    hmrc: "HMRC finder, 28 December 2026: QuickFile Accounting Software, paid version, digital records, quarterly updates and the tax return, for sole traders and UK property.",
    established: {
      year: 2009,
      detail:
        "Companies House shows Quick File Ltd (company 07109543), the company behind it, was incorporated on 21 December 2009. Checked on 7 December 2026.",
    },
    sources: [
      {
        label: "QuickFile pricing (checked 28 December 2026)",
        url: "https://www.quickfile.co.uk/home/pricing",
      },
      {
        label: "QuickFile MTD for Income Tax step-by-step guide (checked 28 December 2026)",
        url: "https://support.quickfile.co.uk/t/mtd-for-income-tax-in-quickfile-step-by-step-guide/66541",
      },
      {
        label: "HMRC software finder: QuickFile (checked 28 December 2026)",
        url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3168",
      },
      {
        label: "Companies House: Quick File Ltd (incorporated 21 December 2009, checked 7 December 2026)",
        url: "https://find-and-update.company-information.service.gov.uk/company/07109543",
      },
    ],
  },
  {
    id: "taxfix",
    name: "Taxfix",
    url: "https://taxfix.com/en-uk/making-tax-digital",
    audiences: ["sole", "landlord"],
    yearEnd: "yes",
    bridging: true,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: true,
    priceLabel: "From £4.99/month inc. VAT",
    priceDetail:
      "Taxfix says MTD starts at £4.99 a month including VAT, with the first 3 months free.",
    sortMonthlyExVat: 4.16,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Sole traders and landlords, including foreign property, who want a low-cost app that files quarterly updates and the tax return.",
    watchOut:
      "The first 3 months free is introductory; budget for £4.99 a month after that.",
    hmrc: "HMRC finder, 28 December 2026: Taxfix, paid version, digital records and bridging, quarterly updates and the tax return, for sole traders, UK property and foreign property.",
    established: {
      year: 2016,
      detail:
        "Taxfix says it launched in Berlin in 2016. It came to the UK by joining with TaxScouts in 2024. Checked on 7 December 2026.",
    },
    sources: [
      {
        label: "Taxfix MTD (checked 28 December 2026)",
        url: "https://taxfix.com/en-uk/making-tax-digital",
      },
      {
        label: "HMRC software finder: Taxfix (checked 28 December 2026)",
        url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3740",
      },
      {
        label: "Taxfix: about (checked 7 December 2026)",
        url: "https://taxfix.com/en-uk/about/",
      },
    ],
  },
  {
    id: "iris-kashflow",
    name: "IRIS KashFlow",
    url: "https://www.kashflow.com/pricing/",
    audiences: ["sole"],
    yearEnd: "yes",
    bridging: false,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: false,
    priceLabel: "From £13.50/month",
    priceDetail:
      "Starter is £13.50 a month, with 90% off for the first 6 months for new customers. It allows 10 invoices and 25 reconciled bank transactions. Business is £27.50 a month. The pricing page does not say whether VAT is included.",
    sortMonthlyExVat: 13.5,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "Sole traders who want an established UK accounting brand that files quarterly updates and the tax return.",
    watchOut:
      "Sole traders only: HMRC does not list it for UK or foreign property. The Starter plan caps bank transactions at 25, and the 90% discount ends after 6 months.",
    hmrc: "HMRC finder, 28 December 2026: IRIS Kashflow, paid version, digital records, quarterly updates and the tax return, sole trader only.",
    established: {
      year: 2005,
      detail:
        "KashFlow says it has provided accounting software since 2005. Checked on 7 December 2026.",
    },
    sources: [
      {
        label: "KashFlow pricing (checked 28 December 2026)",
        url: "https://www.kashflow.com/pricing/",
      },
      {
        label: "HMRC software finder: IRIS Kashflow (checked 28 December 2026)",
        url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3198",
      },
      {
        label: "KashFlow: about (checked 7 December 2026)",
        url: "https://www.kashflow.com/about/",
      },
    ],
  },
  {
    id: "getground",
    name: "GetGround",
    url: "https://www.getground.co.uk/features/making-tax-digital-landlords",
    audiences: ["landlord"],
    yearEnd: "quarterly-only",
    bridging: true,
    freeViaBank: false,
    bankOffer: null,
    foreignProperty: false,
    priceLabel: "£0 on the Basic plan",
    priceDetail:
      "GetGround says its MTD tools are free on the Basic plan, with no credit card needed.",
    sortMonthlyExVat: 0,
    under15: true,
    priceVerified: "provider",
    lastVerified: "2026-12-28",
    bestFor:
      "UK landlords who want free quarterly updates and will file the tax return with another product.",
    watchOut:
      "On 28 December 2026 HMRC’s finder listed GetGround for quarterly updates only, and GetGround’s own page says you still file the year-end return yourself. Not listed for sole-trader income or foreign property.",
    hmrc: "HMRC finder, 28 December 2026: GetGround, free version, digital records and bridging, quarterly updates, UK property only. The tax return was not listed.",
    established: {
      year: 2018,
      detail:
        "Companies House shows Terranova.Network Ltd (trading as GetGround) (company 11273793), the company behind it, was incorporated on 26 March 2018. Checked on 7 December 2026.",
    },
    sources: [
      {
        label: "GetGround MTD (checked 28 December 2026)",
        url: "https://www.getground.co.uk/features/making-tax-digital-landlords",
      },
      {
        label: "HMRC software finder: GetGround (checked 28 December 2026)",
        url: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3234",
      },
      {
        label: "Companies House: Terranova.Network Ltd (trading as GetGround) (incorporated 26 March 2018, checked 7 December 2026)",
        url: "https://find-and-update.company-information.service.gov.uk/company/11273793",
      },
    ],
  },
];

/**
 * Provider ids that have changed, old to new. The id is the provider's web
 * address (/software/<id>), so each entry also gets a permanent redirect in
 * next.config.ts, and old ids saved in a visitor's compare tray are mapped
 * to the new one.
 */
export const renamedProviderIds: Record<string, string> = {
  kashflow: "iris-kashflow",
};

const knownIds = new Set(providers.map((provider) => provider.id));

/** The current id for a saved or linked id, or null if it is not a provider. */
export function resolveProviderId(id: string): string | null {
  const current = renamedProviderIds[id] ?? id;
  return knownIds.has(current) ? current : null;
}

export function getProvider(id: string): Provider {
  const provider = providers.find((item) => item.id === id);
  if (!provider) {
    throw new Error(`Unknown provider: ${id}`);
  }
  return provider;
}

export function yearEndLabel(yearEnd: YearEnd) {
  if (yearEnd === "yes") return "Quarterly + year-end";
  if (yearEnd === "quarterly-only") return "Quarterly only";
  return "Confirm year-end";
}

export function audienceLabel(audiences: Audience[]) {
  const sole = audiences.includes("sole");
  const landlord = audiences.includes("landlord");
  if (sole && landlord) return "Sole trader and landlord";
  if (landlord) return "Landlord";
  return "Sole trader";
}

const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** "29 Nov 2026" or "Nov 2026", from `lastVerified`. */
export function lastVerifiedLabel(provider: Provider) {
  const [year, month, day] = provider.lastVerified.split("-");
  const name = monthNames[Number(month) - 1];
  return day ? `${Number(day)} ${name} ${year}` : `${name} ${year}`;
}
