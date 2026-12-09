/**
 * Take-home pay estimate for sole traders and landlords, 2026 to 2027.
 *
 * Every figure here comes from GOV.UK. Check the pages in `taxSources` before
 * changing a rate, then update `ratesChecked`. The estimate leaves out student
 * loans, pension contributions, Marriage Allowance, the trading and property
 * allowances, property finance-cost relief and other income.
 */

export const taxYear = "2026 to 2027";

/** Date the rates below were last checked on GOV.UK. */
export const ratesChecked = "9 December 2026";

export const taxSources = [
  {
    label: "GOV.UK: Income Tax rates and allowances for current and previous tax years",
    href: "https://www.gov.uk/government/publications/rates-and-allowances-income-tax/income-tax-rates-and-allowances-current-and-past",
  },
  {
    label: "GOV.UK: Rates and allowances for National Insurance contributions",
    href: "https://www.gov.uk/government/publications/rates-and-allowances-national-insurance-contributions/rates-and-allowances-national-insurance-contributions",
  },
  {
    label: "GOV.UK: Self-employed National Insurance rates",
    href: "https://www.gov.uk/self-employed-national-insurance-rates",
  },
] as const;

export type Region = "ruk" | "scotland";

type Band = { name: string; rate: number; upTo: number };

/** Personal Allowance and the income where it starts to taper. */
export const personalAllowance = 12_570;
export const allowanceTaperStart = 100_000;

/**
 * Bands on income after allowances, as GOV.UK lists them. `upTo` is the top
 * of the band; the last band has no top.
 */
export const incomeTaxBands: Record<Region, Band[]> = {
  ruk: [
    { name: "Basic rate", rate: 0.2, upTo: 37_700 },
    { name: "Higher rate", rate: 0.4, upTo: 125_140 },
    { name: "Additional rate", rate: 0.45, upTo: Number.POSITIVE_INFINITY },
  ],
  scotland: [
    { name: "Starter rate", rate: 0.19, upTo: 3_967 },
    { name: "Basic rate", rate: 0.2, upTo: 16_956 },
    { name: "Intermediate rate", rate: 0.21, upTo: 31_092 },
    { name: "Higher rate", rate: 0.42, upTo: 62_430 },
    { name: "Advanced rate", rate: 0.45, upTo: 125_140 },
    { name: "Top rate", rate: 0.48, upTo: Number.POSITIVE_INFINITY },
  ],
};

/** Class 4 National Insurance on self-employed profits (UK-wide). */
export const class4 = {
  lowerProfitsLimit: 12_570,
  upperProfitsLimit: 50_270,
  mainRate: 0.06,
  additionalRate: 0.02,
};

/** Class 2: treated as paid at or above the threshold; voluntary below it. */
export const class2 = {
  smallProfitsThreshold: 7_105,
  weeklyRate: 3.65,
};

export const regions: { id: Region; label: string }[] = [
  { id: "ruk", label: "England, Wales or NI" },
  { id: "scotland", label: "Scotland" },
];

export type TakeHomeInput = {
  /** Self-employed profit after expenses, for the year. */
  tradingProfit: number;
  /** Rental profit after expenses, for the year. */
  propertyProfit: number;
  /** What MTD software costs a year. Treated as an allowable expense. */
  softwareYearly: number;
  region: Region;
};

export type TakeHomeResult = {
  /** Profit before the software cost is taken off. */
  profitBeforeSoftware: number;
  softwareYearly: number;
  /** Software cost after the tax and NI it saves. */
  softwareNetCost: number;
  allowance: number;
  incomeTax: number;
  class4: number;
  takeHome: number;
  takeHomeMonthly: number;
  /** Tax and NI as a share of profit before software. */
  effectiveRate: number;
  bandsUsed: { name: string; rate: number; amount: number; tax: number }[];
  /** True when trading profit is under the Class 2 threshold. */
  belowClass2Threshold: boolean;
};

function allowanceFor(income: number) {
  const over = Math.max(0, income - allowanceTaperStart);
  return Math.max(0, personalAllowance - Math.floor(over / 2));
}

