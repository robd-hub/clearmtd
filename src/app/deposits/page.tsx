import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DepositTable, DepositUncheckedNote } from "@/components/deposit-guide";
import { JsonLd } from "@/components/json-ld";
import { UpdatedStamp } from "@/components/updated-stamp";
import { depositGroups, depositPages, depositPath, depositSummary, depositsPath } from "@/data/deposit-guides";
import { breadcrumbJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";

const path = depositsPath;
const title = "Tenancy Deposit Guides for UK Landlords";
const description =
  "Free, plain guides to tenancy deposit rules in England, Wales, Scotland and Northern Ireland: deadlines, schemes, caps and fair deductions.";

export const metadata: Metadata = pageMeta({ title, description, path });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Deposit guides", path },
];

export default function DepositsHubPage() {
  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: title, description, path })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />

      <header className="mt-6 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">Deposits for landlords</p>
        <h1 className="mt-2 font-heading text-4xl tracking-tight text-balance text-foreground sm:text-5xl">
          Tenancy deposit guides for UK landlords
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          Deadlines, schemes, caps and fair deductions in England, Wales, Scotland and Northern Ireland, with the official source for every rule.
        </p>
        <UpdatedStamp path={path} className="mt-5" />
      </header>

      <div className="mt-6">
        <DepositUncheckedNote />
      </div>

      <div className="mt-8 max-w-3xl">
        <DepositTable head={depositSummary.head} rows={depositSummary.rows} />
      </div>

      <div className="mt-10 grid max-w-4xl gap-10 sm:grid-cols-2">
        {depositGroups.map(({ group, title: groupTitle }) => (
          <section key={group}>
            <h2 className="font-heading text-2xl tracking-tight text-foreground">{groupTitle}</h2>
            <ul className="mt-3 space-y-3">
              {depositPages
                .filter((page) => page.group === group)
                .map((page) => (
                  <li key={page.slug}>
                    <Link href={depositPath(page.slug)} className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
                      {page.h1}
                    </Link>
                    <span className="block text-sm leading-6 text-muted-foreground">{page.lede}</span>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}
