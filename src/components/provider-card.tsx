"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarClock, Check, ChevronDown, ExternalLink, ThumbsUp, TriangleExclamationPoint } from "lucide-react";
import { useCompare } from "@/components/compare-context";
import { DayToDayFeatureDetails, DayToDayFeatures } from "@/components/day-to-day-features";
import { FeatureBadges } from "@/components/feature-badges";
import { PickTag } from "@/components/pick-tag";
import { Button } from "@/components/ui/button";
import {
  audienceLabel,
  lastVerifiedLabel,
  type Provider,
} from "@/data/providers";
import { badgerTotal, getBadgerScore, scoreCheckedShort } from "@/data/badger-scores";
import { audienceWord, getBadgerTest, testedScores, testKindDetail, testKindLabel } from "@/data/badger-tests";
import { featureSources } from "@/data/provider-features";
import { getOutboundUrl, isAffiliateLink, outboundRel } from "@/lib/links";
import { getPickFor } from "@/lib/picks";

function monogram(name: string) {
  const words = name
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter(Boolean);
  return words
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export function ProviderCard({
  provider,
  showProfileLink = true,
  collapseOnPhone = true,
}: {
  provider: Provider;
  showProfileLink?: boolean;
  /** Fold the details behind a "Show details" button on phones (lists of cards). */
  collapseOnPhone?: boolean;
}) {
  const { has, toggle, ids } = useCompare();
  const selected = has(provider.id);
  const score = getBadgerScore(provider.id);
  const test = getBadgerTest(provider.id);
  const tested = testedScores(provider.id);
  const pick = getPickFor(provider.id);
  const full = ids.length >= 3 && !selected;
  const outbound = getOutboundUrl(provider.id, provider.url);
  const affiliate = isAffiliateLink(provider.id);
  const [open, setOpen] = useState(false);
  const detailsId = `card-details-${provider.id}`;

  return (
    <article
      className={`flex h-full flex-col rounded-xl border bg-card p-5 sm:p-6 ${
        selected ? "border-primary shadow-[inset_3px_0_0_0_var(--primary)]" : "border-border"
      }`}
    >
      {pick ? <PickTag pick={pick} className="mb-3" /> : null}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span
            aria-hidden
            className="grid size-10 shrink-0 place-items-center rounded-lg bg-good-soft font-heading text-sm text-primary"
          >
            {monogram(provider.name)}
          </span>
          <div className="min-w-0">
            <h3 className="font-heading text-xl leading-tight tracking-tight text-foreground sm:text-2xl">
              {provider.name}
            </h3>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {audienceLabel(provider.audiences)}
              {provider.foreignProperty ? " · Foreign property listed" : ""}
            </p>
            {provider.established ? (
              <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
                <CalendarClock aria-hidden className="size-3.5 shrink-0" />
                Established {provider.established.year}
              </p>
            ) : null}
          </div>
        </div>
        <Button
          type="button"
          variant={selected ? "default" : "outline"}
          size="sm"
          aria-pressed={selected}
          disabled={full}
          onClick={() => toggle(provider.id)}
          className="shrink-0"
        >
          {selected ? <Check aria-hidden /> : null}
          {selected ? "Added" : "Compare"}
        </Button>
      </div>

      <p className="mt-5 font-heading text-2xl leading-tight tracking-tight text-balance text-foreground sm:text-3xl">
        {provider.priceLabel}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Price and HMRC status last verified {lastVerifiedLabel(provider)} ·{" "}
        <Link href="/changelog" className="underline decoration-border underline-offset-4 hover:text-foreground">
          What changed
        </Link>
      </p>

      {test && tested.length > 0 ? (
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          <span className="font-semibold text-foreground">
            Badger Score{" "}
            {tested.length === 1 || tested.every((entry) => entry.total === tested[0].total)
              ? `${tested[0].total}/100${provider.audiences.length > 1 && tested.length === 1 ? ` for ${audienceWord[tested[0].audience]}` : ""}`
              : tested.map((entry) => `${entry.total} for ${audienceWord[entry.audience]}`).join(" · ")}
          </span>
          {" · "}
          <Link href="/badger-score" className="underline decoration-border underline-offset-4 hover:text-foreground">
            {testKindLabel[test.kind]}, {test.short}: {testKindDetail[test.kind]}
          </Link>
        </p>
      ) : score ? (
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          <span className="font-semibold text-foreground">Badger Score {badgerTotal(score)}/100</span>
          {" · "}
          <Link href="/badger-score" className="underline decoration-border underline-offset-4 hover:text-foreground">
            desk score from published information, {scoreCheckedShort}
          </Link>
        </p>
      ) : null}

      <FeatureBadges provider={provider} className="mt-3" />
      {provider.priceVerified === "check" ? (
        <p className="mt-2 text-xs text-muted-foreground">Pricing varies: check the provider’s site.</p>
      ) : null}
      {/* On phones the rest of the card folds away behind "Show details". It
          stays in the page (only hidden with CSS) so search engines still see it. */}
      <div id={detailsId} className={open || !collapseOnPhone ? undefined : "max-sm:hidden"}>
        <DayToDayFeatures id={provider.id} className="mt-2" />

        <dl className="mt-5 grid gap-3 text-[0.9375rem] leading-6">
          <div className="rounded-lg bg-good-soft/70 px-4 py-3">
            <dt className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-primary uppercase">
              <ThumbsUp aria-hidden className="size-3.5" />
              Best for
            </dt>
            <dd className="mt-1 text-foreground">{provider.bestFor}</dd>
          </div>
          <div className="rounded-lg bg-warning-soft px-4 py-3">
            <dt className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-warning uppercase">
              <TriangleExclamationPoint aria-hidden className="size-3.5" />
              Watch out for
            </dt>
            <dd className="mt-1 text-foreground">{provider.watchOut}</dd>
          </div>
        </dl>

        {provider.bankOffer ? (
          <p className="mt-4 text-sm leading-6 text-foreground">
            <span className="font-semibold">Free via a bank. </span>
            {provider.bankOffer}
          </p>
        ) : null}

        <details className="group mt-4 rounded-lg border border-border text-sm">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-2.5 font-medium text-foreground hover:text-primary [&::-webkit-details-marker]:hidden">
            {provider.established
              ? "Price details, features, HMRC listing, history and sources"
              : "Price details, features, HMRC listing and sources"}
            <ChevronDown aria-hidden className="size-4 shrink-0 transition-transform group-open:rotate-180" />
          </summary>
          <div className="space-y-3 border-t border-border px-4 py-3 leading-6 text-muted-foreground">
            <p>{provider.priceDetail}</p>
            <p>{provider.hmrc}</p>
            {provider.established ? <p>{provider.established.detail}</p> : null}
            <DayToDayFeatureDetails id={provider.id} />
            <ul className="space-y-1">
              {[
                ...provider.sources,
                ...featureSources(provider.id).filter(
                  (extra) => !provider.sources.some((source) => source.url === extra.url),
                ),
              ].map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-border underline-offset-4 hover:text-primary"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </details>
      </div>

      {collapseOnPhone ? (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={detailsId}
          onClick={() => setOpen((value) => !value)}
          className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground hover:text-primary sm:hidden"
        >
          {open ? "Hide details" : "Show details"}
          <ChevronDown aria-hidden className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      ) : null}

      <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
        <Button
          nativeButton={false}
          render={
            <a
              href={outbound}
              target="_blank"
              rel={outboundRel(provider.id)}
              data-provider={provider.id}
              data-link={affiliate ? "affiliate" : "direct"}
              data-placement="card"
            />
          }
          size="touch"
        >
          Visit {provider.name}
          <ExternalLink aria-hidden />
        </Button>
        {showProfileLink ? (
          <Link
            href={`/software/${provider.id}`}
            className="ml-auto text-sm font-medium text-primary hover:underline"
          >
            Full profile
            <span className="sr-only"> for {provider.name}</span>
          </Link>
        ) : null}
      </div>
    </article>
  );
}
