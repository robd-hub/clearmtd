import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { BadgerPicks } from "@/components/badger-picks";
import { DeadlineChecker } from "@/components/deadline-checker";
import { FaqList } from "@/components/faq-list";
import { FileItForMeCard } from "@/components/file-it-for-me-card";
import { FreeDownloads } from "@/components/free-downloads";
import { JsonLd } from "@/components/json-ld";
import { MtdCountdown } from "@/components/mtd-countdown";
import { PhoneFold } from "@/components/phone-fold";
import { ProviderExplorer } from "@/components/provider-explorer";
import { SiteVideo } from "@/components/site-video";
import { VerifiedStamp } from "@/components/verified-stamp";
import { videoForPath } from "@/data/videos";
import { audiencePages, comparisonPages, guidePages, homeFaqs, segmentPages } from "@/data/launch-pages";
import { siteConfig } from "@/config/site";
import { providers } from "@/data/providers";
import { defaultFilters, filterProviders } from "@/lib/filters";
import {
  faqJsonLd,
  organizationJsonLd,
  softwareListJsonLd,
  websiteJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: siteConfig.url },
};

export default function HomePage() {
  const video = videoForPath("/");
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={softwareListJsonLd("MTD for Income Tax software shortlist", filterProviders(defaultFilters))} />
      <JsonLd data={faqJsonLd(homeFaqs)} />
      <header className="pt-2 sm:pt-6 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            Making Tax Digital for Income Tax
          </p>
          <h1 className="mt-3 font-heading text-4xl leading-[1.08] tracking-tight text-balance text-foreground sm:text-6xl">
            Making Tax Digital software, compared for sole traders and landlords
          </h1>
          <p className="mt-5 text-lg leading-7 text-muted-foreground sm:text-xl sm:leading-8">
            Check your start date, then find software that files what you actually have to send.
          </p>
          <VerifiedStamp className="mt-4" />
        </div>
        <MtdCountdown className="mt-6 lg:mt-0" />
      </header>

      <div className="mt-8">
        <DeadlineChecker />
      </div>

      <FreeDownloads placement="home" className="mt-8" />

      {video ? (
        <section className="mt-14 grid gap-6 rounded-2xl border border-border bg-card p-5 sm:p-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">Watch · {Math.round(video.seconds / 60)} minute</p>
            <h2 className="mt-2 font-heading text-3xl tracking-tight text-balance text-foreground sm:text-4xl">New to Making Tax Digital?</h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              The badger explains it in about a minute:
            </p>
            <ul className="mt-3 space-y-2 text-base leading-7 text-foreground">
              <li className="flex gap-2"><span aria-hidden className="text-primary">1.</span>Who it applies to, and what you have to send</li>
              <li className="flex gap-2"><span aria-hidden className="text-primary">2.</span>When you start, from your income</li>
              <li className="flex gap-2"><span aria-hidden className="text-primary">3.</span>How to pick software that works with HMRC</li>
            </ul>
          </div>
          <SiteVideo video={video} caption={false} wide />
        </section>
      ) : null}

      <div className="mt-14">
        <BadgerPicks />
      </div>

      <div className="mt-14">
        <ProviderExplorer
          title="The shortlist"
          intro={`${providers.length} HMRC-recognised products that sole traders and landlords actually choose between. HMRC’s full finder lists more than 170. Every one here is priced.`}
          foldOnPhone
        />
      </div>

      <FileItForMeCard className="mt-10" />

      <section className="mt-16">
        <h2 className="font-heading text-3xl tracking-tight text-foreground sm:text-4xl">Start with your situation</h2>
        <PhoneFold limit={4} noun="situations" className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[...audiencePages, ...segmentPages].map((page) => (
            <Link
              key={page.path}
              href={page.path}
              className="group flex flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <span className="text-xs font-semibold tracking-wide text-primary uppercase">{page.eyebrow}</span>
              <span className="mt-2 block font-heading text-xl leading-snug tracking-tight text-foreground group-hover:text-primary">{page.h1}</span>
            </Link>
          ))}
        </PhoneFold>
      </section>

      <section className="mt-16 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-heading text-3xl tracking-tight sm:text-4xl">Head to head</h2>
          <PhoneFold as="ul" limit={6} noun="comparisons" className="mt-4 divide-y divide-border border-y border-border">
            {comparisonPages.map((page) => (
              <li key={page.slug}>
                <Link href={`/compare/${page.slug}`} className="flex items-center justify-between gap-3 py-3 text-base font-medium text-foreground hover:text-primary">
                  {page.h1}
                  <ArrowRight aria-hidden className="size-4 shrink-0 text-primary" />
                </Link>
              </li>
            ))}
          </PhoneFold>
        </div>
        <div>
          <h2 className="font-heading text-3xl tracking-tight sm:text-4xl">Guides</h2>
          <PhoneFold as="ul" limit={6} noun="guides" className="mt-4 divide-y divide-border border-y border-border">
            {guidePages.map((page) => (
              <li key={page.path}>
                <Link href={page.path} className="flex items-center justify-between gap-3 py-3 text-base font-medium text-foreground hover:text-primary">
                  {page.h1}
                  <ArrowRight aria-hidden className="size-4 shrink-0 text-primary" />
                </Link>
              </li>
            ))}
          </PhoneFold>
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
