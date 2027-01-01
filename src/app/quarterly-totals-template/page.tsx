import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { FileItForMeCard } from "@/components/file-it-for-me-card";
import { InlineText } from "@/components/inline-text";
import { JsonLd } from "@/components/json-ld";
import { VerifiedStamp } from "@/components/verified-stamp";
import { hmrcCategories, quarterlyTemplateFile, type CategoryGroup } from "@/data/hmrc-categories";
import { breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";
import { KeepReading } from "@/components/keep-reading";
import { keepReading } from "@/data/hubs";

const path = "/quarterly-totals-template";
const title = "Free MTD Quarterly Update Spreadsheet Template";
const description =
  "Free MTD quarterly updates spreadsheet. Record income and expenses under HMRC’s own categories for sole traders and landlords, with running totals.";

export const metadata: Metadata = pageMeta({ title, description, path });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Quarterly totals template", path },
];

const checkedDate = new Date(hmrcCategories.checked).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const steps = [
  "Set the tax year. Type the year your tax year starts in, such as 2026 for 6 April 2026 to 5 April 2027.",
  "Record as you go. Add each sale, rent payment or bill on the sole trade or property sheet, with the date, the HMRC category from the drop-down, and the amount.",
  "Read your totals. The totals sheet adds up each category for every update, from 6 April to the end of that quarter, and flags rows with no category or a date outside the tax year.",
  "Send them with HMRC-recognised software. The spreadsheet cannot send anything to HMRC. [Bridging software](/mtd-bridging-software-for-spreadsheets) can read the totals and send them for you.",
];

const faqs = [
  {
    question: "Can I send this spreadsheet to HMRC?",
    answer:
      "No. HMRC only accepts quarterly updates from HMRC-recognised software. A spreadsheet counts as a digital record, but you need bridging software, or full bookkeeping software, to send the figures.",
  },
  {
    question: "Why are the totals cumulative?",
    answer:
      "GOV.UK says each quarterly update covers the tax year so far, from 6 April to the end of the update period. So the second update includes the first quarter as well. If you spot a mistake, you fix it in the next update.",
  },
  {
    question: "Do I have to use every category?",
    answer:
      "Only the ones that apply to you. GOV.UK also says that if turnover from a self-employment, or your UK property turnover, is under £90,000, you can categorise in less detail. Check GOV.UK’s Create digital records page before relying on that.",
  },
  {
    question: "Will my bridging software read it?",
    answer:
      "Most bridges let you pick the cells or columns that hold each total, but some want their own template. Check with your bridging software that it can read this layout before you rely on it. If it cannot, you can still copy the totals across.",
  },
  {
    question: "Does it work in Google Sheets, Numbers or LibreOffice?",
    answer:
      "Yes. It is an Excel file (.xlsx) with standard formulas and drop-down lists. Open it in Excel, or upload it to Google Sheets, Apple Numbers or LibreOffice Calc.",
  },
  {
    question: "Does it cover foreign property or jointly owned property?",
    answer:
      "Not fully. It covers one self-employment and your UK property. HMRC has a shorter category list for foreign property, and extra rules for jointly let property.",
  },
];

