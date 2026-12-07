import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LaunchArticle } from "@/components/launch-page";
import { getGuide, guidePages } from "@/data/launch-pages";
import { pageMeta } from "@/lib/seo";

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
  return <LaunchArticle page={page} articleFirst />;
}
