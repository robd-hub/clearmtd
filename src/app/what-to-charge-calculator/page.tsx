import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { WhatToChargeCalculator } from "@/components/what-to-charge-calculator";
import { siteConfig } from "@/config/site";
import { ratesChecked, taxSources, taxYear, vatRegistration } from "@/lib/take-home";
import { breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";
import { KeepReading } from "@/components/keep-reading";
import { keepReading } from "@/data/hubs";

const path = "/what-to-charge-calculator";

const description =
  "Work out the day rate, hourly rate and turnover a UK sole trader needs to reach a take-home pay in 2026-27, after tax, National Insurance and expenses.";

export const metadata: Metadata = pageMeta({
  title: "What to Charge: Sole Trader Day Rate Calculator",
  description,
  path,
});

const calculatorJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "What to charge calculator for sole traders",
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
  { name: "What to charge calculator", path },
];

const faqs = [
  {
    question: "How does the calculator work out my rate?",
    answer:
      "It starts from the take-home pay you want and works backwards. It finds the profit that leaves that amount after Income Tax, Class 4 National Insurance and your MTD software, adds your other business expenses to get the turnover you need, then divides by the days and hours you can bill.",
  },
  {
    question: "Why not bill five days a week, 52 weeks a year?",
    answer:
      "Nobody gets paid for holidays, bank holidays, sick days or the time spent on admin, quotes and finding work. If you price as if every weekday is billable, you will fall short. Most sole traders bill fewer days than they think.",
  },
  {
    question: "Should I add VAT?",
    answer:
      `Only if you are VAT-registered. Then charge VAT on top of the rate shown, because the VAT you collect goes to HMRC and is not part of your turnover here. You must register for VAT if your taxable turnover goes over £${vatRegistration.threshold.toLocaleString("en-GB")} in 12 months. Checked on GOV.UK ${vatRegistration.checked}.`,
  },
  {
    question: "What does the estimate leave out?",
    answer:
      "Student loan repayments, pension contributions, Marriage Allowance, the £1,000 trading allowance, payments on account, rental income, and any salary, savings or dividend income. It also does not set money aside for quiet months. If any of those apply, your real figure will differ.",
  },
  {
    question: "Does the calculator store my figures?",
    answer: "No. It runs in your browser and nothing is sent to MTDbadger.",
  },
];

export default function WhatToChargePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: "What to charge calculator for sole traders", description, path })} />
      <JsonLd data={calculatorJsonLd} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs items={crumbs} />
      <header className="mt-6 max-w-3xl">
        <h1 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">
          What to charge calculator
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          For sole traders and freelancers. Tell us what you want to take home, and see the day rate, hourly rate and turnover you need after tax, National Insurance, expenses and MTD software.
        </p>
        <p className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-primary uppercase">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden />
          {taxYear} rates, last verified on GOV.UK {ratesChecked}
        </p>
      </header>

      <div className="mt-6">
        <WhatToChargeCalculator />
        <p className="mt-3 text-sm text-muted-foreground">
          Already know your profit?{" "}
          <Link href="/take-home-pay-calculator" className="font-medium text-primary hover:underline">
            Use the take-home pay calculator
          </Link>
          . Have your own site?{" "}
          <Link href="/embed#day-rate-calculator" className="font-medium text-primary hover:underline">
            Put this calculator on your website for free
          </Link>
          .
        </p>
      </div>

      <section className="mt-10 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight">How to use the result</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7">
          <li>Treat the rate as a floor. It covers your take-home, tax and costs, with nothing spare for quiet months.</li>
          <li>Try fewer weeks or days to see how much a slow spell would cost you.</li>
          <li>For fixed-price jobs, estimate the days the job takes and multiply by your day rate.</li>
          <li>Check your turnover against the Making Tax Digital thresholds, so you know when quarterly updates start.</li>
        </ul>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          The calculator uses the same {taxYear} Income Tax and National Insurance rates as our{" "}
          <Link href="/take-home-pay-calculator" className="font-medium text-primary hover:underline">
            take-home pay calculator
          </Link>
          . Sources, checked {ratesChecked}:
        </p>
        <ul className="mt-1 space-y-1 text-sm leading-6">
          {[...taxSources, vatRegistration.source].map((source) => (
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
          From April 2026 many sole traders need software that sends quarterly updates to HMRC. Some HMRC-recognised tools are free, and some business bank accounts include one.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium">
          <Link href="/#software" className="text-primary hover:underline">
            Compare MTD software
          </Link>
          <Link href="/free-mtd-software" className="text-primary hover:underline">
            Free MTD software
          </Link>
          <Link href="/deadline-checker" className="text-primary hover:underline">
            Check when MTD starts for you
          </Link>
        </div>
      </section>

      <section className="mt-10 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight">Questions</h2>
        <div className="mt-4">
          <FaqList faqs={faqs} />
        </div>
      </section>
      <KeepReading links={keepReading("sole")} />
    </div>
  );
}
