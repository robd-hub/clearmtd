import type { Metadata } from "next";
import { FeatureGrid } from "@/components/feature-grid";
import { LaunchArticle } from "@/components/launch-page";
import { bestTableSize, requireSegment } from "@/data/launch-pages";
import { pageMeta } from "@/lib/seo";

const page = requireSegment("/best-mtd-software");

export const metadata: Metadata = pageMeta({
  title: page.title,
  description: page.description,
  path: page.path,
});

export default function Page() {
  return <LaunchArticle page={page} beforeExplorer={<FeatureGrid size={bestTableSize} />} />;
}
