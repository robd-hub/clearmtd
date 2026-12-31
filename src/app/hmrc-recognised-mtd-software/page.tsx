import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { HmrcListTable } from "@/components/hmrc-list-table";
import { JsonLd } from "@/components/json-ld";
import { KeepReading } from "@/components/keep-reading";
import { UpdatedStamp } from "@/components/updated-stamp";
import { hmrcCounts, hmrcList } from "@/data/hmrc-software-list";
import { keepReading } from "@/data/hubs";
import type { Faq } from "@/data/launch-pages";
import { profilePath } from "@/data/provider-profiles";
import { providers } from "@/data/providers";
import { longDate } from "@/lib/calendar";
import { breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";

const path = "/hmrc-recognised-mtd-software";
const checkedDate = longDate(hmrcList.checked);
const title = `HMRC-Recognised MTD Software: All ${hmrcCounts.total} Listed`;
const description = `Every product on HMRC’s MTD for Income Tax software finder on ${checkedDate}, A to Z: free or paid, bridging or records, and whether it files the tax return.`;

export const metadata: Metadata = pageMeta({ title, description, path });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "HMRC software list", path },
];

const profiles = Object.fromEntries(providers.map((provider) => [provider.id, profilePath(provider)]));

const faqs: Faq[] = [
  {
    question: "How many products are recognised for MTD for Income Tax?",
    answer: `HMRC’s software finder showed ${hmrcCounts.total} products for sole traders and landlords on ${checkedDate}. ${hmrcCounts.taxReturn} of them were listed for the tax return as well as quarterly updates.`,
  },
  {
    question: "Does HMRC recommend any of this software?",
    answer:
      "No. HMRC says it does not recommend any product, and that every product on the finder has passed its recognition process. It shows the list in random order.",
  },
  {
    question: "Does every product file the tax return?",
    answer: `No. ${hmrcCounts.total - hmrcCounts.taxReturn} of the ${hmrcCounts.total} were listed for quarterly updates only on ${checkedDate}. With one of those you need a second recognised product for the tax return.`,
  },
  {
    question: "Why are only some products reviewed on MTDbadger?",
    answer: `We review ${hmrcCounts.covered} tools that sole traders and landlords are most likely to compare, and score them on the same rules. Many others on HMRC’s list are for one trade, are very new, or have little public pricing. We add tools over time.`,
  },
];

export default function HmrcListPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: title, description, path, type: "CollectionPage" })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs items={crumbs} />
      <header className="mt-6 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">HMRC’s list</p>
        <h1 className="mt-2 font-heading text-4xl tracking-tight text-balance text-foreground sm:text-5xl">
          Every HMRC-recognised MTD for Income Tax product
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          HMRC’s finder showed {hmrcCounts.total} products for sole traders and landlords on {checkedDate}. Here they are A to Z, with what HMRC lists each one for. {hmrcCounts.taxReturn} file the tax return as well as quarterly updates, {hmrcCounts.free} have a free version and {hmrcCounts.foreignProperty} cover foreign property.
        </p>
        <UpdatedStamp path={path} className="mt-4" />
      </header>

      <div className="mt-6 max-w-3xl space-y-3 text-base leading-7 text-foreground">
        <p>
          This is HMRC’s listing, not our ranking. HMRC says every product has passed its recognition process and that it does not recommend any of them. A “free version” can be a limited plan. Where we review a tool, “Our review” links to its price, catches and Badger Score. To rank tools for your situation, use the{" "}
          <Link href="/" className="font-medium text-primary hover:underline">
            software finder
          </Link>
          .
        </p>
        <p className="text-sm text-muted-foreground">
          Read from{" "}
          <a href={hmrcList.source} className="text-primary hover:underline">
            HMRC’s software finder
          </a>{" "}
          on {checkedDate}, choosing “Show a list of all available software” for a sole trader or landlord. HMRC adds products often, so check its finder before you buy.
        </p>
      </div>

      <div className="mt-8">
        <HmrcListTable profiles={profiles} />
      </div>

      <section className="mt-12 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight">Questions</h2>
        <div className="mt-4">
          <FaqList faqs={faqs} />
        </div>
      </section>

      <KeepReading links={keepReading("all")} />
    </div>
  );
}
