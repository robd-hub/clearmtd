/**
 * How far each "free version" on HMRC's MTD for Income Tax finder stays free.
 * HMRC's finder and each maker's own site were read on `freeToolsChecked`.
 * Every tool here must be marked free in `hmrc-software-list.json`, and the
 * build fails if the two lists drift apart. Free tools that HMRC lists for
 * quarterly updates only are taken from that file, not repeated here.
 */
import { hmrcList } from "@/data/hmrc-software-list";

export const freeToolsChecked = "31 December 2026";

export type FreeCatch = "price" | "limit" | "bank";

type FreeTool = {
  /** HMRC's product id, as in hmrc-software-list.json. */
  productId: number;
  name: string;
  /** What the maker says, or who the free plan suits. */
  note: string;
  /** The maker's own page where we read it. */
  source: string;
};

export const freeWithCatch: (FreeTool & { kind: FreeCatch })[] = [
  { productId: 3485, kind: "price", name: "aligned.tax", note: "Quarterly updates are free. Year end needs Essentials, £49.99 + VAT a year.", source: "https://aligned.tax/pricing" },
  { productId: 3557, kind: "price", name: "MTDone", note: "Quarterly updates are free, and so is the 2026/27 return. From 2027/28 the return is a paid extra each year. No price shown.", source: "https://mtdone.co.uk/pricing" },
  { productId: 3482, kind: "price", name: "Affordable MTD", note: "First quarterly update free, then £19.99 a year.", source: "https://www.affordablemtd.com/" },
  { productId: 3569, kind: "price", name: "AccountsDesk", note: "First year free, then £19.75 a year per business.", source: "https://accountsdesk.co.uk/pricing" },
  { productId: 3297, kind: "price", name: "RentalBux Free", note: "Free until March 2028 for one property or one business. The final declaration is listed only under paid plans, from £4.50 + VAT a month.", source: "https://rentalbux.com/pricing" },
  { productId: 3153, kind: "price", name: "Coconut Free", note: "Two years free when you open a new Zempler or Revolut Pro account through Coconut. One year for existing Revolut Pro customers.", source: "https://www.getcoconut.com/free-making-tax-digital-software" },
  { productId: 3321, kind: "price", name: "ANNA", note: "Free for 2026/27 as a limited offer.", source: "https://anna.money/plus-taxes/self-assessment/" },
  { productId: 3560, kind: "price", name: "FileThat", note: "The return is always free. After four free credits, quarterly updates cost £3.99 to £5.99 each.", source: "https://filethat.co.uk/" },
  { productId: 3608, kind: "limit", name: "MTDKit", note: "Free with up to 10 records a quarter. Above that, £10 each time you send, or £24 a year.", source: "https://mtdkit.com/pricing" },
  { productId: 3345, kind: "limit", name: "DIY Tax", note: "Free for up to 30 invoices or expenses, then £7 + VAT a month.", source: "https://diy-tax.co.uk/diy-tax-home-customers" },
  { productId: 3464, kind: "limit", name: "TaxBridge UK", note: "Free for one self-employment, with bank statement uploads up to 50 transactions. Property needs Pro, £9.99 a month.", source: "https://taxbridgeukmtd.co.uk/" },
  { productId: 3258, kind: "bank", name: "Monzo", note: "Free with a Monzo Business account, which has a free plan.", source: "https://monzo.com/business-banking/features/making-tax-digital" },
  { productId: 3575, kind: "bank", name: "FreeAgent", note: "Free with a NatWest, Royal Bank of Scotland, Ulster Bank or Mettle business account.", source: "https://www.freeagent.com/accounting-software/try/making-tax-digital-income-tax-free/" },
];

