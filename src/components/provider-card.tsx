"use client";

import { ExternalLink } from "lucide-react";
import { useCompare } from "@/components/compare-context";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  audienceLabel,
  yearEndLabel,
  type Provider,
} from "@/data/providers";
import { getOutboundUrl, isAffiliateLink } from "@/lib/links";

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

export function ProviderCard({ provider }: { provider: Provider }) {
  const { has, toggle, ids } = useCompare();
  const selected = has(provider.id);
  const full = ids.length >= 3 && !selected;
  const outbound = getOutboundUrl(provider.id, provider.url);
  const affiliate = isAffiliateLink(provider.id);

  return (
    <article
      className={`flex h-full flex-col rounded-xl border bg-card p-5 ${
        selected ? "border-primary shadow-[inset_3px_0_0_0_var(--primary)]" : "border-border"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            aria-hidden
            className="grid size-11 shrink-0 place-items-center rounded-lg bg-good-soft font-heading text-sm text-primary"
          >
            {monogram(provider.name)}
          </span>
          <div>
            <h3 className="font-heading text-2xl leading-none tracking-tight text-foreground">
              {provider.name}
            </h3>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {audienceLabel(provider.audiences)}
              {provider.foreignProperty ? " · Foreign property listed" : ""}
            </p>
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
          {selected ? "Added" : "Compare"}
        </Button>
      </div>

      <p className="mt-5 font-heading text-3xl leading-none tracking-tight text-foreground">
        {provider.priceLabel}
      </p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{provider.priceDetail}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        <li>
          <Badge
            variant="outline"
            className={
              provider.yearEnd === "yes"
                ? "h-auto border-primary/25 bg-good-soft px-2 py-1 text-primary"
                : provider.yearEnd === "quarterly-only"
                  ? "h-auto border-warning/30 bg-warning-soft px-2 py-1 text-warning"
                  : "h-auto px-2 py-1"
            }
          >
            {yearEndLabel(provider.yearEnd)}
          </Badge>
        </li>
        {provider.freeViaBank ? (
          <li>
            <Badge variant="outline" className="h-auto border-primary/25 bg-good-soft px-2 py-1 text-primary">
              Free via UK bank
            </Badge>
          </li>
        ) : null}
        {provider.bridging ? (
          <li>
            <Badge variant="outline" className="h-auto px-2 py-1">
              Spreadsheet bridging
            </Badge>
          </li>
        ) : null}
        {provider.priceVerified === "check" ? (
          <li>
            <Badge variant="outline" className="h-auto px-2 py-1">
              Pricing varies
            </Badge>
          </li>
        ) : null}
      </ul>

      {provider.bankOffer ? (
        <p className="mt-4 text-sm leading-6 text-foreground">
          <span className="font-semibold">Free via a bank. </span>
          {provider.bankOffer}
        </p>
      ) : null}

      <dl className="mt-4 space-y-3 text-sm leading-6">
        <div>
          <dt className="font-semibold text-foreground">Best for</dt>
          <dd className="text-muted-foreground">{provider.bestFor}</dd>
        </div>
        <div>
          <dt className="font-semibold text-foreground">Watch out for</dt>
          <dd className="text-muted-foreground">{provider.watchOut}</dd>
        </div>
      </dl>

      <p className="mt-4 text-xs leading-5 text-muted-foreground">{provider.hmrc}</p>

      <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
        <Button
          nativeButton={false}
          render={
            <a
              href={outbound}
              target="_blank"
              rel={affiliate ? "noopener noreferrer sponsored" : "noopener noreferrer"}
            />
          }
          size="touch"
        >
          Visit {provider.name}
          <ExternalLink aria-hidden />
        </Button>
        <span className="text-xs text-muted-foreground">
          {affiliate ? "Affiliate link" : "Direct link"}
        </span>
      </div>

      <details className="mt-4 text-xs text-muted-foreground">
        <summary className="cursor-pointer font-medium text-foreground">Sources</summary>
        <ul className="mt-2 space-y-1">
          {provider.sources.map((source) => (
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
      </details>
    </article>
  );
}
