"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { BadgerMascot } from "@/components/badger-mascot";
import { rentalExample, rentalTax, rentalTaxYears, type RentalTaxResult } from "@/lib/rental-tax";
import { regions, type Region } from "@/lib/take-home";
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

const [thisYear, nextYear] = rentalTaxYears;
const start = (value: number) => value.toLocaleString("en-GB");

const rows: { label: string; key: keyof RentalTaxResult; minus?: boolean; strong?: boolean }[] = [
  { label: "Rental profit", key: "profit" },
  { label: "Tax before relief", key: "taxBeforeRelief" },
  { label: "Mortgage interest relief", key: "relief", minus: true },
  { label: "Tax on your rent", key: "tax", strong: true },
  { label: "Left after costs, interest and tax", key: "left" },
];

export function RentalTaxCalculator() {
  const [rent, setRent] = useState(start(rentalExample.rent));
  const [costs, setCosts] = useState(start(rentalExample.costs));
  const [interest, setInterest] = useState(start(rentalExample.interest));
  const [otherIncome, setOtherIncome] = useState(start(rentalExample.otherIncome));
  const [region, setRegion] = useState<Region>(rentalExample.region);

  const input = {
    rent: parseAmount(rent),
    costs: parseAmount(costs),
    interest: parseAmount(interest),
    otherIncome: parseAmount(otherIncome),
    region,
  };
  const now = rentalTax(thisYear, input);
  const next = rentalTax(nextYear, input);
  const change = Math.round(next.tax) - Math.round(now.tax);
  const show = (result: RentalTaxResult, row: (typeof rows)[number]) => {
    const value = Math.round(result[row.key]);
    return `${row.minus && value > 0 ? "− " : ""}${pounds.format(value)}`;
  };

  return (
    <section
      aria-label="Rental income tax calculator"
      className="@container rounded-xl border border-border bg-card p-4 sm:p-5"
    >
      <div className="grid gap-6 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="space-y-5">
          <MoneyField
            label="Rent for the year"
            hint="Before any costs. For a jointly owned let, enter your share of every figure."
            value={rent}
            onChange={setRent}
          />
          <MoneyField
            label="Property costs"
            hint="Repairs, agent fees, insurance and other allowable costs. Leave the mortgage out."
            value={costs}
            onChange={setCosts}
          />
          <MoneyField
            label="Mortgage interest"
            hint="Interest only, not the capital you pay back. Leave empty if you have no mortgage."
            value={interest}
            onChange={setInterest}
          />
          <MoneyField
            label="Other income"
            hint="Salary, pension or self-employed profit for the year, before tax."
            value={otherIncome}
            onChange={setOtherIncome}
          />
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-foreground">Where you live</legend>
            <div className="grid grid-cols-2 gap-2">
              {regions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={region === item.id}
                  onClick={() => setRegion(item.id)}
                  className={cn(
                    "min-h-11 rounded-lg border px-3 py-1 text-sm font-medium transition-colors",
                    region === item.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-good-soft",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="self-start rounded-lg border border-primary/20 bg-good-soft p-4" aria-live="polite">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-primary uppercase">
                Income Tax on your rent, {nextYear.label}
              </p>
              <p className="mt-1 font-heading text-4xl tracking-tight text-foreground tabular-nums">
                {pounds.format(next.tax)}
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                {change > 0
                  ? `That is ${pounds.format(change)} more than in ${thisYear.label}.`
                  : `That is the same as in ${thisYear.label}.`}
              </p>
            </div>
            <BadgerMascot mood={change > 0 ? "neutral" : "happy"} className="w-24 sm:w-28" />
          </div>

          <table className="mt-4 w-full text-sm text-foreground">
            <thead>
              <tr className="text-right text-xs text-primary">
                <th scope="col">
                  <span className="sr-only">Figure</span>
                </th>
                <th scope="col" className="pb-2 pl-3 font-semibold">{thisYear.id.replace("-", "/")}</th>
                <th scope="col" className="pb-2 pl-3 font-semibold">{nextYear.id.replace("-", "/")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70 border-t border-border/70">
              {rows.map((row) => (
                <tr key={row.key} className={cn("align-top", row.strong && "font-semibold")}>
                  <th scope="row" className={cn("py-2.5 text-left", row.strong ? "font-semibold" : "font-normal")}>
                    {row.label}
                  </th>
                  <td className="py-2.5 pl-3 text-right whitespace-nowrap tabular-nums">{show(now, row)}</td>
                  <td className="py-2.5 pl-3 text-right whitespace-nowrap tabular-nums">{show(next, row)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {now.loss > 0 ? (
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Your costs are {pounds.format(now.loss)} more than your rent, so there is no tax on it. A loss can usually be set against later rental profit.
            </p>
          ) : next.interestCarriedForward > 0 ? (
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Some of your mortgage interest gets no tax relief this year. It carries forward to later years.
            </p>
          ) : null}
          <p className="mt-3 text-sm leading-6">
            <Link href="/mtd-threshold-calculator" className="font-medium text-primary hover:underline">
              Check if you need MTD
            </Link>
            {" · "}
            <Link href="/best-mtd-software-for-landlords" className="font-medium text-primary hover:underline">
              Software for landlords
            </Link>
          </p>
        </div>
      </div>
      <p className="mt-4 text-xs leading-5 text-muted-foreground">
        General information, not tax advice. An estimate for residential lets owned in your own name. The 2027 to 2028 rates are announced but not yet law.
      </p>
    </section>
  );
}
