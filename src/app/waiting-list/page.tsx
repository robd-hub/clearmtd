import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { WaitlistForm } from "@/components/waitlist-form";
import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";

const path = "/waiting-list";
const title = "Waiting List for a Simple MTD Filing Tool";
const description = `Would you use a simple, low-cost tool from ${siteConfig.name} to send your Making Tax Digital quarterly updates? Join the waiting list and we will tell you if we build it.`;

export const metadata: Metadata = pageMeta({ title, description, path });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Waiting list", path },
];

const ideas = [
  "Send your quarterly totals to HMRC from a spreadsheet, such as our free template.",
  "See your deadlines and what is due, straight from HMRC.",
  "Nothing you do not need: no bank feeds, no invoicing, no upsells.",
];

export default function WaitingListPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: title, description, path })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />

      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,40rem)_minmax(0,1fr)] lg:items-start">
        <header>
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">An idea we are testing</p>
          <h1 className="mt-2 font-heading text-4xl tracking-tight text-balance text-foreground sm:text-5xl">
            Would you use a simple {siteConfig.name} filing tool?
          </h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            We are thinking about building a small, low-cost tool for sole traders and landlords who keep their own records and only want to send their Making Tax Digital updates. We have not built it yet. Join the waiting list and we will email you if it goes ahead.
          </p>
          <h2 className="mt-8 font-heading text-2xl tracking-tight text-foreground">What we have in mind</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-foreground">
            {ideas.map((idea) => (
              <li key={idea}>{idea}</li>
            ))}
          </ul>
          <p className="mt-6 text-base leading-7 text-foreground">
            It would not exist before the April 2027 start, and it would need HMRC to recognise it first. If you need software now, use the{" "}
            <Link href="/" className="font-medium text-primary underline decoration-primary/30 underline-offset-4">
              software finder
            </Link>
            . If we build our own tool, we will keep it out of our rankings so they stay fair.
          </p>
        </header>

        <section aria-labelledby="join">
          <h2 id="join" className="font-heading text-2xl tracking-tight text-foreground">
            Join the waiting list
          </h2>
          <WaitlistForm className="mt-4" />
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            While you wait, our free{" "}
            <Link href="/quarterly-totals-template" className="underline underline-offset-2">
              quarterly totals spreadsheet
            </Link>{" "}
            helps you keep records under HMRC’s categories.
          </p>
        </section>
      </div>
    </div>
  );
}
