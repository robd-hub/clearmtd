import type { Metadata } from "next";
import Link from "next/link";
import { PickRules } from "@/components/badger-picks";
import { BadgerChart } from "@/components/badger-chart";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { VerifiedStamp } from "@/components/verified-stamp";
import { scoreCheckedLabel, scoreCriteria } from "@/data/badger-scores";
import { badgerTests, testedCriteria } from "@/data/badger-tests";
import { providers, yearEndLabel } from "@/data/providers";
import { affiliatePartnerNames, joinNames } from "@/lib/links";
import { badgerPicks } from "@/lib/picks";
import { breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";
import { KeepReading } from "@/components/keep-reading";
import { keepReading } from "@/data/hubs";
import { ScrollTable } from "@/components/scroll-table";

const title = "How MTDbadger tests and ranks MTD software";
const description =
  "How MTDbadger checks HMRC status, prices, year-end filing and free bank deals, and why free tools are not ranked below paid ones.";

export const metadata: Metadata = pageMeta({ title, description, path: "/how-we-test" });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "How we test", path: "/how-we-test" },
];

const faqs = [
  {
    question: "Do you test the software by filing a return?",
    answer:
      "Not as part of a test. We don’t connect a tool to HMRC to score it, and we never link a bank account. The one tool we have connected is Hammock, which we have used for real for five months and filed quarterly through. In December 2026 we signed up to the most-viewed tools and used them up to the HMRC connection step. The filing mark still comes from HMRC’s listing and the provider’s own pages.",
  },
  {
    question: "Is the Badger Score a star rating?",
    answer:
      "No. It is a mark out of 100 from fixed criteria. Tools we have tested or checked are marked on seven criteria, including ease of setup and use. The rest have a desk score from what each provider publishes.",
  },
  {
    question: "What if a price is wrong?",
    answer:
      "Provider prices move, and some pages hide the number behind a calculator. Cards that we could not tie to a current provider figure say Check provider site. Each card shows the date we last verified it, which is not a promise that a checkout tomorrow matches it.",
  },
];

