import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { depositPages, depositPath, depositsPath } from "@/data/deposit-guides";
import { audiencePages, comparisonPages, guidePages, segmentPages } from "@/data/launch-pages";
import { profilePath } from "@/data/provider-profiles";
import { providers } from "@/data/providers";
import { datesFor } from "@/lib/seo";

type Entry = { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" };

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: Entry[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/deadline-checker", priority: 0.9, changeFrequency: "monthly" },
    ...audiencePages.map((page) => ({
      path: page.path,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    })),
    ...segmentPages.map((page) => ({
      path: page.path,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    ...comparisonPages.map((page) => ({
      path: `/compare/${page.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    ...guidePages.map((page) => ({
      path: page.path,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    ...providers.map((provider) => ({
      path: profilePath(provider),
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
    { path: depositsPath, priority: 0.6, changeFrequency: "monthly" },
    ...depositPages.map((page) => ({
      path: depositPath(page.slug),
      priority: 0.6,
      changeFrequency: "monthly" as const,
    })),
    { path: "/file-it-for-me", priority: 0.8, changeFrequency: "monthly" },
    { path: "/mtd-threshold-calculator", priority: 0.8, changeFrequency: "monthly" },
    { path: "/rental-income-tax-calculator", priority: 0.8, changeFrequency: "monthly" },
    { path: "/take-home-pay-calculator", priority: 0.8, changeFrequency: "monthly" },
    { path: "/what-to-charge-calculator", priority: 0.8, changeFrequency: "monthly" },
    { path: "/quarterly-totals-template", priority: 0.7, changeFrequency: "monthly" },
    { path: "/mtd-landlord-spreadsheet", priority: 0.7, changeFrequency: "monthly" },
    { path: "/mtd-deadline-calendar", priority: 0.8, changeFrequency: "monthly" },
    { path: "/software", priority: 0.6, changeFrequency: "monthly" },
    { path: "/how-many-free-mtd-tools-are-free", priority: 0.8, changeFrequency: "monthly" },
    { path: "/hmrc-recognised-mtd-software", priority: 0.7, changeFrequency: "monthly" },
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
    // Each page's own last content change, from src/data/page-dates.ts.
    lastModified: new Date(datesFor(entry.path).updated),
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
