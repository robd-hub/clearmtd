import type { Metadata } from "next";
import Link from "next/link";
import { AuthorByline } from "@/components/author-byline";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { KeepReading } from "@/components/keep-reading";
import { UpdatedStamp } from "@/components/updated-stamp";
import {
  freeQuarterlyOnly,
  freeThroughout,
  freeToolCounts as counts,
  freeToolsChecked,
  freeWithCatch,
} from "@/data/free-tools-check";
import { hmrcList } from "@/data/hmrc-software-list";
import { keepReading } from "@/data/hubs";
import type { Faq } from "@/data/launch-pages";
import { profilePath } from "@/data/provider-profiles";
import { providers } from "@/data/providers";
import { joinNames } from "@/lib/links";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";

const path = "/how-many-free-mtd-tools-are-free";
const title = `Free MTD Software: Only ${counts.throughout} of ${counts.free} Stay Free`;
const h1 = "How many free MTD tools are free all the way to the tax return?";
const description = `We checked all ${counts.free} MTD for Income Tax tools HMRC lists as free. ${counts.throughout} stay free through to the tax return. See all ${counts.free}, with sources.`;

export const metadata: Metadata = pageMeta({ title, description, path });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Free software", path: "/free-mtd-software" },
  { name: "How many stay free", path },
];

const linkClass =
  "font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary";

const numbers: { label: string; value: string }[] = [
  { label: "Marked as a free version on HMRC’s list", value: `${counts.free} of ${counts.listed}` },
  { label: "Free through to the tax return", value: String(counts.throughout) },
  { label: "HMRC lists quarterly updates only", value: String(counts.quarterlyOnly) },
  { label: "The return costs extra, or the free deal runs out", value: String(counts.price) },
  { label: "A low limit on records", value: String(counts.limit) },
  { label: "Needs an account with a particular bank", value: String(counts.bank) },
];

const notReadyForJobs = joinNames(
  freeThroughout.filter((tool) => !tool.jobIncome).map((tool) => tool.name),
).replace(/ and ([^,]*)$/, " or $1");

const faqs: Faq[] = [
  {
    question: "How many MTD tools are free?",
    answer: `HMRC’s software finder marked ${counts.free} of its ${counts.listed} products as a free version on ${freeToolsChecked}. ${counts.throughout} of those are free from the first quarterly update to the tax return.`,
  },
  {
    question: "Do free MTD tools ask for a card?",
    answer: `None of the ${counts.throughout + counts.withCatch} free tools that file the tax return says it needs one. Many say on their site that no card is needed.`,
  },
  {
    question: "Can I use a quarterly-only tool and a second one for the return?",
    answer:
      "Yes. You can send your quarterly updates with one recognised product and your tax return with another, as long as both work with Making Tax Digital for Income Tax.",
  },
];

/** Our own review of a tool, where we have one. */
const reviewPaths = new Map(
  hmrcList.products.flatMap((product) => {
    const provider = providers.find((entry) => entry.id === product.providerId);
    return provider ? [[product.productId, profilePath(provider)] as const] : [];
  }),
);