export default function HowWeTestPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 *:max-w-3xl">
      <JsonLd data={webPageJsonLd({ name: title, description, path: "/how-we-test" })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs items={crumbs} />
      <div className="mt-6 flex max-w-none! flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <header className="max-w-3xl">
          <h1 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">
            How we test
          </h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            MTDbadger is an independent guide. HMRC recognition is a technical listing, not a recommendation, and it is not an endorsement of this website.
          </p>
          <VerifiedStamp className="mt-4" />
        </header>
        <BadgerChart className="w-40 self-center sm:w-48 lg:w-56" />
      </div>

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
            We do not connect to HMRC to test a tool or link bank accounts, so filing coverage always comes from HMRC’s listing and the provider’s own pages. The one tool we have connected is Hammock, which we have used for real for five months and filed quarterly through. We have not filed a year-end return with any tool. HMRC’s finder lists well over 170 products. This shortlist is for sole traders and landlords choosing a tool, not a dump of every name on the finder. If a price was only a third-party catalogue line and the provider sells several service levels, the card says Check provider site. Provestor is in that category.
          </p>
        </section>
        <section id="badger-score" className="scroll-mt-6">
          <h2 className="font-heading text-3xl tracking-tight">The Badger Score</h2>
          <p className="mt-3">
            The Badger Score is our own mark out of 100. The full marking guide, with what earns each mark and how software providers can send corrections, is on <Link href="/badger-score" className="font-medium text-primary hover:underline">How the Badger Score works</Link>. Each tool is marked on what it is built for, so a spreadsheet bridging tool is not marked down for lacking bank feeds it never claims to offer. We score the tool as a whole: a feature on any plan counts, and value uses the cheapest plan that files. The card says when a feature needs a paid plan.
          </p>
          <p className="mt-3">
            Scores come in three kinds, and each card says which one it shows:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <span className="font-semibold">Badger tested</span>: we signed up and used the app, at least up to the point where it asks to connect to HMRC.
            </li>
            <li>
              <span className="font-semibold">Badger checked</span>: we went through the website, pricing and help pages and started sign-up, but did not get inside the app. Ease of use gets a cautious 3 out of 5.
            </li>
            <li>
              <span className="font-semibold">Desk score</span>: marked only from published information, with no mark for ease of use.
            </li>
          </ul>
          <p className="mt-3">
            In December 2026 we tested or checked {Object.keys(badgerTests).length} tools. A tool built for both sole traders and landlords gets a score for each, and the finder uses the one that matches your choice. Tested and checked tools are marked 0 to 5 on seven criteria, weighted like this:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {testedCriteria.map((criterion) => (
              <li key={criterion.id}>
                <span className="font-semibold">{criterion.label}</span>: {criterion.weight} points.
              </li>
            ))}
          </ul>
          <p className="mt-3">
            A 0 for filing coverage caps the total at 40. Because the weights differ from the desk score, tested and checked tools are listed before desk-scored ones.
          </p>
          <p className="mt-3">
            The other tools have a desk score from published information, checked on {scoreCheckedLabel}. We read the provider’s own pages and HMRC’s listing, not reviews or third-party sites. Each tool gets 0 to 5 on six criteria, weighted like this:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {scoreCriteria.map((criterion) => (
              <li key={criterion.id}>
                <span className="font-semibold">{criterion.label}</span>: {criterion.weight} points.
              </li>
            ))}
          </ul>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Filing coverage: 5 if HMRC lists the tool for the year-end return as well as quarterly updates, 3 if it is listed for quarterly updates only.</li>
            <li>Getting records in: bank feeds, receipt capture and spreadsheet import or bridging. A bridging-only tool gets 3.</li>
            <li>Value for money: 5 for £0 including filing, 4 up to £5 a month, 3 up to £10, 2 up to £15 or where no clear price is published, and 1 above £15. Bank tools count as £0 for that bank’s customers.</li>
            <li>Fit for its users: how well it suits the people it says it is for, such as per-property tracking for landlords.</li>
            <li>Help and support: the support channels the provider publishes.</li>
            <li>Transparency: one point each for a clear published price that says whether VAT is included, published support channels, a published way to export your data, and published cancellation terms, plus one.</li>
          </ul>
          <p className="mt-3">
            Each software profile shows the marks, what we found and the pages we used. Affiliate links never change a mark. When we test another tool, or a provider changes its plans, we update the score and its date.
          </p>
        </section>
        <section id="badgers-picks" className="scroll-mt-6">
          <h2 className="font-heading text-3xl tracking-tight">How Badger’s picks are chosen</h2>
          <p className="mt-3">
            A Badger’s pick tag marks one tool for each kind of user: landlords, sole traders, people who are both, and people who want software free through their bank. Today’s picks are{" "}
            {badgerPicks.map((pick, index) => (
              <span key={pick.group.id}>
                {index > 0 ? (index === badgerPicks.length - 1 ? " and " : ", ") : ""}
                <Link href={`/software/${pick.provider.id}`} className="font-medium text-primary hover:underline">
                  {pick.provider.name}
                </Link>{" "}
                ({pick.group.heading.toLowerCase()})
              </span>
            ))}
            . The rules are:
          </p>
          <div className="mt-3">
            <PickRules />
          </div>
          <p className="mt-3">
            When a score or a price changes, the picks are worked out again from the same rules.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-3xl tracking-tight">How Recommended is ordered</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            <li>Tools listed for the year-end tax return, then tools whose year-end filing we could not confirm, then quarterly-only tools.</li>
            <li>Tools we have tested or checked, then tools with a desk score.</li>
            <li>A higher Badger Score, using the sole trader or landlord score that matches your choice. With no choice, a tool’s lower score counts.</li>
            <li>If the scores match, a lower ongoing monthly price. Bank-funded “£0” is shown on the card and does not replace the published paid price in the sort, except where the product has no separate paid price.</li>
            <li>If the price is the same, more extras first. A tool gets one point each for spreadsheet bridging, being free through a UK bank, and covering both sole traders and landlords.</li>
            <li>Name, if the price and extras are the same.</li>
          </ol>
          <p className="mt-3">
            Landlord-first puts landlord-only tools ahead of general tools that also handle property, then uses the same year-end, Badger Score, price and extras rules. Lowest price ignores year-end and sorts on the monthly figure. Free tools are not moved down to make room for a commercial link. Hammock and FreeAgent are in the list on these rules whether or not an affiliate URL is configured.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-3xl tracking-tight">Where the HMRC status came from</h2>
          <p className="mt-3">
            HMRC’s software finder is an interactive tool. We first read it in November 2026 and read its full list again on 15 December 2026, when it showed 194 products, and we read each provider’s pricing page at the same time. Where a provider page would not show a price, the card says so and keeps its earlier date. Prices that a provider states as excluding VAT are shown as “+ VAT”. PaTMa and Coconut state that their prices include VAT.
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
            Some buttons may take you to a provider through an affiliate link. If you then buy, we may earn a commission, at no extra cost to you. Commission does not change the order, the Badger Scores, the badges, or which tools are on the list, and no provider can pay to be included or to move up.
          </p>
          {affiliatePartnerNames().length > 0 ? (
            <p className="mt-3">
              We currently have an affiliate link with {joinNames(affiliatePartnerNames())}. If you sign up through it, we may earn a commission. Its score and its place in the list are worked out with the same rules as every other tool, from the provider’s published pages and HMRC’s listing.
            </p>
          ) : null}
        </section>
      </div>

      <section className="mt-10">
        <h2 className="font-heading text-3xl tracking-tight">The shortlist, as recorded</h2>
        <ScrollTable className="mt-4">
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
        </ScrollTable>
      </section>

      <section className="mt-10">
        <h2 className="font-heading text-3xl tracking-tight">Questions</h2>
        <div className="mt-4">
          <FaqList faqs={faqs} />
        </div>
      </section>
      <KeepReading links={keepReading("all")} />
    </div>
  );
}
