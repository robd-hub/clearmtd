import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddPairButton } from "@/components/add-pair-button";
import { BadgerPointer } from "@/components/badger-pointer";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ComparisonTable } from "@/components/comparison-table";
import { FaqList } from "@/components/faq-list";
import { InlineText } from "@/components/inline-text";
import { JsonLd } from "@/components/json-ld";
import { ProviderExplorer } from "@/components/provider-explorer";
import { SiteVideo } from "@/components/site-video";
import { UpdatedStamp } from "@/components/updated-stamp";
import { VerifiedStamp } from "@/components/verified-stamp";
import { comparisonPages, getComparison } from "@/data/launch-pages";
import { getProvider } from "@/data/providers";
import { videoForPath } from "@/data/videos";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  govCitations,
  pageMeta,
  softwareListJsonLd,
  webPageJsonLd,
} from "@/lib/seo";

export function generateStaticParams() {
  return comparisonPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getComparison(slug);
  if (!page) return {};
  return pageMeta({
    title: page.title,
    description: page.description,
    path: `/compare/${page.slug}`,
  });
}

export default async function ComparisonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getComparison(slug);
  if (!page) notFound();
  const video = videoForPath(`/compare/${page.slug}`);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Compare", path: "/compare" },
    { name: page.h1, path: `/compare/${page.slug}` },
  ];

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd
        data={webPageJsonLd({
          name: page.h1,
          description: page.description,
          path: `/compare/${page.slug}`,
        })}
      />
      <JsonLd
        data={articleJsonLd({
          headline: page.h1,
          description: page.description,
          path: `/compare/${page.slug}`,
          section: "Comparison",
          abstract: page.verdict,
          byAuthor: false,
          citations: govCitations([page.lede, ...page.paragraphs, ...page.faqs.map((faq) => faq.answer)]),
        })}
      />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={softwareListJsonLd(page.h1, page.ids.map(getProvider))} />
      <JsonLd data={faqJsonLd(page.faqs)} />
      <Breadcrumbs items={crumbs} />
      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <header className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            Head to head
          </p>
          <h1 className="mt-2 font-heading text-4xl tracking-tight text-balance text-foreground sm:text-5xl">
            {page.h1}
          </h1>
          <p className="mt-4 text-lg leading-8 font-semibold text-foreground">{page.verdict}</p>
          <p className="mt-3 text-base leading-7 text-muted-foreground">{page.lede}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <UpdatedStamp path={`/compare/${page.slug}`} />
            <VerifiedStamp />
          </div>
        </header>
        {video ? (
          <SiteVideo video={video} caption={false} className="self-center sm:w-52 sm:shrink-0 lg:w-56" />
        ) : (
          <BadgerPointer className="w-56 self-center sm:w-64 lg:w-80" />
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <AddPairButton ids={[...page.ids]} />
        <Link
          href={`/compare?ids=${page.ids.join(",")}`}
          className="inline-flex h-11 items-center rounded-lg px-2 text-sm font-medium text-primary hover:underline"
        >
          Open this pair in the comparison tray
        </Link>
      </div>

      <section className="mt-8" aria-labelledby="verdict">
        <h2 id="verdict" className="font-heading text-3xl tracking-tight text-foreground">
          Which one to choose
        </h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {page.pick.map((item) => (
            <div key={item.name} className="rounded-xl border border-primary/30 bg-card p-4">
              <h3 className="font-heading text-2xl text-foreground">{item.name}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="side-by-side">
        <h2 id="side-by-side" className="font-heading text-3xl tracking-tight text-foreground">
          Side by side
        </h2>
        <div className="mt-4">
          <ComparisonTable ids={[...page.ids]} />
        </div>
      </section>

      <section className="mt-10 max-w-3xl" aria-labelledby="detail">
        <h2 id="detail" className="font-heading text-3xl tracking-tight text-foreground">
          The detail
        </h2>
        <div className="mt-4 space-y-3">
          {page.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-base leading-7 text-foreground">
              <InlineText text={paragraph} />
            </p>
          ))}
        </div>
      </section>

      <div className="mt-10">
        <ProviderExplorer
          onlyIds={[...page.ids]}
          title="These two in the live finder"
          intro="The same cards as the homepage, limited to this pair. Add a third tool from the full finder, then open Compare."
        />
      </div>

      <section className="mt-12 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight">Questions</h2>
        <div className="mt-4">
          <FaqList faqs={page.faqs} />
        </div>
      </section>

      <aside className="mt-10 grid gap-3 sm:grid-cols-3">
        {page.related.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-xl border border-border bg-card p-4 hover:border-primary/40"
          >
            <span className="font-medium text-foreground">{link.title}</span>
            <span className="mt-1 block text-sm leading-6 text-muted-foreground">{link.description}</span>
          </Link>
        ))}
      </aside>
    </article>
  );
}
