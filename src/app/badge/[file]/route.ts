/**
 * Badger Score badges: /badge/<id>.svg (light card), /badge/<id>-dark.svg and
 * /badge/<id>-small.svg. Makers put them on their own sites (see /badges).
 *
 * Every badge is prerendered at build time from the same score data as the
 * site, so a new score shows on every maker's site after the next deploy.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { badgeFile, badgeScore, badgeStyles, badgeSvg, type BadgeStyle } from "@/lib/badge";
import { providers } from "@/data/providers";

function badges() {
  const list: { file: string; id: string; style: BadgeStyle }[] = [];
  for (const provider of providers) {
    if (!badgeScore(provider)) continue;
    for (const style of badgeStyles) {
      list.push({ file: badgeFile(provider.id, style.id), id: provider.id, style: style.id });
    }
  }
  return list;
}

export function generateStaticParams() {
  return badges().map(({ file }) => ({ file }));
}

function badgerHead() {
  try {
    const bytes = readFileSync(path.join(process.cwd(), "src/assets/badger-head.webp"));
    return `data:image/webp;base64,${bytes.toString("base64")}`;
  } catch {
    return null;
  }
}

export async function GET(_request: Request, { params }: RouteContext<"/badge/[file]">) {
  const { file } = await params;
  const match = badges().find((badge) => badge.file === file);
  const provider = match ? providers.find((entry) => entry.id === match.id) : undefined;
  const score = provider ? badgeScore(provider) : null;
  if (!match || !provider || !score) {
    return new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
  return new Response(badgeSvg(provider, score, match.style, badgerHead()), {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
      "X-Robots-Tag": "noindex",
    },
  });
}
