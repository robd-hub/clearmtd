"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { BadgerMascot } from "@/components/badger-mascot";
import { incomeBands, type IncomeBand } from "@/lib/deadlines";
import { profitForTakeHome, regions, takeHome, vatRegistration, type Region } from "@/lib/take-home";
import { cn } from "@/lib/utils";

const softwarePicks = [0, 5, 10, 15, 25];
const dayPicks = [3, 4, 5];

const pounds = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

/** Reads "£32,000", "32k" or "32000" as a number of pounds. */
function parseAmount(raw: string) {
  const clean = raw.replace(/[£,\s]/g, "").toLowerCase();
  if (!clean) return 0;
  const k = clean.endsWith("k");
  const value = Number.parseFloat(k ? clean.slice(0, -1) : clean);
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.min(10_000_000, k ? value * 1000 : value);
}

function parseCount(raw: string, max: number) {
  const value = Number.parseFloat(raw.replace(/[,\s]/g, ""));
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.min(max, value);
}

/** The MTD start-date band for a year's turnover, using GOV.UK's edges. */
function bandFor(turnover: number): IncomeBand {
  if (turnover > 50_000) return "over50";
  if (turnover > 30_000) return "30to50";
  if (turnover > 20_000) return "20to30";
  return "under20";
}

function Choice({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "h-11 rounded-lg border px-3 text-sm font-medium transition-colors",
        pressed
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-good-soft",
      )}
    >
      {children}
    </button>
  );
}

