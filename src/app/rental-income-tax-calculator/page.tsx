import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { KeepReading } from "@/components/keep-reading";
import { RentalTaxCalculator } from "@/components/rental-tax-calculator";
import { ScrollTable } from "@/components/scroll-table";
import { UpdatedStamp } from "@/components/updated-stamp";
import { siteConfig } from "@/config/site";
import { keepReading } from "@/data/hubs";
import {
  rentalExample,
  rentalTax,
  rentalTaxChecked,
  rentalTaxSources,
  rentalTaxYears,
} from "@/lib/rental-tax";
import { breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";
import { personalAllowance, type Region } from "@/lib/take-home";

const path = "/rental-income-tax-calculator";
const name = "Rental income tax calculator";

const description =
  "Work out the Income Tax on your rent, with mortgage interest relief, for 2026 to 2027 and at the higher landlord rates planned from 6 April 2027.";

export const metadata: Metadata = pageMeta({
  title: "Rental Income Tax Calculator 2026-27 and 2027-28",
  description,
  path,
});

const calculatorJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name,
  url: `${siteConfig.url}${path}`,
  description,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
  publisher: { "@id": `${siteConfig.url}/#organization` },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name, path },
];

const gbp = (value: number) => `£${Math.round(value).toLocaleString("en-GB")}`;
const pct = (rate: number) => `${Math.round(rate * 100)}%`;

const [thisYear, nextYear] = rentalTaxYears;
const now = rentalTax(thisYear, rentalExample);
const next = rentalTax(nextYear, rentalExample);

const faqs = [
  {
    question: "Can I deduct mortgage interest from my rent?",
    answer:
      "Not as a cost, if the let is residential and in your own name. Instead your tax bill is cut by a set percentage of the interest: 20% in 2026 to 2027. From 6 April 2027 the percentage follows the new basic rate for property, planned at 24%.",
  },
  {
    question: "Is tax on rent going up in April 2027?",
    answer:
      "Yes, as announced in the October 2026 Budget. Rent will have its own rates of 24%, 44% and 49% in England, Wales and Northern Ireland, instead of 20%, 40% and 45%. The Scottish Government has proposed its own property rates, from 25% to 54%. These rates still need to be passed into law.",
  },
  {
    question: "Why does my salary change the tax on my rent?",
    answer:
      "Your rent is added on top of your other income. If your salary uses up your Personal Allowance and most of the basic rate band, more of your rent is taxed at the higher rate.",
  },
  {
    question: "What if my mortgage interest is more than my profit?",
    answer:
      "The relief is worked out on the lowest of three figures: your mortgage interest, your rental profit, and your income above the Personal Allowance. Any interest left over is carried forward to later years. It cannot create a tax refund.",
  },
  {
    question: "What does the estimate leave out?",
    answer:
      "Savings and dividend income, the £1,000 property allowance, losses and interest brought forward from earlier years, pension contributions, Gift Aid, Marriage Allowance, student loans and the High Income Child Benefit Charge. It does not cover a let owned by a limited company, or commercial property.",
  },
  {
    question: "Does the calculator store my figures?",
    answer: "No. It runs in your browser and nothing is sent to MTDbadger.",
  },
];

