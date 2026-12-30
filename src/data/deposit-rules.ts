// UK tenancy deposit rules for the four nations, as data. The deposit guide pages and the deadline
// calculator read every figure from here, so a rule is changed in one place.
// Kept in step by hand with lib/deposit/uk-rules.js in robd-hub/tenant-inbox (the Deposit Deduction Checker).
//
// NOT CHECKED BY A SOLICITOR. Every rule below was read from the official government page named in its
// `source` on CHECKED_ON (gov.uk, gov.wales, mygov.scot, nidirect), through a browser on that day.
// A solicitor must check each nation before anyone relies on it. Pages say so at the top.

export type SourceKey = keyof typeof SOURCES;
export type NationKey = "england" | "wales" | "scotland" | "ni";
export type SchemeKey = keyof typeof SCHEMES;
type Rule = { text: string; source: SourceKey };
type Period = { days: number; unit: "calendar" | "working"; from: string; source: SourceKey; note?: string };
export type Nation = {
  name: string;
  tenant: string;
  tenancy: string;
  law: string;
  protect: Period;
  inform: Period;
  schemes: SchemeKey[];
  cap: (Rule & { weeks?: number; weeksHighRent?: number; highRentPerYear?: number; months?: number }) | null;
  capNote?: Rule;
  holding: Rule;
  rentInAdvance?: Rule;
  returnRule: Rule & { days?: number; workingDaysForTenant?: number };
  dispute: Rule;
  penalty: Rule & { times: number; maxFine?: number };
  info: string[] | null;
  infoNote?: string;
  infoSource: SourceKey;
  exemptions?: string[];
  regulator: string;
};
export type Scheme = { name: string; short: string; nation: NationKey; alsoIn?: NationKey[]; types: ("custodial" | "insured")[]; source: SourceKey; note?: string };

export const CHECKED_ON = "2026-12-28";
export const CHECKED_BY_SOLICITOR: boolean = false;

export const SOURCES = {
  govukLandlords: { title: "Deposit protection schemes and landlords (GOV.UK)", url: "https://www.gov.uk/deposit-protection-schemes-and-landlords" },
  govukTenants: { title: "Tenancy deposit protection (GOV.UK)", url: "https://www.gov.uk/tenancy-deposit-protection" },
  govukApt: { title: "Assured periodic tenancies: a guide for landlords (GOV.UK)", url: "https://www.gov.uk/assured-tenancy-agreements-a-guide-for-landlords" },
  govukFees: { title: "Tenant Fees Act comes into force (GOV.UK, 1 June 2019)", url: "https://www.gov.uk/government/news/new-law-protecting-tenants-comes-into-force-today" },
  walesFaq: { title: "Renting homes: frequently asked questions for landlords (GOV.WALES)", url: "https://www.gov.wales/renting-homes-frequently-asked-questions-landlords" },
  walesLaw: { title: "Landlords: housing law has changed (GOV.WALES)", url: "https://www.gov.wales/landlords-housing-law-has-changed-renting-homes" },
  walesFees: { title: "Letting fees: guidance for tenants (GOV.WALES)", url: "https://www.gov.wales/letting-fees-guidance-tenants" },
  scotTaking: { title: "Taking a deposit as a private landlord (mygov.scot)", url: "https://www.mygov.scot/landlord-deposit" },
  scotProtect: { title: "When you must protect a tenancy deposit (mygov.scot)", url: "https://www.mygov.scot/landlord-deposit/protection" },
  scotReturn: { title: "Returning a deposit at the end of a tenancy (mygov.scot)", url: "https://www.mygov.scot/landlord-deposit/return" },
  niLandlords: { title: "Tenancy Deposit Scheme: information for landlords (nidirect)", url: "https://www.nidirect.gov.uk/articles/tenancy-deposit-scheme-information-landlords" },
  niTenants: { title: "Tenancy Deposit Scheme: information for tenants (nidirect)", url: "https://www.nidirect.gov.uk/articles/tenancy-deposit-scheme-information-tenants" },
  niDisputes: { title: "Sorting out disputes (nidirect)", url: "https://www.nidirect.gov.uk/articles/sorting-out-disputes" },
} satisfies Record<string, { title: string; url: string }>;

