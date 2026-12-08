/**
 * Short, time-limited tips shown in a tip box on relevant pages.
 * Every tip needs a GOV.UK or HMRC source and the date it was checked.
 */
export type Tip = {
  /** Short heading shown in bold. */
  title: string;
  /** The tip itself, in plain language. */
  text: string;
  /** What to do if the tip does not match what the reader sees. */
  followUp?: string;
  source: { label: string; url: string };
  /** When the wording was last checked against the source. */
  checked: string;
};

export const tips = {
  /**
   * HMRC letter to people who started MTD for Income Tax on 6 April 2026
   * (November 2026). Remove after 31 January 2027.
   */
  mtdPaymentsTwoAccounts: {
    title: "Joined MTD in April? Check two places before 31 January",
    text: "Part of your tax bill may show as “transferred to digital” in your Self Assessment account. It will usually sit under “What you owe” in your MTD account instead. Same deadline, just two places to look.",
    followUp: "If you cannot see the amount in either account, HMRC asks you to call the Self Assessment helpline.",
    source: {
      label: "HMRC letter: check your Self Assessment tax bill (GOV.UK, November 2026)",
      url: "https://www.gov.uk/guidance/get-ready-for-mtd-an-agent-toolkit/guidance-and-other-useful-information",
    },
    checked: "8 December 2026",
  },
} satisfies Record<string, Tip>;

export type TipId = keyof typeof tips;
