import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DeadlineChecker } from "@/components/deadline-checker";
import { FaqList } from "@/components/faq-list";
import { FreeDownloads } from "@/components/free-downloads";
import { JsonLd } from "@/components/json-ld";
import { SiteVideo } from "@/components/site-video";
import { PageTips } from "@/components/tip-box";
import { VerifiedStamp } from "@/components/verified-stamp";
import { videoForPath } from "@/data/videos";
import { quarterlyDeadlines } from "@/lib/deadlines";
import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";
import { KeepReading } from "@/components/keep-reading";
import { keepReading } from "@/data/hubs";

const description =
  "Check whether MTD for Income Tax starts in April 2026, April 2027, April 2028, or is not yet required. Based on HMRC’s qualifying-income thresholds.";

export const metadata: Metadata = pageMeta({
  title: "MTD for Income Tax start-date checker",
  description,
  path: "/deadline-checker",
});

/** The checker itself, described as a free web tool. */
const checkerJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "MTD for Income Tax start-date checker",
  url: `${siteConfig.url}/deadline-checker`,
  description,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
  publisher: { "@id": `${siteConfig.url}/#organization` },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Start-date checker", path: "/deadline-checker" },
];

const faqs = [
  {
    question: "Which tax return does HMRC use?",
    answer:
      "More than £50,000 on the 2024 to 2025 return meant a start on 6 April 2026. More than £30,000 on the 2025 to 2026 return means 6 April 2027. More than £20,000 on the 2026 to 2027 return means 6 April 2028. The checker maps the income band you choose onto those dates.",
  },
  {
    question: "Do I add rental income and trading income?",
    answer:
      "Yes. Qualifying income is the gross total of self-employment and property income before expenses. Salary, dividends, pensions and partnership profit do not count towards the threshold.",
  },
  {
    question: "What if I am under £20,000?",
    answer:
      "HMRC has not set a start date at or below £20,000 of qualifying income. That can change on a later return. Partnerships are on a timetable that has not been dated.",
  },
  {
    question: "Does the checker store my income?",
    answer:
      "No. It runs in the browser. You pick a band, not a figure, and nothing is sent to MTDbadger.",
  },
];

export default function DeadlinePage() {
  const video = videoForPath("/deadline-checker");
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd
        data={webPageJsonLd({ name: "MTD start-date checker", description, path: "/deadline-checker" })}
      />
      <JsonLd data={checkerJsonLd} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs items={crumbs} />
      <header className="mt-6 max-w-3xl">
        <h1 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">
          MTD start-date checker
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          Pick the band that matches your gross self-employment and property income, and whether that income is from a trade, a rental, or both. The date follows the band. The next steps follow the type of work.
        </p>
        <VerifiedStamp className="mt-4" />
      </header>
      <div className="mt-6">
        <DeadlineChecker variant="full" />
        <p className="mt-3 text-sm text-muted-foreground">
          Not sure of your band?{" "}
          <Link href="/mtd-threshold-calculator" className="font-medium text-primary hover:underline">
            Add up your qualifying income
          </Link>
          . Accountant or landlord site?{" "}
          <Link href="/embed#start-date-checker" className="font-medium text-primary hover:underline">
            Put this checker on your website for free
          </Link>
          .
        </p>
      </div>

      <FreeDownloads placement="deadline-checker" heading="Got your date? Keep it handy" className="mt-8" />

      <PageTips path="/deadline-checker" className="mt-8" />

      <div className="mt-10 grid gap-x-8 gap-y-10 lg:grid-cols-[minmax(0,48rem)_18rem] lg:items-start lg:justify-between">
        <section className="max-w-3xl min-w-0">
          <h2 className="font-heading text-3xl tracking-tight">The three thresholds</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full text-left text-sm [&_td]:p-3 [&_th]:p-3 sm:[&_td]:p-4 sm:[&_th]:p-4">
              <thead>
                <tr className="border-b border-border">
                  <th className="font-semibold">Tax year tested</th>
                  <th className="font-semibold">Qualifying income</th>
                  <th className="font-semibold">Start using MTD</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td>2024 to 2025</td>
                  <td>More than £50,000</td>
                  <td>6 April 2026</td>
                </tr>
                <tr className="border-b border-border">
                  <td>2025 to 2026</td>
                  <td>More than £30,000</td>
                  <td>6 April 2027</td>
                </tr>
                <tr>
                  <td>2026 to 2027</td>
                  <td>More than £20,000</td>
                  <td>6 April 2028</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Source:{" "}
            <a
              className="font-medium text-primary underline decoration-primary/30 underline-offset-4"
              href="https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax"
              target="_blank"
              rel="noopener noreferrer"
            >
              GOV.UK — find out if and when you need to use MTD for Income Tax
            </a>
            . This table is a summary, not a substitute for that page.
          </p>
        </section>
        {video ? <SiteVideo video={video} className="lg:col-start-2 lg:row-span-2 lg:row-start-1" /> : null}

        <section className="max-w-3xl min-w-0 lg:col-start-1">
          <h2 className="font-heading text-3xl tracking-tight">Standard quarterly deadlines</h2>
          <p className="mt-3 text-base leading-7">
            These are the standard update periods, as GOV.UK lists them. Each update covers the tax year so far, from 6 April to the end of the period. Some software also offers calendar periods from 1 April. The final declaration is due by 31 January after the tax year, which is a different submission from these four updates.
          </p>
          <ul className="mt-4 divide-y divide-border rounded-xl border border-border bg-card">
            {quarterlyDeadlines.map((row) => (
              <li key={row.period} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                <span>{row.period}</span>
                <span className="font-semibold">Due {row.due}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-6">
            <Link className="font-medium text-primary hover:underline" href="/guides/mtd-quarterly-updates-vs-year-end-tax-return">
              Quarterly updates versus the year-end return
            </Link>
            {" · "}
            <a
              className="font-medium text-primary hover:underline"
              href="https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/send-quarterly-updates"
              target="_blank"
              rel="noopener noreferrer"
            >
              GOV.UK — send quarterly updates
            </a>
          </p>
        </section>
      </div>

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
