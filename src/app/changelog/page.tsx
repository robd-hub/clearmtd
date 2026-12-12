import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { KeepReading } from "@/components/keep-reading";
import { changelog } from "@/data/changelog";
import { keepReading } from "@/data/hubs";
import { lastVerifiedLabel, providers } from "@/data/providers";
import { profilePath } from "@/data/provider-profiles";
import { breadcrumbJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";

const title = "What changed on MTDbadger";
const description =
  "A dated log of changes to MTDbadger: provider prices and HMRC status we rechecked, Badger Score updates, rule changes from GOV.UK and new pages.";

export const metadata: Metadata = pageMeta({ title, description, path: "/changelog" });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "What changed", path: "/changelog" },
];

const longDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function byDate() {
  const groups: { date: string; entries: typeof changelog }[] = [];
  for (const entry of changelog) {
    const group = groups.find((item) => item.date === entry.date);
    if (group) group.entries.push(entry);
    else groups.push({ date: entry.date, entries: [entry] });
  }
  return groups.sort((a, b) => b.date.localeCompare(a.date));
}

export default function ChangelogPage() {
  const sorted = [...providers].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: title, description, path: "/changelog" })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <header className="mt-6 max-w-3xl">
        <h1 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">What changed</h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          Prices, HMRC listings and the rules all move. This page logs what we changed and when, newest first, so you can see how fresh a figure is. Spotted something out of date?{" "}
          <Link href="/contact" className="font-medium text-primary hover:underline">
            Tell us
          </Link>
          .
        </p>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,42rem)_18rem] lg:items-start">
        <ol className="space-y-8">
          {byDate().map((group) => (
            <li key={group.date}>
              <h2 className="font-heading text-2xl tracking-tight text-foreground">
                <time dateTime={group.date}>{longDate.format(new Date(group.date))}</time>
              </h2>
              <ul className="mt-3 space-y-3">
                {group.entries.map((entry) => (
                  <li key={entry.text} className="rounded-xl border border-border bg-card p-4">
                    <span className="text-xs font-semibold tracking-wide text-primary uppercase">{entry.kind}</span>
                    <p className="mt-1 text-base leading-7 text-foreground">{entry.text}</p>
                    {entry.href ? (
                      <Link href={entry.href} className="mt-1 inline-block text-sm font-medium text-primary hover:underline">
                        See the page
                      </Link>
                    ) : null}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <aside>
          <h2 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Price and HMRC status last verified
          </h2>
          <ul className="mt-3 divide-y divide-border rounded-xl border border-border bg-card text-sm">
            {sorted.map((provider) => (
              <li key={provider.id} className="flex items-center justify-between gap-3 px-4 py-2">
                <Link href={profilePath(provider)} className="font-medium text-foreground hover:text-primary">
                  {provider.name}
                </Link>
                <span className="shrink-0 text-muted-foreground">{lastVerifiedLabel(provider)}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <KeepReading links={keepReading("all")} />
    </div>
  );
}
