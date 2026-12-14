import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

export type LegalSection = {
  heading: string;
  body: ReactNode;
  /** Optional anchor, so other pages can link to this section. */
  id?: string;
};

export function LegalPage({
  title,
  path,
  intro,
  updated,
  sections,
  description,
  pageType = "WebPage",
}: {
  title: string;
  path: string;
  /** The page's meta description, reused in its structured data. */
  description: string;
  pageType?: "WebPage" | "AboutPage" | "ContactPage";
  intro: ReactNode;
  updated?: string;
  sections: LegalSection[];
}) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: title, path },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 *:max-w-3xl">
      <JsonLd data={webPageJsonLd({ name: title, description, path, type: pageType })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <header className="mt-6">
        <h1 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        <div className="mt-4 text-lg leading-8 text-muted-foreground">{intro}</div>
        {updated ? (
          <p className="mt-4 text-sm text-muted-foreground">Last updated: {updated}</p>
        ) : null}
      </header>
      <div className="mt-8 space-y-8 text-base leading-7">
        {sections.map((section) => (
          <section key={section.heading} id={section.id} className="scroll-mt-6">
            <h2 className="font-heading text-3xl tracking-tight">{section.heading}</h2>
            <div className="mt-3 space-y-3 [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:decoration-primary/30 [&_a]:underline-offset-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
              {section.body}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
