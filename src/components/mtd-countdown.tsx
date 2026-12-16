"use client";

import { AlarmClock } from "lucide-react";
import { useSyncExternalStore } from "react";
import { BadgerMascot } from "@/components/badger-mascot";
import { nextMtdCountdown, ukDate, ukEndOfDay } from "@/lib/deadlines";
import { cn } from "@/lib/utils";

const REDUCED = "(prefers-reduced-motion: reduce)";

function noop() {
  return () => {};
}

function subscribeReduced(onChange: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function reducedSnapshot() {
  return window.matchMedia(REDUCED).matches;
}

function subscribeClock(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

/** The time now to the second, so the clock ticks once a second. */
function secondSnapshot() {
  return Math.floor(Date.now() / 1000) * 1000;
}

/** The time now to the minute, for people who prefer reduced motion. */
function minuteSnapshot() {
  return Math.floor(Date.now() / 60_000) * 60_000;
}

function dayCount(days: number) {
  return `${days.toLocaleString("en-GB")} ${days === 1 ? "day" : "days"}`;
}

function Unit({ value, label, pad = true }: { value: number; label: string; pad?: boolean }) {
  return (
    <div className="flex min-w-14 flex-col items-center rounded-lg border border-warning/25 bg-card px-2 py-1.5 sm:min-w-18 sm:px-3 sm:py-2">
      <span className="font-heading text-2xl leading-none tracking-tight text-foreground tabular-nums sm:text-4xl">
        {pad ? String(value).padStart(2, "0") : value.toLocaleString("en-GB")}
      </span>
      <span className="mt-1 text-[0.65rem] font-semibold tracking-wide text-muted-foreground uppercase sm:text-xs">
        {label}
      </span>
    </div>
  );
}

/**
 * Home page countdown clock to the next quarterly update deadline (the end of
 * the due day, UK time), with the badger beside it and the next MTD start date
 * underneath. Worked out in the browser, so the static page never shows a
 * stale number, and it moves on to the next deadline by itself. The seconds
 * tick once a second; for people who prefer reduced motion the clock shows
 * minutes only and updates once a minute. Before it renders, an invisible
 * copy holds the space so the page does not jump.
 */
export function MtdCountdown({ className }: { className?: string }) {
  const reduced = useSyncExternalStore(subscribeReduced, reducedSnapshot, () => false);
  const now = useSyncExternalStore(
    reduced ? noop : subscribeClock,
    reduced ? minuteSnapshot : secondSnapshot,
    () => null,
  );
  const countdown = now === null ? null : nextMtdCountdown(ukDate(now));
  if (countdown && !countdown.update) return null;
  const update = countdown?.update;
  const start = countdown?.start;

  const left = update && now !== null ? Math.max(0, ukEndOfDay(update.dueDate) - now) : 0;
  const days = Math.floor(left / 86_400_000);
  const hours = Math.floor(left / 3_600_000) % 24;
  const minutes = Math.floor(left / 60_000) % 60;
  const seconds = Math.floor(left / 1000) % 60;

  const startLine = start
    ? start.days === 0
      ? `MTD starts today for income over ${start.threshold}.`
      : `MTD starts for income over ${start.threshold} on ${start.dateLabel}, in ${dayCount(start.days)}.`
    : null;

  return (
    <section
      aria-label="Next MTD deadline"
      className={cn(
        "flex w-fit max-w-full items-center gap-3 rounded-xl border border-warning/25 bg-warning-soft px-3 py-3 sm:gap-5 sm:px-5 sm:py-4",
        className,
      )}
    >
      <BadgerMascot mood="focused" className="hidden w-28 self-end sm:block" />
      <div className="min-w-0">
        <div className="flex items-end gap-2">
          {/* On phones the badger sits beside the heading, so the clock gets the full width. */}
          <BadgerMascot mood="focused" className="w-16 sm:hidden" />
          <p
            className={cn(
              "flex items-center gap-1.5 pb-1 text-xs font-semibold tracking-wide text-warning uppercase sm:pb-0",
              !update && "invisible",
            )}
          >
            <AlarmClock aria-hidden className="size-3.5" />
            Next quarterly deadline
          </p>
        </div>
        <div className={update ? "countdown-in" : "invisible"}>
          <p className="sr-only">
            {update ? `${dayCount(update.days)} until the next quarterly update, due ${update.dueLabel}.` : null}
          </p>
          <div aria-hidden className="mt-2 flex gap-1.5 sm:gap-2">
            <Unit value={days} label={days === 1 ? "Day" : "Days"} pad={false} />
            <Unit value={hours} label="Hrs" />
            <Unit value={minutes} label="Mins" />
            {reduced ? null : <Unit value={seconds} label="Secs" />}
          </div>
          <p className="mt-2 text-sm leading-6 text-foreground">
            {update ? (
              <>
                Quarterly update due <strong className="font-semibold">{update.dueLabel}</strong>, for {update.period}.
              </>
            ) : (
              "Quarterly update due 7 February 2027, for 6 April 2026 to 5 January 2027."
            )}
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            {update ? startLine : "MTD starts for income over £30,000 on 6 April 2027, in 000 days."}
          </p>
        </div>
      </div>
    </section>
  );
}
