import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd, pageMeta, personJsonLd, webPageJsonLd } from "@/lib/seo";

const { author, legal } = siteConfig;

export const metadata: Metadata = pageMeta({
  title: author.name,
  description: author.bio[0],
  path: author.bioPath,
});

export default function BioPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: author.name, path: author.bioPath },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd
        data={{
          ...webPageJsonLd({ name: author.name, description: author.bio[0], path: author.bioPath, type: "ProfilePage" }),
          mainEntity: { "@id": personJsonLd()["@id"] },
        }}
      />
      <JsonLd data={personJsonLd()} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />

      <div className="mt-8 grid gap-8 md:grid-cols-[18rem_minmax(0,1fr)] md:items-start md:gap-12 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-16">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-border bg-card md:mx-0 md:max-w-none">
          <Image
            src={author.portrait}
            alt={author.photoAlt}
            fill
            priority
            sizes="(min-width: 1024px) 352px, (min-width: 768px) 288px, 384px"
            className="object-cover object-[50%_25%]"
          />
        </div>

        <div className="max-w-2xl">
          <h1 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">
            {author.name}
          </h1>
          <p className="mt-2 text-sm font-semibold tracking-wide text-primary uppercase">
            {author.role}
          </p>
          <div className="mt-6 space-y-4 text-lg leading-8 text-foreground">
            {author.bio.map((line) => (
              <p key={line.slice(0, 40)}>{line}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={author.studioUrl} className={buttonVariants({ size: "touch" })}>
              Visit Designimp.com
              <span aria-hidden>→</span>
            </a>
            {legal.contactEmail ? (
              <a
                href={`mailto:${legal.contactEmail}`}
                className={buttonVariants({ variant: "outline", size: "touch" })}
              >
                Email me
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
