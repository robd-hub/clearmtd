import type { Metadata } from "next";
import Link from "next/link";
import { BadgePicker, type BadgeChoice } from "@/components/badge-picker";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import {
  allMakerBadges,
  badgeFile,
  badgeImageUrl,
  badgeMarkdown,
  badgeSize,
  badgeSnippet,
  badgeStyles,
  type MakerBadge,
} from "@/lib/maker-badges";
import { breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/seo";
import { KeepReading } from "@/components/keep-reading";
import { keepReading } from "@/data/hubs";

const title = "Badger Score Badges for MTD Software Makers";
const description =
  "Make MTD software we have scored? Put your Badger Score badge on your website. Copy one line of code. It links to your MTDbadger profile and is free.";

export const metadata: Metadata = pageMeta({ title, description, path: "/badges" });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Badger Score", path: "/badger-score" },
  { name: "Badges for software makers", path: "/badges" },
];

const steps = [
  "Choose your tool and a style above: light, dark, or a small one-line badge.",
  "Press “Copy code”.",
  "Paste the code into your website, for example in your footer, your pricing page or your Making Tax Digital page, and publish.",
];

const faqs = [
  {
    question: "Does the badge cost anything?",
    answer:
      "No. It is free, there is nothing to sign up for, and you do not need an affiliate deal with us. Affiliate links never change a score or which badge a tool gets.",
  },
  {
    question: "What does the badge show?",
    answer:
      "Your current Badger Score out of 100, how we scored it and the date. “Badger tested” means we used the app, at least up to connecting to HMRC. “Badger checked” means we went through the website, pricing and help pages. “Badger desk score” means we scored it from published information only. If we scored you separately for sole traders and landlords, the badge shows both.",
  },
  {
    question: "Will it change if you rescore us?",
    answer:
      "Yes. The image loads from our site, so when we test you again or a score changes, your badge changes too. You do not need to re-copy anything.",
  },
  {
    question: "Can I change the wording or use only the number?",
    answer:
      "Please use the badge as it is, with its link to your profile. The label and date tell your visitors what the score means, and the profile shows every mark and the reason for it.",
  },
  {
    question: "We think a mark is wrong. What can we do?",
    answer:
      "Tell us on our contact page and point us to the page on your own site that shows it. We recheck against your published pages and update the score and the date if we got it wrong.",
  },
  {
    question: "Our tool isn’t listed. Can we get a badge?",
    answer:
      "Only tools we have scored have a badge. Get in touch through our contact page and we will add you to the list of tools to score. We cannot promise a date or a score.",
  },
];

function summary(badge: MakerBadge) {
  const scores = badge.lines
    .map((line) => `${line.total}/100${line.audience ? ` for ${line.audience}` : ""}`)
    .join(" and ");
  return `${scores}. ${badge.kindLabel} on ${badge.date}.`;
}

export default function BadgesPage() {
  const badges = allMakerBadges();
  const choices: BadgeChoice[] = badges.map((badge) => ({
    id: badge.id,
    name: badge.name,
    summary: summary(badge),
    profileUrl: badge.profileUrl,
    alt: badge.alt,
    styles: badgeStyles.map((style) => ({
      id: style.id,
      label: style.label,
      previewSrc: `/badge/${badgeFile(badge.id, style.id)}`,
      imageUrl: badgeImageUrl(badge.id, style.id),
      snippet: badgeSnippet(badge, style.id),
      markdown: badgeMarkdown(badge, style.id),
      ...badgeSize(badge, style.id),
    })),
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={webPageJsonLd({ name: title, description, path: "/badges" })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs items={crumbs} />

      <header className="mt-6 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">For software makers</p>
        <h1 className="mt-2 font-heading text-4xl tracking-tight text-balance text-foreground sm:text-5xl">
          Get your Badger Score badge
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          If we have scored your Making Tax Digital software, you can show your Badger Score on your own website. The badge shows your score, how we scored it and when, and links to your profile on MTDbadger so people can see every mark and the reason for it.
        </p>
      </header>

      <section className="mt-8">
        <h2 className="sr-only">Choose your badge</h2>
        <BadgePicker badges={choices} />
      </section>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <section>
          <h2 className="font-heading text-3xl tracking-tight">Add it to your site</h2>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-base leading-7 text-foreground">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            The cards are 280 pixels wide and the small badge is 24 pixels tall. They are plain images: they set no cookies and run no scripts.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-3xl tracking-tight">How we score</h2>
          <p className="mt-3 text-base leading-7 text-foreground">
            Every score is ours, from your app, your published pages and HMRC’s software list. You can’t buy a score or a badge.{" "}
            <Link href="/badger-score" className="font-medium text-primary hover:underline">
              How the Badger Score works
            </Link>
          </p>
        </section>
      </div>

      <section className="mt-12">
        <h2 className="font-heading text-3xl tracking-tight">Every badge</h2>
        <p className="mt-2 text-base leading-7 text-muted-foreground">
          {badges.length} tools have a Badger Score. Press a badge to see that tool’s profile.
        </p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {choices.map((badge) => (
            <li key={badge.id} className="rounded-xl border border-border bg-card p-4">
              <p className="font-heading text-lg tracking-tight text-foreground">{badge.name}</p>
              <Link href={`/software/${badge.id}`} className="mt-2 inline-block">
                {/* eslint-disable-next-line @next/next/no-img-element -- the same SVG makers embed */}
                <img src={badge.styles[0].previewSrc} alt={badge.alt} width={badge.styles[0].width} height={badge.styles[0].height} loading="lazy" className="max-w-full h-auto" />
              </Link>
              <p className="mt-2 text-sm">
                <a href={`#${badge.id}`} className="font-medium text-primary hover:underline">
                  Get this badge’s code
                </a>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 max-w-3xl">
        <h2 className="font-heading text-3xl tracking-tight">Questions from software makers</h2>
        <div className="mt-4">
          <FaqList faqs={faqs} />
        </div>
      </section>
      <KeepReading links={keepReading("all")} />
    </div>
  );
}
