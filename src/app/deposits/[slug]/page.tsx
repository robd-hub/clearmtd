import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DepositBlocks, DepositSources, DepositUncheckedNote } from "@/components/deposit-guide";
import { JsonLd } from "@/components/json-ld";
import { UpdatedStamp } from "@/components/updated-stamp";
import { depositPages, depositPath, depositsPath, getDepositPage } from "@/data/deposit-guides";
import { breadcrumbJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return depositPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getDepositPage(slug);
  if (!page) return {};
  return pageMeta({ title: page.title, description: page.description, path: depositPath(page.slug) });
}

export default async function DepositGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getDepositPage(slug);
  if (!page) notFound();
  const path = depositPath(page.slug);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Deposit guides", path: depositsPath },
    { name: page.name, path },
  ];
  const more = depositPages.filter((other) => other.group === page.group && other.slug !== page.slug).slice(0, 6);
  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: page.title, description: page.description, path })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />

      <header className="mt-6 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">Deposits for landlords</p>
        <h1 className="mt-2 font-heading text-4xl tracking-tight text-balance text-foreground sm:text-5xl">{page.h1}</h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">{page.lede}</p>
        <UpdatedStamp path={path} className="mt-5" />
      </header>

      <div className="mt-6">
        <DepositUncheckedNote />
      </div>

      <div className="mt-8">
        <DepositBlocks blocks={page.blocks} />
      </div>

      <DepositSources sources={page.sources} />

      <section className="mt-12 max-w-3xl border-t border-border pt-8">
        <h2 className="font-heading text-2xl tracking-tight text-foreground">More deposit guides</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {more.map((other) => (
            <li key={other.slug}>
              <Link href={depositPath(other.slug)} className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
                {other.h1}
              </Link>
            </li>
          ))}
          <li>
            <Link href={depositsPath} className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
              All deposit guides
            </Link>
          </li>
        </ul>
        <p className="mt-6 text-sm leading-6 text-muted-foreground">
          Renting out property? Read how{" "}
          <Link href="/making-tax-digital-for-landlords" className="font-medium text-primary underline decoration-primary/30 underline-offset-4">
            Making Tax Digital works for landlords
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
