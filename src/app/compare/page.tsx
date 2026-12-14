import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BadgerPointer } from "@/components/badger-pointer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CompareBoard } from "@/components/compare-board";
import { JsonLd } from "@/components/json-ld";
import { VerifiedStamp } from "@/components/verified-stamp";
import { comparisonPages } from "@/data/launch-pages";
import { breadcrumbJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";
import { KeepReading } from "@/components/keep-reading";
import { keepReading } from "@/data/hubs";

const title = "Compare MTD software side by side";
const description =
  "Compare up to three HMRC-recognised MTD for Income Tax tools on price, year-end filing, bridging and free UK bank deals.";

export const metadata: Metadata = pageMeta({ title, description, path: "/compare" });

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
      <section className="mt-12">
        <h2 className="font-heading text-3xl tracking-tight">Written comparisons</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {comparisonPages.map((page) => (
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
      <KeepReading links={keepReading("all")} />
    </div>
  );
}
