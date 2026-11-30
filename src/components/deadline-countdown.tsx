"use client";

import { useSyncExternalStore } from "react";
import { countdownFor, type IncomeBand } from "@/lib/deadlines";

function noop() {
  return () => {};
}

/** Today's date in the visitor's own calendar, as "YYYY-MM-DD". */
function today() {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/**
 * "X days to your first quarterly update". Worked out in the browser from the
 * visitor's own date, so the static page never shows a stale number. Renders
 * nothing on the server or when no start date applies.
 */
export function DeadlineCountdown({ band }: { band: IncomeBand }) {
  const date = useSyncExternalStore(noop, today, () => null);
  const countdown = date ? countdownFor(band, date) : null;
  if (!countdown) return null;

  const which = countdown.kind === "first" ? "first" : "next";
  const days =
    countdown.days === 0
      ? null
      : `${countdown.days.toLocaleString("en-GB")} ${countdown.days === 1 ? "day" : "days"}`;

  return (
    <div className="countdown-in mt-3">
      <p className="font-heading text-2xl leading-tight tracking-tight text-foreground sm:text-3xl">
        {days ? (
          <>
            <span className="text-primary">{days}</span> to your {which} quarterly update
          </>
        ) : (
          <>Your {which} quarterly update is due today</>
        )}
      </p>
      <p className="mt-1 text-sm leading-6 text-muted-foreground">
        Due {countdown.dueLabel}, for {countdown.period}.
      </p>
    </div>
  );
}