function RatesTable({ caption, region }: { caption: string; region: Region }) {
  const rows = nextYear.bands[region];
  return (
    <ScrollTable surface="card">
      <table className="w-full min-w-[30rem] text-left text-sm">
        <caption className="p-4 pb-0 text-left font-semibold">{caption}</caption>
        <thead>
          <tr className="border-b border-border">
            <th className="p-4 font-semibold">Band</th>
            <th className="p-4 font-semibold">Income after allowance</th>
            <th className="p-4 font-semibold">Rate on rent now</th>
            <th className="p-4 font-semibold">From April 2027</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((band, index) => (
            <tr key={band.name} className={index < rows.length - 1 ? "border-b border-border" : undefined}>
              <td className="p-4">{band.name}</td>
              <td className="p-4">
                {Number.isFinite(band.upTo) ? `Up to ${gbp(band.upTo)}` : `Over ${gbp(rows[index - 1].upTo)}`}
              </td>
              <td className="p-4">{pct(thisYear.bands[region][index].property)}</td>
              <td className="p-4">{pct(band.property)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollTable>
  );
}

export default function RentalIncomeTaxPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name, description, path })} />
      <JsonLd data={calculatorJsonLd} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs items={crumbs} />
      <header className="mt-6 max-w-3xl">
        <h1 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">
          Rental income tax calculator
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          See the Income Tax on your rent after mortgage interest relief, for this tax year and at the higher rates planned from 6 April 2027.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
          <UpdatedStamp path={path} />
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-primary uppercase">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden />
            Rates checked {rentalTaxChecked}
          </p>
        </div>
      </header>

      <div className="mt-6">
        <RentalTaxCalculator />
        <p className="mt-3 text-sm text-muted-foreground">
          Self-employed as well?{" "}
          <Link href="/take-home-pay-calculator" className="font-medium text-primary hover:underline">
            Use the take-home pay calculator
          </Link>
          . Have your own site?{" "}
          <Link href="/embed#rental-tax-calculator" className="font-medium text-primary hover:underline">
            Put this calculator on your website for free
          </Link>
          .
        </p>
      </div>

      <section className="mt-10 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight">How the tax on your rent is worked out</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-base leading-7">
          <li>Take your allowable costs off your rent. Leave the mortgage interest out. That is your rental profit.</li>
          <li>Add the profit on top of your other income, after the {gbp(personalAllowance)} Personal Allowance, to find which tax bands it falls in.</li>
          <li>Take off the mortgage interest relief: {pct(thisYear.reliefRate)} of your interest in {thisYear.label}, and a planned {pct(nextYear.reliefRate)} in {nextYear.label}.</li>
        </ol>
        <h3 className="mt-6 font-heading text-2xl tracking-tight">An example</h3>
        <p className="mt-2 text-base leading-7">
          Sam lives in England, earns {gbp(rentalExample.otherIncome)} from a job and lets a flat for {gbp(rentalExample.rent / 12)} a month. The costs are {gbp(rentalExample.costs)} a year and the mortgage interest is {gbp(rentalExample.interest)}.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7">
          <li>Rental profit is {gbp(rentalExample.rent)} minus {gbp(rentalExample.costs)}: {gbp(now.profit)}.</li>
          <li>In {thisYear.label}, tax at 20% is {gbp(now.taxBeforeRelief)}. Relief of {gbp(now.relief)} brings it to {gbp(now.tax)}.</li>
          <li>In {nextYear.label}, tax at 24% is {gbp(next.taxBeforeRelief)}. Relief of {gbp(next.relief)} brings it to {gbp(next.tax)}, which is {gbp(next.tax - now.tax)} more.</li>
        </ul>
      </section>

      <section className="mt-10 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight">Tax rates on rent from April 2027</h2>
        <p className="mt-3 text-base leading-7">
          Rent is taxed at the same rates as a salary until 5 April 2027. After that it gets its own rates, and your Personal Allowance is set against your other income before your rent.
        </p>
        <div className="mt-4 grid gap-4">
          <RatesTable caption="England, Wales and Northern Ireland" region="ruk" />
          <RatesTable caption="Scotland" region="scotland" />
        </div>
        <p className="mt-4 text-base leading-7">
          None of these 2027 rates is final yet. The rates for England and Northern Ireland are in the Finance Bill. The Welsh Government proposes matching rates, subject to a Senedd vote, and the Scottish rates need the Scottish Parliament’s agreement. The Scottish bands shown are the proposed 2027 to 2028 ones. We worked out the 24% relief from HMRC’s rule that relief is given at the property basic rate.
        </p>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">Sources, checked {rentalTaxChecked}:</p>
        <ul className="mt-1 space-y-1 text-sm leading-6">
          {rentalTaxSources.map((source) => (
            <li key={source.href}>
              <a
                className="font-medium text-primary underline decoration-primary/30 underline-offset-4"
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight">Making Tax Digital uses your rent, not your profit</h2>
        <p className="mt-3 text-base leading-7">
          Tax is on your profit, but the Making Tax Digital test looks at your rent before costs. You can owe very little tax and still have to send quarterly updates.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium">
          <Link href="/mtd-threshold-calculator" className="text-primary hover:underline">
            MTD threshold calculator
          </Link>
          <Link href="/making-tax-digital-for-landlords" className="text-primary hover:underline">
            MTD for landlords
          </Link>
          <Link href="/mtd-landlord-spreadsheet" className="text-primary hover:underline">
            Free landlord spreadsheet
          </Link>
        </div>
      </section>

      <section className="mt-10 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight">Questions</h2>
        <div className="mt-4">
          <FaqList faqs={faqs} />
        </div>
      </section>
      <KeepReading links={keepReading("landlord")} />
    </div>
  );
}
