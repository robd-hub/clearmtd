import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BadgerPointer } from "@/components/badger-pointer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CompareBoard } from "@/components/compare-board";
import { FeatureGrid } from "@/components/feature-grid";
import { JsonLd } from "@/components/json-ld";
import { VerifiedStamp } from "@/components/verified-stamp";
import { groupedComparisons } from "@/data/launch-pages";
import { breadcrumbJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";
import { KeepReading } from "@/components/keep-reading";
import { keepReading } from "@/data/hubs";

const title = "Compare MTD software side by side";
const description =
  "Compare up to three HMRC-recognised MTD for Income Tax tools on price, year-end filing, bridging and free UK bank deals.";

export const metadata: Metadata = pageMeta({ title, description, path: "/compare" });

const groups = groupedComparisons();

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Compare", path: "/compare" },
];

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: title, description, path: "/compare", type: "CollectionPage" })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <header className="max-w-3xl">
          <h1 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">
            Compare up to three tools
          </h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            The tray stores your picks in this browser. Prices and HMRC status are the same figures as the finder — a comparison does not invent a score.
          </p>
          <VerifiedStamp className="mt-4" />
        </header>
        <BadgerPointer className="w-56 self-center sm:w-64 lg:w-80" />
      </div>
      <div className="mt-6">
        <Suspense fallback={<p className="text-sm text-muted-foreground">Loading comparison…</p>}>
          <CompareBoard />
        </Suspense>
      </div>
      <FeatureGrid className="mt-12" />
      <section className="mt-12" aria-labelledby="written-comparisons">
        <h2 id="written-comparisons" className="font-heading text-3xl tracking-tight">
          Written comparisons
        </h2>
        <nav aria-label="Comparison groups" className="mt-4 flex flex-wrap gap-2">
          {groups.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground hover:border-primary/40 hover:text-primary"
            >
              {group.heading} <span className="text-muted-foreground">({group.pages.length})</span>
            </a>
          ))}
        </nav>
        {groups.map((group) => (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className="mt-10 scroll-mt-6">
            <h3 id={`${group.id}-heading`} className="font-heading text-2xl tracking-tight text-foreground">
              {group.heading}
            </h3>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">{group.intro}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {group.pages.map((page) => (
                <Link
                  key={page.slug}
                  href={`/compare/${page.slug}`}
                  className="rounded-xl border border-border bg-card p-4 hover:border-primary/40"
                >
                  <span className="font-heading text-2xl text-foreground">{page.h1}</span>
                  <span className="mt-2 block text-sm leading-6 text-muted-foreground">{page.lede}</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </section>
      <KeepReading links={keepReading("all")} />
    </div>
  );
}
