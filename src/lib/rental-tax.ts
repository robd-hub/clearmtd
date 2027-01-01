/**
 * Income Tax on rental profit for an individual landlord, with the basic rate
 * tax reduction for residential finance costs (mortgage interest), in 2026 to
 * 2027 and 2027 to 2028.
 *
 * The 2026 to 2027 bands come from `take-home.ts`. From 6 April 2027 property
 * income has its own rates, and the Personal Allowance goes against other
 * income first. Check the pages in `rentalTaxSources` before changing a rate,
 * then update `rentalTaxChecked` and run `npm run check-embeds`.
 *
 * Left out: savings and dividend income, the £1,000 property allowance, losses
 * and finance costs brought forward, pension contributions, Gift Aid and
 * holiday lets abroad. National Insurance is not due on ordinary rent.
 */
import { allowanceTaperStart, incomeTaxBands, personalAllowance, type Region } from "./take-home.ts";

export const rentalTaxChecked = "31 December 2026";

export const rentalTaxSources = [
  {
    label: "GOV.UK: Tax relief for residential landlords, how it’s worked out",
    href: "https://www.gov.uk/guidance/changes-to-tax-relief-for-residential-landlords-how-its-worked-out-including-case-studies",
  },
  {
    label: "GOV.UK: Income Tax, changes to tax rates for property and savings income (Budget 2026)",
    href: "https://www.gov.uk/government/publications/income-tax-changes-to-tax-rates-for-property-and-savings-income/income-tax-changes-to-tax-rates-for-property-and-savings-income",
  },
  {
    label: "GOV.UK: Budget 2026 rates and allowances",
    href: "https://www.gov.uk/government/publications/budget-2026-overview-of-tax-legislation-and-rates-ootlar/annex-a-rates-and-allowances",
  },
  {
    label: "GOV.UK: Technical note on how the separate property rates work",
    href: "https://www.gov.uk/government/publications/changes-to-tax-rates-for-property-savings-and-dividend-income/change-to-tax-rates-for-property-savings-and-dividend-income-technical-note",
  },
  {
    label: "Scottish Government: Scottish Income Tax 2027 to 2028, proposed rates and bands",
    href: "https://www.gov.scot/publications/scottish-income-tax-rates-and-bands/pages/2027-to-2028/",
  },
  {
    label: "Welsh Government: Draft Budget 2027-28, devolved Welsh taxes",
    href: "https://www.gov.wales/written-statement-draft-budget-2027-28-devolved-welsh-taxes",
  },
] as const;

/** A band on income after the Personal Allowance: `rate` for other income, `property` for rent. */
export type RentalBand = { name: string; upTo: number; rate: number; property: number };

export type RentalTaxYear = {
  id: "2026-27" | "2027-28";
  label: string;
  bands: Record<Region, RentalBand[]>;
  /** The rate of the tax reduction for finance costs, UK-wide. */
  reliefRate: number;
};

const sameRates = (region: Region): RentalBand[] =>
  incomeTaxBands[region].map((band) => ({ ...band, property: band.rate }));

export const rentalTaxYears: [RentalTaxYear, RentalTaxYear] = [
  {
    id: "2026-27",
    label: "2026 to 2027",
    bands: { ruk: sameRates("ruk"), scotland: sameRates("scotland") },
    reliefRate: 0.2,
  },
  {
    id: "2027-28",
    label: "2027 to 2028",
    bands: {
      ruk: [
        { name: "Basic rate", upTo: 37_700, rate: 0.2, property: 0.24 },
        { name: "Higher rate", upTo: 125_140, rate: 0.4, property: 0.44 },
        { name: "Additional rate", upTo: Number.POSITIVE_INFINITY, rate: 0.45, property: 0.49 },
      ],
      // gov.scot lists these with the £12,570 allowance added on, up to £75,000.
      scotland: [
        { name: "Starter rate", upTo: 4_106, rate: 0.19, property: 0.25 },
        { name: "Basic rate", upTo: 17_547, rate: 0.2, property: 0.26 },
        { name: "Intermediate rate", upTo: 31_092, rate: 0.21, property: 0.27 },
        { name: "Higher rate", upTo: 62_430, rate: 0.42, property: 0.48 },
        { name: "Advanced rate", upTo: 125_140, rate: 0.45, property: 0.51 },
        { name: "Top rate", upTo: Number.POSITIVE_INFINITY, rate: 0.48, property: 0.54 },
      ],
    },
    // The property basic rate. The technical note sets the link to that rate.
    reliefRate: 0.24,
  },
];

export type RentalTaxInput = {
  /** Rent for the year, at the landlord's own share. */
  rent: number;
  /** Allowable costs, without mortgage interest. */
  costs: number;
  /** Mortgage interest and other residential finance costs. */
  interest: number;
  /** Salary, pension and self-employed profit, before tax. */
  otherIncome: number;
  region: Region;
};

export type RentalTaxResult = {
  profit: number;
  /** Costs above the rent. Carried forward, not used here. */
  loss: number;
  /** Extra Income Tax because of the rent, before the finance cost reduction. */
  taxBeforeRelief: number;
  relief: number;
  /** Finance costs that got no reduction this year and carry forward. */
  interestCarriedForward: number;
  tax: number;
  /** Rent less costs, interest and tax. Can be negative. */
  left: number;
};

function incomeTax(year: RentalTaxYear, other: number, property: number, region: Region) {
  const income = other + property;
  const allowance = Math.max(
    0,
    personalAllowance - Math.floor(Math.max(0, income - allowanceTaperStart) / 2),
  );
  const otherTaxed = Math.max(0, other - allowance);
  const taxed = Math.max(0, income - allowance);
  let floor = 0;
  let tax = 0;
  for (const band of year.bands[region]) {
    // Other income fills the bands first and rent sits on top of it.
    const all = Math.max(0, Math.min(taxed, band.upTo) - floor);
    const fromOther = Math.max(0, Math.min(otherTaxed, band.upTo) - floor);
    tax += fromOther * band.rate + (all - fromOther) * band.property;
    floor = band.upTo;
  }
  return { tax, taxed };
}

export function rentalTax(year: RentalTaxYear, input: RentalTaxInput): RentalTaxResult {
  const { rent, costs, interest, otherIncome, region } = input;
  const profit = Math.max(0, rent - costs);
  const withRent = incomeTax(year, otherIncome, profit, region);
  const taxBeforeRelief = withRent.tax - incomeTax(year, otherIncome, 0, region).tax;
  // The lowest of finance costs, property profit and income above the allowance.
  const base = Math.min(interest, profit, withRent.taxed);
  // The reduction can bring the year's tax down to nil, but not create a refund.
  const relief = Math.min(base * year.reliefRate, withRent.tax);
  const tax = taxBeforeRelief - relief;
  return {
    profit,
    loss: Math.max(0, costs - rent),
    taxBeforeRelief,
    relief,
    interestCarriedForward: interest - base,
    tax,
    left: rent - costs - interest - tax,
  };
}

/** The figures the calculator opens with, also used in the page's worked example. */
export const rentalExample = {
  rent: 14_400,
  costs: 2_400,
  interest: 5_000,
  otherIncome: 32_000,
  region: "ruk",
} as const satisfies RentalTaxInput;
