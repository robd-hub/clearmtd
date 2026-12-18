"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { BadgerMascot } from "@/components/badger-mascot";
import { qualifyingIncome, thresholdYears, type ThresholdYear } from "@/lib/qualifying-income";
import { cn } from "@/lib/utils";

const pounds = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

/** Reads "£32,000", "32k" or "32000" as a whole number of pounds. */
function parseAmount(raw: string) {
  const clean = raw.replace(/[£,\s]/g, "").toLowerCase();
  if (!clean) return 0;
  const k = clean.endsWith("k");
  const value = Number.parseFloat(k ? clean.slice(0, -1) : clean);
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.min(10_000_000, k ? value * 1000 : value);
}

function MoneyField({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-foreground">
        {label}
      </label>
      <p id={`${id}-hint`} className="mt-0.5 text-xs leading-5 text-muted-foreground">
        {hint}
      </p>
      <div className="relative mt-2">
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground">
          £
        </span>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          aria-describedby={`${id}-hint`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-11 w-full rounded-lg border border-border bg-background pr-3 pl-7 text-base text-foreground outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30"
        />
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  detail,
  strong = false,
  muted = false,
}: {
  label: string;
  value: string;
  detail?: string;
  strong?: boolean;
  muted?: boolean;
}) {
  return (
    <li className={cn("flex items-start justify-between gap-4 py-2.5", strong && "font-semibold")}>
      <span>
        {label}
        {detail ? <span className="mt-0.5 block text-xs font-normal leading-5 text-muted-foreground">{detail}</span> : null}
      </span>
      <span className={cn("shrink-0 tabular-nums", muted && "text-muted-foreground")}>{value}</span>
    </li>
  );
}

export function ThresholdCalculator() {
  const [takings, setTakings] = useState("18,000");
  const [rent, setRent] = useState("14,400");
  const [expenses, setExpenses] = useState("9,000");
  const [salary, setSalary] = useState("32,000");
  const [yearId, setYearId] = useState<ThresholdYear["id"]>("2025-26");

  const result = qualifyingIncome({
    takings: parseAmount(takings),
    rent: parseAmount(rent),
    expenses: parseAmount(expenses),
    yearId,
  });
  const salaryAmount = parseAmount(salary);
  const { year } = result;

  return (
    <section
      aria-label="MTD threshold calculator"
      className="@container rounded-xl border border-border bg-card p-4 sm:p-5"
    >
      <div className="grid gap-6 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="space-y-5">
          <fieldset>
            <legend className="mb-1 text-sm font-semibold text-foreground">Which tax year are your figures for?</legend>
            <p className="mb-2 text-xs leading-5 text-muted-foreground">
              The return you send by 31 January 2027 is for 2025 to 2026. It decides whether you start in April 2027.
            </p>
            <div className="grid grid-cols-3 gap-2">
              {thresholdYears.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={yearId === item.id}
                  onClick={() => setYearId(item.id)}
                  className={cn(
                    "rounded-lg border px-2 py-2 text-sm font-medium transition-colors",
                    yearId === item.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-good-soft",
                  )}
                >
                  {item.id.replace("-", "/")}
                  <span className="block text-xs font-normal opacity-80">{pounds.format(item.threshold)} test</span>
                </button>
              ))}
            </div>
          </fieldset>
          <MoneyField
            label="Self-employed takings"
            hint="Your sales or fees for the year, before any expenses. Leave empty if you are not self-employed."
            value={takings}
            onChange={setTakings}
          />
          <MoneyField
            label="Rent received"
            hint="Gross rent before costs. For a jointly owned let, enter your share."
            value={rent}
            onChange={setRent}
          />
          <MoneyField
            label="Business and property expenses"
            hint="So you can see your profit next to the figure HMRC uses."
            value={expenses}
            onChange={setExpenses}
          />
          <MoneyField
            label="PAYE salary from a job"
            hint="Wages taxed through your payslip."
            value={salary}
            onChange={setSalary}
          />
        </div>

        <div className="self-start rounded-lg border border-primary/20 bg-good-soft p-4" aria-live="polite">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-primary uppercase">Your qualifying income</p>
              <p className="mt-1 font-heading text-4xl tracking-tight text-foreground tabular-nums">
                {pounds.format(result.qualifying)}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">for {year.label}</p>
            </div>
            <BadgerMascot mood={result.over ? "neutral" : "happy"} className="w-24 sm:w-28" />
          </div>

          <p className="mt-4 rounded-lg bg-card p-3 text-base leading-7 font-semibold text-foreground">
            {result.over
              ? `That is more than ${pounds.format(year.threshold)}, so you use MTD from ${year.start}.`
              : `That is not more than ${pounds.format(year.threshold)}, so you do not need MTD from ${year.start}.`}
            {result.later ? (
              <span className="mt-1 block text-sm font-normal leading-6 text-muted-foreground">
                If your {result.later.label} income is the same, it is more than {pounds.format(result.later.threshold)}, so you would start on {result.later.start}.
              </span>
            ) : null}
          </p>

          <ul className="mt-3 divide-y divide-border/70 text-sm text-foreground">
            <Row label="Self-employed takings" value={pounds.format(parseAmount(takings))} detail="Counts in full." />
            <Row label="Rent received" value={pounds.format(parseAmount(rent))} detail="Counts in full." />
            <Row label="Qualifying income" value={pounds.format(result.qualifying)} strong />
            <Row
              label="Expenses"
              value="Not taken off"
              muted
              detail={`Your profit is ${pounds.format(result.profit)}. HMRC tests the figure before expenses.`}
            />
            <Row
              label="PAYE salary"
              value="Not counted"
              muted
              detail={
                salaryAmount > 0
                  ? `Your ${pounds.format(salaryAmount)} salary stays out of the MTD test. It still goes on your tax return.`
                  : "Wages stay out of the MTD test."
              }
            />
          </ul>
          <p className="mt-3 text-sm leading-6">
            <Link href="/deadline-checker" className="font-medium text-primary hover:underline">
              See your quarterly deadlines
            </Link>
            {" · "}
            <Link href="/#software" className="font-medium text-primary hover:underline">
              Compare MTD software
            </Link>
          </p>
        </div>
      </div>
      <p className="mt-4 text-xs leading-5 text-muted-foreground">
        General information, not tax advice. Pensions, dividends and your share of a partnership’s profit also stay out of the test.
      </p>
    </section>
  );
}
