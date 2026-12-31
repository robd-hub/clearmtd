/**
 * Tenancy deposit guides for UK landlords, under /deposits. Every rule and figure comes from
 * `deposit-rules.ts` (official government pages, read on CHECKED_ON, not yet checked by a solicitor).
 * Text may hold [label](/path) links, rendered by InlineText.
 */
import {
  NATIONS,
  NATION_ORDER,
  SCHEMES,
  USEFUL_LIFE,
  maxDeposit,
  period,
  proratedShare,
  type Nation,
  type NationKey,
  type SchemeKey,
  type SourceKey,
} from "@/data/deposit-rules";

export type DepositBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "practice"; text: string }
  | { type: "calculator" };

export type DepositPage = {
  slug: string;
  /** Short name for breadcrumbs and lists. */
  name: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  group: "nations" | "deadlines" | "questions" | "schemes";
  blocks: DepositBlock[];
  sources: SourceKey[];
};

export const depositsPath = "/deposits";
export const depositPath = (slug: string) => `${depositsPath}/${slug}`;

export const nationSlug: Record<NationKey, string> = {
  england: "deposit-rules-england",
  wales: "deposit-rules-wales",
  scotland: "deposit-rules-scotland",
  ni: "deposit-rules-northern-ireland",
};

export const schemeSlug: Record<SchemeKey, string> = {
  dps: "deposit-protection-service-dps",
  mydeposits: "mydeposits",
  tds: "tenancy-deposit-scheme-tds",
  "lps-scotland": "letting-protection-service-scotland",
  "mydeposits-scotland": "mydeposits-scotland",
  "safedeposits-scotland": "safedeposits-scotland",
  "tds-ni": "tenancy-deposit-scheme-northern-ireland",
  "mydeposits-ni": "mydeposits-northern-ireland",
};

