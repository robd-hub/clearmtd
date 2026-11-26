import Link from "next/link";
import { DeadlineChecker } from "@/components/deadline-checker";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { ProviderExplorer } from "@/components/provider-explorer";
import { VerifiedStamp } from "@/components/verified-stamp";
import { comparisonPages, guidePages, homeFaqs, segmentPages } from "@/data/launch-pages";
import { faqJsonLd, websiteJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={faqJsonLd(homeFaqs)} />
      <header className="max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
          Making Tax Digital for Income Tax
        </p>
        <h1 className="mt-2 font-heading text-4xl tracking-tight text-balance text-foreground sm:text-6xl">
          Find MTD software that files what you actually have to send.
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          An independent UK comparison of HMRC-recognised tools for sole traders and landlords. Verified prices, year-end filing, and which “free” offers depend on a bank account.
        </p>
        <VerifiedStamp className="mt-4" />
      </header>

      <div className="mt-6">
        <DeadlineChecker />
      </div>

      <div className="mt-8">
        <ProviderExplorer
          title="The shortlist"
          intro="Fifteen HMRC-recognised products a sole trader or landlord actually has to choose between. The full finder has more than 170. This one is priced."
        />
      </div>

      <section className="mt-14">
        <h2 className="font-heading text-3xl tracking-tight text-foreground">Start with your situation</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {segmentPages.map((page) => (
            <Link
              key={page.path}
              href={page.path}
              className="rounded-xl border border-border bg-card p-4 hover:border-primary/40"
            >
              <span className="text-xs font-semibold tracking-wide text-primary uppercase">{page.eyebrow}</span>
              <span className="mt-2 block font-heading text-2xl tracking-tight text-foreground">{page.h1}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="font-heading text-3xl tracking-tight">Head to head</h2>
          <ul className="mt-4 space-y-2">
            {comparisonPages.map((page) => (
              <li key={page.slug}>
                <Link href={`/compare/${page.slug}`} className="text-base font-medium text-primary hover:underline">
                  {page.h1}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-heading text-3xl tracking-tight">Thresholds and deadlines</h2>
          <ul className="mt-4 space-y-2">
            {guidePages.map((page) => (
              <li key={page.path}>
                <Link href={page.path} className="text-base font-medium text-primary hover:underline">
                  {page.h1}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-12 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight">Questions</h2>
        <div className="mt-4">
          <FaqList faqs={homeFaqs} />
        </div>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          General information, not tax advice. The rules are HMRC’s — start with{" "}
          <a
            className="font-medium text-primary underline decoration-primary/30 underline-offset-4"
            href="https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax"
            target="_blank"
            rel="noopener noreferrer"
          >
            GOV.UK’s eligibility guidance
          </a>
          . The checker and filters run in your browser. We do not ask for your income figure.
        </p>
      </section>
    </div>
  );
}
