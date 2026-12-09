"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { BadgerMascot } from "@/components/badger-mascot";
import { regions, takeHome, type Region } from "@/lib/take-home";
import { cn } from "@/lib/utils";

const softwarePicks = [0, 5, 10, 15, 25];

const pounds = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

const percent = new Intl.NumberFormat("en-GB", {
  style: "percent",
  maximumFractionDigits: 1,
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

export function TakeHomeCalculator({ cheapestPaidMonthly }: { cheapestPaidMonthly: number }) {
  const [trading, setTrading] = useState("35,000");
  const [property, setProperty] = useState("");
  const [software, setSoftware] = useState("10");
  const [region, setRegion] = useState<Region>("ruk");

  const softwareMonthly = parseAmount(software);
  const result = takeHome({
    tradingProfit: parseAmount(trading),
    propertyProfit: parseAmount(property),
    softwareYearly: softwareMonthly * 12,
    region,
  });
  const hasIncome = result.profitBeforeSoftware > 0;

  return (
    <section
      aria-label="Take-home pay calculator"
      className="@container rounded-xl border border-border bg-card p-4 sm:p-5"
    >
      <div className="grid gap-6 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="space-y-5">
          <MoneyField
            label="Self-employed profit for the year"
            hint="Your sales or fees, minus allowable business expenses."
            value={trading}
            onChange={setTrading}
          />
          <MoneyField
            label="Rental profit for the year (optional)"
            hint="Rent, minus allowable property costs. Leave empty if you are not a landlord."
            value={property}
            onChange={setProperty}
          />
          <div>
            <MoneyField
              label="MTD software, per month"
              hint="What you pay, including VAT if you are not VAT-registered. Leave it out of the profit figures above."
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
              Some HMRC-recognised tools are free. Paid plans in our finder start from about{" "}
              {pounds.format(Math.max(1, Math.round(cheapestPaidMonthly)))} a month before VAT.
            </p>
          </div>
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
              <p className="text-xs font-semibold tracking-wide text-primary uppercase">
                Estimated take-home
              </p>
              <p className="mt-1 font-heading text-4xl tracking-tight text-foreground tabular-nums">
                {pounds.format(result.takeHome)}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                About {pounds.format(result.takeHomeMonthly)} a month
              </p>
            </div>
            <BadgerMascot mood={hasIncome ? "happy" : "neutral"} className="w-24 sm:w-28" />
          </div>

          <ul className="mt-4 divide-y divide-border/70 text-sm text-foreground">
            <Row label="Profit before software" value={pounds.format(result.profitBeforeSoftware)} />
            <Row
              label="MTD software"
              value={`− ${pounds.format(result.softwareYearly)}`}
              detail={
                <>
                  {result.softwareYearly > 0
                    ? `About ${pounds.format(result.softwareNetCost)} after the tax and NI it saves. `
                    : "Free tools can cover quarterly updates and the year-end return. "}
                  <Link href="/#software" className="font-medium text-primary hover:underline">
                    Compare MTD software
                  </Link>
                </>
              }
            />
            <Row
              label="Income Tax"
              value={`− ${pounds.format(result.incomeTax)}`}
              detail={`Personal Allowance used: ${pounds.format(result.allowance)}`}
            />
            <Row
              label="Class 4 National Insurance"
              value={`− ${pounds.format(result.class4)}`}
              detail="On self-employed profit only. Rental profit has none."
            />
            <Row label="Take-home for the year" value={pounds.format(result.takeHome)} strong />
          </ul>
          {hasIncome ? (
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              Tax and National Insurance come to {percent.format(result.effectiveRate)} of your profit.
            </p>
          ) : null}
          {result.belowClass2Threshold ? (
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              Your self-employed profit is under the Class 2 threshold. You can choose to pay voluntary Class 2 to protect your State Pension record. It is not included here.
            </p>
          ) : null}
        </div>
      </div>
      <p className="mt-4 text-xs leading-5 text-muted-foreground">
        General information, not tax advice. An estimate for the 2026 to 2027 tax year, before student loans, pension contributions, other income and reliefs.
      </p>
    </section>
  );
}