/** The approved schemes. `types`: custodial (the scheme holds the money, free) and insured (you hold it and pay a fee). */
export const SCHEMES = {
  dps: { name: "Deposit Protection Service", short: "DPS", nation: "england", alsoIn: ["wales"], types: ["custodial", "insured"], source: "govukLandlords" },
  mydeposits: { name: "mydeposits", short: "mydeposits", nation: "england", alsoIn: ["wales"], types: ["custodial", "insured"], source: "govukLandlords",
    note: "GOV.UK lists it as also holding the deposits that were held by Capita." },
  tds: { name: "Tenancy Deposit Scheme", short: "TDS", nation: "england", alsoIn: ["wales"], types: ["custodial", "insured"], source: "govukLandlords" },
  "lps-scotland": { name: "Letting Protection Service Scotland", short: "LPS Scotland", nation: "scotland", types: ["custodial"], source: "scotProtect" },
  "mydeposits-scotland": { name: "mydeposits Scotland", short: "mydeposits Scotland", nation: "scotland", types: ["custodial"], source: "scotProtect" },
  "safedeposits-scotland": { name: "SafeDeposits Scotland", short: "SafeDeposits Scotland", nation: "scotland", types: ["custodial"], source: "scotProtect" },
  "tds-ni": { name: "Tenancy Deposit Scheme Northern Ireland", short: "TDS NI", nation: "ni", types: ["custodial", "insured"], source: "niLandlords" },
  "mydeposits-ni": { name: "My Deposits Northern Ireland", short: "mydeposits NI", nation: "ni", types: ["custodial", "insured"], source: "niLandlords" },
} satisfies Record<string, Scheme>;

/**
 * protect / inform: how long you have, `from` what, in `unit` days ("calendar" or "working").
 * cap: the most you can take as a security deposit; null when the official page lists none.
 * returnRule: what the official page says about paying it back.
 */