/** `jobIncome`: HMRC's finder shows employment (PAYE) as ready for the tax return. */
export const freeThroughout: (FreeTool & { jobIncome: boolean })[] = [
  { productId: 3617, jobIncome: true, name: "AATAX", note: "Sole traders and landlords filing for themselves", source: "https://aatax.ai" },
  { productId: 3695, jobIncome: true, name: "ActiveSoft-MTD", note: "One business and one UK rental. Income from a job, dividends or a pension needs a paid plan.", source: "https://www.activesoft.uk/pricing" },
  { productId: 3524, jobIncome: false, name: "CIS Invoice", note: "Self-employment only", source: "https://cis-invoice.co.uk/pricing/" },
  { productId: 3138, jobIncome: true, name: "Clear Books Free", note: "Sole traders, UK landlords, or one foreign property", source: "https://www.clearbooks.co.uk/pricing/" },
  { productId: 3677, jobIncome: false, name: "Finantr", note: "Self-employment only", source: "https://finantr.com/" },
  { productId: 3399, jobIncome: true, name: "flonancial", note: "Spreadsheet users with under £90,000 a year per business", source: "https://www.flonancial.co.uk/" },
  { productId: 3593, jobIncome: true, name: "IQ Books", note: "One organisation", source: "https://reconcileiq.com/iqbooks" },
  { productId: 3572, jobIncome: false, name: "Keepr", note: "Self-employment only", source: "https://www.keepr.co.uk/pricing/" },
  { productId: 3707, jobIncome: false, name: "LetSort", note: "Landlords with one UK property", source: "https://letsort.co.uk/" },
  { productId: 3791, jobIncome: false, name: "Mekavo", note: "Named trades, such as garages, driving instructors, shops and holiday lets", source: "https://mekavo.com/gb/making-tax-digital" },
  { productId: 3749, jobIncome: true, name: "MTD Buddy", note: "Sole traders and UK landlords", source: "https://mtdbuddy.com/pricing" },
  { productId: 3255, jobIncome: true, name: "My Tax Digital", note: "People happy to type in or upload their figures", source: "https://mytaxdigital.co.uk/" },
  { productId: 3402, jobIncome: true, name: "Pandle", note: "Sole traders and UK landlords", source: "https://www.pandle.com/pricing/" },
  { productId: 3566, jobIncome: true, name: "Quarterwise", note: "One self-employment, or a first property", source: "https://quarterwise.co.uk/" },
  { productId: 3473, jobIncome: true, name: "Sage Sole Trader Free", note: "One business. Sorts 25 transactions a month for you.", source: "https://www.sage.com/en-gb/products/sage-sole-trader/" },
  { productId: 3174, jobIncome: false, name: "Self Assessment Direct", note: "Up to 500 transactions a period, with turnover under the VAT threshold", source: "https://www.vat.direct/workflow/w/standardform/MTDPricing" },
  { productId: 3276, jobIncome: true, name: "TaxHeaven", note: "One business or income type", source: "https://www.taxheaven.app/pricing" },
  { productId: 3303, jobIncome: true, name: "TaxUpdates", note: "Sole traders and landlords filing for themselves", source: "https://taxupdates.co.uk/" },
  { productId: 3722, jobIncome: false, name: "TradeKit Free", note: "One self-employment", source: "https://tradekitapp.co.uk/free" },
  { productId: 3210, jobIncome: true, name: "Zoho Books Free", note: "Sole traders and landlords, including foreign property", source: "https://www.zoho.com/uk/books/pricing/" },
];

const freeProducts = hmrcList.products.filter((product) => product.free);

export const freeQuarterlyOnly = freeProducts.filter((product) => !product.taxReturn);

const checkedIds = [...freeWithCatch, ...freeThroughout].map((tool) => tool.productId).sort();
const listedIds = freeProducts.filter((product) => product.taxReturn).map((product) => product.productId).sort();
if (checkedIds.join() !== listedIds.join()) {
  throw new Error("free-tools-check.ts does not match the free tools in hmrc-software-list.json");
}

const catches = (kind: FreeCatch) => freeWithCatch.filter((tool) => tool.kind === kind).length;

export const freeToolCounts = {
  listed: hmrcList.products.length,
  free: freeProducts.length,
  throughout: freeThroughout.length,
  quarterlyOnly: freeQuarterlyOnly.length,
  withCatch: freeWithCatch.length,
  price: catches("price"),
  limit: catches("limit"),
  bank: catches("bank"),
  jobIncome: freeThroughout.filter((tool) => tool.jobIncome).length,
};
