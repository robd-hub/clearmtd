"use client";

import { useSyncExternalStore } from "react";
import { nextMtdCountdown } from "@/lib/deadlines";
import { cn } from "@/lib/utils";

function noop() {
  return () => {};
}

/** Today's date in the visitor's own calendar, as "YYYY-MM-DD". */
function today() {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function dayCount(days: number) {
  return `${days.toLocaleString("en-GB")} ${days === 1 ? "day" : "days"}`;
}

/**
 * Home page countdown to the next quarterly update deadline, with the next MTD
 * start date underneath. Worked out in the browser from the visitor's own
 * date, so the static page never shows a stale number. Before that, an
 * invisible copy holds the space so the page does not jump.
 */
export function MtdCountdown({ className }: { className?: string }) {
  const date = useSyncExternalStore(noop, today, () => null);
  const countdown = date ? nextMtdCountdown(date) : null;
  if (countdown && !countdown.update) return null;
  const update = countdown?.update;
  const start = countdown?.start;

  const startLine = start
    ? start.days === 0
      ? `MTD starts today for income over ${start.threshold}.`
      : `MTD starts for income over ${start.threshold} on ${start.dateLabel}, in ${dayCount(start.days)}.`
    : null;

  return (
    <div
      className={cn(
        "w-fit max-w-full rounded-xl border border-primary/20 bg-good-soft px-4 py-3",
        className,
      )}
    >
      {update ? (
        <div className="countdown-in">
          <p className="text-xs font-semibold tracking-wide text-primary uppercase">Next MTD deadline</p>
          <p className="mt-1 font-heading text-2xl leading-tight tracking-tight text-foreground sm:text-3xl">
            {update.days === 0 ? (
              <>The next quarterly update is due today</>
            ) : (
              <>
                <span className="text-primary">{dayCount(update.days)}</span> until the next quarterly update
              </>
            )}
          </p>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Due {update.dueLabel}, for {update.period}.
          </p>
          {startLine ? <p className="text-sm leading-6 text-muted-foreground">{startLine}</p> : null}
        </div>
      ) : (
        <div aria-hidden className="invisible">
          <p className="text-xs font-semibold tracking-wide uppercase">Next MTD deadline</p>
          <p className="mt-1 font-heading text-2xl leading-tight tracking-tight sm:text-3xl">
            00 days until the next quarterly update
          </p>
          <p className="mt-1 text-sm leading-6">Due 7 February 2027, for 6 April 2026 to 5 January 2027.</p>
          <p className="text-sm leading-6">MTD starts for income over £30,000 on 6 April 2027, in 000 days.</p>
        </div>
      )}
    </div>
  );
}
