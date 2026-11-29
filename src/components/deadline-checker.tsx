"use client";

import Link from "next/link";
import { useState } from "react";
import {
  deadlineResult,
  incomeBands,
  personTypes,
  type IncomeBand,
  type PersonType,
} from "@/lib/deadlines";
import { cn } from "@/lib/utils";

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

export function DeadlineChecker({ variant = "compact" }: { variant?: "compact" | "full" }) {
  const [band, setBand] = useState<IncomeBand | null>(null);
  const [person, setPerson] = useState<PersonType | null>(null);
  const result = band && person ? deadlineResult(band, person) : null;

  return (
    <section
      aria-label="MTD start-date checker"
      className="@container rounded-xl border border-border bg-card p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="font-heading text-2xl tracking-tight text-foreground">
            When do you start?
          </h2>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
            Qualifying income is gross self-employment plus property income, before expenses.
            HMRC’s test is “more than” the threshold, on an earlier tax return — not profit, and not a guess about this year.
          </p>
        </div>
        {variant === "compact" ? (
          <Link href="/deadline-checker" className="text-sm font-medium text-primary hover:underline">
            Full checker
          </Link>
        ) : null}
      </div>

      <div className="mt-4 grid gap-4 @3xl:grid-cols-2">
        <fieldset>
          <legend className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Income band
          </legend>
          <div className="grid grid-cols-2 gap-2">
            {incomeBands.map((item) => (
              <Choice
                key={item.id}
                pressed={band === item.id}
                onClick={() => setBand(item.id)}
              >
                {item.label}
              </Choice>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            You are
          </legend>
          <div className="grid grid-cols-3 gap-2">
            {personTypes.map((item) => (
              <Choice
                key={item.id}
                pressed={person === item.id}
                onClick={() => setPerson(item.id)}
              >
                {item.label}
              </Choice>
            ))}
          </div>
        </fieldset>
      </div>

      {result ? (
        <div className="mt-4 rounded-lg border border-primary/20 bg-good-soft p-4">
          <p className="text-xs font-semibold tracking-wide text-primary uppercase">Start date</p>
          <p className="mt-1 font-heading text-4xl tracking-tight text-foreground">{result.status}</p>
          <p className="mt-2 text-sm leading-6 text-foreground">{result.when}</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{result.test}</p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-foreground">
            {result.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium">
            <Link href={result.softwareHref} className="text-primary hover:underline">
              {result.softwareLabel}
            </Link>
            {result.guideHref && result.guideLabel ? (
              <Link href={result.guideHref} className="text-primary hover:underline">
                {result.guideLabel}
              </Link>
            ) : null}
            <a
              href="https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax"
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              GOV.UK eligibility guidance
            </a>
          </div>
        </div>
      ) : (
        <p className="mt-4 text-sm text-muted-foreground">
          Choose an income band and whether you are a sole trader, a landlord, or both. The date uses the band. The next steps follow the type of income.
        </p>
      )}
    </section>
  );
}
