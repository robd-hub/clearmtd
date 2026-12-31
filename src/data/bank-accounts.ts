/**
 * Bank account picker: which MTD software comes free with each UK business
 * account. Each deal points at a provider in `providers.ts` and cites the
 * bank's or provider's own page, with the date we read it.
 *
 * This list only says which tool comes with which account. It never changes
 * the finder's order, badges or which providers appear.
 */

export type BankDealKind = "while-you-bank" | "new-customers" | "offer";

export type BankDeal = {
  /** Provider id from `providers.ts`. */
  providerId: string;
  kind: BankDealKind;
  /** One plain sentence: what you get. */
  summary: string;
  /** The catches, in short sentences. */
  conditions: string[];
  source: { label: string; url: string };
  checked: string;
};

export type BankAccount = {
  id: string;
  name: string;
  deal: BankDeal;
};

const CHECKED = "28 December 2026";

const freeAgentSource = {
  label: "FreeAgent: free with a business account",
  url: "https://www.freeagent.com/pricing/free-accounting-software/",
};

function natWestGroupDeal(bank: string): BankDeal {
  return {
    providerId: "freeagent",
    kind: "while-you-bank",
    summary: `FreeAgent is free with a ${bank} business current account, for as long as you keep the account.`,
    conditions: [
      "One free FreeAgent account per business bank account. A trade and a rental need two FreeAgent accounts.",
      "Optional add-ons, such as unlimited Smart Capture, can still be charged.",
    ],
    source: freeAgentSource,
    checked: CHECKED,
  };
}

export const bankAccounts: BankAccount[] = [
  { id: "natwest", name: "NatWest", deal: natWestGroupDeal("NatWest") },
  { id: "rbs", name: "Royal Bank of Scotland", deal: natWestGroupDeal("Royal Bank of Scotland") },
  { id: "ulster-bank", name: "Ulster Bank", deal: natWestGroupDeal("Ulster Bank") },
  {
    id: "mettle",
    name: "Mettle",
    deal: {
      providerId: "freeagent",
      kind: "while-you-bank",
      summary: "FreeAgent is free with a Mettle account, as long as you make at least one transaction a month through it.",
      conditions: [
        "Miss a month with no transaction and FreeAgent charges a subscription while you keep using it.",
        "One free FreeAgent account per business bank account. A trade and a rental need two FreeAgent accounts.",
      ],
      source: freeAgentSource,
      checked: CHECKED,
    },
  },
  {
    id: "monzo",
    name: "Monzo Business",
    deal: {
      providerId: "monzo",
      kind: "while-you-bank",
      summary: "Monzo’s own MTD tools come with every Monzo Business account, including the free Lite plan.",
      conditions: [
        "Pro is £9 a month and Team starts at £25 a month, if you want the extra banking features. You do not need them for MTD.",
        "Free only while you bank with Monzo Business.",
      ],
      source: {
        label: "Monzo: Making Tax Digital",
        url: "https://monzo.com/business-banking/features/making-tax-digital",
      },
      checked: CHECKED,
    },
  },
  {
    id: "lloyds",
    name: "Lloyds Bank",
    deal: {
      providerId: "lloyds-bank",
      kind: "while-you-bank",
      summary: "Lloyds includes its MTD software with a Lloyds Business Account, at no extra cost.",
      conditions: [
        "The account itself has no fee for the first year if it is your first Lloyds business account, then £10 a month.",
        "Apply by 31 January 2027 and Lloyds offers two years with no fee, if you set up two direct debits and spend £200 a month on the debit card. Miss that and you get one year.",
        "HMRC’s finder listed Lloyds for quarterly updates only on 28 December 2026.",
      ],
      source: {
        label: "Lloyds Bank: Making Tax Digital",
        url: "https://www.lloydsbank.com/business/accounting-software/making-tax-digital.html",
      },
      checked: CHECKED,
    },
  },
  {
    id: "tide",
    name: "Tide",
    deal: {
      providerId: "tide",
      kind: "while-you-bank",
      summary: "Tide builds free MTD features into its free business bank account.",
      conditions: [
        "Tide says it helps you submit the final declaration, but HMRC’s finder listed it for quarterly updates only on 28 December 2026.",
      ],
      source: { label: "Tide: Making Tax Digital", url: "https://www.tide.co/making-tax-digital/" },
      checked: CHECKED,
    },
  },
  {
    id: "starling",
    name: "Starling",
    deal: {
      providerId: "starling",
      kind: "while-you-bank",
      summary: "Starling includes its MTD tool free with a Starling sole trader account.",
      conditions: [
        "Starling’s page still says end-of-year declarations are coming soon.",
      ],
      source: {
        label: "Starling: Making Tax Digital",
        url: "https://www.starlingbank.com/features/making-tax-digital/",
      },
      checked: CHECKED,
    },
  },
  {
    id: "zempler",
    name: "Zempler",
    deal: {
      providerId: "coconut",
      kind: "new-customers",
      summary: "New Zempler customers can get Coconut free for 2 years (Coconut values this at up to £238).",
      conditions: [
        "Only if you open the Zempler account through Coconut, pay money in and connect it within seven days. An existing Zempler account does not qualify.",
        "After 2 years, Coconut’s MTD Filing plan is £129.99 a year.",
      ],
      source: {
        label: "Coconut: two years free with Zempler",
        url: "https://www.getcoconut.com/free-making-tax-digital-software",
      },
      checked: CHECKED,
    },
  },
  {
    id: "revolut",
    name: "Revolut Pro",
    deal: {
      providerId: "coconut",
      kind: "new-customers",
      summary: "If you are new to both Revolut and Coconut, you can get Coconut free for 2 years.",
      conditions: [
        "Only if you open a new Revolut Pro account through Coconut, add money and make a £5 transaction.",
        "Already have Revolut Pro? You can get one year of Coconut free instead, through Pro Perks in the Revolut app.",
        "After 2 years, Coconut’s MTD Filing plan is £129.99 a year.",
      ],
      source: {
        label: "Coconut: two years free with Revolut Pro",
        url: "https://www.getcoconut.com/free-making-tax-digital-software",
      },
      checked: CHECKED,
    },
  },
  {
    id: "anna",
    name: "ANNA",
    deal: {
      providerId: "anna",
      kind: "offer",
      summary: "ANNA says it will file your 2026/27 MTD updates and tax return free if you sign up for its MTD offer.",
      conditions: [
        "A limited-time offer with no end date given. ANNA’s page does not show the price after it.",
        "ANNA also offers to file your 2025/26 Self Assessment free if you sign up for the offer.",
      ],
      source: {
        label: "ANNA: MTD Self Assessment",
        url: "https://anna.money/plus-taxes/self-assessment/",
      },
      checked: CHECKED,
    },
  },
];

export const bankKindLabels: Record<BankDealKind, string> = {
  "while-you-bank": "Free while you bank there",
  "new-customers": "New customers only",
  offer: "Time-limited offer",
};
