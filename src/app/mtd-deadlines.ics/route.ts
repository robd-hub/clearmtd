/**
 * /mtd-deadlines.ics: the free MTD deadline calendar as an iCalendar file.
 * Built at build time from the dates in `src/lib/deadlines.ts`.
 */
import { calendarFileName, calendarIcs } from "@/lib/calendar";

export function GET() {
  return new Response(calendarIcs(), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `inline; filename="${calendarFileName}"`,
    },
  });
}