function CategoryTable({ caption, groups }: { caption: string; groups: CategoryGroup }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-muted/60">
          <tr>
            <th scope="col" className="px-4 py-2 font-semibold text-foreground">Income</th>
            <th scope="col" className="px-4 py-2 font-semibold text-foreground">Expenses</th>
          </tr>
        </thead>
        <tbody>
          <tr className="align-top">
            <td className="px-4 py-3">
              <ul className="space-y-1.5 text-foreground">
                {groups.income.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </td>
            <td className="px-4 py-3">
              <ul className="space-y-1.5 text-foreground">
                {groups.expenses.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default function QuarterlyTemplatePage() {
  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: title, description, path })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs items={crumbs} />

      <header className="mt-6 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">Free download</p>
        <h1 className="mt-2 font-heading text-4xl tracking-tight text-balance text-foreground sm:text-5xl">
          MTD quarterly totals spreadsheet
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          A free spreadsheet for sole traders and landlords. Record your income and expenses under HMRC’s own Making Tax Digital categories, and it works out the running totals for each quarterly update. No sign-up needed.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={quarterlyTemplateFile}
            download
            className="inline-flex h-11 items-center rounded-lg bg-primary px-5 text-base font-medium text-primary-foreground hover:bg-primary/90"
          >
            Download the spreadsheet (.xlsx)
          </a>
          <span className="text-sm text-muted-foreground">Works in Excel, Google Sheets, Numbers and LibreOffice.</span>
        </div>
        <VerifiedStamp className="mt-6" />
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,42rem)_18rem] lg:items-start">
        <div className="max-w-3xl space-y-10">
          <section>
            <h2 className="font-heading text-3xl tracking-tight text-foreground">How to use it</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-7 text-foreground">
              {steps.map((step) => (
                <li key={step.slice(0, 24)}>
                  <InlineText text={step} />
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="font-heading text-3xl tracking-tight text-foreground">What a quarterly update covers</h2>
            <p className="mt-3 text-base leading-7 text-foreground">
              Each update is a running total from 6 April to the end of the quarter, so you do not send each quarter on its own. The spreadsheet lays out the four standard update periods and their deadlines. You can switch it to calendar quarters if you chose them.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/60">
                  <tr>
                    <th scope="col" className="px-4 py-2 font-semibold">Update</th>
                    <th scope="col" className="px-4 py-2 font-semibold">Covers</th>
                    <th scope="col" className="px-4 py-2 font-semibold">Send by</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[
                    ["1", "6 April to 5 July", "7 August"],
                    ["2", "6 April to 5 October", "7 November"],
                    ["3", "6 April to 5 January", "7 February"],
                    ["4", "6 April to 5 April", "7 May"],
                  ].map(([n, covers, due]) => (
                    <tr key={n}>
                      <td className="px-4 py-2">{n}</td>
                      <td className="px-4 py-2">{covers}</td>
                      <td className="px-4 py-2">{due}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-base leading-7 text-foreground">
              After the fourth update you still finish the year with a tax return. See{" "}
              <Link href="/guides/mtd-quarterly-updates-vs-year-end-tax-return" className="font-medium text-primary underline decoration-primary/30 underline-offset-4">
                quarterly updates and the year-end return
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="font-heading text-3xl tracking-tight text-foreground">HMRC’s categories for sole traders</h2>
            <p className="mt-3 mb-4 text-base leading-7 text-foreground">
              These are the self-employment categories in HMRC’s quarterly update direction, word for word. They are the drop-down list on the sole trade sheet.
            </p>
            <CategoryTable caption="HMRC self-employment categories" groups={hmrcCategories.selfEmployment} />
          </section>

          <section>
            <h2 className="font-heading text-3xl tracking-tight text-foreground">HMRC’s categories for landlords</h2>
            <p className="mt-3 mb-4 text-base leading-7 text-foreground">
              These are HMRC’s UK property categories. All your UK lets count as one property business, so they go on one sheet. Residential finance costs, such as mortgage interest, are listed separately because they get tax relief in a different way from other costs.
            </p>
            <CategoryTable caption="HMRC UK property categories" groups={hmrcCategories.ukProperty} />
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Only have rental income? The{" "}
              <Link href="/mtd-landlord-spreadsheet" className="underline underline-offset-2">
                landlord spreadsheet
              </Link>{" "}
              keeps totals for each property and adds up the SA105 tax return boxes too.
            </p>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              If you let property jointly, read our{" "}
              <Link href="/guides/mtd-jointly-owned-property" className="underline underline-offset-2">
                guide to jointly owned property
              </Link>{" "}
              first: GOV.UK has extra rules on what goes in the quarterly update.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-3xl tracking-tight text-foreground">Questions</h2>
            <div className="mt-4">
              <FaqList faqs={faqs} />
            </div>
          </section>

          <section>
            <h2 className="font-heading text-3xl tracking-tight text-foreground">Sources</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Checked on GOV.UK on {checkedDate}.</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6">
              {hmrcCategories.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              This is general information, not tax advice.
            </p>
          </section>
        </div>

        <aside className="space-y-3">
          <h2 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Related</h2>
          {[
            {
              href: "/mtd-bridging-software-for-spreadsheets",
              title: "Bridging software",
              text: "Send the totals from your spreadsheet to HMRC.",
            },
            {
              href: "/deadline-checker",
              title: "When do you start?",
              text: "Check your Making Tax Digital start date.",
            },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-xl border border-border bg-card p-4 hover:border-primary/40"
            >
              <span className="font-medium text-foreground">{link.title}</span>
              <span className="mt-1 block text-sm leading-6 text-muted-foreground">{link.text}</span>
            </Link>
          ))}
        </aside>
      </div>
      <FileItForMeCard className="mt-12 max-w-3xl" topic="spreadsheet" />
      <KeepReading links={keepReading("all")} />
    </article>
  );
}
