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
  paths: string[];
};

/**
 * HMRC Agent Update issue 149: people in MTD from 6 April 2026 may see their
 * 31 January 2027 payments split across two accounts. Checked 8 December 2026.
 * Remove after 31 January 2027, when it no longer applies.
 */
export const twoAccountsTip: Tip = {
  id: "two-accounts-january-2027",
  title: "Joined MTD in April 2026? Check two places before 31 January",
  text: "Part of your tax bill may show as “transferred to digital” in your Self Assessment account. That amount sits under “What you owe” in your Making Tax Digital account instead. This can include your 2025 to 2026 balancing payment and your first payment on account for 2026 to 2027. Same deadline, 31 January 2027, just two places to look.",
  source: {
    label: "HMRC Agent Update, issue 149",
    href: "https://www.gov.uk/government/publications/agent-update-issue-149/issue-149-of-agent-update",
  },
  checked: "8 December 2026",
  paths: [
    "/deadline-checker",
    "/best-mtd-software-for-landlords",
    "/best-mtd-software-for-small-landlords",
    "/best-mtd-software-for-sole-traders",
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
