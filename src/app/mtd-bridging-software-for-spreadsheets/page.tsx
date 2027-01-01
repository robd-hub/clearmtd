import type { Metadata } from "next";
import { FileItForMeCard } from "@/components/file-it-for-me-card";
import { LaunchArticle } from "@/components/launch-page";
import { requireSegment } from "@/data/launch-pages";
import { pageMeta } from "@/lib/seo";

const page = requireSegment("/mtd-bridging-software-for-spreadsheets");

export const metadata: Metadata = pageMeta({
  title: page.title,
  description: page.description,
  path: page.path,
});

export default function Page() {
  return (
    <LaunchArticle
      page={page}
      afterArticle={<FileItForMeCard className="mt-12" topic="spreadsheet" />}
    />
  );
}
