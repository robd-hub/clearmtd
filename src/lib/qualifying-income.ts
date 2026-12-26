/**
 * MTD for Income Tax qualifying income, as GOV.UK defines it on "Work out
 * your qualifying income" (page updated 11 September 2026) and "Check if
 * you're eligible" (thresholds by tax year). Both checked 26 December 2026.
 *
 * Qualifying income is gross self-employment income plus gross property
 * income (your share of a jointly owned let), before expenses. Employment
 * (PAYE) income, partnership profit, dividends and pensions are left out.
 */
export const qualifyingChecked = "26 December 2026";

export const qualifyingSources = [
  {
    label: "GOV.UK: Work out your qualifying income for Making Tax Digital for Income Tax",
    href: "https://www.gov.uk/guidance/work-out-your-qualifying-income-for-making-tax-digital-for-income-tax",
  },
  {
    label: "GOV.UK: Check if you're eligible for Making Tax Digital for Income Tax",
    href: "https://www.gov.uk/guidance/check-if-youre-eligible-for-making-tax-digital-for-income-tax",
  },
];

export type ThresholdYear = {
  id: "2024-25" | "2025-26" | "2026-27";
  /** "2025 to 2026", as GOV.UK writes it. */
  label: string;
  threshold: number;
  start: string;
  /** When the tax return for this year is due. */
  returnDue: string;
};

export const thresholdYears: ThresholdYear[] = [
  { id: "2024-25", label: "2024 to 2025", threshold: 50_000, start: "6 April 2026", returnDue: "31 January 2026" },
  { id: "2025-26", label: "2025 to 2026", threshold: 30_000, start: "6 April 2027", returnDue: "31 January 2027" },
  { id: "2026-27", label: "2026 to 2027", threshold: 20_000, start: "6 April 2028", returnDue: "31 January 2028" },
];

export type QualifyingResult = {
  qualifying: number;
  profit: number;
  year: ThresholdYear;
  over: boolean;
  /** The next year whose lower threshold this income would pass, if any. */
  later: ThresholdYear | null;
};

export function qualifyingIncome({
  takings,
  rent,
  expenses,
  yearId,
}: {
  takings: number;
  rent: number;
  expenses: number;
  yearId: ThresholdYear["id"];
}): QualifyingResult {
  const index = thresholdYears.findIndex((year) => year.id === yearId);
  const year = thresholdYears[index];
  const qualifying = takings + rent;
  // GOV.UK: "more than the relevant threshold", so exactly the threshold is not over.
  const over = qualifying > year.threshold;
  const later = over
    ? null
    : (thresholdYears.slice(index + 1).find((next) => qualifying > next.threshold) ?? null);
  return {
    qualifying,
    profit: Math.max(0, qualifying - expenses),
    year,
    over,
    later,
  };
}
