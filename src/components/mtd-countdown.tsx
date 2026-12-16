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
 * Home page countdown to the next MTD start date, with the next quarterly
 * update underneath. Worked out in the browser from the visitor's own date, so
 * the static page never shows a stale number. Before that, an invisible copy
 * holds the space so the page does not jump.
 */
export function MtdCountdown({ className }: { className?: string }) {
  const date = useSyncExternalStore(noop, today, () => null);
  const countdown = date ? nextMtdCountdown(date) : null;
  const { start, update } = countdown ?? { start: null, update: null };
  if (countdown && !start && !update) return null;

  const updateLine = update
    ? update.days === 0
      ? `The next quarterly update is due today, ${update.dueLabel}.`
      : `Already in? The next quarterly update is due ${update.dueLabel}, in ${dayCount(update.days)}.`
    : null;

  return (
    <div
      className={cn(
        "w-fit max-w-full rounded-xl border border-primary/20 bg-good-soft px-4 py-3",
        className,
      )}
    >
      {countdown ? (
        <div className="countdown-in">
          <p className="text-xs font-semibold tracking-wide text-primary uppercase">Next MTD deadline</p>
          <p className="mt-1 font-heading text-2xl leading-tight tracking-tight text-foreground sm:text-3xl">
            {start ? (
              start.days === 0 ? (
                <>MTD starts today for income over {start.threshold}</>
              ) : (
                <>
                  <span className="text-primary">{dayCount(start.days)}</span> until MTD starts for income over{" "}
                  {start.threshold}
                </>
              )
            ) : update && update.days > 0 ? (
              <>
                <span className="text-primary">{dayCount(update.days)}</span> until the next quarterly update
              </>
            ) : (
              <>The next quarterly update is due today</>
            )}
          </p>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            {start ? (
              <>
                Starts {start.dateLabel}. {updateLine}
              </>
            ) : update ? (
              <>
                Due {update.dueLabel}, for {update.period}.
              </>
            ) : null}
          </p>
        </div>
      ) : (
        <div aria-hidden className="invisible">
          <p className="text-xs font-semibold tracking-wide uppercase">Next MTD deadline</p>
          <p className="mt-1 font-heading text-2xl leading-tight tracking-tight sm:text-3xl">
            000 days until MTD starts for income over £30,000
          </p>
          <p className="mt-1 text-sm leading-6">
            Starts 6 April 2027. Already in? The next quarterly update is due 7 February 2027, in 00 days.
          </p>
        </div>
      )}
    </div>
  );
}
