/**
 * The free MTD deadline calendar: every quarterly update deadline, the tax
 * return deadline and the start dates, built from the dates in `deadlines.ts`
 * so they live in one place. Used by the calendar page and by the .ics file.
 */
import { siteConfig } from "@/config/site";
import { calendarChecked, calendarTaxYears, mtdStartDates } from "@/lib/deadlines";

export const calendarPagePath = "/mtd-deadline-calendar";
export const calendarFilePath = "/mtd-deadlines.ics";
export const calendarFileName = "mtdbadger-mtd-deadlines.ics";
export const calendarName = "MTD deadlines (MTDbadger)";

/** Days before each deadline that the calendar reminder goes off. */
export const reminderDays = 7;

export type CalendarEvent = {
  /** Stable id, so re-importing or a subscription updates rather than duplicates. */
  id: string;
  /** "YYYY-MM-DD", an all-day event. */
  date: string;
  kind: "update" | "return" | "start";
  title: string;
  /** One or two plain sentences: what is due and who it is for. */
  detail: string;
  /** Tax year label, such as "2027 to 2028", where the event belongs to one. */
  taxYear?: string;
  /** For quarterly updates, the period it covers, such as "6 April 2027 to 5 July 2027". */
  period?: string;
};

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function longDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}

function iso(y: number, m: number, d: number) {
  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

/** "people who started on 6 April 2026 or 6 April 2027", from the start dates. */
function whoIsIn(taxYearStart: number) {
  const joined = mtdStartDates.filter((s) => Number(s.date.slice(0, 4)) <= taxYearStart);
  const first = joined[0];
  const latest = joined.at(-1)!;
  if (joined.length === 1) {
    return `Due if you use MTD for Income Tax from ${longDate(first.date)} (qualifying income over ${first.threshold}).`;
  }
  return `Due if you use MTD for Income Tax in this tax year. That includes everyone with qualifying income over ${latest.threshold} from ${longDate(latest.date)}.`;
}

export function calendarEvents(): CalendarEvent[] {
  const events: CalendarEvent[] = [];
  for (const y of calendarTaxYears) {
    const taxYear = `${y} to ${y + 1}`;
    const who = whoIsIn(y);
    const noPoints =
      y === 2026 ? " GOV.UK says HMRC will not apply penalty points for late quarterly updates in the 2026 to 2027 tax year." : "";
    const updates = [
      { n: 1, end: `5 July ${y}`, due: iso(y, 8, 7) },
      { n: 2, end: `5 October ${y}`, due: iso(y, 11, 7) },
      { n: 3, end: `5 January ${y + 1}`, due: iso(y + 1, 2, 7) },
      { n: 4, end: `5 April ${y + 1}`, due: iso(y + 1, 5, 7) },
    ];
    for (const u of updates) {
      events.push({
        id: `mtd-update-${y}-q${u.n}`,
        date: u.due,
        kind: "update",
        title: `MTD quarterly update ${u.n} due (${taxYear})`,
        period: `6 April ${y} to ${u.end}`,
        detail: `Send your quarterly update for 6 April ${y} to ${u.end} by the end of ${longDate(u.due)}. ${who}${noPoints}`,
        taxYear,
      });
    }
    const returnDue = iso(y + 2, 1, 31);
    events.push({
      id: `mtd-return-${y}`,
      date: returnDue,
      kind: "return",
      title: `Tax return for ${taxYear} due (MTD)`,
      detail: `Submit your tax return for 6 April ${y} to 5 April ${y + 1} by ${longDate(returnDue)}. With MTD for Income Tax you send it through your software. ${who}`,
      taxYear,
    });
  }
  for (const start of mtdStartDates) {
    events.push({
      id: `mtd-start-${start.date}`,
      date: start.date,
      kind: "start",
      title: `MTD for Income Tax starts for income over ${start.threshold}`,
      detail: `From ${longDate(start.date)}, sole traders and landlords with qualifying income over ${start.threshold} keep digital records and send quarterly updates. Check your own date with the free start-date checker.`,
    });
  }
  return events.sort((a, b) => a.date.localeCompare(b.date) || a.kind.localeCompare(b.kind));
}

// ------------------------------------------------------------- .ics output

/** Escape text for an iCalendar TEXT value (RFC 5545, 3.3.11). */
function escapeText(text: string) {
  return text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

/** Fold a content line at 75 octets (RFC 5545, 3.1), without splitting a character. */
function fold(line: string) {
  const encoder = new TextEncoder();
  const parts: string[] = [];
  let current = "";
  let size = 0;
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    const limit = parts.length === 0 ? 75 : 74;
    if (size + bytes > limit) {
      parts.push(current);
      current = "";
      size = 0;
    }
    current += char;
    size += bytes;
  }
  parts.push(current);
  return parts.join("\r\n ");
}

function nextDay(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10);
}

export function calendarIcs(): string {
  const pageUrl = `${siteConfig.url}${calendarPagePath}`;
  const checkerUrl = `${siteConfig.url}/deadline-checker`;
  const stamp = `${calendarChecked.replace(/-/g, "")}T000000Z`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//MTDbadger//MTD deadline calendar//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeText(calendarName)}`,
    `X-WR-CALDESC:${escapeText(`Making Tax Digital for Income Tax deadlines, by MTDbadger (${pageUrl}). Dates checked on GOV.UK on ${longDate(calendarChecked)}. General information, not tax advice.`)}`,
    "X-WR-TIMEZONE:Europe/London",
    "REFRESH-INTERVAL;VALUE=DURATION:P1W",
    "X-PUBLISHED-TTL:P1W",
  ];
  for (const event of calendarEvents()) {
    const description = [
      event.detail,
      "",
      `Check your start date: ${checkerUrl}`,
      `Calendar by MTDbadger, ${pageUrl}`,
      `Dates checked on GOV.UK on ${longDate(calendarChecked)}. General information, not tax advice.`,
    ].join("\n");
    lines.push(
      "BEGIN:VEVENT",
      `UID:${event.id}@mtdbadger.co.uk`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${event.date.replace(/-/g, "")}`,
      `DTEND;VALUE=DATE:${nextDay(event.date).replace(/-/g, "")}`,
      `SUMMARY:${escapeText(event.title)}`,
      `DESCRIPTION:${escapeText(description)}`,
      `URL:${pageUrl}`,
      "TRANSP:TRANSPARENT",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escapeText(`${event.title}, in ${reminderDays} days`)}`,
      `TRIGGER:-P${reminderDays}D`,
      "END:VALARM",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}

/** Subscribe links: the calendar app keeps the dates up to date by itself. */
export function calendarSubscribeLinks() {
  const host = siteConfig.url.replace(/^https?:\/\//, "");
  const webcal = `webcal://${host}${calendarFilePath}`;
  return {
    webcal,
    google: `https://calendar.google.com/calendar/render?cid=${encodeURIComponent(webcal)}`,
  };
}
