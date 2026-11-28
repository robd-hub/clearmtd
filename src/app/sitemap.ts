import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { comparisonPages, guidePages, segmentPages } from "@/data/launch-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-26");
  const paths = [
    "/",
    "/deadline-checker",
    "/compare",
    "/how-we-test",
    "/guides",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    ...segmentPages.map((page) => page.path),
    ...comparisonPages.map((page) => `/compare/${page.slug}`),
    ...guidePages.map((page) => page.path),
  ];

  return paths.map((path) => ({
    url: path === "/" ? siteConfig.url : `${siteConfig.url}${path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
