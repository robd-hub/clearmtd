export type IncomeBand = "over50" | "30to50" | "20to30" | "under20";
export type PersonType = "sole" | "landlord" | "both";

/**
 * Band labels use GOV.UK's wording ("more than", "or less") so the edges are
 * clear: exactly £30,000 is in the £20,000 band, exactly £20,000 is exempt.
 * `detail` is a second, smaller line on the button.
 */
export const incomeBands: { id: IncomeBand; label: string; detail?: string }[] = [
  { id: "over50", label: "More than £50,000" },
  { id: "30to50", label: "More than £30,000", detail: "up to £50,000" },
  { id: "20to30", label: "More than £20,000", detail: "up to £30,000" },
  { id: "under20", label: "£20,000 or less" },
];

export const personTypes: { id: PersonType; label: string }[] = [
  { id: "sole", label: "Sole trader" },
  { id: "landlord", label: "Landlord" },
  { id: "both", label: "Both" },
];

/**
 * Standard update periods as GOV.UK lists them on "Send quarterly updates"
 * (checked 9 December 2026). Each update covers from 6 April to the end of
 * the period.
 */
export const quarterlyDeadlines = [
  { period: "6 April to 5 July", due: "7 August" },
  { period: "6 April to 5 October", due: "7 November" },
  { period: "6 April to 5 January", due: "7 February" },
  { period: "6 April to 5 April", due: "7 May" },
];

/**
 * Quarterly update due months (1-12), with the period each update covers,
 * from 6 April as GOV.UK lists them. Used for the countdown.
 */
const quarterDue: { month: number; period: (year: number) => string }[] = [
  { month: 8, period: (y) => `6 April to 5 July ${y}` },
  { month: 11, period: (y) => `6 April to 5 October ${y}` },
  { month: 2, period: (y) => `6 April ${y - 1} to 5 January ${y}` },
  { month: 5, period: (y) => `6 April ${y - 1} to 5 April ${y}` },
];

/** First standard-quarter due date for each band that has not started yet. */
export const firstUpdateDue: Partial<Record<IncomeBand, string>> = {
  "30to50": "2027-08-07",
  "20to30": "2028-08-07",
};

export type Countdown = {
  /** "first" before the person joins, "next" once they are in. */
  kind: "first" | "next";
  days: number;
  /** For example "7 August 2027". */
  dueLabel: string;
  /** The due date as "YYYY-MM-DD". */
  dueDate: string;
  /** The quarter the update covers. */
  period: string;
};

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function dayNumber(year: number, month: number, day: number) {
  return Math.round(Date.UTC(year, month - 1, day) / 86_400_000);
}

function periodFor(year: number, month: number) {
  return quarterDue.find((q) => q.month === month)!.period(year);
}

/**
 * Days from `today` (a "YYYY-MM-DD" date in the visitor's own calendar) to the
 * first quarterly update for this band, or to the next one if they are
 * already in. Null when no start date has been set.
 */
export function countdownFor(band: IncomeBand, today: string): Countdown | null {
  if (band === "under20") return null;
  const [ty, tm, td] = today.split("-").map(Number);
  const now = dayNumber(ty, tm, td);

  const first = firstUpdateDue[band];
  if (first) {
    const [y, m, d] = first.split("-").map(Number);
    const days = dayNumber(y, m, d) - now;
    if (days >= 0) {
      return { kind: "first", days, dueLabel: `${d} ${monthNames[m - 1]} ${y}`, dueDate: first, period: periodFor(y, m) };
    }
  }

  // Already in: the next 7th of February, May, August or November.
  for (let year = ty; year <= ty + 1; year += 1) {
    for (const month of [2, 5, 8, 11]) {
      const days = dayNumber(year, month, 7) - now;
      if (days >= 0) {
        return {
          kind: "next",
          days,
          dueLabel: `7 ${monthNames[month - 1]} ${year}`,
          dueDate: `${year}-${String(month).padStart(2, "0")}-07`,
          period: periodFor(year, month),
        };
      }
    }
  }
  return null;
}

/**
 * MTD for Income Tax start dates and the qualifying income they apply to, as
 * GOV.UK lists them on "Find out if and when you need to use Making Tax
 * Digital for Income Tax" (checked 16 December 2026). Add a row here when HMRC
 * announces the next stage; the home page countdown moves on by itself.
 */
export const mtdStartDates: { date: string; threshold: string }[] = [
  { date: "2026-04-06", threshold: "£50,000" },
  { date: "2027-04-06", threshold: "£30,000" },
  { date: "2028-04-06", threshold: "£20,000" },
];

