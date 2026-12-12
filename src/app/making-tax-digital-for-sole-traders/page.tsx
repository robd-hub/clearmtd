import type { Metadata } from "next";
import { BankPicker } from "@/components/bank-picker";
import { LaunchArticle } from "@/components/launch-page";
import { requireAudiencePage } from "@/data/launch-pages";
import { pageMeta } from "@/lib/seo";

const page = requireAudiencePage("/making-tax-digital-for-sole-traders");

export const metadata: Metadata = pageMeta({
  title: page.title,
  description: page.description,
  path: page.path,
});

export default function Page() {
  return <LaunchArticle page={page} articleFirst hub="sole" beforeExplorer={<BankPicker />} />;
}
