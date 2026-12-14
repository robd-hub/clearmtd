import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { sitemapDate } from "@/data/page-dates";
import { audiencePages, comparisonPages, guidePages, segmentPages } from "@/data/launch-pages";
import { profilePath } from "@/data/provider-profiles";
import { providers } from "@/data/providers";

type Entry = {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  /** Has its own dates in page-dates.json. */
  dated?: boolean;
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(siteConfig.lastReviewed);
  const entries: Entry[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/deadline-checker", priority: 0.9, changeFrequency: "monthly" },
    ...audiencePages.map((page) => ({
      path: page.path,
      priority: 0.9,
      changeFrequency: "monthly" as const,
      dated: true,
    })),
    ...segmentPages.map((page) => ({
      path: page.path,
      priority: 0.8,
      changeFrequency: "monthly" as const,
      dated: true,
    })),
    ...comparisonPages.map((page) => ({
      path: `/compare/${page.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
      dated: true,
    })),
    ...guidePages.map((page) => ({
      path: page.path,
      priority: 0.8,
      changeFrequency: "monthly" as const,
      dated: true,
    })),
    ...providers.map((provider) => ({
      path: profilePath(provider),
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
    { path: "/take-home-pay-calculator", priority: 0.8, changeFrequency: "monthly" },
    { path: "/what-to-charge-calculator", priority: 0.8, changeFrequency: "monthly" },
    { path: "/quarterly-totals-template", priority: 0.7, changeFrequency: "monthly" },
    { path: "/waiting-list", priority: 0.4, changeFrequency: "monthly" },
    { path: "/software", priority: 0.6, changeFrequency: "monthly" },
    { path: "/compare", priority: 0.6, changeFrequency: "monthly" },
    { path: "/embed", priority: 0.5, changeFrequency: "yearly" },
    { path: "/guides", priority: 0.6, changeFrequency: "monthly" },
    { path: "/how-we-test", priority: 0.6, changeFrequency: "monthly" },
    { path: "/badger-score", priority: 0.6, changeFrequency: "monthly" },
    { path: "/badges", priority: 0.4, changeFrequency: "monthly" },
    { path: "/changelog", priority: 0.4, changeFrequency: "weekly" },
    { path: "/about", priority: 0.4, changeFrequency: "yearly" },
    { path: siteConfig.author.bioPath, priority: 0.3, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.3, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  ];

  return entries.map((entry) => ({
    url: entry.path === "/" ? siteConfig.url : `${siteConfig.url}${entry.path}`,
    lastModified: entry.dated ? new Date(sitemapDate(entry.path)) : lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
