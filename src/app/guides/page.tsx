import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { VerifiedStamp } from "@/components/verified-stamp";
import { guidePages } from "@/data/launch-pages";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "MTD for Income Tax guides",
  description:
    "Plain-English guides to the MTD £30,000 and £20,000 thresholds, combined rental and self-employed income, and quarterly updates versus the final declaration.",
  path: "/guides",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Guides", path: "/guides" },
];

export default function GuidesIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 *:max-w-3xl">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <header className="mt-6">
        <h1 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">Guides</h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          The threshold dates and the two submissions, written so you can check them against GOV.UK rather than take them on trust.
        </p>
        <VerifiedStamp className="mt-4" />
      </header>
      <ul className="mt-8 space-y-3">
        {guidePages.map((page) => (
          <li key={page.path}>
            <Link
              href={page.path}
              className="block rounded-xl border border-border bg-card p-4 hover:border-primary/40"
            >
              <span className="text-xs font-semibold tracking-wide text-primary uppercase">{page.eyebrow}</span>
              <span className="mt-2 block font-heading text-2xl text-foreground">{page.h1}</span>
              <span className="mt-2 block text-sm leading-6 text-muted-foreground">{page.lede}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
