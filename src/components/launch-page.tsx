import Link from "next/link";
import { BestSoftwareTable } from "@/components/best-software-table";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { InlineText } from "@/components/inline-text";
import { AudienceHub } from "@/components/audience-hub";
import { AuthorByline } from "@/components/author-byline";
import { JsonLd } from "@/components/json-ld";
import { ProviderExplorer } from "@/components/provider-explorer";
import { SiteVideo } from "@/components/site-video";
import { TestingNote } from "@/components/testing-note";
import { PageTips } from "@/components/tip-box";
import { UpdatedStamp } from "@/components/updated-stamp";
import { VerifiedStamp } from "@/components/verified-stamp";
import { bestTableSize, type LaunchPage } from "@/data/launch-pages";
import type { HubAudience } from "@/data/hubs";
import { videoForPath } from "@/data/videos";
import { defaultFilters, filterProviders } from "@/lib/filters";
import { cn } from "@/lib/utils";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  govCitations,
  softwareListJsonLd,
  webPageJsonLd,
} from "@/lib/seo";

/**
 * Guides put the article first and the software tiles after it, because
 * people arrive to read the article. Segment pages keep the tiles first.
 */
export function LaunchArticle({
  page,
  articleFirst = false,
  beforeExplorer,
  afterArticle,
  hub,
}: {
  page: LaunchPage;
  articleFirst?: boolean;
  /** Shown just above the software tiles, such as a page-specific picker. */
  beforeExplorer?: React.ReactNode;
  /** Shown straight after the written article, such as a free downloads box. */
  afterArticle?: React.ReactNode;
  /** Show the hub of every page for this audience at the end. */
  hub?: HubAudience;
}) {
  // Guides and the plain-English audience pages are written articles; the
  // software shortlists are mainly lists, so they stay plain web pages.
  const isArticle = articleFirst;
  const copy = [
    page.lede,
    ...page.sections.flatMap((section) => [...section.paragraphs, ...(section.bullets ?? [])]),
    ...page.faqs.map((faq) => faq.answer),
  ];
  const video = videoForPath(page.path);
  const listed = filterProviders({ ...defaultFilters, ...page.preset }, page.onlyIds);
  const explorer = (
    <div className={articleFirst ? "mt-12" : "mt-8"}>
      {beforeExplorer ? <div className="mb-12">{beforeExplorer}</div> : null}
      <ProviderExplorer
        preset={page.preset}
        onlyIds={page.onlyIds}
        title={page.explorerTitle}
        intro={page.explorerIntro}
      />
    </div>
  );
  const body = (
    <div className={cn(
      "grid gap-10 lg:grid-cols-[minmax(0,42rem)_18rem] lg:items-start",
      articleFirst ? "mt-8" : "mt-12",
    )}>
      <div className="max-w-3xl space-y-8">
        {video ? (
          <section>
            <h2 className="font-heading text-3xl tracking-tight text-foreground">The short version</h2>
            <SiteVideo video={video} className="mt-4" />
          </section>
        ) : null}
        {page.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-heading text-3xl tracking-tight text-foreground">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="mt-3 text-base leading-7 text-foreground">
                <InlineText text={paragraph} />
              </p>
            ))}
            {section.bullets ? (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-foreground">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>
                    <InlineText text={bullet} />
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        <section>
          <h2 className="font-heading text-3xl tracking-tight text-foreground">Questions</h2>
          <div className="mt-4">
            <FaqList faqs={page.faqs} />
          </div>
        </section>
      </div>
      <aside className="space-y-3">
        <h2 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Related
        </h2>
        {page.related.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block rounded-xl border border-border bg-card p-4 hover:border-primary/40"
          >
            <span className="font-medium text-foreground">{link.title}</span>
            <span className="mt-1 block text-sm leading-6 text-muted-foreground">
              {link.description}
            </span>
          </Link>
        ))}
      </aside>
    </div>
  );
  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: page.h1, description: page.description, path: page.path, withAuthor: true })} />
      {isArticle ? (
        <JsonLd
          data={articleJsonLd({
            headline: page.h1,
            description: page.description,
            path: page.path,
            section: page.eyebrow,
            citations: govCitations(copy),
          })}
        />
      ) : null}
      <JsonLd data={breadcrumbJsonLd(page.crumbs)} />
      <JsonLd data={softwareListJsonLd(page.explorerTitle, listed)} />
      <JsonLd data={faqJsonLd(page.faqs)} />
      <Breadcrumbs items={page.crumbs} />
      <header className="mt-6 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
          {page.eyebrow}
        </p>
        <h1 className="mt-2 font-heading text-4xl tracking-tight text-balance text-foreground sm:text-5xl">
          {page.h1}
        </h1>
        {page.verdict ? (
          <p className="mt-4 text-lg leading-8 font-semibold text-foreground">{page.verdict}</p>
        ) : null}
        <p className={cn("text-muted-foreground", page.verdict ? "mt-3 text-base leading-7" : "mt-4 text-lg leading-8")}>
          <InlineText text={page.lede} />
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
          <AuthorByline />
          <UpdatedStamp path={page.path} />
          <VerifiedStamp />
        </div>
      </header>
      <PageTips path={page.path} className="mt-6" />
      {articleFirst ? null : (
        <BestSoftwareTable size={bestTableSize} filters={page.preset} onlyIds={page.onlyIds} className="mt-8" />
      )}
      {articleFirst ? null : <TestingNote className="mt-8" />}

      {articleFirst ? body : explorer}
      {articleFirst ? afterArticle : null}
      {articleFirst ? explorer : body}
      {articleFirst ? null : afterArticle}
      {hub ? <AudienceHub audience={hub} /> : null}
    </article>
  );
}
