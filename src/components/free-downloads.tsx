import { CalendarDays, FileSpreadsheet } from "lucide-react";
import Link from "next/link";
import { landlordSpreadsheetFile, landlordSpreadsheetPath } from "@/data/sa105-boxes";
import { calendarEvents, calendarFileName, calendarFilePath, calendarPagePath, reminderDays } from "@/lib/calendar";
import { cn } from "@/lib/utils";

type Item = "calendar" | "spreadsheet";

const lastYear = calendarEvents().at(-1)!.date.slice(0, 4);

const button =
  "inline-flex h-11 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90";
const more = "text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary";

/**
 * Free downloads box: the MTD deadline calendar and the landlord spreadsheet.
 * `placement` says where it sits, for the download count in analytics.
 */
export function FreeDownloads({
  items = ["calendar", "spreadsheet"],
  placement,
  heading = "Free downloads",
  className,
}: {
  items?: Item[];
  placement: string;
  heading?: string;
  className?: string;
}) {
  return (
    <section className={cn("rounded-2xl border border-border bg-card p-5 sm:p-6", className)} aria-label={heading}>
      <h2 className="font-heading text-2xl tracking-tight text-foreground">{heading}</h2>
      <div className={cn("mt-4 grid gap-4", items.length > 1 && "md:grid-cols-2")}>
        {items.includes("calendar") ? (
          <div className="flex flex-col rounded-xl bg-muted/50 p-4">
            <p className="flex items-start gap-2 font-medium text-foreground">
              <CalendarDays aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
              MTD deadline calendar
            </p>
            <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
              Every quarterly update and tax return date to {lastYear} in your phone’s calendar, with a reminder {reminderDays} days before each one.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href={calendarFilePath}
                download={calendarFileName}
                className={button}
                data-download="calendar"
                data-placement={placement}
              >
                Add the dates to my calendar
              </a>
              <Link href={calendarPagePath} className={more}>
                See the dates
              </Link>
            </div>
          </div>
        ) : null}
        {items.includes("spreadsheet") ? (
          <div className="flex flex-col rounded-xl bg-muted/50 p-4">
            <p className="flex items-start gap-2 font-medium text-foreground">
              <FileSpreadsheet aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
              Landlord income and expenses spreadsheet
            </p>
            <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
              Record rent and bills by property under HMRC’s categories. It adds up your quarterly totals and the SA105 tax return boxes.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href={landlordSpreadsheetFile}
                download
                className={button}
                data-download="landlord-spreadsheet"
                data-placement={placement}
              >
                Download the spreadsheet (.xlsx)
              </a>
              <Link href={landlordSpreadsheetPath} className={more}>
                How it works
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
