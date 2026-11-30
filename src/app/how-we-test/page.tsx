import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { VerifiedStamp } from "@/components/verified-stamp";
import { providers, yearEndLabel } from "@/data/providers";
import { breadcrumbJsonLd, faqJsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "How MTDbadger tests and ranks MTD software",
  description:
    "How MTDbadger checks HMRC status, prices, year-end filing and free bank deals, and why free tools are not ranked below paid ones.",
  path: "/how-we-test",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "How we test", path: "/how-we-test" },
];

const faqs = [
  {
    question: "Do you test the software by filing a return?",
    answer:
      "No. This guide does not submit updates to HMRC and does not score usability with stars. It checks whether HMRC lists the product, for which submissions and income types, and what the provider currently charges.",
  },
  {
    question: "Why is there no star rating?",
    answer:
      "A star would imply a test we have not run. The order is a published sort: year-end filing, then a lower ongoing price. You can switch it to lowest price or landlord-first.",
  },
  {
    question: "What if a price is wrong?",
    answer:
      "Provider prices move, and some pages hide the number behind a calculator. Cards that we could not tie to a current provider figure say Check provider site. The stamp on each page is November 2026, not a promise that a checkout tomorrow matches it.",
  },
];

export default function HowWeTestPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 *:max-w-3xl">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs items={crumbs} />
      <header className="mt-6">
        <h1 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">
          How we test
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          MTDbadger is an independent guide. HMRC recognition is a technical listing, not a recommendation, and it is not an endorsement of this website.
        </p>
        <VerifiedStamp className="mt-4" />
      </header>

      <div className="mt-8 space-y-8 text-base leading-7">
        <section>
          <h2 className="font-heading text-3xl tracking-tight">What is checked</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Whether the product is on HMRC’s recognised list for Making Tax Digital for Income Tax.</li>
            <li>Whether that listing covers quarterly updates only, or quarterly updates and the tax return.</li>
            <li>Whether it is listed for sole traders, UK property, foreign property, or spreadsheet bridging.</li>
            <li>The ongoing list price, excluding “90% off for six months” and similar introductions.</li>
            <li>Free-with-a-bank conditions, taken from the provider or the bank, including what ends the free period.</li>
          </ul>
        </section>
        <section>
          <h2 className="font-heading text-3xl tracking-tight">What is not checked</h2>
          <p className="mt-3">
            We have not filed a return through each product, and we do not publish a score out of ten. HMRC’s finder lists well over 170 products. This shortlist is for sole traders and landlords choosing a tool, not a dump of every name on the finder. If a price was only a third-party catalogue line and the provider sells several service levels, the card says Check provider site. Provestor is in that category.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-3xl tracking-tight">How Recommended is ordered</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            <li>Tools listed for the year-end tax return, then tools whose year-end filing we could not confirm, then quarterly-only tools.</li>
            <li>A lower ongoing monthly price. Bank-funded “£0” is shown on the card and does not replace the published paid price in the sort, except where the product has no separate paid price.</li>
            <li>If the price is the same, more extras first. A tool gets one point each for spreadsheet bridging, being free through a UK bank, and covering both sole traders and landlords.</li>
            <li>Name, if the price and extras are the same.</li>
          </ol>
          <p className="mt-3">
            Landlord-first puts landlord-only tools ahead of general tools that also handle property, then uses the same year-end, price and extras rules. Lowest price ignores year-end and sorts on the monthly figure. Free tools are not moved down to make room for a commercial link. Hammock and FreeAgent are in the list on these rules whether or not an affiliate URL is configured.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-3xl tracking-tight">Where the November 2026 status came from</h2>
          <p className="mt-3">
            HMRC’s software finder is an interactive tool, not a page with a stable link. The status lines follow finder checks published in November 2026, including a sole-trader and landlord view dated 14 November 2026 for FreeAgent, Hammock, Landlord Studio, Landlord Vision and Provestor, plus provider pricing pages read in the same period. Prices that a provider states as excluding VAT are shown as “+ VAT”. PaTMa states that its prices include VAT.
          </p>
          <p className="mt-3">
            Before you buy, confirm the product is still listed for your income type and, if you need it, for the final declaration. Start with{" "}
            <a
              className="font-medium text-primary underline decoration-primary/30 underline-offset-4"
              href="https://www.gov.uk/guidance/choose-the-right-software-for-making-tax-digital-for-income-tax"
              target="_blank"
              rel="noopener noreferrer"
            >
              GOV.UK’s software guidance
            </a>{" "}
            and the finder linked from that page.
          </p>
        </section>
        <section id="affiliate-links" className="scroll-mt-6">
          <h2 className="font-heading text-3xl tracking-tight">Affiliate links</h2>
          <p className="mt-3">
            Some buttons may take you to a provider through an affiliate link. If you then buy, we may earn a commission, at no extra cost to you. Every affiliate button is labelled Affiliate link, and every other button says Direct link. Commission does not change the order, the badges, or which tools are on the list, and no provider can pay to be included or to move up.
          </p>
        </section>
      </div>

      <section className="mt-10">
        <h2 className="font-heading text-3xl tracking-tight">The shortlist, as recorded</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-card">
                <th className="p-3 font-semibold">Tool</th>
                <th className="p-3 font-semibold">Price shown</th>
                <th className="p-3 font-semibold">Year-end</th>
              </tr>
            </thead>
            <tbody>
              {providers.map((provider) => (
                <tr key={provider.id} className="border-b border-border last:border-0">
                  <td className="p-3 font-medium">{provider.name}</td>
                  <td className="p-3 text-muted-foreground">{provider.priceLabel}</td>
                  <td className="p-3 text-muted-foreground">{yearEndLabel(provider.yearEnd)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-heading text-3xl tracking-tight">Questions</h2>
        <div className="mt-4">
          <FaqList faqs={faqs} />
        </div>
      </section>
    </div>
  );
}
