import { ArrowRight } from "lucide-react";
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
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,21rem)] md:items-start md:gap-8 md:pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-12">
        <header className="max-w-3xl pt-2 sm:pt-6 md:pt-0">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            Making Tax Digital for Income Tax
          </p>
          <h1 className="mt-3 font-heading text-4xl leading-[1.08] tracking-tight text-balance text-foreground sm:text-6xl md:text-5xl lg:text-[3.5rem]">
            Find MTD software that files what you actually have to send.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-7 text-muted-foreground sm:text-xl sm:leading-8 md:text-lg md:leading-7 lg:text-xl lg:leading-8">
            An independent UK comparison of HMRC-recognised tools for sole traders and landlords. Verified prices, year-end filing, and which “free” offers depend on a bank account.
          </p>
          <VerifiedStamp className="mt-4" />
        </header>

        <DeadlineChecker />
      </div>

      <div className="mt-14">
        <ProviderExplorer
          title="The shortlist"
          intro="Fifteen HMRC-recognised products a sole trader or landlord actually has to choose between. The full finder has more than 170. This one is priced."
        />
      </div>

      <section className="mt-16">
        <h2 className="font-heading text-3xl tracking-tight text-foreground sm:text-4xl">Start with your situation</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {segmentPages.map((page) => (
            <Link
              key={page.path}
              href={page.path}
              className="group flex flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <span className="text-xs font-semibold tracking-wide text-primary uppercase">{page.eyebrow}</span>
              <span className="mt-2 block font-heading text-xl leading-snug tracking-tight text-foreground group-hover:text-primary">{page.h1}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-heading text-3xl tracking-tight sm:text-4xl">Head to head</h2>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {comparisonPages.map((page) => (
              <li key={page.slug}>
                <Link href={`/compare/${page.slug}`} className="flex items-center justify-between gap-3 py-3 text-base font-medium text-foreground hover:text-primary">
                  {page.h1}
                  <ArrowRight aria-hidden className="size-4 shrink-0 text-primary" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-heading text-3xl tracking-tight sm:text-4xl">Thresholds and deadlines</h2>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {guidePages.map((page) => (
              <li key={page.path}>
                <Link href={page.path} className="flex items-center justify-between gap-3 py-3 text-base font-medium text-foreground hover:text-primary">
                  {page.h1}
                  <ArrowRight aria-hidden className="size-4 shrink-0 text-primary" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-16 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight sm:text-4xl">Questions</h2>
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
