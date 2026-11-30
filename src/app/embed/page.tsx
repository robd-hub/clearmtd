import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";

const title = "Free MTD Start-Date Checker for Your Website";
const description =
  "Add MTDbadger’s free Making Tax Digital start-date checker to your accountancy or landlord website. Copy one snippet. No sign-up, no tracking, no cost.";

export const metadata: Metadata = pageMeta({ title, description, path: "/embed" });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Embed the checker", path: "/embed" },
];

const embedUrl = `${siteConfig.url}/embed/checker`;

const snippet = `<iframe src="${embedUrl}" title="MTD start-date checker" width="100%" height="780" style="border:0;max-width:720px" loading="lazy"></iframe>
<p><a href="${siteConfig.url}/deadline-checker">MTD start-date checker</a> by ${siteConfig.name}</p>`;

const resizeSnippet = `<script>
addEventListener("message", function (e) {
  if (e.origin !== "${siteConfig.url}" || !e.data || !e.data.mtdbadgerHeight) return;
  document.querySelectorAll('iframe[src^="${embedUrl}"]').forEach(function (f) {
    f.style.height = e.data.mtdbadgerHeight + "px";
  });
});
</script>`;

function CodeBox({ label, code, rows }: { label: string; code: string; rows: number }) {
  return (
    <label className="mt-3 block">
      <span className="sr-only">{label}</span>
      <textarea
        readOnly
        rows={rows}
        value={code}
        spellCheck={false}
        className="w-full rounded-lg border border-border bg-card p-3 font-mono text-xs leading-5 text-foreground"
      />
    </label>
  );
}

export default function EmbedPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: title, description, path: "/embed" })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />

      <header className="mt-6 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">For accountants and landlord sites</p>
        <h1 className="mt-2 font-heading text-4xl tracking-tight text-balance text-foreground sm:text-5xl">
          Put the MTD start-date checker on your website
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          Your clients pick an income band and whether they are a sole trader, a landlord or both. The checker shows their Making Tax Digital start date, the test HMRC uses, and what to do next. It is free, needs no sign-up, and sets no cookies.
        </p>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="font-heading text-3xl tracking-tight">Preview</h2>
          <iframe
            src="/embed/checker"
            title="MTD start-date checker preview"
            className="mt-3 h-[780px] w-full rounded-xl border-0"
            loading="lazy"
          />
        </section>

        <section>
          <h2 className="font-heading text-3xl tracking-tight">Add it to your site</h2>
          <p className="mt-3 text-base leading-7 text-foreground">
            Copy this into any page that accepts HTML, such as a WordPress Custom HTML block. Please keep the credit line under the checker.
          </p>
          <CodeBox label="Embed code" code={snippet} rows={6} />

          <h3 className="mt-6 font-heading text-xl tracking-tight">Optional: fit the height automatically</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            The answer is longer than the empty checker. If your site allows scripts, add this once on the same page and the frame will grow to fit. Without it, the frame scrolls.
          </p>
          <CodeBox label="Auto-height code" code={resizeSnippet} rows={10} />

          <h3 className="mt-6 font-heading text-xl tracking-tight">What you get</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-foreground">
            <li>The same answers as our own <Link href="/deadline-checker" className="font-medium text-primary hover:underline">start-date checker</Link>, updated whenever we update it.</li>
            <li>The April 2026, April 2027 and April 2028 thresholds, and the under-£20,000 case.</li>
            <li>A friendly verdict and a countdown to the first (or next) quarterly update, worked out from your visitor’s own date.</li>
            <li>Links to GOV.UK’s eligibility guidance in every answer.</li>
            <li>No cookies, no analytics and no adverts inside the frame.</li>
          </ul>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            {siteConfig.name} is independent. It is not HMRC or GOV.UK, and the checker is general information, not tax advice. Spotted a problem? <Link href="/contact" className="font-medium text-primary hover:underline">Tell us</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
