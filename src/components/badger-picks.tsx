import Link from "next/link";
import { Award, ChevronDown } from "lucide-react";
import { badgerPicks, pickRules } from "@/lib/picks";

export function PickRules() {
  return (
    <ol className="list-decimal space-y-2 pl-5">
      {pickRules.map((rule) => (
        <li key={rule}>{rule}</li>
      ))}
    </ol>
  );
}

/** One Badger’s pick per kind of user, with the rules that chose them. */
export function BadgerPicks() {
  return (
    <section aria-labelledby="badgers-picks-heading">
      <div className="max-w-3xl">
        <h2
          id="badgers-picks-heading"
          className="font-heading text-3xl tracking-tight text-foreground sm:text-4xl"
        >
          Badger’s picks
        </h2>
        <p className="mt-2 text-base leading-7 text-muted-foreground">
          One tool for each kind of user, chosen by fixed rules from the Badger Score and the facts on each card. Scores come from our December 2026 tests where we have them, and from our November desk scores otherwise.
        </p>
      </div>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {badgerPicks.map((pick) => (
          <li key={pick.group.id}>
            <Link
              href={`/software/${pick.provider.id}`}
              className="group flex h-full flex-col rounded-xl border border-border bg-card p-4 transition-colors hover:border-[#c9962a]"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#6b4c0f] uppercase dark:text-[#f0cd7a]">
                <Award aria-hidden className="size-3.5" />
                {pick.group.heading}
              </span>
              <span className="mt-2 font-heading text-xl leading-snug tracking-tight text-foreground group-hover:text-primary">
                {pick.provider.name}
              </span>
              <span className="mt-1 text-sm text-muted-foreground">
                Badger Score {pick.score}/100 · {pick.provider.priceLabel}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <details className="group mt-3 max-w-3xl text-sm">
        <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 font-medium text-primary hover:underline [&::-webkit-details-marker]:hidden">
          How we pick
          <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
        </summary>
        <div className="mt-2 leading-6 text-foreground">
          <PickRules />
          <p className="mt-2 text-muted-foreground">
            More on the score in{" "}
            <Link href="/how-we-test#badgers-picks" className="font-medium text-primary hover:underline">
              How we test
            </Link>
            .
          </p>
        </div>
      </details>
    </section>
  );
}
