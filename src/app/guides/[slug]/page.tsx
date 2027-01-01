import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FileItForMeCard } from "@/components/file-it-for-me-card";
import { FreeDownloads } from "@/components/free-downloads";
import { LaunchArticle } from "@/components/launch-page";
import { getGuide, guidePages } from "@/data/launch-pages";
import { pageMeta } from "@/lib/seo";

/** Guides that end with the free deadline calendar or landlord spreadsheet. */
const guideDownloads: Record<string, ("calendar" | "spreadsheet")[]> = {
  "mtd-quarterly-deadlines": ["calendar"],
  "first-mtd-quarterly-update": ["calendar", "spreadsheet"],
  "mtd-30000-threshold-april-2027": ["calendar"],
  "mtd-50000-threshold-april-2026": ["calendar"],
  "mtd-7-february-2027-deadline": ["calendar", "spreadsheet"],
  "mtd-20000-threshold-april-2028": ["calendar"],
  "mtd-jointly-owned-property": ["spreadsheet", "calendar"],
};

export function generateStaticParams() {
  return guidePages.map((page) => ({
    slug: page.path.replace("/guides/", ""),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getGuide(slug);
  if (!page) return {};
  return pageMeta({
    title: page.title,
    description: page.description,
    path: page.path,
  });
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getGuide(slug);
  if (!page) notFound();
  const downloads = guideDownloads[slug];
  return (
    <LaunchArticle
      page={page}
      articleFirst
      afterArticle={
        downloads ? (
          <FreeDownloads items={downloads} placement={`guide-${slug}`} className="mt-12" />
        ) : slug === "mtd-if-you-use-spreadsheets" ? (
          <FileItForMeCard className="mt-12" topic="spreadsheet" />
        ) : null
      }
    />
  );
}
