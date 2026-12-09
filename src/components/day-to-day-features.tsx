import { Check, Minus, X } from "lucide-react";
import {
  featureOptions,
  featureStatusLabel,
  getFeatureSet,
} from "@/data/provider-features";
import { cn } from "@/lib/utils";

/**
 * One line on the card: the day-to-day features the provider confirms, and
 * the ones we could not confirm. Every status comes from the provider's own
 * pages (see `src/data/provider-features.ts`).
 */
export function DayToDayFeatures({ id, className }: { id: string; className?: string }) {
  const set = getFeatureSet(id);
  if (!set) return null;
  const confirmed = featureOptions.filter((option) => set[option.key].status === "yes" || set[option.key].status === "plan");
  const missing = featureOptions.filter((option) => !confirmed.includes(option));

  return (
    <p className={cn("text-sm leading-6 text-muted-foreground", className)}>
      {confirmed.length > 0 ? (
        <>
          <span className="font-semibold text-foreground">Has: </span>
          {confirmed
            .map((option) =>
              set[option.key].status === "plan" ? `${option.short} (higher plan)` : option.short,
            )
            .join(", ")}
          .{" "}
        </>
      ) : null}
      {missing.length > 0 ? (
        <>
          <span className="font-semibold text-foreground">
            {confirmed.length > 0 ? "Not confirmed: " : "Not confirmed on its site: "}
          </span>
          {missing
            .map((option) => (set[option.key].status === "no" ? `${option.short} (no)` : option.short))
            .join(", ")}
          .
        </>
      ) : null}
    </p>
  );
}

/** Feature-by-feature detail with the provider page each one came from. */
export function DayToDayFeatureDetails({ id }: { id: string }) {
  const set = getFeatureSet(id);
  if (!set) return null;

  return (
    <div>
      <p className="font-medium text-foreground">Day-to-day features (checked {set.checked})</p>
      <ul className="mt-1 space-y-1">
        {featureOptions.map((option) => {
          const fact = set[option.key];
          const Icon = fact.status === "yes" || fact.status === "plan" ? Check : fact.status === "no" ? X : Minus;
          return (
            <li key={option.key} className="flex gap-2">
              <Icon aria-hidden className="mt-1 size-3.5 shrink-0" />
              <span>
                <span className="text-foreground">{option.label}: </span>
                {featureStatusLabel[fact.status]}
                {fact.note ? `. ${fact.note}` : "."}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
