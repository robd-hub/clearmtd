"use client";

import { useState } from "react";
import { NATIONS, NATION_ORDER, deadlines, type NationKey } from "@/data/deposit-rules";

const longDay = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/** Last day to protect a deposit and give the written details, from the rules in deposit-rules.ts. */
export function DepositDeadlineCalculator() {
  const [nation, setNation] = useState<NationKey>("england");
  const [start, setStart] = useState("");
  const result = start ? deadlines(nation, start) : null;
  const fromTenancy = NATIONS[nation].protect.from === "the tenancy starting";
  return (
    <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="deposit-nation" className="block text-sm font-semibold text-foreground">
            Where is the property?
          </label>
          <select
            id="deposit-nation"
            value={nation}
            onChange={(event) => setNation(event.target.value as NationKey)}
            className="mt-1.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-base text-foreground"
          >
            {NATION_ORDER.map((k) => (
              <option key={k} value={k}>
                {NATIONS[k].name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="deposit-start" className="block text-sm font-semibold text-foreground">
            {fromTenancy ? "Date the tenancy started" : "Date you received the deposit"}
          </label>
          <input
            id="deposit-start"
            type="date"
            value={start}
            onChange={(event) => setStart(event.target.value)}
            className="mt-1.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-base text-foreground"
          />
        </div>
      </div>
      <div aria-live="polite" className="mt-5">
        {result ? (
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">Protect the deposit by</p>
              <p className="mt-1 font-heading text-2xl tracking-tight text-foreground">{longDay(result.protectBy ?? "")}</p>
              <p className="text-sm text-muted-foreground">{result.protectRule}</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">Give the written details by</p>
              <p className="mt-1 font-heading text-2xl tracking-tight text-foreground">{longDay(result.informBy ?? "")}</p>
              <p className="text-sm text-muted-foreground">{result.informRule}</p>
            </div>
            {result.note ? <p className="text-sm leading-6 text-muted-foreground">{result.note}</p> : null}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Pick a date to see your deadlines.</p>
        )}
      </div>
    </div>
  );
}
