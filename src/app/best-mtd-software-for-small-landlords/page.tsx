import type { Metadata } from "next";
import { FreeDownloads } from "@/components/free-downloads";
import { LaunchArticle } from "@/components/launch-page";
import { requireSegment } from "@/data/launch-pages";
import { pageMeta } from "@/lib/seo";

const page = requireSegment("/best-mtd-software-for-small-landlords");

export const metadata: Metadata = pageMeta({
  title: page.title,
  description: page.description,
  path: page.path,
});

export default function Page() {
  return <LaunchArticle page={page} afterArticle={<FreeDownloads placement="best-small-landlords" heading="Free downloads for landlords" className="mt-12" />} />;
}
