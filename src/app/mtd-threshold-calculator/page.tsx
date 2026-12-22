import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { KeepReading } from "@/components/keep-reading";
import { ScrollTable } from "@/components/scroll-table";
import { ThresholdCalculator } from "@/components/threshold-calculator";
import { UpdatedStamp } from "@/components/updated-stamp";
import { siteConfig } from "@/config/site";
import { keepReading } from "@/data/hubs";
import { qualifyingChecked, qualifyingSources, thresholdYears } from "@/lib/qualifying-income";
import { breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";

const path = "/mtd-threshold-calculator";
const name = "MTD threshold calculator";

const description =
  "Add up your MTD qualifying income: self-employed takings plus rent, before expenses. Salary does not count. See if you pass £30,000 and when you start.";

export const metadata: Metadata = pageMeta({
  title: "MTD Threshold Calculator: Gross, Not Profit",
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
  { name: name, path },
];

const gbp = (value: number) => `£${value.toLocaleString("en-GB")}`;

const faqs = [
  {
    question: "Is the MTD threshold based on turnover or profit?",
    answer:
      "Turnover. GOV.UK calls it qualifying income: your total self-employment and property income before expenses. A sole trader who takes £34,000 and spends £10,000 has £34,000 of qualifying income, not £24,000.",
  },
  {
    question: "Does my PAYE salary count towards the £30,000 threshold?",
    answer:
      "No. Employment income taxed through PAYE is left out, as are pensions, dividends and your share of a partnership’s profit. Only self-employment and rental income count.",
  },
  {
    question: "Which tax return decides if I start in April 2027?",
    answer:
      "Your 2025 to 2026 return, due by 31 January 2027. If your qualifying income on it is more than £30,000, you use MTD from 6 April 2027. The 2026 to 2027 return decides the £20,000 test for April 2028.",
  },
  {
    question: "What about a property I own with someone else?",
    answer:
      "Only your share counts. Half of £30,000 of rent is £15,000 of qualifying income for each owner. If a letting agent pays you your share after costs, GOV.UK says that figure is the one used.",
  },
  {
    question: "Does the calculator store my figures?",
    answer: "No. It runs in your browser and nothing is sent to MTDbadger.",
  },
];

export default function ThresholdCalculatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name, description, path })} />
      <JsonLd data={calculatorJsonLd} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs items={crumbs} />
      <header className="mt-6 max-w-3xl">
        <h1 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">
          MTD threshold calculator
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          HMRC tests your takings, not your profit, and your salary stays out. Enter your figures and see your qualifying income, and the date you start Making Tax Digital for Income Tax.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
          <UpdatedStamp path={path} />
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-primary uppercase">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden />
            Checked on GOV.UK {qualifyingChecked}
          </p>
        </div>
      </header>

      <div className="mt-6">
        <ThresholdCalculator />
        <p className="mt-3 text-sm text-muted-foreground">
          Have a job as well?{" "}
          <Link href="/guides/mtd-if-you-are-also-employed" className="font-medium text-primary hover:underline">
            How MTD works with a PAYE salary
          </Link>
          . Want your tax bill?{" "}
          <Link href="/take-home-pay-calculator" className="font-medium text-primary hover:underline">
            Use the take-home pay calculator
          </Link>
          . Have your own site?{" "}
          <Link href="/embed#threshold-calculator" className="font-medium text-primary hover:underline">
            Put this calculator on your website for free
          </Link>
          .
        </p>
      </div>

      <section className="mt-10 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight">The three thresholds</h2>
        <p className="mt-3 text-base leading-7">
          Each start date is tested on one tax year’s return. Your qualifying income has to be more than the threshold, so exactly £30,000 does not bring you in from April 2027.
        </p>
        <div className="mt-4">
          <ScrollTable surface="card">
            <table className="w-full min-w-[30rem] text-left text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="p-4 font-semibold">Tax year tested</th>
                  <th className="p-4 font-semibold">Return due</th>
                  <th className="p-4 font-semibold">Qualifying income over</th>
                  <th className="p-4 font-semibold">You start</th>
                </tr>
              </thead>
              <tbody>
                {thresholdYears.map((year, index) => (
                  <tr key={year.id} className={index < thresholdYears.length - 1 ? "border-b border-border" : undefined}>
                    <td className="p-4">{year.label}</td>
                    <td className="p-4">{year.returnDue}</td>
                    <td className="p-4">{gbp(year.threshold)}</td>
                    <td className="p-4">{year.start}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
        </div>
      </section>

      <section className="mt-10 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight">Gross, not profit: a worked example</h2>
        <p className="mt-3 text-base leading-7">
          Alex earns £32,000 from a job, takes £18,000 as a self-employed dog walker and lets a flat for £1,200 a month. Alex’s costs are £9,000 a year.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7">
          <li>Qualifying income is £18,000 plus £14,400 of rent: £32,400.</li>
          <li>The £32,000 salary is left out, and so are the £9,000 of costs.</li>
          <li>Profit is £23,400, under £30,000, but the test uses £32,400, so Alex starts MTD on 6 April 2027.</li>
        </ul>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">Sources, checked {qualifyingChecked}:</p>
        <ul className="mt-1 space-y-1 text-sm leading-6">
          {qualifyingSources.map((source) => (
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
        <h2 className="font-heading text-3xl tracking-tight">Over the line? Pick your software</h2>
        <p className="mt-3 text-base leading-7">
          You need HMRC-recognised software for the quarterly updates. Several tools are free, and some business bank accounts include one.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium">
          <Link href="/#software" className="text-primary hover:underline">
            Compare MTD software
          </Link>
          <Link href="/free-mtd-software" className="text-primary hover:underline">
            Free MTD software
          </Link>
          <Link href="/guides/free-mtd-software-no-credit-card" className="text-primary hover:underline">
            Free tools with no card at sign-up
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