export const NATIONS: Record<NationKey, Nation> = {
  england: {
    name: "England",
    tenant: "tenant",
    tenancy: "assured periodic tenancy",
    law: "Housing Act 2004 (deposit protection), Tenant Fees Act 2019 (cap) and Renters' Rights Act 2025 (assured periodic tenancies from 1 May 2026)",
    protect: { days: 30, unit: "calendar", from: "receiving the deposit", source: "govukLandlords" },
    inform: { days: 30, unit: "calendar", from: "receiving the deposit", source: "govukLandlords" },
    schemes: ["dps", "mydeposits", "tds"],
    cap: { text: "5 weeks' rent if the rent for the year is under £50,000, 6 weeks' rent if it is £50,000 or more", weeks: 5, weeksHighRent: 6, highRentPerYear: 50000, source: "govukApt" },
    holding: { text: "Up to one week's rent, to reserve the property while you do checks. It does not need protecting until it becomes the deposit.", source: "govukApt" },
    rentInAdvance: { text: "Only after the tenancy agreement is signed and before it starts, and usually no more than one month (or 28 days) of rent.", source: "govukApt" },
    returnRule: { text: "Return the deposit within 10 days of you and the tenant agreeing how much they get back. While you disagree it stays protected in the scheme.", days: 10, source: "govukLandlords" },
    dispute: { text: "Each scheme has a free dispute service. Both sides give evidence and the decision is final. GOV.UK says both of you have to agree to use it, and that there may be a time limit for raising a dispute.", source: "govukTenants" },
    penalty: { text: "The tenant can go to the county court at any time during the tenancy. The court can order you to repay the deposit or pay it into a custodial scheme within 14 days, and to pay the tenant up to 3 times the deposit. It may also decide the tenant does not have to leave when the tenancy ends, and you must have followed the deposit rules before you can end the tenancy.", times: 3, source: "govukLandlords" },
    info: [
      "the address of the rented property",
      "how much deposit was paid",
      "how the deposit is protected",
      "the name and contact details of the scheme and its dispute service",
      "your (or your letting agent's) name and contact details",
      "the name and contact details of anyone else who paid the deposit",
      "why you would keep some or all of the deposit",
      "how to apply to get the deposit back at the end of the tenancy",
      "what to do if they cannot reach you at the end of the tenancy",
      "what to do if there is a dispute over the amount returned",
    ],
    infoSource: "govukLandlords",
    regulator: "county court",
  },
  wales: {
    name: "Wales",
    tenant: "contract-holder",
    tenancy: "occupation contract",
    law: "Renting Homes (Wales) Act 2016 (occupation contracts since 1 December 2022), Housing Act 2004 deposit protection and Renting Homes (Fees etc.) (Wales) Act 2019",
    protect: { days: 30, unit: "calendar", from: "receiving the deposit", source: "govukLandlords" },
    inform: { days: 30, unit: "calendar", from: "receiving the deposit", source: "govukLandlords" },
    schemes: ["dps", "mydeposits", "tds"],
    cap: null,
    capNote: { text: "The Welsh Government's letting fees page lists security deposits as allowed and gives no cap on the amount. Check this with a solicitor before relying on it.", source: "walesFees" },
    holding: { text: "Refundable, and no more than one week's rent.", source: "walesFees" },
    returnRule: { text: "Return the deposit within 10 days of you and the contract-holder agreeing how much they get back. The same scheme arrangements apply as before the Renting Homes Act.", days: 10, source: "walesFaq" },
    dispute: { text: "Each scheme has a free dispute service. Both sides give evidence and the decision is final.", source: "govukLandlords" },
    penalty: { text: "The contract-holder can go to court, which can order repayment and up to 3 times the deposit. You also cannot give a no-fault (section 173) landlord's notice unless you have complied with the deposit protection rules (and Rent Smart Wales registration and licensing).", times: 3, source: "walesLaw" },
    info: null,
    infoNote: "The same scheme arrangements as England apply, so give the same written details within 30 days.",
    infoSource: "walesFaq",
    regulator: "county court",
  },
  scotland: {
    name: "Scotland",
    tenant: "tenant",
    tenancy: "private residential tenancy",
    law: "Tenancy Deposit Schemes (Scotland) Regulations 2011 and Rent (Scotland) Act 1984",
    protect: { days: 30, unit: "working", from: "the tenancy starting", source: "scotProtect" },
    inform: { days: 30, unit: "calendar", from: "the tenancy starting", source: "scotProtect",
      note: "mygov.scot says 30 days for the written details and 30 working days for the protection. Send both together to be safe." },
    schemes: ["lps-scotland", "mydeposits-scotland", "safedeposits-scotland"],
    cap: { text: "2 months' rent", months: 2, source: "scotTaking" },
    holding: { text: "A non-refundable holding deposit is an illegal fee in Scotland, as are key money, credit check and administration fees.", source: "scotTaking" },
    returnRule: { text: "When the tenant moves out, tell the scheme the tenancy has ended and how much should go back. If you ask for deductions the scheme asks the tenant, who has 30 working days to agree or not. If the tenant does not reply, you get your share and theirs stays in the scheme. If you never contact the scheme, the tenant can ask for it and the scheme returns it in full within 30 days unless you ask for deductions.", workingDaysForTenant: 30, source: "scotReturn" },
    dispute: { text: "All three schemes offer a free dispute service. An independent adjudicator looks at both sides' evidence. If you cannot prove why you want a deduction, the tenant gets the full deposit back.", source: "scotReturn" },
    penalty: { text: "The tenant can go to the First-tier Tribunal for Scotland (Housing and Property Chamber) during the tenancy or up to 3 months after it ends. It can order you to protect or return the deposit and pay up to 3 times the deposit.", times: 3, source: "scotProtect" },
    info: [
      "the address of the rented property",
      "how much deposit they paid and when you got it",
      "the date you paid it into a scheme",
      "the scheme's name and contact details",
      "that you are registered as a landlord, or have applied to register",
      "when you would want to keep some or all of the deposit at the end of the tenancy",
    ],
    infoSource: "scotProtect",
    exemptions: [
      "you return the full deposit within 30 working days of the start of the tenancy",
      "you live in the property",
      "you rent to a family member (not including cousins)",
      "you rent to a religious organisation",
      "supported accommodation, agricultural or crofting tenancies, control orders and holiday lets",
    ],
    regulator: "First-tier Tribunal for Scotland (Housing and Property Chamber)",
  },
  ni: {
    name: "Northern Ireland",
    tenant: "tenant",
    tenancy: "private tenancy",
    law: "Tenancy Deposit Schemes Regulations (Northern Ireland) 2012 and Private Tenancies Act (Northern Ireland) 2022",
    protect: { days: 28, unit: "calendar", from: "receiving the deposit", source: "niLandlords" },
    inform: { days: 35, unit: "calendar", from: "receiving the deposit", source: "niLandlords" },
    schemes: ["tds-ni", "mydeposits-ni"],
    cap: { text: "one month's rent", months: 1, source: "niTenants" },
    holding: { text: "A holding deposit is lost if the tenant pulls out and should come back if you pull out. If it becomes the tenancy deposit it must be protected within 28 days.", source: "niTenants" },
    returnRule: { text: "After a dispute decision is final, the scheme must return the deposit within 5 working days. Agree deductions with the tenant first; the scheme will only refer a case to adjudication once you have both tried to settle it.", source: "niDisputes" },
    dispute: { text: "Free. The adjudicator decides within 20 working days of getting the case, and both sides hear within 5 working days. A review can be asked for within 10 working days, only for a mistake in law or evidence that was not considered. If you ask for adjudication the tenant must agree; if the tenant asks, it goes ahead even if you do not agree.", source: "niDisputes" },
    penalty: { text: "The local council's environmental health office can act if you miss the 28-day or 35-day limit. It can fine you 3 times the deposit, and on conviction a court can fine you up to £20,000. Landlords living outside Northern Ireland must still follow the law and give the scheme a Northern Ireland contact address.", times: 3, maxFine: 20000, source: "niTenants" },
    info: [
      "the deposit amount protected in an approved scheme",
      "the full tenancy address",
      "your and any agent's name, address and contact details",
      "the scheme's name and contact details, including how the tenant can tell it about a disagreement over the return of the deposit",
      "the reasons why part or all of the deposit might be kept at the end of the tenancy",
      "what happens when the tenant cannot be contacted at the end of the tenancy",
    ],
    infoSource: "niLandlords",
    regulator: "local council (environmental health)",
  },
};