/**
 * The tax years in the free deadline calendar (/mtd-deadline-calendar), by
 * the year each one starts. Dates follow GOV.UK's standard update periods
 * above and "Submit your tax return" (by 31 January after the tax year), both
 * checked on `calendarChecked`. Add a year here to extend the calendar.
 */
export const calendarTaxYears = [2026, 2027, 2028];
export const calendarChecked = "2026-12-18";
export const calendarSources = [
  {
    label: "GOV.UK: Send quarterly updates (updated 18 November 2026)",
    url: "https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/send-quarterly-updates",
  },
  {
    label: "GOV.UK: Submit your tax return (updated 18 November 2026)",
    url: "https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/submit-your-tax-return",
  },
  {
    label: "GOV.UK: Find out if and when you need to use Making Tax Digital for Income Tax",
    url: "https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax",
  },
];

export type MtdCountdown = {
  /** The next start date, or null once every announced date has passed. */
  start: { days: number; dateLabel: string; threshold: string } | null;
  /** The next quarterly update for people already in MTD. */
  update: Countdown | null;
};

/**
 * The next MTD start date and the next quarterly update, counted from `today`
 * ("YYYY-MM-DD" in the visitor's own calendar). Rolls over on its own: the day
 * after a start date, it counts to the next one.
 */
export function nextMtdCountdown(today: string): MtdCountdown {
  const [ty, tm, td] = today.split("-").map(Number);
  const now = dayNumber(ty, tm, td);
  let start: MtdCountdown["start"] = null;
  for (const item of mtdStartDates) {
    const [y, m, d] = item.date.split("-").map(Number);
    const days = dayNumber(y, m, d) - now;
    if (days >= 0) {
      start = { days, dateLabel: `${d} ${monthNames[m - 1]} ${y}`, threshold: item.threshold };
      break;
    }
  }
  // The over £50,000 band has no first-update date left, so this is the next
  // standard quarterly deadline for everyone already in.
  return { start, update: countdownFor("over50", today) };
}

/**
 * The moment a "YYYY-MM-DD" deadline ends: midnight at the end of that day, UK
 * time. British Summer Time (UTC+1) runs from the last Sunday in March to the
 * last Sunday in October, so May and August deadlines are an hour earlier in
 * UTC than February and November ones.
 */
export function ukEndOfDay(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  const lastSunday = (month: number) => {
    const last = new Date(Date.UTC(y, month, 0));
    return last.getUTCDate() - last.getUTCDay();
  };
  const bstStart = Date.UTC(y, 2, lastSunday(3), 1);
  const bstEnd = Date.UTC(y, 9, lastSunday(10), 1);
  const end = Date.UTC(y, m - 1, d + 1);
  return end - (end > bstStart && end <= bstEnd ? 3_600_000 : 0);
}

/** Today's date in the UK, as "YYYY-MM-DD", for a moment in time. */
export function ukDate(ms: number): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(ms);
}

/** What the badger says before anyone has used the checker. */
export const badgerIdleLine = "Let’s dig into your deadline.";

export type DeadlineResult = {
  status: string;
  /** The mascot's mood and its short line for this result. */
  mood: "focused" | "happy" | "cheering";
  badgerLine: string;
  when: string;
  test: string;
  steps: string[];
  softwareHref: string;
  softwareLabel: string;
  guideHref?: string;
  guideLabel?: string;
};

const softwareByPerson: Record<PersonType, { href: string; label: string }> = {
  sole: {
    href: "/best-mtd-software-for-sole-traders",
    label: "Best MTD software for sole traders",
  },
  landlord: {
    href: "/best-mtd-software-for-landlords",
    label: "Best MTD software for landlords",
  },
  both: {
    href: "/best-mtd-software-for-landlord-and-sole-trader",
    label: "Best MTD software for mixed income",
  },
};

/** Checked on GOV.UK on 2 December 2026. Shown to landlords and mixed income. */
const cgtStep =
  "Selling a rental property is separate from MTD. If there is Capital Gains Tax to pay on a UK residential property, GOV.UK says you report and pay it within 60 days of completion, in HMRC’s Capital Gains Tax on UK property account.";

export function deadlineResult(band: IncomeBand, person: PersonType): DeadlineResult {
  const result = baseResult(band, person);
  return person === "sole" ? result : { ...result, steps: [...result.steps, cgtStep] };
}

