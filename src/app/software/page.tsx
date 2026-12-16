import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { VerifiedStamp } from "@/components/verified-stamp";
import { profilePath } from "@/data/provider-profiles";
import { audienceLabel, providers, yearEndLabel } from "@/data/providers";
import { breadcrumbJsonLd, pageMeta, softwareListJsonLd, webPageJsonLd } from "@/lib/seo";
import { KeepReading } from "@/components/keep-reading";
import { keepReading } from "@/data/hubs";

const title = "MTD Software A to Z: Every Tool We Track";
const description =
  "Every Making Tax Digital for Income Tax tool on MTDbadger, A to Z, with its price, who it covers and whether it files the year-end return.";

export const metadata: Metadata = pageMeta({ title, description, path: "/software" });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Software A to Z", path: "/software" },
];

const sorted = [...providers].sort((a, b) =>
  a.name.localeCompare(b.name, "en-GB", { sensitivity: "base" }),
);

export default function SoftwareIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: title, description, path: "/software" })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={softwareListJsonLd("MTD for Income Tax software A to Z", sorted)} />
      <Breadcrumbs items={crumbs} />
      <header className="mt-6 max-w-3xl">
        <h1 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">Software A to Z</h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          Every tool in the finder, in alphabetical order. Each profile has the price, the HMRC listing and the sources we checked. To rank them for your situation, use the{" "}
          <Link href="/" className="font-medium text-primary hover:underline">
            software finder
          </Link>
          . For every product HMRC lists, not just the ones we review, see{" "}
          <Link href="/hmrc-recognised-mtd-software" className="font-medium text-primary hover:underline">
            HMRC’s full software list
          </Link>
          .
        </p>
        <VerifiedStamp className="mt-4" />
      </header>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((provider) => (
          <li key={provider.id}>
            <Link
              href={profilePath(provider)}
              className="block h-full rounded-xl border border-border bg-card p-4 hover:border-primary/40"
            >
              <span className="font-heading text-xl text-foreground">{provider.name}</span>
              <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                {audienceLabel(provider.audiences)} · {yearEndLabel(provider.yearEnd)}
              </span>
              <span className="mt-1 block text-sm leading-6 text-foreground">{provider.priceLabel}</span>
            </Link>
          </li>
        ))}
      </ul>
      <KeepReading links={keepReading("all")} />
    </div>
  );
}
