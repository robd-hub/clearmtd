import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmbedPicker } from "@/components/embed-picker";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { SiteVideo } from "@/components/site-video";
import { embedSnippet, embedTools } from "@/data/embeds";
import { landlordCheatSheetFile } from "@/data/launch-pages";
import { videoForPath } from "@/data/videos";
import { breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";

const title = "Free MTD Calculators for Your Website";
const description =
  "Add a free MTD start-date checker, threshold calculator, countdown, rental tax, take-home or day rate calculator to your website. Copy one snippet, no sign-up.";

export const metadata: Metadata = pageMeta({ title, description, path: "/embed" });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Embed our tools", path: "/embed" },
];

const tools = embedTools.map((tool) => ({ ...tool, snippet: embedSnippet(tool) }));

const steps = [
  "Pick a tool, then press “Copy code”.",
  "On your website, open the page you want it on and add an HTML or “embed code” block. In WordPress this is the Custom HTML block.",
  "Paste the code into that block, keep the credit line under the tool, and publish.",
];

const faqs = [
  {
    question: "Does it cost anything?",
    answer:
      "No. All six tools are free to embed and there is nothing to sign up for. We only ask that you keep the short credit line under each one.",
  },
  {
    question: "Does it collect my clients’ details?",
    answer:
      "No. Everything is worked out in your visitor’s browser, and nothing they choose or type is sent anywhere. The frame sets no cookies and runs no analytics or adverts.",
  },
  {
    question: "Will the answers stay up to date?",
    answer:
      "Yes. The frame loads from our site, so when HMRC dates, thresholds or tax rates change and we update our own tools, your copy changes too. You do not need to re-copy anything.",
  },
  {
    question: "Can I use more than one?",
    answer:
      "Yes. Paste the code for each tool where you want it, on the same page or on different ones. The countdown suits a sidebar or the top of an MTD page, and the calculators work best with a section to themselves.",
  },
  {
    question: "Is it tax advice?",
    answer:
      "No. The tools give general answers based on GOV.UK dates, thresholds and rates. Your own advice to clients still comes first.",
  },
  {
    question: "I’m a letting agent. Is it useful for my landlords?",
    answer:
      "Yes. The start-date checker and the threshold calculator cover people with rental income only as well as those who also have self-employed income. The rental tax calculator shows the tax on their rent after mortgage interest relief, and what changes in April 2027. Our free one-page 2027 Landlord MTD Cheat Sheet covers start dates, quarterly deadlines, record keeping, joint ownership and the England landlord register, ready to print or forward. For landlords who want to go further, our guide to software for landlords compares the tools, and our free quarterly totals spreadsheet helps them get their figures ready. You are welcome to share or link to any of them.",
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
            Put our free MTD tools on your website
          </h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Give your clients or members a start-date checker, a threshold calculator, a deadline countdown, or a rental tax, take-home pay or day rate calculator, on your own page. Each one is free, needs no sign-up and sets no cookies.
          </p>
        </header>
        {video ? <SiteVideo video={video} className="lg:w-80" /> : null}
      </div>

      <EmbedPicker tools={tools} />

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <section>
          <h2 className="font-heading text-2xl tracking-tight">Add it to your site</h2>
          <p className="mt-2 text-sm leading-6 text-foreground">
            It takes about two minutes, and you do not need a developer.
          </p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-6 text-foreground">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="font-heading text-2xl tracking-tight">What you get</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-foreground">
            <li>The same answers as the tools on our own site, updated whenever we update them.</li>
            <li>Dates, thresholds and tax rates checked on GOV.UK.</li>
            <li>A frame that grows and shrinks to fit each answer, on phones and desktops.</li>
            <li>No cookies, no analytics and no adverts inside the frame.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-2xl tracking-tight">A cheat sheet for your landlords</h2>
          <p className="mt-2 text-sm leading-6 text-foreground">
            Our free one-page 2027 Landlord MTD Cheat Sheet covers start dates, quarterly deadlines, what to keep, jointly owned property and the England landlord register. Every fact is from GOV.UK. Print it or forward it to your clients.
          </p>
          <a
            href={landlordCheatSheetFile}
            download
            className="mt-3 inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Download the cheat sheet (PDF)
          </a>
        </section>
      </div>

      <p className="mt-8 text-sm leading-6 text-muted-foreground">
        The tools are general information, not tax advice. Spotted a problem? <Link href="/contact" className="font-medium text-primary hover:underline">Tell us</Link>. Make MTD software? <Link href="/badges" className="font-medium text-primary hover:underline">Get your Badger Score badge</Link>.
      </p>

      <section className="mt-12 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight">Questions from accountants and agents</h2>
        <div className="mt-4">
          <FaqList faqs={faqs} />
        </div>
      </section>
    </div>
  );
}
