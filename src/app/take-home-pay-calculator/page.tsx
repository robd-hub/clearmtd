import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { TakeHomeCalculator } from "@/components/take-home-calculator";
import { siteConfig } from "@/config/site";
import { providers } from "@/data/providers";
import {
  allowanceTaperStart,
  class2,
  class4,
  incomeTaxBands,
  personalAllowance,
  ratesChecked,
  taxSources,
  taxYear,
} from "@/lib/take-home";
import { breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";
import { KeepReading } from "@/components/keep-reading";
import { keepReading } from "@/data/hubs";
import { ScrollTable } from "@/components/scroll-table";

const path = "/take-home-pay-calculator";

const description =
  "Estimate your take-home pay as a UK sole trader or landlord for 2026 to 2027, after Income Tax, Class 4 National Insurance and the cost of MTD software.";

export const metadata: Metadata = pageMeta({
  title: "Sole trader take-home pay calculator 2026-27",
  description,
  path,
});

const calculatorJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Sole trader take-home pay calculator",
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
  { name: "Take-home pay calculator", path },
];

const gbp = (value: number) => `£${value.toLocaleString("en-GB")}`;
const pct = (rate: number) => `${Math.round(rate * 100)}%`;

const faqs = [
  {
    question: "What counts as profit?",
    answer:
      "Your sales or fees for the tax year, minus allowable business expenses. For rentals, the rent minus allowable property costs. Use the figures you would put on your tax return.",
  },
  {
    question: "Why is the MTD software cost taken off before tax?",
    answer:
      "Software you use to keep business or rental records is an allowable expense, so it lowers your taxable profit. That is why the calculator shows what it costs after the tax and National Insurance it saves. Leave it out of your profit figure so it is not counted twice.",
  },
  {
    question: "Does rental profit pay National Insurance?",
    answer:
      "Not usually. Class 4 National Insurance is on self-employed trading profit. Rental profit from an ordinary letting business pays Income Tax but not Class 4.",
  },
  {
    question: "What does the estimate leave out?",
    answer:
      "Student loan repayments, pension contributions, Marriage Allowance, the £1,000 trading and property allowances, relief for mortgage interest on rentals, payments on account, and any salary, savings or dividend income. If any of those apply, your real figure will differ.",
  },
  {
    question: "Does the calculator store my figures?",
    answer: "No. It runs in your browser and nothing is sent to MTDbadger.",
  },
];

function cheapestPaidMonthly() {
  const paid = providers
    .map((provider) => provider.sortMonthlyExVat)
    .filter((value): value is number => value !== null && value > 0);
  return paid.length > 0 ? Math.min(...paid) : 0;
}

function bandRows(region: "ruk" | "scotland") {
  let floor = 0;
  return incomeTaxBands[region].map((band) => {
    const from = floor === 0 ? 0 : floor + 1;
    const to = Number.isFinite(band.upTo) ? band.upTo : null;
    floor = to ?? floor;
    return {
      name: band.name,
      rate: pct(band.rate),
      range: to ? (from === 0 ? `Up to ${gbp(to)}` : `${gbp(from)} to ${gbp(to)}`) : `Over ${gbp(floor)}`,
    };
  });
}

function RatesTable({ caption, rows }: { caption: string; rows: { name: string; rate: string; range: string }[] }) {
  return (
    <ScrollTable surface="card">
      <table className="w-full min-w-[28rem] text-left text-sm">
        <caption className="p-4 pb-0 text-left font-semibold">{caption}</caption>
        <thead>
          <tr className="border-b border-border">
            <th className="p-4 font-semibold">Band</th>
            <th className="p-4 font-semibold">Rate</th>
            <th className="p-4 font-semibold">Income after allowance</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.name} className={index < rows.length - 1 ? "border-b border-border" : undefined}>
              <td className="p-4">{row.name}</td>
              <td className="p-4">{row.rate}</td>
              <td className="p-4">{row.range}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollTable>
  );
}

export default function TakeHomePayPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: "Sole trader take-home pay calculator", description, path })} />
      <JsonLd data={calculatorJsonLd} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs items={crumbs} />
      <header className="mt-6 max-w-3xl">
        <h1 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">
          Take-home pay calculator
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          For sole traders, freelancers and landlords. Enter your profit for the year and see what is left after Income Tax, Class 4 National Insurance and the cost of your MTD software.
        </p>
        <p className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-primary uppercase">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden />
          {taxYear} rates, checked on GOV.UK {ratesChecked}
        </p>
      </header>

      <div className="mt-6">
        <TakeHomeCalculator cheapestPaidMonthly={cheapestPaidMonthly()} />
        <p className="mt-3 text-sm text-muted-foreground">
          Not sure when MTD starts for you?{" "}
          <Link href="/deadline-checker" className="font-medium text-primary hover:underline">
            Use the start-date checker
          </Link>
          . Want to work out your day rate instead?{" "}
          <Link href="/what-to-charge-calculator" className="font-medium text-primary hover:underline">
            Use the what to charge calculator
          </Link>
          . Pay mortgage interest on a let?{" "}
          <Link href="/rental-income-tax-calculator" className="font-medium text-primary hover:underline">
            Use the rental income tax calculator
          </Link>
          . Have your own site?{" "}
          <Link href="/embed#take-home-calculator" className="font-medium text-primary hover:underline">
            Put this calculator on your website for free
          </Link>
          .
        </p>
      </div>

      <section className="mt-10 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight">Rates used for {taxYear}</h2>
        <p className="mt-3 text-base leading-7">
          The Personal Allowance is {gbp(personalAllowance)}. It goes down by £1 for every £2 of income over{" "}
          {gbp(allowanceTaperStart)}, so it is gone at {gbp(125_140)}. The bands below apply to income after the allowance, as GOV.UK lists them.
        </p>
        <div className="mt-4 grid gap-4">
          <RatesTable caption="Income Tax in England, Wales and Northern Ireland" rows={bandRows("ruk")} />
          <RatesTable caption="Income Tax in Scotland" rows={bandRows("scotland")} />
        </div>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7">
          <li>
            Class 4 National Insurance: {pct(class4.mainRate)} on self-employed profit from {gbp(class4.lowerProfitsLimit)} to{" "}
            {gbp(class4.upperProfitsLimit)}, then {pct(class4.additionalRate)} above that. It is the same across the UK.
          </li>
          <li>
            Class 2 National Insurance: nothing to pay. With profit of {gbp(class2.smallProfitsThreshold)} or more it is treated as paid. Below that you can choose to pay £{class2.weeklyRate.toFixed(2)} a week to protect your State Pension record.
          </li>
        </ul>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          Sources, checked {ratesChecked}:
        </p>
        <ul className="mt-1 space-y-1 text-sm leading-6">
          {taxSources.map((source) => (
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
        <h2 className="font-heading text-3xl tracking-tight">Keep the software cost down</h2>
        <p className="mt-3 text-base leading-7">
          From April 2026 many sole traders and landlords need software that sends quarterly updates to HMRC. Some HMRC-recognised tools are free, and some business bank accounts include one.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium">
          <Link href="/#software" className="text-primary hover:underline">
            Compare MTD software
          </Link>
          <Link href="/free-mtd-software" className="text-primary hover:underline">
            Free MTD software
          </Link>
          <Link href="/free-mtd-software-via-uk-banks" className="text-primary hover:underline">
            Free with a business bank account
          </Link>
        </div>
      </section>

      <section className="mt-10 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight">Questions</h2>
        <div className="mt-4">
          <FaqList faqs={faqs} />
        </div>
      </section>
      <KeepReading links={keepReading("all")} />
    </div>
  );
}
