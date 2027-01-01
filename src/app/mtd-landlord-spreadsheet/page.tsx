import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { FileItForMeCard } from "@/components/file-it-for-me-card";
import { FreeDownloads } from "@/components/free-downloads";
import { InlineText } from "@/components/inline-text";
import { JsonLd } from "@/components/json-ld";
import { KeepReading } from "@/components/keep-reading";
import { ShareLinks } from "@/components/share-links";
import { UpdatedStamp } from "@/components/updated-stamp";
import { hmrcCategories } from "@/data/hmrc-categories";
import { keepReading } from "@/data/hubs";
import { landlordSpreadsheetFile, landlordSpreadsheetPath, sa105 } from "@/data/sa105-boxes";
import { longDate } from "@/lib/calendar";
import { breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";

const path = landlordSpreadsheetPath;
const title = "Free MTD Landlord Spreadsheet with SA105 Boxes";
const description =
  "Free landlord income and expenses spreadsheet for Making Tax Digital. HMRC’s property categories, totals by property, quarterly updates and SA105 boxes.";

export const metadata: Metadata = pageMeta({ title, description, path });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "MTD for landlords", path: "/making-tax-digital-for-landlords" },
  { name: "Landlord spreadsheet", path },
];

const sheets = [
  ["Start here", "Set the tax year and name up to 10 properties. Short notes on how it works."],
  ["Records", "One line for each rent payment or bill: date, property, description, HMRC category and amount. The SA105 box fills in by itself."],
  ["Quarterly totals", "Each HMRC category added up for the four updates, from 6 April to the end of each quarter, with the deadline for each. This is what you or your bridging software send."],
  ["Tax return boxes", "The year’s totals under the SA105 UK property boxes, such as box 20 for rents and box 44 for residential finance costs."],
  ["By property", "The year’s totals for each property side by side, so you can see which ones pay their way."],
];

const steps = [
  "Download the spreadsheet and open it in Excel, Google Sheets, Numbers or LibreOffice.",
  "On “Start here”, type the year your tax year starts (2027 for 6 April 2027 to 5 April 2028) and the names of your properties.",
  "Add each rent payment and bill on “Records” as it happens, and pick the property and HMRC category from the drop-downs.",
  "Each quarter, check the totals sheet shows 0 problems, then send the totals with [bridging software](/mtd-bridging-software-for-spreadsheets) or copy them into your MTD software.",
];

const faqs = [
  {
    question: "Can I send this spreadsheet to HMRC?",
    answer:
      "No. HMRC only accepts quarterly updates from HMRC-recognised software. The spreadsheet can be your digital record, and bridging software can read the totals and send them for you.",
  },
  {
    question: "What does pre-mapped to SA105 mean?",
    answer: `Each of HMRC’s MTD property categories is linked to its box on the SA105 UK property pages of the tax return, so the year totals are ready for the return. Box numbers are from the ${sa105.formYear} SA105. HMRC can renumber boxes from year to year, so check them against the return you file.`,
  },
  {
    question: "Why is mortgage interest separate?",
    answer:
      "HMRC asks for residential finance costs, such as mortgage interest on a let home, as their own category, because they get tax relief in a different way from other costs. GOV.UK says you must keep them separate even if you use the simpler records.",
  },
  {
    question: "I have rental income and a trade. Which spreadsheet?",
    answer:
      "Use this one for your property income, and the quarterly totals spreadsheet for your self-employment. They use the same HMRC categories.",
  },
  {
    question: "Does it work for jointly owned or foreign property?",
    answer:
      "Record only your share of a jointly owned property. GOV.UK has extra rules for joint lets in quarterly updates. Foreign property is not covered: HMRC has a different list for it.",
  },
  {
    question: "Does it work in Google Sheets or on a phone?",
    answer:
      "Yes. It is an Excel file (.xlsx) with standard formulas and drop-down lists. Upload it to Google Sheets to use it on your phone, or open it in Excel, Numbers or LibreOffice.",
  },
];