function incomeTaxOn(income: number, region: Region) {
  const allowance = allowanceFor(income);
  let left = Math.max(0, income - allowance);
  let floor = 0;
  let tax = 0;
  const bandsUsed: TakeHomeResult["bandsUsed"] = [];
  for (const band of incomeTaxBands[region]) {
    if (left <= 0) break;
    const amount = Math.min(left, band.upTo - floor);
    const bandTax = amount * band.rate;
    bandsUsed.push({ name: band.name, rate: band.rate, amount, tax: bandTax });
    tax += bandTax;
    left -= amount;
    floor = band.upTo;
  }
  return { allowance, tax, bandsUsed };
}

function class4On(profit: number) {
  const { lowerProfitsLimit, upperProfitsLimit, mainRate, additionalRate } = class4;
  const main = Math.max(0, Math.min(profit, upperProfitsLimit) - lowerProfitsLimit);
  const upper = Math.max(0, profit - upperProfitsLimit);
  return main * mainRate + upper * additionalRate;
}

function taxAndNi(trading: number, property: number, region: Region) {
  const income = trading + property;
  const it = incomeTaxOn(income, region);
  const ni = class4On(trading);
  return { ...it, ni, total: it.tax + ni };
}

/**
 * The software cost comes off trading profit first, then rental profit, as an
 * allowable expense. Profits never go below zero.
 */
export function takeHome(input: TakeHomeInput): TakeHomeResult {
  const trading = Math.max(0, input.tradingProfit);
  const property = Math.max(0, input.propertyProfit);
  const software = Math.max(0, input.softwareYearly);

  const fromTrading = Math.min(trading, software);
  const fromProperty = Math.min(property, software - fromTrading);
  const tradingAfter = trading - fromTrading;
  const propertyAfter = property - fromProperty;

  const without = taxAndNi(trading, property, input.region);
  const withSoftware = taxAndNi(tradingAfter, propertyAfter, input.region);

  const profitBeforeSoftware = trading + property;
  const takeHomeValue = profitBeforeSoftware - software - withSoftware.total;
  const saved = without.total - withSoftware.total;

  return {
    profitBeforeSoftware,
    softwareYearly: software,
    softwareNetCost: software - saved,
    allowance: withSoftware.allowance,
    incomeTax: withSoftware.tax,
    class4: withSoftware.ni,
    takeHome: takeHomeValue,
    takeHomeMonthly: takeHomeValue / 12,
    effectiveRate: profitBeforeSoftware > 0 ? withSoftware.total / profitBeforeSoftware : 0,
    bandsUsed: withSoftware.bandsUsed,
    belowClass2Threshold: trading > 0 && tradingAfter < class2.smallProfitsThreshold,
  };
}

/**
 * Works backwards from a take-home target: the self-employed profit (before
 * the software cost) that leaves `target` after Income Tax, Class 4 and the
 * software. Take-home only ever rises with profit, so a binary search finds
 * it to the nearest penny.
 */
export function profitForTakeHome(target: number, softwareYearly: number, region: Region) {
  const goal = Math.max(0, target);
  const software = Math.max(0, softwareYearly);
  const at = (profit: number) =>
    takeHome({ tradingProfit: profit, propertyProfit: 0, softwareYearly: software, region }).takeHome;
  if (goal === 0) return software;
  let low = 0;
  let high = Math.max(1_000, goal * 2 + software);
  while (at(high) < goal && high < 1e9) high *= 2;
  for (let i = 0; i < 80 && high - low > 0.005; i += 1) {
    const mid = (low + high) / 2;
    if (at(mid) < goal) low = mid;
    else high = mid;
  }
  return high;
}

/** VAT registration threshold (taxable turnover over 12 months), from GOV.UK. */
export const vatRegistration = {
  threshold: 90_000,
  checked: "9 December 2026",
  source: {
    label: "GOV.UK: VAT registration thresholds",
    href: "https://www.gov.uk/how-vat-works/vat-thresholds",
  },
} as const;
