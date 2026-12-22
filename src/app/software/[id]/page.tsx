import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { HomepageSnapshot } from "@/components/homepage-snapshot";
import { JsonLd } from "@/components/json-ld";
import { ProviderCard } from "@/components/provider-card";
import { KeepReading } from "@/components/keep-reading";
import { VerifiedStamp } from "@/components/verified-stamp";
import { keepReading } from "@/data/hubs";
import { VisitProviderButton } from "@/components/visit-provider-button";
import {
  profileAlternatives,
  profileComparisons,
  profileFacts,
  profileFaqs,
  profileLede,
  profileMeta,
  profilePath,
} from "@/data/provider-profiles";
import {
  badgerTotal,
  getBadgerScore,
  scoreCheckedLabel,
  scoreCriteria,
} from "@/data/badger-scores";
import {
  audienceWord,
  getBadgerTest,
  testedCriteria,
  testedTotal,
  testKindDetail,
  testKindLabel,
  type TestAudience,
} from "@/data/badger-tests";
import { providers, yearEndLabel } from "@/data/providers";
import { featureSources } from "@/data/provider-features";
import {
  badgerReviewJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  pageMeta,
  softwareListJsonLd,
  webPageJsonLd,
} from "@/lib/seo";

export function generateStaticParams() {
  return providers.map((provider) => ({ id: provider.id }));
}

function findProvider(id: string) {
  return providers.find((provider) => provider.id === id);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const provider = findProvider(id);
  if (!provider) return {};
  return pageMeta({ ...profileMeta(provider), path: profilePath(provider) });
}

