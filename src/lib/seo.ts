import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { pageDates } from "@/data/page-dates";
import type { Provider } from "@/data/providers";

/** The site-wide share image, served by `src/app/opengraph-image.tsx`. */
const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} — independent UK MTD software finder`,
};

const organizationId = `${siteConfig.url}/#organization`;
const websiteId = `${siteConfig.url}/#website`;
const authorId = `${siteConfig.url}${siteConfig.author.bioPath}#person`;

function absolute(path: string) {
  return path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;
}

/**
 * When a page was first published and last changed, from
 * `src/data/page-dates.ts`. Pages not in that file fall back to the site-wide
 * review date.
 */
export function datesFor(path: string): { published?: string; updated: string } {
  return pageDates[path] ?? { updated: siteConfig.lastReviewed };
}

export function pageMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absolute(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    // Page-level openGraph replaces the layout's, so the share image is set
    // again here. Without it, inner pages had no preview image.
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      locale: siteConfig.locale,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage.url],
    },
  };
}

export function breadcrumbJsonLd(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absolute(crumb.path),
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon.png`,
    email: siteConfig.legal.contactEmail || undefined,
    description: siteConfig.description,
    founder: { "@id": authorId },
  };
}

/** The person who writes and checks the site, shown on /about. */
export function personJsonLd() {
  const { author } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": authorId,
    name: author.name,
    url: `${siteConfig.url}${author.bioPath}`,
    image: `${siteConfig.url}${author.photo}`,
    description: author.bio[0],
    jobTitle: "Founder, Designimp.com",
    homeLocation: { "@type": "Place", name: "Lincoln, UK" },
    sameAs: author.sameAs,
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en-GB",
    publisher: { "@id": organizationId },
  };
}

/**
 * A page with its own published and updated dates, so search engines and AI
 * answer engines can see how fresh it is.
 */
export function webPageJsonLd({
  name,
  description,
  path,
  withAuthor = false,
  type = "WebPage",
}: {
  name: string;
  description: string;
  path: string;
  /** Set on pages that show the "Written by" line. */
  withAuthor?: boolean;
  /** A more specific page type, such as a hub or the About page. */
  type?: "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage" | "ProfilePage";
}) {
  const dates = datesFor(path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${absolute(path)}#webpage`,
    url: absolute(path),
    name,
    description,
    inLanguage: "en-GB",
    datePublished: dates.published,
    dateModified: dates.updated,
    isPartOf: { "@id": websiteId },
    publisher: { "@id": organizationId },
    author: withAuthor ? { "@id": authorId } : undefined,
  };
}

/**
 * A written guide or comparison, as an Article. Its dates are the same
 * as the visible "Updated" line, and it points at GOV.UK and provider pages
 * the article cites.
 */
export function articleJsonLd({
  headline,
  description,
  path,
  section,
  abstract,
  citations = [],
  byAuthor = true,
}: {
  headline: string;
  description: string;
  path: string;
  /** Such as "Guide" or "Comparison". */
  section: string;
  /** The page's one-line verdict, as shown under its heading. */
  abstract?: string;
  /** Outside pages the article links to as evidence. */
  citations?: string[];
  /** True on pages that show the "Written by" line; otherwise MTDbadger is the author. */
  byAuthor?: boolean;
}) {
  const dates = datesFor(path);
  const url = absolute(path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline,
    description,
    abstract,
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    articleSection: section,
    inLanguage: "en-GB",
    image: `${siteConfig.url}${shareImage.url}`,
    datePublished: dates.published,
    dateModified: dates.updated,
    author: byAuthor
      ? {
          "@type": "Person",
          "@id": authorId,
          name: siteConfig.author.name,
          url: `${siteConfig.url}${siteConfig.author.bioPath}`,
        }
      : { "@type": "Organization", "@id": organizationId, name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Organization", "@id": organizationId, name: siteConfig.name, url: siteConfig.url },
    isAccessibleForFree: true,
    citation: citations.length ? [...new Set(citations)] : undefined,
  };
}

/**
 * GOV.UK and HMRC pages linked in page copy as Markdown, [text](https://...),
 * for an Article's citations. Only government pages are listed, so an
 * affiliate or provider link never ends up in the citations.
 */
export function govCitations(texts: string[]) {
  const links: string[] = [];
  for (const text of texts) {
    for (const match of text.matchAll(/\]\((https:\/\/[^)\s]+)\)/g)) {
      const host = new URL(match[1]).hostname;
      if (host === "gov.uk" || host.endsWith(".gov.uk")) links.push(match[1]);
    }
  }
  return links;
}

/**
 * The providers shown on a page, in the order the page shows them. Only facts
 * already on the cards are used: no prices or ratings are added, so nothing
 * here can claim more than the page does.
 */
export function softwareListJsonLd(name: string, list: Provider[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: list.length,
    itemListElement: list.map((provider, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        name: provider.name,
        url: provider.url,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        description: provider.bestFor,
      },
    })),
  };
}

/** A video on the page, so search engines can show it in video results. */
export function videoJsonLd(video: {
  id: string;
  title: string;
  description: string;
  seconds: number;
  uploadDate: string;
}) {
  const minutes = Math.floor(video.seconds / 60);
  const seconds = video.seconds % 60;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: `${siteConfig.url}/videos/${video.id}.jpg`,
    contentUrl: `${siteConfig.url}/videos/${video.id}.mp4`,
    uploadDate: video.uploadDate,
    duration: `PT${minutes ? `${minutes}M` : ""}${seconds}S`,
    inLanguage: "en-GB",
    publisher: { "@id": organizationId },
  };
}

const longMonths = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "3 December 2026" to "2026-12-03". Returns undefined if it cannot parse. */
export function isoFromLongDate(date: string) {
  const match = /^(\d{1,2}) ([A-Za-z]+) (\d{4})$/.exec(date.trim());
  if (!match) return undefined;
  const month = longMonths.indexOf(match[2]) + 1;
  if (!month) return undefined;
  return `${match[3]}-${String(month).padStart(2, "0")}-${match[1].padStart(2, "0")}`;
}

/**
 * Our own Badger Score for one tool, as a Review. It is an editorial review
 * by MTDbadger, written on the profile page, so the rating is ours and is not
 * presented as a user rating. Only the score and summary shown on the page are
 * used.
 */
export function badgerReviewJsonLd({
  provider,
  path,
  name,
  score,
  date,
  body,
  byAuthor,
}: {
  provider: Provider;
  path: string;
  name: string;
  score: number;
  /** Long date, such as "3 December 2026". */
  date: string;
  body: string;
  /** True when Rob used the tool himself. */
  byAuthor: boolean;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    name,
    url: absolute(path),
    datePublished: isoFromLongDate(date),
    reviewBody: body,
    reviewRating: {
      "@type": "Rating",
      ratingValue: score,
      bestRating: 100,
      worstRating: 0,
    },
    author: byAuthor
      ? {
          "@type": "Person",
          "@id": authorId,
          name: siteConfig.author.name,
          url: `${siteConfig.url}${siteConfig.author.bioPath}`,
        }
      : { "@type": "Organization", "@id": organizationId, name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Organization", "@id": organizationId, name: siteConfig.name, url: siteConfig.url },
    itemReviewed: {
      "@type": "SoftwareApplication",
      name: provider.name,
      url: provider.url,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
    },
  };
}
