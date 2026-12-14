import { longDate, type PageDates } from "@/data/page-dates";
import { cn } from "@/lib/utils";

/** "Published 26 November 2026 · Updated 9 December 2026" under a page heading. */
export function PageDatesLine({ dates, className }: { dates: PageDates; className?: string }) {
  return (
    <p className={cn("text-sm text-muted-foreground", className)}>
      Published <time dateTime={dates.published}>{longDate(dates.published)}</time>
      {dates.updated !== dates.published ? (
        <>
          {" · "}Updated <time dateTime={dates.updated}>{longDate(dates.updated)}</time>
        </>
      ) : null}
    </p>
  );
}