export default function LandlordSpreadsheetPage() {
  const categoryRows = [
    ...hmrcCategories.ukProperty.income.map((name) => ({ name, kind: "Income" })),
    ...hmrcCategories.ukProperty.expenses.map((name) => ({ name, kind: "Expense" })),
  ].map((row) => ({ ...row, box: sa105.boxes.find((b) => b.categories.includes(row.name)) }));
  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: title, description, path })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs items={crumbs} />

      <header className="mt-6 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">Free download for landlords</p>
        <h1 className="mt-2 font-heading text-4xl tracking-tight text-balance text-foreground sm:text-5xl">
          MTD landlord income and expenses spreadsheet
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          Keep your rent and bills for each property under HMRC’s Making Tax Digital categories. The spreadsheet adds up every quarterly update and the year totals for the SA105 tax return boxes, ready for bridging software. Free, and no sign-up.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={landlordSpreadsheetFile}
            download
            className="inline-flex h-11 items-center rounded-lg bg-primary px-5 text-base font-medium text-primary-foreground hover:bg-primary/90"
            data-download="landlord-spreadsheet"
            data-placement="spreadsheet-page"
          >
            Download the spreadsheet (.xlsx)
          </a>
          <span className="text-sm text-muted-foreground">Works in Excel, Google Sheets, Numbers and LibreOffice.</span>
        </div>
        <ShareLinks
          className="mt-5"
          path={path}
          text="Free MTD spreadsheet for landlords: income and expenses by property, quarterly totals and SA105 boxes:"
        />
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
          <UpdatedStamp path={path} />
          <p className="text-xs font-semibold tracking-wide text-primary uppercase">
            Categories and boxes checked {longDate(sa105.checked)}
          </p>
        </div>
      </header>

      <div className="mt-12 max-w-3xl space-y-12">
        <section>
          <h2 className="font-heading text-3xl tracking-tight text-foreground">What’s inside</h2>
          <dl className="mt-4 space-y-4">
            {sheets.map(([name, text]) => (
              <div key={name}>
                <dt className="font-semibold text-foreground">{name}</dt>
                <dd className="mt-1 text-base leading-7 text-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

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
          <h2 className="font-heading text-3xl tracking-tight text-foreground">HMRC categories and their SA105 boxes</h2>
          <p className="mt-3 text-base leading-7 text-foreground">
            The categories are HMRC’s UK property categories for quarterly updates, word for word. The box is where the year’s total goes on the SA105 UK property pages ({sa105.formYear} version).
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/60">
                <tr>
                  <th scope="col" className="px-4 py-2 font-semibold">HMRC category</th>
                  <th scope="col" className="px-4 py-2 font-semibold">SA105 box</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {categoryRows.map((row) => (
                  <tr key={row.name} className="align-top">
                    <td className="px-4 py-2.5">
                      {row.name}
                      <span className="block text-xs text-muted-foreground">{row.kind}</span>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="font-semibold">Box {row.box?.box}</span>
                      <span className="block text-xs text-muted-foreground">{row.box?.label}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            HMRC’s property notes put business travel in box 29 with other allowable expenses. The SA105 asks for the taxable part of a lease premium, so the spreadsheet shows the whole premium and you work out the taxable part at the year end. Capital allowances, private use, losses and the property income allowance are not covered.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-3xl tracking-tight text-foreground">Questions</h2>
          <div className="mt-4">
            <FaqList faqs={faqs} />
          </div>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Have a trade as well?{" "}
            <Link href="/quarterly-totals-template" className="font-medium text-primary underline decoration-primary/30 underline-offset-4">
              Quarterly totals spreadsheet for sole traders
            </Link>
            .
          </p>
        </section>

        <FreeDownloads items={["calendar"]} placement="spreadsheet-page" heading="Never miss a quarterly deadline" />

        <section>
          <h2 className="font-heading text-3xl tracking-tight text-foreground">Sources</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6">
            {[...sa105.sources, ...hmrcCategories.sources].map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">This is general information, not tax advice.</p>
        </section>
      </div>
      <FileItForMeCard className="mt-12 max-w-3xl" topic="spreadsheet" />
      <KeepReading links={keepReading("landlord")} />
    </article>
  );
}
