import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { VerifiedStamp } from "@/components/verified-stamp";
import { guidePages, type LaunchPage } from "@/data/launch-pages";
import { breadcrumbJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";
import { KeepReading } from "@/components/keep-reading";
import { keepReading } from "@/data/hubs";

const title = "MTD for Income Tax guides";
const description =
  "Plain-English MTD guides: thresholds, deadlines, penalties, exemptions, trades, lets abroad and worries like a missed quarter or switching software.";

export const metadata: Metadata = pageMeta({ title, description, path: "/guides" });

const worries = guidePages.filter((page) => page.eyebrow === "Common worry");
const trades = guidePages.filter((page) => page.eyebrow === "Trade guide");
const rules = guidePages.filter(
  (page) => page.eyebrow !== "Common worry" && page.eyebrow !== "Trade guide",
);

function GuideList({ pages }: { pages: LaunchPage[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {pages.map((page) => (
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
  );
}

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Guides", path: "/guides" },
];

export default function GuidesIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 *:max-w-3xl">
      <JsonLd data={webPageJsonLd({ name: title, description, path: "/guides", type: "CollectionPage" })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <header className="mt-6">
        <h1 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">Guides</h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          The threshold dates and the two submissions, written so you can check them against GOV.UK rather than take them on trust.
        </p>
        <VerifiedStamp className="mt-4" />
      </header>
      <h2 className="mt-10 font-heading text-2xl text-foreground">Common worries</h2>
      <GuideList pages={worries} />
      <h2 className="mt-10 font-heading text-2xl text-foreground">Trades and lets</h2>
      <GuideList pages={trades} />
      <h2 className="mt-10 font-heading text-2xl text-foreground">Dates, rules and money</h2>
      <GuideList pages={rules} />
      <KeepReading links={keepReading("all")} columns={2} />
    </div>
  );
}