function Field({
  label,
  hint,
  value,
  onChange,
  prefix,
  suffix,
}: {
  label: string;
  hint: string;
  value: string;
  onChange: (value: string) => void;
  prefix?: string;
  suffix?: string;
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
        {prefix ? (
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground">
            {prefix}
          </span>
        ) : null}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          aria-describedby={`${id}-hint`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={cn(
            "h-11 w-full rounded-lg border border-border bg-background text-base text-foreground outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30",
            prefix ? "pl-7" : "pl-3",
            suffix ? "pr-20" : "pr-3",
          )}
        />
        {suffix ? (
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground">
            {suffix}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  detail,
  strong = false,
}: {
  label: React.ReactNode;
  value: string;
  detail?: React.ReactNode;
  strong?: boolean;
}) {
  return (
    <li className={cn("flex items-start justify-between gap-4 py-2.5", strong && "font-semibold")}>
      <span>
        {label}
        {detail ? <span className="mt-0.5 block text-xs font-normal leading-5 text-muted-foreground">{detail}</span> : null}
      </span>
      <span className="shrink-0 tabular-nums">{value}</span>
    </li>
  );
}

export function WhatToChargeCalculator() {
  const [target, setTarget] = useState("30,000");
  const [per, setPer] = useState<"year" | "month">("year");
  const [expenses, setExpenses] = useState("3,000");
  const [software, setSoftware] = useState("10");
  const [weeks, setWeeks] = useState("46");
  const [days, setDays] = useState(4);
  const [hours, setHours] = useState("7");
  const [region, setRegion] = useState<Region>("ruk");

  const targetYearly = parseAmount(target) * (per === "month" ? 12 : 1);
  const expensesYearly = parseAmount(expenses);
  const softwareMonthly = parseAmount(software);
  const softwareYearly = softwareMonthly * 12;
  const weeksWorked = parseCount(weeks, 52);
  const hoursPerDay = parseCount(hours, 24);
  const billableDays = weeksWorked * days;

  const profit = profitForTakeHome(targetYearly, softwareYearly, region);
  const result = takeHome({ tradingProfit: profit, propertyProfit: 0, softwareYearly, region });
  const turnover = profit + expensesYearly;
  const dayRate = billableDays > 0 ? turnover / billableDays : 0;
  const hourRate = hoursPerDay > 0 ? dayRate / hoursPerDay : 0;
  const band = incomeBands.find((item) => item.id === bandFor(turnover))!;
  const ready = targetYearly > 0 && billableDays > 0;

  return (
    <section
      aria-label="What to charge calculator"
      className="@container rounded-xl border border-border bg-card p-4 sm:p-5"
    >
      <div className="grid gap-6 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="space-y-5">
          <div>
            <Field
              label="Take-home pay you want"
              hint="What you want to keep after tax, National Insurance and costs."
              prefix="£"
              value={target}
              onChange={setTarget}
            />
            <div className="mt-2 grid grid-cols-2 gap-2" role="group" aria-label="Take-home per">
              <Choice pressed={per === "year"} onClick={() => setPer("year")}>
                A year
              </Choice>
              <Choice pressed={per === "month"} onClick={() => setPer("month")}>
                A month
              </Choice>
            </div>
          </div>
          <Field
            label="Business expenses for the year"
            hint="Allowable costs such as travel, equipment, phone and insurance. Leave out MTD software; it has its own line."
            prefix="£"
            value={expenses}
            onChange={setExpenses}
          />
          <div>
            <Field
              label="MTD software, per month"
              hint="What you pay, including VAT if you are not VAT-registered."
              prefix="£"
              value={software}
              onChange={setSoftware}
            />
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Quick software amounts">
              {softwarePicks.map((amount) => (
                <Choice
                  key={amount}
                  pressed={softwareMonthly === amount}
                  onClick={() => setSoftware(String(amount))}
                >
                  £{amount}
                </Choice>
              ))}
            </div>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              Some HMRC-recognised tools are free.{" "}
              <Link href="/#software" className="font-medium text-primary hover:underline">
                Compare MTD software
              </Link>
            </p>
          </div>
          <Field
            label="Weeks you work a year"
            hint="52, minus holidays, bank holidays and a few sick days. 46 is a common starting point."
            suffix="weeks"
            value={weeks}
            onChange={setWeeks}
          />
          <fieldset>
            <legend className="text-sm font-semibold text-foreground">Days you can bill each week</legend>
            <p className="mt-0.5 mb-2 text-xs leading-5 text-muted-foreground">
              Leave time for admin, quotes, chasing invoices and finding work.
            </p>
            <div className="grid grid-cols-3 gap-2">
              {dayPicks.map((count) => (
                <Choice key={count} pressed={days === count} onClick={() => setDays(count)}>
                  {count} days
                </Choice>
              ))}
            </div>
          </fieldset>
          <Field
            label="Hours you bill in a day"
            hint="Used for the hourly rate."
            suffix="hours"
            value={hours}
            onChange={setHours}
          />
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-foreground">Where you live</legend>
            <div className="grid grid-cols-2 gap-2">
              {regions.map((item) => (
                <Choice key={item.id} pressed={region === item.id} onClick={() => setRegion(item.id)}>
                  {item.label}
                </Choice>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="self-start rounded-lg border border-primary/20 bg-good-soft p-4" aria-live="polite">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-primary uppercase">Charge at least</p>
              <p className="mt-1 font-heading text-4xl tracking-tight text-foreground tabular-nums">
                {ready ? pounds.format(Math.ceil(dayRate)) : "£0"}
                <span className="text-lg text-muted-foreground"> a day</span>
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {ready && hoursPerDay > 0
                  ? `or ${pounds.format(Math.ceil(hourRate))} an hour`
                  : "Add your hours for an hourly rate"}
              </p>
            </div>
            <BadgerMascot mood={ready ? "happy" : "neutral"} className="w-24 sm:w-28" />
          </div>

          <ul className="mt-4 divide-y divide-border/70 text-sm text-foreground">
            <Row
              label="Turnover you need"
              value={pounds.format(turnover)}
              detail={`About ${pounds.format(turnover / 12)} a month, over ${Math.round(billableDays)} billable days.`}
            />
            <Row label="Business expenses" value={`− ${pounds.format(expensesYearly)}`} />
            <Row
              label="MTD software"
              value={`− ${pounds.format(result.softwareYearly)}`}
              detail={
                result.softwareYearly > 0
                  ? `About ${pounds.format(result.softwareNetCost)} after the tax and NI it saves.`
                  : "Free tools can cover quarterly updates and the year-end return."
              }
            />
            <Row
              label="Income Tax"
              value={`− ${pounds.format(result.incomeTax)}`}
              detail={`Personal Allowance used: ${pounds.format(result.allowance)}`}
            />
            <Row label="Class 4 National Insurance" value={`− ${pounds.format(result.class4)}`} />
            <Row label="Take-home for the year" value={pounds.format(result.takeHome)} strong />
          </ul>
          {ready ? (
            <p className="mt-3 text-xs leading-5 text-muted-foreground">
              A turnover of {pounds.format(turnover)} is in the “{band.label.toLowerCase()}
              {band.detail ? ` ${band.detail}` : ""}” band for Making Tax Digital.{" "}
              <Link href="/deadline-checker" className="font-medium text-primary hover:underline">
                Check when MTD starts for you
              </Link>
            </p>
          ) : null}
          {ready && turnover > vatRegistration.threshold ? (
            <p className="mt-2 rounded-md border border-primary/20 bg-card p-2 text-xs leading-5 text-foreground">
              This is over the {pounds.format(vatRegistration.threshold)} VAT registration threshold. You must register for VAT if your taxable turnover goes over it in any 12 months, then add VAT on top of these rates.{" "}
              <a
                href={vatRegistration.source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary hover:underline"
              >
                VAT thresholds on GOV.UK
              </a>
            </p>
          ) : (
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              If you are VAT-registered, add VAT on top of these rates. You must register once taxable turnover goes over {pounds.format(vatRegistration.threshold)} in 12 months.
            </p>
          )}
        </div>
      </div>
      <p className="mt-4 text-xs leading-5 text-muted-foreground">
        General information, not tax advice. An estimate for the 2026 to 2027 tax year, for self-employed income only, before student loans, pension contributions, other income and reliefs.
      </p>
    </section>
  );
}