export const NATION_ORDER: NationKey[] = ["england", "wales", "scotland", "ni"];

/** "30 days" or "30 working days". */
export function period(p: Period) {
  return `${p.days} ${p.unit === "working" ? "working days" : "days"}`;
}

const DAY = 86400000;
const parse = (s: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s ?? ""));
  if (!m) return null;
  const t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
  return new Date(t).toISOString().slice(0, 10) === s ? t : null;
};
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

/**
 * Last day to act: `days` after `start` (a YYYY-MM-DD date). Working days skip Saturdays and Sundays;
 * bank holidays are not skipped, so the date shown can be a day or two early, never late.
 */
export function addDays(start: string, days: number, unit: "calendar" | "working" = "calendar") {
  const first = parse(start);
  if (first === null || !Number.isInteger(days) || days < 0) return null;
  let t = first;
  if (unit !== "working") return iso(t + days * DAY);
  let left = days;
  while (left > 0) {
    t += DAY;
    const wd = new Date(t).getUTCDay();
    if (wd !== 0 && wd !== 6) left--;
  }
  return iso(t);
}

/** Protection and paperwork deadlines for one nation from the date the deposit came in (or the tenancy started, in Scotland). */
export function deadlines(nationKey: string, start: string) {
  const n = NATIONS[nationKey as NationKey];
  if (!n || parse(start) === null) return null;
  return {
    nation: n.name,
    protectBy: addDays(start, n.protect.days, n.protect.unit),
    protectRule: `${period(n.protect)} from ${n.protect.from}`,
    informBy: addDays(start, n.inform.days, n.inform.unit),
    informRule: `${period(n.inform)} from ${n.inform.from}`,
    note: n.protect.unit === "working" ? "Weekends are skipped; bank holidays are not, so the real last day may be a little later. Don't leave it to the last day." : null,
  };
}

/** Most deposit allowed, in pounds, for a weekly-equivalent rent. Null where no cap is listed. */
export function maxDeposit(nationKey: NationKey, monthlyRent: number) {
  const n = NATIONS[nationKey];
  if (!n?.cap || !(monthlyRent > 0)) return null;
  if (n.cap.months) return Math.floor(monthlyRent * n.cap.months * 100) / 100;
  // England: weekly rent is annual rent / 52, the usual way agents work out a week's rent.
  const year = monthlyRent * 12;
  const weeks = year >= (n.cap.highRentPerYear ?? Infinity) ? n.cap.weeksHighRent : n.cap.weeks;
  if (!weeks) return null;
  return Math.floor((year / 52) * weeks * 100) / 100;
}

/**
 * Default lifespans in years, as used by the Deposit Deduction Checker. Not law: adjudicators judge each item,
 * and a landlord should use their own figures where they know better.
 */
export const USEFUL_LIFE = { carpet: 8, paint: 5, "vinyl floor": 10, curtains: 5, blinds: 5, appliance: 8 } as const;

/** Tenant's share of a replacement in pence: the cost times the life that was left, rounded down. */
export function proratedShare(costPence: number, ageYears: number, lifeYears: number) {
  const left = Math.max(0, lifeYears - ageYears) / lifeYears;
  return Math.floor(costPence * left);
}
