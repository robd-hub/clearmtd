import type { Metadata } from "next";
import { BankPicker } from "@/components/bank-picker";
import { LaunchArticle } from "@/components/launch-page";
import { requireSegment } from "@/data/launch-pages";
import { pageMeta } from "@/lib/seo";

const page = requireSegment("/free-mtd-software-via-uk-banks");

export const metadata: Metadata = pageMeta({
  title: page.title,
  description: page.description,
  path: page.path,
});

export default function Page() {
  return <LaunchArticle page={page} beforeExplorer={<BankPicker />} />;
}