function ToolTable({
  caption,
  noteHeading,
  tools,
}: {
  caption: string;
  noteHeading: string;
  tools: { productId: number; name: string; note: string; source: string }[];
}) {
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-border bg-card">
      <table className="w-full border-collapse text-left text-sm leading-6">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-border text-muted-foreground">
            <th scope="col" className="w-2/5 p-3 font-medium sm:w-1/3">Tool</th>
            <th scope="col" className="p-3 font-medium">{noteHeading}</th>
          </tr>
        </thead>
        <tbody>
          {tools.map((tool) => {
            const review = reviewPaths.get(tool.productId);
            return (
              <tr key={tool.productId} className="border-b border-border align-top last:border-0">
                <th scope="row" className="p-3 font-medium">
                  <a href={tool.source} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {tool.name}
                    <span className="sr-only"> website (opens in a new tab)</span>
                  </a>
                  {review ? (
                    <Link href={review} className="mt-1 block text-xs font-normal text-muted-foreground hover:underline">
                      Our review<span className="sr-only"> of {tool.name}</span>
                    </Link>
                  ) : null}
                </th>
                <td className="p-3 text-foreground">{tool.note}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

const h2 = "font-heading text-3xl tracking-tight text-foreground";
const p = "mt-3 text-base leading-7 text-foreground";

export default function FreeToolsCheckPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: title, description, path, withAuthor: true })} />
      <JsonLd
        data={articleJsonLd({ headline: h1, description, path, section: "Research", citations: [hmrcList.source] })}
      />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs items={crumbs} />
      <header className="mt-6 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">Our research</p>
        <h1 className="mt-2 font-heading text-4xl tracking-tight text-balance text-foreground sm:text-5xl">{h1}</h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          HMRC’s list of Making Tax Digital software has {counts.listed} products, and {counts.free} are marked as a free version. We checked all {counts.free} on {freeToolsChecked}. {counts.throughout} are free from the first quarterly update to the year-end tax return.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
          <AuthorByline />
          <UpdatedStamp path={path} />
        </div>
      </header>

      <div className="mt-8 max-w-3xl space-y-10">
        <section>
          <h2 className={h2}>The numbers</h2>
          <dl className="mt-4 divide-y divide-border rounded-xl border border-border bg-card">
            {numbers.map((row) => (
              <div key={row.label} className="flex items-baseline justify-between gap-4 p-3">
                <dt className="text-base text-foreground">{row.label}</dt>
                <dd className="shrink-0 font-heading text-xl text-foreground">{row.value}</dd>
              </div>
            ))}
          </dl>
          <p className={p}>
            Making Tax Digital for Income Tax asks for four quarterly updates and a tax return each year. A tool that covers only the updates leaves you needing a second one for the return. If you joined in April 2026, your first return this way is due by 31 January 2028.
          </p>
        </section>

        <section>
          <h2 className={h2}>{counts.throughout} are free all the way through</h2>
          <p className={p}>These work with any bank, and we found no end date and no low limit on records.</p>
          <ToolTable caption="Tools that are free through to the tax return" noteHeading="Who the free plan suits" tools={freeThroughout} />
          <h3 className="mt-6 text-lg font-semibold text-foreground">If you also have a job, check one more thing</h3>
          <p className={p}>
            HMRC’s list shows pay from employment as ready in {counts.jobIncome} of those {counts.throughout}. It is not ready in {notReadyForJobs}.
          </p>
        </section>

        <section>
          <h2 className={h2}>{counts.withCatch} file the return, with something attached</h2>
          <ToolTable caption="Free tools with a price, end date, limit or bank account attached" noteHeading="What the maker says" tools={freeWithCatch} />
        </section>

        <section>
          <h2 className={h2}>{counts.quarterlyOnly} list quarterly updates only</h2>
          <p className={p}>
            They include three business banks: Tide, Starling and Lloyds. HMRC’s list shows Tide’s tax return features as in development, so check again before you need to file.
          </p>
          <p className={p}>The full {counts.quarterlyOnly}: {joinNames(freeQuarterlyOnly.map((product) => product.name))}.</p>
        </section>

        <section>
          <h2 className={h2}>Three questions to ask before you sign up</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-base leading-7 text-foreground">
            <li>Does the free plan include the tax return, or only the quarterly updates?</li>
            <li>When does the free deal end, and what does it cost after that?</li>
            <li>Do I need to open a bank account to get it?</li>
          </ol>
          <p className={p}>
            For prices, limits and scores on the tools we review, see{" "}
            <Link href="/free-mtd-software" className={linkClass}>free MTD software</Link>.
          </p>
        </section>

        <section>
          <h2 className={h2}>How we checked</h2>
          <p className={p}>
            We read{" "}
            <a href={hmrcList.source} target="_blank" rel="noopener noreferrer" className={linkClass}>HMRC’s software finder</a>{" "}
            on {freeToolsChecked} and took all {counts.free} products marked as a free version. For the {counts.throughout + counts.withCatch} that list the tax return, we read the maker’s own website. A low limit means one a small business could reach in a normal quarter. See{" "}
            <Link href="/hmrc-recognised-mtd-software" className={linkClass}>every product on HMRC’s list</Link>.
          </p>
          <p className={p}>
            Writing about this? You are welcome to use these numbers with a credit and a link to this page.{" "}
            <Link href="/contact" className={linkClass}>Get in touch</Link> for a quote.
          </p>
        </section>

        <section>
          <h2 className={h2}>Questions</h2>
          <div className="mt-4">
            <FaqList faqs={faqs} />
          </div>
        </section>
      </div>

      <KeepReading links={keepReading("all")} />
    </div>
  );
}
