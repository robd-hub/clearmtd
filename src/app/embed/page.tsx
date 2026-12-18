import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CopyCode } from "@/components/copy-code";
import { EmbedPreview } from "@/components/embed-preview";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { SiteVideo } from "@/components/site-video";
import { siteConfig } from "@/config/site";
import { landlordCheatSheetFile } from "@/data/launch-pages";
import { videoForPath } from "@/data/videos";
import { breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";

const title = "Free MTD Start-Date Checker for Your Website";
const description =
  "For accountants, bookkeepers and letting agents: add our free MTD start-date checker to your website. Copy one snippet. No sign-up, no tracking, no cost.";

export const metadata: Metadata = pageMeta({ title, description, path: "/embed" });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Embed the checker", path: "/embed" },
];

const embedUrl = `${siteConfig.url}/embed/checker`;

// Tall enough for the longest answer in a frame 600px or wider, so nothing is cut off
// on sites that strip the script. With the script, the frame fits each answer exactly.
const fallbackHeight = 1100;

const snippet = `<iframe src="${embedUrl}" title="MTD start-date checker" width="100%" height="${fallbackHeight}" style="border:0;max-width:720px" loading="lazy"></iframe>
<p>by <a href="${siteConfig.url}/">${siteConfig.name}</a></p>
<script>
addEventListener("message", function (e) {
  if (e.origin !== "${siteConfig.url}" || !e.data || !e.data.mtdbadgerHeight) return;
  document.querySelectorAll("iframe").forEach(function (f) {
    if (f.contentWindow === e.source) f.style.height = e.data.mtdbadgerHeight + "px";
  });
});
</script>`;

const steps = [
  "Press “Copy code” under the embed code.",
  "On your website, open the page you want it on and add an HTML or “embed code” block. In WordPress this is the Custom HTML block.",
  "Paste the code into that block, keep the credit line under the checker, and publish.",
];

const faqs = [
  {
    question: "Does it cost anything?",
    answer:
      "No. The checker is free to embed and there is nothing to sign up for. We only ask that you keep the short credit line under it.",
  },
  {
    question: "Does it collect my clients’ details?",
    answer:
      "No. Your visitors only press two buttons, and nothing they choose is sent anywhere. The frame sets no cookies and runs no analytics or adverts.",
  },
  {
    question: "Will the answers stay up to date?",
    answer:
      "Yes. The frame loads from our site, so when HMRC dates or guidance change and we update our own checker, your copy changes too. You do not need to re-copy anything.",
  },
  {
    question: "Is it tax advice?",
    answer:
      "No. It gives the general start date for an income band, based on GOV.UK guidance, and links to GOV.UK in every answer. Your own advice to clients still comes first.",
  },
  {
    question: "I’m a letting agent. Is it useful for my landlords?",
    answer:
      "Yes. Landlords use the same checker, and it covers people with rental income only as well as those who also have self-employed income. Our free one-page 2027 Landlord MTD Cheat Sheet covers start dates, quarterly deadlines, record keeping, joint ownership and the England landlord register, ready to print or forward. For landlords who want to go further, our guide to software for landlords compares the tools, and our free quarterly totals spreadsheet helps them get their figures ready. You are welcome to share or link to any of them.",
  },
  {
    question: "Something looks wrong. Who do I tell?",
    answer:
      "Please use our contact page. We check MTD dates and thresholds against GOV.UK and correct anything that is wrong.",
  },
];

export default function EmbedPage() {
  const video = videoForPath("/embed");
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: title, description, path: "/embed" })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs items={crumbs} />

      <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <header className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">For accountants, bookkeepers and letting agents</p>
          <h1 className="mt-2 font-heading text-4xl tracking-tight text-balance text-foreground sm:text-5xl">
            Put the MTD start-date checker on your website
          </h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Your clients pick an income band and whether they are a sole trader, a landlord or both. The checker shows their Making Tax Digital start date, the test HMRC uses, and what to do next. It is free, needs no sign-up, and sets no cookies.
          </p>
        </header>
        {video ? <SiteVideo video={video} className="lg:w-80" /> : null}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="font-heading text-3xl tracking-tight">Preview</h2>
          <EmbedPreview src="/embed/checker" title="MTD start-date checker preview" initialHeight={780} />
        </section>

        <section>
          <h2 className="font-heading text-3xl tracking-tight">Add it to your site</h2>
          <p className="mt-3 text-base leading-7 text-foreground">
            It takes about two minutes, and you do not need a developer.
          </p>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-base leading-7 text-foreground">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <CopyCode label="Embed code" code={snippet} rows={12} />
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            The short script in the code makes the checker grow and shrink to fit each answer. If your site removes scripts, the checker still works: it is tall enough for the longest answer on most screens, and scrolls on small phones.
          </p>

          <h3 className="mt-6 font-heading text-xl tracking-tight">What you get</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-foreground">
            <li>The same answers as our own <Link href="/deadline-checker" className="font-medium text-primary hover:underline">start-date checker</Link>, updated whenever we update it.</li>
            <li>The April 2026, April 2027 and April 2028 thresholds, and the under-£20,000 case.</li>
            <li>A friendly verdict and a countdown to the first (or next) quarterly update, worked out from your visitor’s own date.</li>
            <li>Links to GOV.UK’s eligibility guidance in every answer.</li>
            <li>No cookies, no analytics and no adverts inside the frame.</li>
          </ul>
          <h3 className="mt-6 font-heading text-xl tracking-tight">A cheat sheet for your landlords</h3>
          <p className="mt-2 text-sm leading-6 text-foreground">
            Getting the same MTD questions from landlords? Our free one-page 2027 Landlord MTD Cheat Sheet covers start dates, quarterly deadlines, what to keep, jointly owned property and the England landlord register. Every fact is from GOV.UK. Print it or forward it to your clients.
          </p>
          <a
            href={landlordCheatSheetFile}
            download
            className="mt-3 inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Download the cheat sheet (PDF)
          </a>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            The checker is general information, not tax advice. Spotted a problem? <Link href="/contact" className="font-medium text-primary hover:underline">Tell us</Link>.
          </p>
        </section>
      </div>

      <section className="mt-12 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight">Questions from accountants and agents</h2>
        <div className="mt-4">
          <FaqList faqs={faqs} />
        </div>
      </section>
    </div>
  );
}
