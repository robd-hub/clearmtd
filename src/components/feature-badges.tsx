import { FileCheck, FileSpreadsheet, Landmark, PiggyBank, type LucideIcon } from "lucide-react";
import type { Provider } from "@/data/providers";
import { getBadgerScore } from "@/data/badger-scores";
import { cn } from "@/lib/utils";

type Tone = "good" | "plain" | "warn" | "off";

type Feature = {
  key: string;
  icon: LucideIcon;
  label: string;
  tone: Tone;
};

/**
 * The four facts behind a card at a glance: year-end filing, bank feeds,
 * spreadsheet bridging and a free plan. Every state comes from the
 * provider's entry or its Badger Score, never from affiliate status.
 */
export function providerFeatures(provider: Provider): Feature[] {
  const score = getBadgerScore(provider.id);

  const yearEnd: Feature =
    provider.yearEnd === "yes"
      ? { key: "year-end", icon: FileCheck, label: "Year-end filing", tone: "good" }
      : provider.yearEnd === "quarterly-only"
        ? { key: "year-end", icon: FileCheck, label: "Quarterly only", tone: "warn" }
        : { key: "year-end", icon: FileCheck, label: "Year-end: confirm", tone: "plain" };

  const bank: Feature | null = !score
    ? null
    : score.bankFeeds === "feeds"
      ? {
          key: "bank",
          icon: Landmark,
          label: score.bankFeedsNote ? `Bank feeds ${score.bankFeedsNote}` : "Bank feeds",
          tone: "good",
        }
      : score.bankFeeds === "own-bank"
        ? { key: "bank", icon: Landmark, label: "Uses its own bank account", tone: "plain" }
        : { key: "bank", icon: Landmark, label: "No bank feeds", tone: "off" };

  const bridging: Feature = provider.bridging
    ? { key: "bridging", icon: FileSpreadsheet, label: "Spreadsheet bridging", tone: "good" }
    : { key: "bridging", icon: FileSpreadsheet, label: "No bridging", tone: "off" };

  const free: Feature =
    provider.sortMonthlyExVat === 0 && !provider.freeViaBank
      ? { key: "free", icon: PiggyBank, label: "Free plan", tone: "good" }
      : provider.freeViaBank
        ? { key: "free", icon: PiggyBank, label: "Free via UK bank", tone: "good" }
        : provider.sortMonthlyExVat === null
          ? { key: "free", icon: PiggyBank, label: "Check price", tone: "plain" }
          : { key: "free", icon: PiggyBank, label: "Paid to file", tone: "off" };

  return [yearEnd, bank, bridging, free].filter((item): item is Feature => item !== null);
}

const toneClass: Record<Tone, string> = {
  good: "border-primary/25 bg-good-soft text-primary",
  plain: "border-border bg-card text-foreground",
  warn: "border-warning/30 bg-warning-soft text-warning",
  off: "border-dashed border-border bg-transparent text-muted-foreground",
};

export function FeatureBadges({
  provider,
  className,
}: {
  provider: Provider;
  className?: string;
}) {
  const features = providerFeatures(provider);
  return (
    <ul className={cn("flex flex-wrap gap-2", className)} aria-label="At a glance">
      {features.map((feature) => {
        const Icon = feature.icon;
        return (
          <li
            key={feature.key}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
              toneClass[feature.tone],
            )}
          >
            <Icon aria-hidden className="size-3.5 shrink-0" />
            {feature.label}
          </li>
        );
      })}
    </ul>
  );
}
