"use client";

import { ArrowRight, Check, ExternalLink, TriangleExclamationPoint } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { BadgerMascot } from "@/components/badger-mascot";
import { Button } from "@/components/ui/button";
import { bankAccounts, bankKindLabels } from "@/data/bank-accounts";
import { fileItForMePath } from "@/data/file-it-for-me";
import { providers, type Provider } from "@/data/providers";
import { getOutboundUrl, isAffiliateLink, outboundRel } from "@/lib/links";
import { cn } from "@/lib/utils";

const OTHER = "other";

function coverage(provider: Provider) {
  const who = [
    provider.audiences.includes("sole") ? "sole traders" : null,
    provider.audiences.includes("landlord") ? "UK landlords" : null,
  ]
    .filter(Boolean)
    .join(" and ");
  const what =
    provider.yearEnd === "yes"
      ? "Quarterly updates and the tax return"
      : "Quarterly updates only, so you need a second product for the tax return";
  return { who, what, filesReturn: provider.yearEnd === "yes" };
}

/**
 * "Which bank account do you have?" Pick a bank, see the MTD software that
 * comes free with it. Runs in the browser; nothing is sent anywhere.
 */
export function BankPicker({ className }: { className?: string }) {
  const [picked, setPicked] = useState<string | null>(null);
  const bank = bankAccounts.find((item) => item.id === picked) ?? null;
  const provider = bank ? providers.find((item) => item.id === bank.deal.providerId) ?? null : null;

  return (
    <section
      id="bank-picker"
      aria-labelledby="bank-picker-title"
      className={cn("scroll-mt-6 rounded-2xl border border-border bg-card p-5 sm:p-8", className)}
    >
      <div className="flex items-start gap-4">
        <BadgerMascot mood={bank ? "happy" : "neutral"} className="w-14 sm:w-20" />
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">Bank account picker</p>
          <h2
            id="bank-picker-title"
            className="mt-2 font-heading text-3xl tracking-tight text-balance text-foreground"
          >
            Which business bank account do you have?
          </h2>
          <p className="mt-2 text-base leading-7 text-muted-foreground">
            Pick your bank to see the MTD software that comes free with it, and the catch.
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Your bank">
        {[...bankAccounts.map((item) => ({ id: item.id, name: item.name })), { id: OTHER, name: "Another bank" }].map(
          (item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={picked === item.id}
              onClick={() => setPicked(item.id)}
              className={cn(
                "min-h-10 rounded-full border px-3.5 py-1.5 text-left text-sm font-medium transition-colors",
                picked === item.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:border-primary/40",
              )}
            >
              {item.name}
            </button>
          ),
        )}
      </div>

      <div aria-live="polite" className="mt-5">
        {picked === OTHER ? (
          <div className="rounded-xl border border-dashed border-border p-5">
            <p className="font-medium text-foreground">We have not found a free MTD deal tied to other banks.</p>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              You do not need a new bank account to get free software. Some tools have a free plan whoever you bank with.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
              <Link href="/free-mtd-software" className="inline-flex items-center gap-1 text-primary hover:underline">
                Free MTD software with no bank needed
                <ArrowRight aria-hidden className="size-4" />
              </Link>
              <Link href="/#software" className="inline-flex items-center gap-1 text-primary hover:underline">
                Open the full finder
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          </div>
        ) : bank && provider ? (
          <BankResult bankName={bank.name} deal={bank.deal} provider={provider} />
        ) : (
          <p className="text-sm text-muted-foreground">Nothing picked yet. It runs in your browser and we do not store your answer.</p>
        )}
      </div>

      {picked ? (
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          Don’t want to use software at all?{" "}
          <Link href={fileItForMePath} className="font-medium text-primary hover:underline">
            Have someone file it for you
          </Link>
          .
        </p>
      ) : null}
    </section>
  );
}

function BankResult({
  bankName,
  deal,
  provider,
}: {
  bankName: string;
  deal: (typeof bankAccounts)[number]["deal"];
  provider: Provider;
}) {
  const { who, what, filesReturn } = coverage(provider);
  const affiliate = isAffiliateLink(provider.id);

  return (
    <div className="rounded-xl border border-primary/30 bg-background p-5">
      <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        With {bankName} · {bankKindLabels[deal.kind]}
      </p>
      <h3 className="mt-1 font-heading text-2xl tracking-tight text-foreground">{provider.name}</h3>
      <p className="mt-2 text-base leading-7 text-foreground">{deal.summary}</p>

      <ul className="mt-3 space-y-2 text-sm leading-6 text-foreground">
        <li className="flex gap-2">
          {filesReturn ? (
            <Check aria-hidden className="mt-1 size-4 shrink-0 text-primary" />
          ) : (
            <TriangleExclamationPoint aria-hidden className="mt-1 size-4 shrink-0 text-warning" />
          )}
          <span>
            {what}. HMRC lists it for {who}.
          </span>
        </li>
        {deal.conditions.map((condition) => (
          <li key={condition} className="flex gap-2">
            <TriangleExclamationPoint aria-hidden className="mt-1 size-4 shrink-0 text-warning" />
            <span>{condition}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button
          nativeButton={false}
          render={
            <a
              href={getOutboundUrl(provider.id, provider.url)}
              target="_blank"
              rel={outboundRel(provider.id)}
              data-provider={provider.id}
              data-link={affiliate ? "affiliate" : "direct"}
              data-placement="bank-picker"
            />
          }
          size="touch"
        >
          Visit {provider.name}
          <ExternalLink aria-hidden />
        </Button>
        <Link
          href={`/software/${provider.id}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          Full {provider.name} profile
          <ArrowRight aria-hidden className="size-4" />
        </Link>
        <Link
          href="/#software"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          Compare it in the finder
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>

      <p className="mt-4 text-xs leading-5 text-muted-foreground">
        Source:{" "}
        <a
          href={deal.source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
        >
          {deal.source.label}
        </a>
        . Last verified {deal.checked}.
      </p>
    </div>
  );
}
