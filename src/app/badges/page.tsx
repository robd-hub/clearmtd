import type { Metadata } from "next";
import Link from "next/link";
import { BadgePicker, type BadgeOption } from "@/components/badge-picker";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { profilePath } from "@/data/provider-profiles";
import { providers } from "@/data/providers";
import {
  badgeFile,
  badgeMarkdown,
  badgeScore,
  badgeSize,
  badgeSnippet,
  badgeStyles,
} from "@/lib/badge";
import { breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";

const title = "Badger Score Badges for MTD Software Makers";
const description =
  "Making Tax Digital software makers: put your tool’s Badger Score on your own website. Free, no sign-up, and it updates itself when your score changes.";

export const metadata: Metadata = pageMeta({ title, description, path: "/badges" });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Badges for software makers", path: "/badges" },
];

const steps = [
  "Choose your tool and a style.",
  "Press “Copy code”.",
  "Paste it into an HTML or “embed code” block on your website, for example on your pricing or MTD page, and publish.",
];

const faqs = [
  {
    question: "Does it cost anything?",
    answer:
      "No. The badge is free and there is nothing to sign up for. We only ask that you keep the link to your profile and do not edit the image.",
  },
  {
    question: "Can a badge be bought, or does an affiliate deal change it?",
    answer:
      "No. Every tool we score can use its badge, whatever its score and whether or not we have an affiliate link with the maker. The badge shows the same score as our finder and your profile page, worked out by the same rules for everyone.",
  },
  {
    question: "Will it stay up to date?",
    answer:
      "Yes. The image loads from our site, so when we recheck your tool and the score changes, the badge on your site changes too, up or down. You never need to re-copy the code.",
  },
  {
    question: "Why does my badge show two scores?",
    answer:
      "We score some tools separately for sole traders and for landlords, after testing them for each. When the two scores differ, the badge shows both, the same as your profile.",
  },
  {
    question: "What do “Badger tested”, “Badger checked” and “Desk score” mean?",
    answer:
      "Badger tested means we signed up and used the app, up to the point of connecting to HMRC. Badger checked means we went through the website, pricing and help pages. A desk score comes from your published information and HMRC’s listing. The How the Badger Score works page explains every mark.",
  },
  {
    question: "Does the badge track my visitors?",
    answer: "No. It is a plain image. It sets no cookies and runs no scripts.",
  },
  {
    question: "I think our score is wrong. What should I do?",
    answer:
      "Use our contact page and send a link to the page on your own site that shows the fact we have wrong. We check it and correct the score if you are right, and the badge updates with it.",
  },
];

function badgeOptions(): BadgeOption[] {
  return [...providers]
    .sort((a, b) => a.name.localeCompare(b.name, "en-GB", { sensitivity: "base" }))
    .flatMap((provider) => {
      const score = badgeScore(provider);
      if (!score) return [];
      return [
        {
          id: provider.id,
          name: provider.name,
          basis: score.basis,
          profilePath: profilePath(provider),
          styles: badgeStyles.map((style) => {
            const size = badgeSize(provider, score, style.id);
            return {
              id: style.id,
              label: style.label,
              src: `/badge/${badgeFile(provider.id, style.id)}`,
              width: size.width,
              height: size.height,
              html: badgeSnippet(provider, score, style.id),
              markdown: badgeMarkdown(provider, score, style.id),
            };
          }),
        },
      ];
    });
}

export default function BadgesPage() {
  const options = badgeOptions();
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: title, description, path: "/badges" })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs items={crumbs} />

      <header className="mt-6 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">For software makers</p>
        <h1 className="mt-2 font-heading text-4xl tracking-tight text-balance text-foreground sm:text-5xl">
          Show your Badger Score on your website
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          Every Making Tax Digital tool we score has its own badge. It shows your current Badger Score and links to your profile, so sole traders and landlords can see how we marked you and why. It is free, needs no sign-up, and updates itself.
        </p>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section id="get-badge" aria-label="Get your badge" className="scroll-mt-6">
          <BadgePicker options={options} />
        </section>
        <aside className="space-y-4">
          <div className="rounded-xl bg-good-soft/70 p-4">
            <h2 className="text-xs font-semibold tracking-wide text-primary uppercase">How to add it</h2>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-6 text-foreground">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 text-sm leading-6 text-foreground">
            <h2 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">The rules</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Same score as our finder and your profile.</li>
              <li>Nobody pays for a badge or a score.</li>
              <li>Affiliate deals never change a mark.</li>
              <li>It changes when your score changes.</li>
            </ul>
            <p className="mt-3">
              <Link href="/badger-score" className="font-medium text-primary hover:underline">
                How the Badger Score works
              </Link>
            </p>
          </div>
        </aside>
      </div>

      <section className="mt-12">
        <h2 className="font-heading text-3xl tracking-tight">Every tool’s badge</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">A to Z. Press a badge to get its code.</p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {options.map((option) => {
            const card = option.styles[0];
            return (
              <li key={option.id}>
                <a href={`#${option.id}`} className="block w-fit rounded-[14px] hover:ring-2 hover:ring-primary/40">
                  {/* eslint-disable-next-line @next/next/no-img-element -- the badge exactly as makers show it */}
                  <img src={card.src} alt={`${option.name} badge`} width={card.width} height={card.height} loading="lazy" className="max-w-full" />
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-12 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight">Questions from software makers</h2>
        <div className="mt-4">
          <FaqList faqs={faqs} />
        </div>
      </section>
    </div>
  );
}