function baseResult(band: IncomeBand, person: PersonType): DeadlineResult {
  const software = softwareByPerson[person];
  const who =
    person === "sole"
      ? "sole trader"
      : person === "landlord"
        ? "landlord"
        : "sole trader and landlord";
  const records =
    person === "sole"
      ? "your self-employment income and expenses"
      : person === "landlord"
        ? "your rent and property expenses"
        : "your self-employment and property income and expenses";
  const income =
    person === "sole"
      ? "your gross self-employment income"
      : person === "landlord"
        ? "your gross rent"
        : "your gross self-employment and property income added together";

  if (band === "over50") {
    return {
      status: "April 2026",
      mood: "focused",
      badgerLine: "You’re already in. Let’s keep your next update on track.",
      when: "You should already be using MTD for Income Tax. It started on 6 April 2026 for this band.",
      test: "HMRC uses qualifying income on the 2024 to 2025 tax return. More than £50,000 means you started on 6 April 2026.",
      steps: [
        `Sign up for Making Tax Digital for Income Tax if you have not already. You need to be registered for Self Assessment and to have sent a return in the last two years.`,
        `Use software that covers you as a ${who}. Quarterly updates are summaries of income and expenses, not the tax bill.`,
        "As of December 2026, the next quarterly update for people already in MTD is due 7 February 2027, for 6 April 2026 to 5 January 2027. The one after that, for 6 April 2026 to 5 April 2027, is due 7 May 2027.",
        "The final declaration for the 2026 to 2027 tax year is due by 31 January 2028. Pick a tool that files it, or plan a second recognised product for that submission.",
      ],
      ...software,
      softwareHref: software.href,
      softwareLabel: software.label,
    };
  }

  if (band === "30to50") {
    return {
      status: "April 2027",
      mood: "focused",
      badgerLine: "You’re in from April 2027. Plenty of time to dig in.",
      when: "Your start date is 6 April 2027, if this band matches the 2025 to 2026 return.",
      test: "HMRC looks at qualifying income on the 2025 to 2026 tax return. More than £30,000, and not already over the £50,000 test, means you start on 6 April 2027.",
      steps: [
        "You still file a normal Self Assessment return for the year before you join. Do not wait for a letter, as HMRC asks you to check the threshold yourself.",
        `Choose software before April 2027 that can keep digital records for you as a ${who}, and decide now whether it must also file the final declaration.`,
        `From 6 April 2027, keep digital records of ${records}. The first quarterly update (6 April to 5 July 2027) is due by 7 August 2027.`,
        "Other income (wages, dividends, pensions and partnership profit) does not count towards the threshold, but it still goes on the year-end return.",
      ],
      ...software,
      softwareHref: software.href,
      softwareLabel: software.label,
      guideHref: "/guides/mtd-30000-threshold-april-2027",
      guideLabel: "£30,000 threshold guide",
    };
  }

  if (band === "20to30") {
    return {
      status: "April 2028",
      mood: "happy",
      badgerLine: "You’re in from April 2028. Lots of time to get your records tidy.",
      when: "Your start date is 6 April 2028, if this band matches the 2026 to 2027 return.",
      test: "HMRC looks at qualifying income on the 2026 to 2027 tax return. More than £20,000, and not already over an earlier threshold, means you start on 6 April 2028.",
      steps: [
        person === "both"
          ? "You are not in MTD for Income Tax yet. Use the time to separate rental and trading records so the first quarterly update is not a reconstruction."
          : `You are not in MTD for Income Tax yet. Use the time to keep ${records} in one place, apart from personal spending, so the first quarterly update is not a reconstruction.`,
        `Shortlist software for a ${who}. If you use a spreadsheet, you still need bridging software to send figures to HMRC.`,
        "The first quarterly update (6 April to 5 July 2028) is due by 7 August 2028.",
        "If a later return goes over a threshold that already applies, the start date can move earlier. Check each return, not just this estimate.",
      ],
      ...software,
      softwareHref: software.href,
      softwareLabel: software.label,
      guideHref: "/guides/mtd-20000-threshold-april-2028",
      guideLabel: "£20,000 threshold guide",
    };
  }

  return {
    status: "Not yet required",
    mood: "cheering",
    badgerLine: "Nothing to send yet. Check again with each return.",
    when: "HMRC has not set a start date for qualifying income of £20,000 or less.",
    test: "The lowest threshold announced so far is more than £20,000 of gross self-employment and property income. At £20,000 or below, MTD for Income Tax is not yet required.",
    steps: [
      "You’re automatically exempt while qualifying income is £20,000 or less. GOV.UK lists this as an automatic exemption, so you do not need to apply. Check again when you file each return.",
      "Partnerships are due to join later. HMRC has not dated that stage.",
      "You can still keep digital records and use the software below. There is no requirement to wait until a mandate.",
      `If ${income} may go over £20,000, read the April 2028 guide so the start date does not surprise you.`,
    ],
    ...software,
    softwareHref: software.href,
    softwareLabel: software.label,
    guideHref: "/guides/mtd-20000-threshold-april-2028",
    guideLabel: "What happens at £20,000",
  };
}
