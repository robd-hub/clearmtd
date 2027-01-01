import { Check, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import { AuthorByline } from "@/components/author-byline";
import { BadgerHandover } from "@/components/badger-handover";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { InlineText } from "@/components/inline-text";
import { JsonLd } from "@/components/json-ld";
import { KeepReading } from "@/components/keep-reading";
import { ScrollTable } from "@/components/scroll-table";
import { Button } from "@/components/ui/button";
import { UpdatedStamp } from "@/components/updated-stamp";
import {
  askThem,
  fileItForMeChecked,
  fileItForMeFaqs,
  fileItForMePath as path,
  fileItForMeSources,
  filingPrices,
  handOver,
  pickFirm,
  stillYours,
  suits,
} from "@/data/file-it-for-me";
import { getFilingPartner } from "@/lib/links";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";

const h1 = "Can someone file Making Tax Digital for me?";
const description =
  "Hand your spreadsheet to an accountant or bookkeeper and let them file MTD for you. Published prices, what to hand over and what to ask first.";

export const metadata: Metadata = pageMeta({
  title: "Get Someone to File MTD for You: Costs",
  description,
  path,
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "File it for me", path },
];

const h2 = "font-heading text-3xl tracking-tight text-foreground";
const textLink =
  "font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary";

export default function FileItForMePage() {
  const partner = getFilingPartner();
  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: h1, description, path, withAuthor: true })} />
      <JsonLd
        data={articleJsonLd({
          headline: h1,
          description,
          path,
          section: "Guide",
          citations: fileItForMeSources.map((source) => source.url),
        })}
      />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(fileItForMeFaqs)} />
      <Breadcrumbs items={crumbs} />

      <header className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">File it for me</p>
          <h1 className="mt-2 font-heading text-4xl tracking-tight text-balance text-foreground sm:text-5xl">{h1}</h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Yes. An accountant or bookkeeper can take your spreadsheet, send your quarterly updates and file your tax return. The published prices we found start at £249 a year. Here is how to hand it over, and what to ask first.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <AuthorByline />
            <UpdatedStamp path={path} />
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-primary uppercase">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden />
              Checked on GOV.UK {fileItForMeChecked}
            </p>
          </div>
        </div>
        <BadgerHandover className="w-36 max-sm:hidden sm:w-44 lg:mr-10 lg:w-52" />
      </header>

      {partner ? (
        <section className="mt-10 max-w-3xl rounded-2xl border border-primary/30 bg-good-soft p-5 sm:p-6">
          <h2 className="font-heading text-2xl tracking-tight text-foreground">Hand it to {partner.name}</h2>
          {partner.summary ? <p className="mt-2 text-base leading-7 text-foreground">{partner.summary}</p> : null}
          {partner.price ? <p className="mt-2 font-semibold text-foreground">{partner.price}</p> : null}
          <Button
            className="mt-4"
            size="touch"
            nativeButton={false}
            render={
              <a
                href={partner.url}
                target="_blank"
                rel="sponsored noopener noreferrer"
                data-provider="filing-partner"
                data-link="affiliate"
                data-placement="file-it-for-me"
              />
            }
          >
            Visit {partner.name}
            <ExternalLink aria-hidden />
          </Button>
          {partner.checked ? (
            <p className="mt-3 text-xs leading-5 text-muted-foreground">
              {partner.priceSource ? (
                <>
                  Source:{" "}
                  <a href={partner.priceSource} target="_blank" rel="noopener noreferrer" className={textLink}>
                    {partner.name}
                  </a>
                  .{" "}
                </>
              ) : null}
              Last verified {partner.checked}.
            </p>
          ) : null}
        </section>
      ) : null}

      <section className="mt-12">
        <h2 className={h2}>Is it right for you?</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {[
            { heading: "Hand it over if", items: suits.yes },
            { heading: "Do it yourself if", items: suits.no },
          ].map((group) => (
            <div key={group.heading} className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-semibold text-foreground">{group.heading}</h3>
              <ul className="mt-3 space-y-2 text-base leading-7 text-foreground">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check aria-hidden className="mt-1.5 size-4 shrink-0 text-primary" />
                    <span><InlineText text={item} /></span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className={h2}>What it costs</h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-foreground">
          These are firms that publish a price for MTD with an accountant involved, cheapest first. Many local accountants quote only when you ask, so use these as a guide.
        </p>
        <ScrollTable className="mt-4" surface="card">
          <table className="w-full min-w-[48rem] text-left text-sm">
            <thead className="bg-muted/50 text-xs tracking-wide text-muted-foreground uppercase">
              <tr>
                <th scope="col" className="px-3 py-2 font-semibold">Service</th>
                <th scope="col" className="px-3 py-2 font-semibold">Price</th>
                <th scope="col" className="px-3 py-2 font-semibold">You</th>
                <th scope="col" className="px-3 py-2 font-semibold">They</th>
                <th scope="col" className="px-3 py-2 font-semibold">Checked</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filingPrices.map((row) => (
                <tr key={row.service} className="align-top">
                  <th scope="row" className="px-3 py-3 font-medium text-foreground">
                    {row.service}
                    <span className="block text-xs font-normal text-muted-foreground">{row.who}</span>
                  </th>
                  <td className="px-3 py-3 text-foreground">
                    <span className="font-semibold">{row.price}</span>
                    <span className="block text-xs text-muted-foreground">{row.note}</span>
                  </td>
                  <td className="px-3 py-3 text-foreground">{row.you}</td>
                  <td className="px-3 py-3 text-foreground">{row.they}</td>
                  <td className="px-3 py-3">
                    <a href={row.source} target="_blank" rel="noopener noreferrer" className={textLink}>
                      Price page
                    </a>
                    <span className="block text-xs text-muted-foreground">{row.checked}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollTable>
      </section>

      <div className="mt-12 max-w-3xl space-y-12">
        <section>
          <h2 className={h2}>What you hand over</h2>
          <ol className="mt-4 space-y-6">
            {handOver.map((step) => (
              <li key={step.when}>
                <h3 className="font-semibold text-foreground">{step.when}</h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-base leading-7 text-foreground">
                  {step.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-base leading-7 text-foreground">
            <InlineText text="No spreadsheet yet? Ours are free and use HMRC’s own categories: [for landlords](/mtd-landlord-spreadsheet) and [for sole traders](/quarterly-totals-template)." />
          </p>
        </section>

        <section>
          <h2 className={h2}>What stays with you</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-foreground">
            {stillYours.map((item) => <li key={item}><InlineText text={item} /></li>)}
          </ul>
        </section>

        <section>
          <h2 className={h2}>How to pick a firm</h2>
          <dl className="mt-4 space-y-4">
            {pickFirm.map((item) => (
              <div key={item.heading}>
                <dt className="font-semibold text-foreground">{item.heading}</dt>
                <dd className="mt-1 text-base leading-7 text-foreground"><InlineText text={item.text} /></dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <h2 className={h2}>Eight things to ask them</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-7 text-foreground">
            {askThem.map((item) => <li key={item}>{item}</li>)}
          </ol>
        </section>

        <section>
          <h2 className={h2}>Questions</h2>
          <div className="mt-4"><FaqList faqs={fileItForMeFaqs} /></div>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            <InlineText text="Already have an accountant? [Who does what under MTD](/guides/mtd-with-an-accountant)." />
          </p>
        </section>

        <section>
          <h2 className={h2}>Sources</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6">
            {fileItForMeSources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className={textLink}>{source.label}</a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">This is general information, not tax advice.</p>
        </section>
      </div>
      <KeepReading
        links={[
          { href: "/guides/mtd-with-an-accountant", title: "MTD with an accountant", description: "Main and supporting agents, and who does what." },
          { href: "/mtd-bridging-software-for-spreadsheets", title: "Keep your spreadsheet", description: "Bridging software that sends it to HMRC for you." },
          { href: "/free-mtd-software", title: "Free MTD software", description: "If you would rather do it yourself for nothing." },
          { href: "/deadline-checker", title: "Start-date checker", description: "See when MTD starts for you." },
        ]}
      />
    </article>
  );
}