export default async function SoftwareProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const provider = findProvider(id);
  if (!provider) notFound();

  const path = profilePath(provider);
  const meta = profileMeta(provider);
  const faqs = profileFaqs(provider);
  const comparisons = profileComparisons(provider);
  const alternatives = profileAlternatives(provider);
  const score = getBadgerScore(provider.id);
  const test = getBadgerTest(provider.id);
  const testedAudiences: { audience: TestAudience; result: NonNullable<typeof test>["sole"] }[] = test
    ? [
        ...(test.sole ? [{ audience: "sole" as const, result: test.sole }] : []),
        ...(test.landlord ? [{ audience: "landlord" as const, result: test.landlord }] : []),
      ]
    : [];
  const sources = [...provider.sources];
  for (const extra of [
    ...(test?.sources ?? []),
    ...(score?.sources ?? []),
    ...featureSources(provider.id),
  ]) {
    if (!sources.some((source) => source.url === extra.url)) sources.push(extra);
  }
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Software A to Z", path: "/software" },
    { name: provider.name, path },
  ];

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: meta.title, description: meta.description, path })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={softwareListJsonLd(provider.name, [provider])} />
      <JsonLd data={faqJsonLd(faqs)} />
      {testedAudiences.length > 0 && test
        ? testedAudiences.map(({ audience, result }) => (
            <JsonLd
              key={audience}
              data={badgerReviewJsonLd({
                provider,
                path,
                name: `${provider.name} Badger Score for ${audienceWord[audience]}`,
                score: testedTotal(result!),
                date: test.date,
                body: `${testKindLabel[test.kind]}: ${testKindDetail[test.kind]}. ${test.howFar} Best for: ${provider.bestFor} Watch out for: ${provider.watchOut}`,
                byAuthor: test.kind === "tested",
              })}
            />
          ))
        : score
          ? (
              <JsonLd
                data={badgerReviewJsonLd({
                  provider,
                  path,
                  name: `${provider.name} Badger Score`,
                  score: badgerTotal(score),
                  date: scoreCheckedLabel,
                  body: `Desk score from ${provider.name}’s published information and HMRC’s listing. Best for: ${provider.bestFor} Watch out for: ${provider.watchOut}`,
                  byAuthor: false,
                })}
              />
            )
          : null}
      <Breadcrumbs items={crumbs} />

      <header className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">Software profile</p>
          <h1 className="mt-2 font-heading text-4xl tracking-tight text-balance text-foreground sm:text-5xl">
            {provider.name} for MTD for Income Tax
          </h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">{profileLede(provider)}</p>
          <VisitProviderButton provider={provider} className="mt-6" />
          <VerifiedStamp className="mt-4" />
        </div>
        <HomepageSnapshot provider={provider} className="lg:mt-2" />
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-8">
          <section>
            <h2 className="font-heading text-3xl tracking-tight">At a glance</h2>
            <dl className="mt-4 divide-y divide-border rounded-xl border border-border bg-card">
              {profileFacts(provider).map((fact) => (
                <div key={fact.label} className="grid gap-1 px-4 py-3 sm:grid-cols-[12rem_1fr]">
                  <dt className="text-sm font-medium text-muted-foreground">{fact.label}</dt>
                  <dd className="text-sm text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="max-w-3xl space-y-3">
            <h2 className="font-heading text-3xl tracking-tight">Price</h2>
            <p className="text-base leading-7 text-foreground">{provider.priceDetail}</p>
            {provider.bankOffer ? (
              <p className="text-base leading-7 text-foreground">
                <span className="font-semibold">Free via a bank. </span>
                {provider.bankOffer}
              </p>
            ) : null}
          </section>

          <section className="max-w-3xl space-y-3">
            <h2 className="font-heading text-3xl tracking-tight">HMRC listing</h2>
            <p className="text-base leading-7 text-foreground">{provider.hmrc}</p>
            <p className="text-sm leading-6 text-muted-foreground">
              HMRC recognition is a technical listing, not a recommendation.
            </p>
          </section>

          {test && testedAudiences.length > 0 ? (
            <section className="max-w-3xl space-y-4">
              <h2 className="font-heading text-3xl tracking-tight">
                Badger Score:{" "}
                {testedAudiences
                  .map(({ audience, result }) =>
                    testedAudiences.length > 1 || provider.audiences.length > 1
                      ? `${testedTotal(result!)} for ${audienceWord[audience]}`
                      : `${testedTotal(result!)}/100`,
                  )
                  .join(", ")}
              </h2>
              <p className="text-sm leading-6 text-muted-foreground">
                {testKindLabel[test.kind]} on {test.date}: {testKindDetail[test.kind]}. {test.howFar} We never connect to HMRC or link a bank account, and affiliate links never change a mark.{" "}
                <Link href="/badger-score" className="font-medium text-primary hover:underline">
                  How the score works
                </Link>
              </p>
              <div className="rounded-xl bg-warning-soft p-4">
                <h3 className="text-xs font-semibold tracking-wide text-warning uppercase">Found when we {test.kind === "tested" ? "tested it" : "checked it"}</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-foreground">
                  {test.foundInTesting.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              {testedAudiences.map(({ audience, result }) => (
                <div key={audience} className="space-y-2">
                  {testedAudiences.length > 1 || provider.audiences.length > 1 ? (
                    <h3 className="font-heading text-xl tracking-tight">
                      For {audienceWord[audience]}: {testedTotal(result!)}/100
                    </h3>
                  ) : null}
                  <dl className="divide-y divide-border rounded-xl border border-border bg-card">
                    {testedCriteria.map((criterion) => (
                      <div key={criterion.id} className="grid gap-1 px-4 py-3 sm:grid-cols-[12rem_1fr]">
                        <dt className="text-sm font-medium text-muted-foreground">
                          {criterion.label}
                          <span className="block text-foreground">
                            {result!.marks[criterion.id]}/5 · {criterion.weight} points
                          </span>
                        </dt>
                        <dd className="text-sm leading-6 text-foreground">{result!.reasons[criterion.id]}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
              {test.reviews ? (
                <div className="space-y-3 rounded-xl border border-border bg-card p-4">
                  <h3 className="font-heading text-xl tracking-tight">What other users say</h3>
                  <p className="text-sm leading-6 text-muted-foreground">
                    From review sites, read on {test.reviews.checked}. These are other people’s views, not our own testing. {test.reviews.summary}
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <h4 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Good</h4>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-foreground">
                        {test.reviews.good.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Not so good</h4>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-foreground">
                        {test.reviews.bad.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <p className="text-xs leading-5 text-muted-foreground">
                    Read on:{" "}
                    {test.reviews.sources.map((source, index) => (
                      <span key={source.url}>
                        {index > 0 ? ", " : null}
                        <a href={source.url} className="text-primary hover:underline" rel="noopener noreferrer" target="_blank">
                          {source.label.replace(/ \(read .*\)$/, "").split(": ")[0]}
                        </a>
                      </span>
                    ))}
                  </p>
                </div>
              ) : null}
              {provider.audiences.some(
                (audience) => !testedAudiences.some((entry) => entry.audience === audience),
              ) ? (
                <p className="text-sm leading-6 text-muted-foreground">
                  We have not tested it for{" "}
                  {provider.audiences
                    .filter((audience) => !testedAudiences.some((entry) => entry.audience === audience))
                    .map((audience) => audienceWord[audience as TestAudience] ?? audience)
                    .join(" or ")}{" "}
                  yet, so that view uses the desk score below.
                </p>
              ) : null}
            </section>
          ) : null}

          {score ? (
            <section className="max-w-3xl space-y-3">
              <h2 className="font-heading text-3xl tracking-tight">
                {test ? "Desk score before testing" : "Badger Score"}: {badgerTotal(score)}/100
              </h2>
              <p className="text-sm leading-6 text-muted-foreground">
                A desk score from {provider.name}’s published information and HMRC’s listing, checked on {scoreCheckedLabel}.{test ? " It used different weights, with no mark for ease of use." : " We have not tested it hands-on yet."}{" "}
                <Link href="/how-we-test#badger-score" className="font-medium text-primary hover:underline">
                  How the score works
                </Link>
              </p>
              <dl className="divide-y divide-border rounded-xl border border-border bg-card">
                {scoreCriteria.map((criterion) => (
                  <div key={criterion.id} className="grid gap-1 px-4 py-3 sm:grid-cols-[12rem_1fr]">
                    <dt className="text-sm font-medium text-muted-foreground">
                      {criterion.label}
                      <span className="block text-foreground">
                        {score.marks[criterion.id]}/5 · {criterion.weight} points
                      </span>
                    </dt>
                    <dd className="text-sm leading-6 text-foreground">{score.reasons[criterion.id]}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          {score || test ? (
            <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
              Do you make {provider.name}?{" "}
              <Link href={`/badges#${provider.id}`} className="font-medium text-primary hover:underline">
                Put your Badger Score badge on your website
              </Link>
            </p>
          ) : null}

          <section className="grid max-w-3xl gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-good-soft/70 p-4">
              <h2 className="text-xs font-semibold tracking-wide text-primary uppercase">Best for</h2>
              <p className="mt-2 text-base leading-7 text-foreground">{provider.bestFor}</p>
            </div>
            <div className="rounded-xl bg-warning-soft p-4">
              <h2 className="text-xs font-semibold tracking-wide text-warning uppercase">Watch out for</h2>
              <p className="mt-2 text-base leading-7 text-foreground">{provider.watchOut}</p>
            </div>
          </section>

          <section className="max-w-3xl">
            <h2 className="font-heading text-3xl tracking-tight">Sources</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6">
              {sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:self-start lg:pt-14">
          <ProviderCard provider={provider} showProfileLink={false} collapseOnPhone={false} />
        </aside>
      </div>

      {comparisons.length > 0 ? (
        <section className="mt-12">
          <h2 className="font-heading text-3xl tracking-tight">Head to head</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {comparisons.map((page) => (
              <Link
                key={page.slug}
                href={`/compare/${page.slug}`}
                className="rounded-xl border border-border bg-card p-4 hover:border-primary/40"
              >
                <span className="font-medium text-foreground">{page.h1}</span>
                <span className="mt-1 block text-sm leading-6 text-muted-foreground">{page.description}</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-12">
        <h2 className="font-heading text-3xl tracking-tight">Other tools to consider</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          Tools that cover at least one of the same income types, in our usual Recommended order: year-end filing first, then the Badger Score.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {alternatives.map((other) => (
            <Link
              key={other.id}
              href={profilePath(other)}
              className="rounded-xl border border-border bg-card p-4 hover:border-primary/40"
            >
              <span className="font-medium text-foreground">{other.name}</span>
              <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                {other.priceLabel} · {yearEndLabel(other.yearEnd)}
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-sm">
          <Link href="/" className="font-medium text-primary hover:underline">
            Filter the full shortlist in the software finder
          </Link>
        </p>
      </section>

      <section className="mt-12 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight">Questions</h2>
        <div className="mt-4">
          <FaqList faqs={faqs} />
        </div>
      </section>

      <KeepReading
        links={keepReading(
          provider.audiences.length > 1 ? "all" : provider.audiences[0] === "landlord" ? "landlord" : "sole",
        )}
      />
    </article>
  );
}
