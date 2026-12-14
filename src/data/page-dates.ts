/**
 * Published and updated dates for each guide, "best for", audience and
 * comparison page. The JSON is written by `npm run page-dates` from git
 * history (see `scripts/page-dates.mjs`): run it after changing page copy in
 * `launch-pages.ts` and commit it with the change.
 */
import { siteConfig } from "@/config/site";
import dates from "./page-dates.json";

export type PageDates = {
  /** YYYY-MM-DD */
  published: string;
  /** YYYY-MM-DD: the last change to the page's own text. */
  updated: string;
};

const table: Record<string, PageDates> = dates;

export function getPageDates(path: string): PageDates | null {
  return table[path] ?? null;
}

/**
 * The date a crawler should treat as the page's last change: its own text, or
 * the last site-wide price and HMRC recheck, whichever is later, because
 * every one of these pages shows provider cards.
 */
export function sitemapDate(path: string) {
  const own = table[path]?.updated;
  return own && own > siteConfig.lastReviewed ? own : siteConfig.lastReviewed;
}

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2026-12-09" to "9 December 2026". */
export function longDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${months[month - 1]} ${year}`;
}