const pounds = (n: number) =>
  `£${n.toLocaleString("en-GB", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const link = (slug: string, text: string) => `[${text}](${depositPath(slug)})`;
const nlink = (k: NationKey) => link(nationSlug[k], NATIONS[k].name);
const slink = (k: SchemeKey) => link(schemeSlug[k], SCHEMES[k].name);
const p = (text: string): DepositBlock => ({ type: "p", text });
const h2 = (text: string): DepositBlock => ({ type: "h2", text });
const ul = (items: string[]): DepositBlock => ({ type: "ul", items });
const table = (head: string[], rows: string[][]): DepositBlock => ({ type: "table", head, rows });
const practice = (text: string): DepositBlock => ({ type: "practice", text });
const byNation = (fn: (n: Nation, k: NationKey) => string[]) => NATION_ORDER.map((k) => [nlink(k), ...fn(NATIONS[k], k)]);
const capText = (n: Nation) => (n.cap ? n.cap.text : "No cap listed on the official page");
const sentence = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// Worked examples use the same sum and lifespans as the Deposit Deduction Checker.
const carpetShare = proratedShare(80000, 4, USEFUL_LIFE.carpet) / 100;
const paintShare = proratedShare(60000, 3, USEFUL_LIFE.paint) / 100;
const englandCap = maxDeposit("england", 1200) ?? 0;
const englandCapHigh = maxDeposit("england", 4500) ?? 0;

function nationPage(k: NationKey): DepositPage {
  const n = NATIONS[k];
  return {
    slug: nationSlug[k],
    name: `Rules in ${n.name}`,
    title: `Tenancy Deposit Rules in ${n.name} for Landlords`,
    description: `${n.name}: protect a deposit within ${period(n.protect)}, ${n.cap ? `take up to ${n.cap.text}` : "deposit caps"}, the approved schemes and what a missed deadline costs.`,
    h1: `Deposit rules in ${n.name}`,
    lede: `Protect within ${period(n.protect)}, the ${n.schemes.length} approved schemes, the cap, and what a missed deadline costs.`,
    group: "nations",
    blocks: [
      p(`In ${n.name} the deposit rules come from the ${n.law}.${n.tenant === "contract-holder" ? " In Wales the tenant is called the contract-holder and the tenancy an occupation contract." : ""}`),
      h2("The deadlines"),
      table(["What", "Deadline"], [
        ["Protect the deposit in an approved scheme", `${period(n.protect)} from ${n.protect.from}`],
        ["Give the written deposit details", `${period(n.inform)} from ${n.inform.from}${n.inform.note ? `. ${n.inform.note}` : ""}`],
        ["Pay it back", n.returnRule.text],
      ]),
      p(`${link("deposit-deadline-calculator", "Work out your exact dates")} with the free deadline calculator.`),
      h2("Approved schemes"),
      p(`${n.schemes.map(slink).join(", ")}. ${k === "scotland" ? "The scheme holds the money for the whole tenancy; you cannot use it in the meantime." : "Each offers a custodial option (the scheme holds the money for free) and an insured one (you or your agent hold it and pay a fee)."}`),
      h2("How much you can take"),
      p(n.cap ? `Up to ${n.cap.text}.` : (n.capNote?.text ?? "")),
      p(`Holding deposits: ${n.holding.text}`),
      ...(n.rentInAdvance ? [p(`Rent in advance: ${n.rentInAdvance.text}`)] : []),
      h2(`What you must tell the ${n.tenant}`),
      n.info ? ul(n.info.map(sentence)) : p(n.infoNote ?? ""),
      ...(n.exemptions ? [h2("When you don’t need a scheme"), ul(n.exemptions.map(sentence))] : []),
      h2("If the deposit is disputed"),
      p(n.dispute.text),
      h2("If you get it wrong"),
      p(n.penalty.text),
      h2("Other parts of the UK"),
      p(NATION_ORDER.filter((o) => o !== k).map(nlink).join(" · ")),
    ],
    sources: [...new Set([
      n.protect.source, n.inform.source, n.returnRule.source, n.dispute.source, n.penalty.source,
      n.holding.source, n.infoSource, n.cap?.source ?? n.capNote?.source, n.rentInAdvance?.source,
    ].filter((s): s is SourceKey => Boolean(s)))],
  };
}

function schemePage(key: SchemeKey): DepositPage {
  const s = SCHEMES[key];
  const nations: NationKey[] = [s.nation, ...("alsoIn" in s ? s.alsoIn : [])];
  const n = NATIONS[s.nation];
  const names = nations.map((k) => NATIONS[k].name).join(" and ");
  return {
    slug: schemeSlug[key],
    name: s.name,
    title: `${s.name}${s.short !== s.name ? ` (${s.short})` : ""}: A Guide for Landlords`,
    description: `How ${s.name} works for landlords in ${names}: deadlines, ${s.types.join(" and ")} protection, and getting the deposit back.`,
    h1: s.name,
    lede: `An approved deposit scheme for ${names}. Deadlines, how it holds the money and what happens at move-out.`,
    group: "schemes",
    blocks: [
      p(`${s.name} is one of the government-approved tenancy deposit schemes for ${nations.map(nlink).join(" and ")}.${"note" in s ? ` ${s.note}` : ""}`),
      h2("How it holds the deposit"),
      (s.types as readonly string[]).length === 2
        ? p(`Two ways: custodial, where the scheme holds the money for free, or insured, where you or your agent keep it and pay the scheme a fee. ${link("custodial-vs-insured-deposit-schemes", "Which one suits you")}.`)
        : p("The scheme holds the money for the whole tenancy. You cannot use it in the meantime."),
      h2("Your deadlines with this scheme"),
      table(["Nation", "Protect within", "Written details within"], nations.map((k) => [
        nlink(k), `${period(NATIONS[k].protect)} from ${NATIONS[k].protect.from}`, `${period(NATIONS[k].inform)} from ${NATIONS[k].inform.from}`,
      ])),
      h2("At the end of the tenancy"),
      p(n.returnRule.text),
      p(n.dispute.text),
      p(`The adjudicator decides from evidence. ${link("check-in-check-out-evidence", "What evidence wins a deposit dispute")}.`),
      h2("Other approved schemes"),
      p(n.schemes.filter((x) => x !== key).map(slink).join(" · ")),
      p(`MTDbadger is not part of ${s.name}. For the scheme’s own rules, fees and time limits, go to the scheme through the official page in the sources below.`),
    ],
    sources: [...new Set<SourceKey>([s.source, ...nations.map((k) => NATIONS[k].protect.source), n.returnRule.source, n.dispute.source])],
  };
}

const questions: Omit<DepositPage, "group">[] = [
  {
    slug: "how-much-deposit-can-i-take",
    name: "How much deposit",
    title: "How Much Deposit Can a Landlord Take in the UK?",
    h1: "How much deposit can I take?",
    lede: "The cap is different in each part of the UK.",
    description: "The most a landlord can take as a tenancy deposit in England, Wales, Scotland and Northern Ireland, with holding deposit limits and a worked example.",
    blocks: [
      table(["Nation", "Most you can take", "Holding deposit"], byNation((n) => [capText(n), n.holding.text])),
      h2("Worked example for England"),
      p(`Rent of ${pounds(1200)} a month is ${pounds(14400)} a year, under ${pounds(NATIONS.england.cap?.highRentPerYear ?? 0)}, so the cap is ${NATIONS.england.cap?.weeks} weeks: ${pounds(englandCap)}. At ${pounds(4500)} a month (${pounds(54000)} a year) it is ${NATIONS.england.cap?.weeksHighRent} weeks: ${pounds(englandCapHigh)}. A week’s rent here is the yearly rent divided by 52.`),
      p(`Wales: ${NATIONS.wales.capNote?.text ?? ""}`),
    ],
    sources: ["govukApt", "walesFees", "scotTaking", "niTenants"],
  },
  {
    slug: "prescribed-information-deposit",
    name: "Written deposit details",
    title: "Deposit Prescribed Information: What Landlords Must Give Tenants",
    h1: "What written deposit details must I give?",
    lede: "Often called the prescribed information. Miss it and you can be in the same trouble as not protecting the deposit.",
    description: "The written deposit details landlords must give tenants in England, Wales, Scotland and Northern Ireland, and the deadline in each.",
    blocks: [
      table(["Nation", "Deadline"], byNation((n) => [`${period(n.inform)} from ${n.inform.from}`])),
      ...NATION_ORDER.flatMap((k) => [h2(NATIONS[k].name), NATIONS[k].info ? ul((NATIONS[k].info ?? []).map(sentence)) : p(NATIONS[k].infoNote ?? "")]),
      practice("Keep proof of when you gave it, such as the email with the scheme certificate attached, and give a fresh copy if anything changes."),
    ],
    sources: ["govukLandlords", "walesFaq", "scotProtect", "niLandlords"],
  },
  {
    slug: "missed-deposit-protection-deadline",
    name: "Missed deadline",
    title: "Missed the Deposit Protection Deadline? What It Costs Landlords",
    h1: "What if I miss the deposit protection deadline?",
    lede: "The penalty in every nation can reach 3 times the deposit.",
    description: "What happens if a landlord protects a deposit late, or not at all, in England, Wales, Scotland and Northern Ireland.",
    blocks: [
      table(["Nation", "Deadline", "What can happen"], byNation((n) => [period(n.protect), n.penalty.text])),
      practice("If you find a deposit you forgot to protect, protect it and send the details straight away, then take advice. Acting late is usually better than not acting, but it does not remove a claim the tenant already has."),
    ],
    sources: ["govukLandlords", "walesLaw", "scotProtect", "niTenants"],
  },
  {
    slug: "how-long-to-return-deposit",
    name: "Returning the deposit",
    title: "How Long Does a Landlord Have to Return a Deposit in the UK?",
    h1: "How long do I have to return the deposit?",
    lede: "It runs from when you agree the amount, or through the scheme.",
    description: "When a landlord must pay back a tenancy deposit in England, Wales, Scotland and Northern Ireland.",
    blocks: [
      table(["Nation", "Paying it back"], byNation((n) => [n.returnRule.text])),
      practice("Send your proposed deductions in writing soon after the check-out, with the evidence for each one. A clear list gets agreed faster, and the clock in England and Wales only starts once you agree."),
    ],
    sources: ["govukLandlords", "walesFaq", "scotReturn", "niDisputes"],
  },
  {
    slug: "custodial-vs-insured-deposit-schemes",
    name: "Custodial or insured",
    title: "Custodial or Insured Deposit Scheme: Which Should a Landlord Use?",
    h1: "Custodial or insured scheme?",
    lede: "Free and hands-off, or a fee and the money in your account.",
    description: "The difference between custodial and insured tenancy deposit schemes, and which parts of the UK offer each.",
    blocks: [
      table(["", "Custodial", "Insured"], [
        ["Who holds the money", "The scheme", "You or your letting agent"],
        ["Cost", "Free", "A fee to the scheme"],
        ["In a dispute", "The scheme already has it", "You pay the disputed amount to the scheme until it is settled"],
        ["Where", "All four nations", "England, Wales and Northern Ireland (not Scotland)"],
      ]),
      p(`In Scotland the scheme holds the deposit for the whole tenancy (${link(nationSlug.scotland, "Scotland’s rules")}).`),
      practice("Insured suits agents who want the money in a client account and are set up to pay fees in bulk. A landlord with a few homes usually picks custodial because it is free."),
    ],
    sources: ["govukLandlords", "scotProtect", "niDisputes", "niLandlords"],
  },
  {
    slug: "holding-deposit-rules",
    name: "Holding deposits",
    title: "Holding Deposit Rules for UK Landlords",
    h1: "Holding deposits",
    lede: "Money to reserve a home before the agreement is signed.",
    description: "Holding deposit limits and rules for landlords in England, Wales, Scotland and Northern Ireland.",
    blocks: [
      table(["Nation", "Rule"], byNation((n) => [n.holding.text])),
      p("Once the tenancy starts and the holding deposit becomes part of the deposit, it must be protected like the rest."),
    ],
    sources: ["govukApt", "govukLandlords", "walesFees", "scotTaking", "niTenants"],
  },
  {
    slug: "fair-wear-and-tear",
    name: "Fair wear and tear",
    title: "Fair Wear and Tear: What a Landlord Can’t Deduct From a Deposit",
    h1: "Fair wear and tear",
    lede: "You can charge for damage, not for things wearing out with normal use.",
    description: "What counts as fair wear and tear and what counts as damage when a landlord makes deposit deductions.",
    blocks: [
      p("mygov.scot puts it plainly: you cannot use the deposit to replace items that are damaged or worn because of normal wear and tear. Scheme adjudicators across the UK apply the same idea."),
      h2("Usually wear and tear"),
      ul(["Light scuffs and marks on walls where furniture stood", "Carpet flattened or faded along walking routes", "Small picture-hook holes, if the agreement allowed pictures", "Sun-faded curtains and blinds", "Loose door handles and worn hinges"]),
      h2("Usually damage"),
      ul(["Burns, large stains or rips in the carpet", "Holes in doors or walls", "Broken glass or appliances misused", "Pet scratches and smells, unless already there at check-in", "Unapproved redecoration"]),
      practice("Adjudicators also weigh how long the tenant lived there and how many people did: five years with a family wears a carpet more than one year with one person."),
    ],
    sources: ["scotTaking", "govukLandlords"],
  },
  {
    slug: "cleaning-deductions",
    name: "Cleaning",
    title: "Can a Landlord Deduct Cleaning Costs From the Deposit?",
    h1: "Cleaning deductions",
    lede: "Yes, to bring it back to the standard at check-in, not better.",
    description: "When a landlord can take cleaning costs from a tenancy deposit, and the evidence an adjudicator looks for.",
    blocks: [
      p("mygov.scot lists cleaning bills as a proper use of the deposit when the tenant does not leave the property in a reasonable condition. In England most fees were banned by the Tenant Fees Act 2019, but damage and putting right a breach of the agreement can still come off the deposit."),
      practice("Adjudicators compare the check-out report with the check-in report. If the check-in says “professionally cleaned” and has photos, a cleaning charge is much easier to keep. A clause asking for a professional clean regardless of the state at check-out is often not enforced. Keep the cleaner’s invoice and say which rooms it covered."),
    ],
    sources: ["scotTaking", "govukFees"],
  },
  {
    slug: "carpet-replacement-deduction",
    name: "Carpets",
    title: "Carpet Replacement: How Much Can a Landlord Deduct?",
    h1: "How much can I charge for a damaged carpet?",
    lede: "Usually a share of the cost, based on how old the carpet was.",
    description: "How to work out a fair deposit deduction for a damaged carpet, with a worked example based on the carpet’s age.",
    blocks: [
      p("A deposit should put you back where you were, not pay for a new carpet in place of an old one. So the usual approach is to charge the part of the carpet’s life the tenant cut short."),
      h2("Worked example"),
      p(`A carpet that cost ${pounds(800)} to replace was 4 years old. Using a lifespan of ${USEFUL_LIFE.carpet} years, the tenant’s share is the life that was left: ${pounds(800)} × ${USEFUL_LIFE.carpet - 4} ÷ ${USEFUL_LIFE.carpet} = ${pounds(carpetShare)}. Round down, so the tenant is never over-charged.`),
      practice(`Lifespans are not set in law. These pages use ${USEFUL_LIFE.carpet} years for carpets, ${USEFUL_LIFE["vinyl floor"]} for vinyl or laminate and ${USEFUL_LIFE.curtains} for curtains and blinds; use your own if your carpets are better or worse. Without the carpet’s age an adjudicator has little to go on, so keep the fitting invoice.`),
    ],
    sources: ["govukLandlords"],
  },
  {
    slug: "redecoration-deductions",
    name: "Redecoration",
    title: "Repainting and Redecoration: What Can Come Off the Deposit?",
    h1: "Repainting and redecoration",
    lede: "Paint wears out too, so charge for the damage, shared by age.",
    description: "Fair deposit deductions for repainting and redecoration, with a worked example based on when the walls were last painted.",
    blocks: [
      p(`Paint and decoration wear out like anything else. These pages use ${USEFUL_LIFE.paint} years.`),
      h2("Worked example"),
      p(`Repainting a room after crayon and large marks costs ${pounds(600)}. The walls were painted 3 years before the move-out, so the tenant’s share is ${pounds(600)} × ${USEFUL_LIFE.paint - 3} ÷ ${USEFUL_LIFE.paint} = ${pounds(paintShare)}.`),
      practice("Small marks, a few nail holes and fading are usually wear and tear. A tenant painting a room a bold colour without permission is usually a charge for putting it back. Patch repairs are cheaper than a whole room and easier to defend."),
    ],
    sources: ["scotTaking"],
  },
  {
    slug: "betterment-new-for-old",
    name: "New for old",
    title: "Betterment: Can a Landlord Charge New for Old?",
    h1: "Betterment: new for old",
    lede: "Charging the full cost of a new item for an old one is the most common reason claims are cut.",
    description: "What betterment means in a deposit dispute and how adjudicators reduce claims for old items.",
    blocks: [
      p("Betterment means the landlord ends up better off than before the tenancy, for example a 10-year-old oven replaced with a new one at the tenant’s cost."),
      practice(`Adjudicators usually reduce the claim to the item’s remaining value. The ${link("carpet-replacement-deduction", "carpet")} and ${link("redecoration-deductions", "redecoration")} pages show the sum. If the item had reached the end of its life, the share is nothing. Repair rather than replace where you can, and charge the repair.`),
      p("GOV.UK also warns you cannot claim for the same damage twice, for example from insurance and the deposit."),
    ],
    sources: ["govukApt"],
  },
  {
    slug: "unpaid-rent-from-deposit",
    name: "Unpaid rent",
    title: "Can a Landlord Take Unpaid Rent From the Deposit?",
    h1: "Unpaid rent and the deposit",
    lede: "Yes. Unpaid rent is one of the things a deposit is for.",
    description: "Taking unpaid rent and bills from a tenancy deposit, and the evidence to send.",
    blocks: [
      p("mygov.scot and nidirect both list unpaid rent as a proper use of the deposit, and in England and Wales the written deposit details must say why you might keep some of it."),
      practice("Send a rent statement with dates and payments. Rent for the time after a tenant properly ended the tenancy is not owed. Bills the tenant was responsible for under the agreement can also be claimed with copies of the bills."),
    ],
    sources: ["scotTaking", "niLandlords", "govukLandlords"],
  },
  {
    slug: "check-in-check-out-evidence",
    name: "Evidence",
    title: "Deposit Disputes: The Evidence Landlords Need",
    h1: "What evidence wins a deposit dispute?",
    lede: "The adjudicator decides only on what you send. No evidence, no deduction.",
    description: "The check-in, check-out, photo and invoice evidence a deposit scheme adjudicator looks for.",
    blocks: [
      p("mygov.scot says that if you cannot prove why you are asking for deductions, the tenant gets the full deposit back. The schemes across the UK work the same way."),
      h2("Send for every deduction"),
      ul([
        "The check-in report (inventory), signed or acknowledged by the tenant",
        "The check-out report, ideally done soon after the tenant left and with the tenant invited",
        "Dated photos or video from both, of the same spot",
        "Invoices, receipts or at least two quotes for the work",
        "The item’s age: the purchase or fitting invoice",
        "The tenancy agreement clause you rely on",
        "Messages with the tenant about the deductions",
      ]),
      practice("A check-out report with no check-in report to compare is weak. Photos without dates, or a photo of the damage but none of the item at the start, are often given little weight."),
    ],
    sources: ["scotReturn", "govukTenants"],
  },
  {
    slug: "deposit-dispute-adjudication",
    name: "Disputes",
    title: "Deposit Dispute Adjudication: How It Works in Each UK Nation",
    h1: "When the tenant disputes deductions",
    lede: "Every scheme offers free adjudication. How it starts differs by nation.",
    description: "How free deposit dispute adjudication works in England, Wales, Scotland and Northern Ireland.",
    blocks: [
      table(["Nation", "How disputes work"], byNation((n) => [n.dispute.text])),
      p(`Scotland: ${NATIONS.scotland.returnRule.text}`),
      practice("Try to agree first. Offer a smaller sum for items you cannot prove well; adjudicators often cut those anyway, and an agreed amount gets your share back sooner."),
    ],
    sources: ["govukTenants", "govukLandlords", "scotReturn", "niDisputes"],
  },
  {
    slug: "lost-keys-deposit",
    name: "Lost keys",
    title: "Lost Keys: What Can a Landlord Charge?",
    h1: "Lost keys and fobs",
    lede: "In England you can recover the reasonable cost, with evidence.",
    description: "What a landlord can charge a tenant for lost keys and fobs, and the evidence needed.",
    blocks: [
      p("Under the Tenant Fees Act 2019, landlords and agents in England can recover only the reasonably incurred cost of lost keys or other security devices, and must show evidence of the cost before charging."),
      practice("Charge what the locksmith or key cutter charged, with the invoice. Changing every lock is only reasonable if there is a real security risk, for example keys lost with the address. The same evidence approach works with schemes in Wales, Scotland and Northern Ireland."),
    ],
    sources: ["govukFees"],
  },
];

const calculator: DepositPage = {
  slug: "deposit-deadline-calculator",
  name: "Deadline calculator",
  title: "Deposit Protection Deadline Calculator for UK Landlords",
  h1: "Deposit deadline calculator",
  lede: "The last day to protect a deposit and give the written details, in England, Wales, Scotland or Northern Ireland.",
  description: "Enter the date you took the deposit and see the last day to protect it and to give the written details, for each UK nation.",
  group: "deadlines",
  blocks: [
    { type: "calculator" },
    table(["Nation", "Protect within", "Written details within"], byNation((n) => [`${period(n.protect)} from ${n.protect.from}`, `${period(n.inform)} from ${n.inform.from}`])),
    practice("Count from the day the money reached you or your agent, including part-payments. Protect well before the last day: a deposit protected one day late can still cost up to 3 times the deposit."),
  ],
  sources: ["govukLandlords", "scotProtect", "niLandlords"],
};

export const depositPages: DepositPage[] = [
  ...NATION_ORDER.map(nationPage),
  calculator,
  ...questions.map((q) => ({ ...q, group: "questions" as const })),
  ...(Object.keys(SCHEMES) as SchemeKey[]).map(schemePage),
];

export const depositGroups: { group: DepositPage["group"]; title: string }[] = [
  { group: "nations", title: "The rules in each nation" },
  { group: "deadlines", title: "Deadlines" },
  { group: "questions", title: "Common questions" },
  { group: "schemes", title: "Approved schemes" },
];

/** The four-nation summary on the hub page. */
export const depositSummary = {
  head: ["Nation", "Protect within", "Cap", "Schemes"],
  rows: byNation((n) => [period(n.protect), capText(n), String(n.schemes.length)]),
};

export function getDepositPage(slug: string) {
  return depositPages.find((page) => page.slug === slug);
}
