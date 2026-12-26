/**
 * Short tips shown in a callout box on the pages listed in `paths`.
 * Every tip needs a GOV.UK or HMRC source and the date it was checked.
 */
export type Tip = {
  id: string;
  title: string;
  text: string;
  source: { label: string; href: string };
  checked: string;
  /** Last day to show it, YYYY-MM-DD. It hides itself after that. */
  until: string;
  paths: string[];
};

/**
 * HMRC's November 2026 letter to people in MTD from 6 April 2026 (also in
 * Agent Update issue 149): their 31 January 2027 payments may be split across
 * two accounts. Wording checked against the letter on 9 December 2026.
 * It hides itself after 31 January 2027 (`until`), when it no longer applies.
 * Delete it from this file after that.
 */
export const twoAccountsTip: Tip = {
  id: "two-accounts-january-2027",
  title: "Joined MTD in April 2026? Check two places before 31 January",
  text: "Part of your tax bill may show as “transferred to digital” in your Self Assessment account. That amount will usually sit under “What you owe” in your Making Tax Digital account instead. This can include your 2025 to 2026 balancing payment and your first payment on account for 2026 to 2027. Same deadline, 31 January 2027, just two places to look. If you cannot find it in either account, HMRC asks you to call the Self Assessment helpline.",
  source: {
    label: "HMRC letter to MTD customers, November 2026 (GOV.UK)",
    href: "https://www.gov.uk/guidance/get-ready-for-mtd-an-agent-toolkit/guidance-and-other-useful-information",
  },
  checked: "9 December 2026",
  until: "2027-01-31",
  paths: [
    "/deadline-checker",
    "/best-mtd-software-for-landlords",
    "/best-mtd-software-for-small-landlords",
    "/best-mtd-software-for-sole-traders",
    "/making-tax-digital-for-sole-traders",
    "/making-tax-digital-for-landlords",
    "/best-mtd-software-for-landlord-and-sole-trader",
    "/guides/mtd-quarterly-deadlines",
    "/guides/mtd-quarterly-updates-vs-year-end-tax-return",
    "/guides/sign-up-for-mtd-income-tax",
  ],
};

const tips: Tip[] = [twoAccountsTip];

export function tipsForPath(path: string): Tip[] {
  return tips.filter((tip) => tip.paths.includes(path));
}
