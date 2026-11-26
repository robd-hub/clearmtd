import type { Metadata } from "next";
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
  return <LaunchArticle page={page} />;
}
