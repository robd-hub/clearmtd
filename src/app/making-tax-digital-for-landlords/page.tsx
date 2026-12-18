import type { Metadata } from "next";
import { FreeDownloads } from "@/components/free-downloads";
import { LaunchArticle } from "@/components/launch-page";
import { requireAudiencePage } from "@/data/launch-pages";
import { pageMeta } from "@/lib/seo";

const page = requireAudiencePage("/making-tax-digital-for-landlords");

export const metadata: Metadata = pageMeta({
  title: page.title,
  description: page.description,
  path: page.path,
});

export default function Page() {
  return (
    <LaunchArticle
      page={page}
      articleFirst
      hub="landlord"
      afterArticle={<FreeDownloads placement="landlord-guide" heading="Free downloads for landlords" className="mt-12" />}
    />
  );
}
