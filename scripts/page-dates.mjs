#!/usr/bin/env node
/**
 * Works out when each public page was first published and when its content
 * last changed, from git history, and writes `src/data/page-dates.ts`.
 *
 * Run it with `npm run page-dates` after changing page content and before you
 * commit. Lines you have changed but not committed count as changed today.
 *
 * - Pages kept in `src/data/launch-pages.ts` use the lines of their own entry,
 *   plus any shared section or FAQ constant that the entry uses.
 * - Software profiles use the tool's entry in `providers.ts`, its desk score in
 *   `badger-scores.ts` and its hands-on test in `badger-tests.ts`.
 * - Other pages use their own `page.tsx` (and any extra data file listed).
 * - Hub pages (/guides, /compare, /software) are updated when a page they
 *   list is updated.
 * - /changelog uses its newest entry.
 *
 * Layout and component changes do not count: the date is about what a page
 * says, not how it looks.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const OUT = "src/data/page-dates.ts";
const today = new Date().toISOString().slice(0, 10);

function git(args) {
  return execFileSync("git", args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
}

function day(seconds) {
  return new Date(seconds * 1000).toISOString().slice(0, 10);
}

/** Commit date (YYYY-MM-DD) of every line of a file, uncommitted lines as today. */
function blameDays(file) {
  const out = git(["blame", "-w", "-M", "-C", "--line-porcelain", file]).split("\n");
  const times = new Map();
  const days = [];
  let sha = "";
  for (const line of out) {
    const head = /^([0-9a-f]{40}) \d+ \d+/.exec(line);
    if (head) sha = head[1];
    else if (line.startsWith("committer-time ")) times.set(sha, Number(line.slice(15)));
    else if (line.startsWith("\t")) {
      days.push(/^0+$/.test(sha) ? today : day(times.get(sha)));
    }
  }
  return days;
}

function maxDay(list) {
  return list.filter(Boolean).sort().at(-1);
}

function minDay(list) {
  return list.filter(Boolean).sort()[0];
}

/** Lines that carry content, so braces and blank lines don't move a date. */
function contentDays(lines, days, start, end) {
  const picked = [];
  for (let i = start; i < end; i++) {
    if (!/^[\s{}[\](),;]*$/.test(lines[i])) picked.push(days[i]);
  }
  return picked;
}

/** First commit that added `text` to `file`, or today if it is not committed yet. */
function firstAdded(file, text) {
  const out = git(["log", "--reverse", "--format=%ct", "-S", text, "--", file]).trim();
  return out ? day(Number(out.split("\n")[0])) : today;
}

/** Last commit date of a file, or today if it has uncommitted changes. */
function fileUpdated(file) {
  const dirty = git(["status", "--porcelain", "--", file]).trim();
  if (dirty) return today;
  const out = git(["log", "-1", "--format=%ct", "--", file]).trim();
  return out ? day(Number(out)) : today;
}

function fileFirst(file) {
  const out = git(["log", "--reverse", "--diff-filter=A", "--format=%ct", "--", file]).trim();
  return out ? day(Number(out.split("\n")[0])) : today;
}

const dates = {};

// --- Pages in launch-pages.ts
{
  const file = "src/data/launch-pages.ts";
  const lines = readFileSync(file, "utf8").split("\n");
  const days = blameDays(file);

  // Top-level constants (shared sections, FAQs, links) and their dates.
  const constants = new Map();
  lines.forEach((line, i) => {
    const match = /^const (\w+)/.exec(line);
    if (!match) return;
    let end = i;
    while (end < lines.length && !/;\s*$/.test(lines[end])) end++;
    constants.set(match[1], maxDay(contentDays(lines, days, i, end + 1)));
  });

  const starts = [];
  lines.forEach((line, i) => {
    const match = /^ {4}(path|slug): "([^"]+)"/.exec(line);
    if (match) {
      starts.push({
        line: i - 1,
        key: line.trim(),
        path: match[1] === "slug" ? `/compare/${match[2]}` : match[2],
      });
    }
  });
  const listEnds = lines
    .map((line, i) => (/^\];/.test(line) ? i : -1))
    .filter((i) => i >= 0);

  starts.forEach((entry, index) => {
    const next = starts[index + 1]?.line ?? Infinity;
    const end = Math.min(next, listEnds.find((i) => i > entry.line) ?? lines.length);
    const own = contentDays(lines, days, entry.line, end);
    const body = lines.slice(entry.line, end).join("\n");
    for (const [name, updated] of constants) {
      if (new RegExp(`\\b${name}\\b`).test(body)) own.push(updated);
    }
    dates[entry.path] = { published: firstAdded(file, entry.key), updated: maxDay(own) };
  });

  // The home page FAQs live here too.
  const faqStart = lines.findIndex((line) => line.startsWith("export const homeFaqs"));
  const faqEnd = listEnds.find((i) => i > faqStart);
  dates["/"] = {
    published: fileFirst("src/app/page.tsx"),
    updated: maxDay([
      ...contentDays(lines, days, faqStart, faqEnd + 1),
      fileUpdated("src/app/page.tsx"),
    ]),
  };
}

// --- Software profiles
{
  const providerFile = "src/data/providers.ts";
  const scoreFiles = ["src/data/badger-scores.ts", "src/data/badger-tests.ts"];
  const pLines = readFileSync(providerFile, "utf8").split("\n");
  const pDays = blameDays(providerFile);

  const providerStarts = [];
  pLines.forEach((line, i) => {
    const match = /^ {4}id: "([^"]+)"/.exec(line);
    if (match) providerStarts.push({ id: match[1], line: i - 1 });
  });
  const providersEnd = pLines.findIndex((line, i) => i > (providerStarts[0]?.line ?? 0) && /^\];/.test(line));

  /** Change dates of every line in each tool's own entry, by tool id. */
  const scoreDays = new Map();
  for (const file of scoreFiles) {
    const lines = readFileSync(file, "utf8").split("\n");
    const days = blameDays(file);
    const starts = [];
    lines.forEach((line, i) => {
      const match = /^ {2}"([^"]+)": \{/.exec(line);
      if (match) starts.push({ id: match[1], line: i });
    });
    const fileEnd = lines.findIndex((line, i) => i > (starts[0]?.line ?? 0) && /^\};/.test(line));
    starts.forEach((start, index) => {
      const end = starts[index + 1]?.line ?? fileEnd;
      const own = contentDays(lines, days, start.line, end);
      scoreDays.set(start.id, [...(scoreDays.get(start.id) ?? []), ...own]);
    });
  }

  providerStarts.forEach((entry, index) => {
    const end = providerStarts[index + 1]?.line ?? providersEnd;
    const updated = contentDays(pLines, pDays, entry.line, end);
    updated.push(...(scoreDays.get(entry.id) ?? []));
    dates[`/software/${entry.id}`] = {
      published: firstAdded(providerFile, `id: "${entry.id}"`),
      updated: maxDay(updated),
    };
  });
}

// --- Pages with their own file
const filePages = {
  "/file-it-for-me": ["src/app/file-it-for-me/page.tsx", "src/data/file-it-for-me.ts"],
  "/deadline-checker": ["src/app/deadline-checker/page.tsx", "src/lib/deadlines.ts"],
  "/mtd-threshold-calculator": [
    "src/app/mtd-threshold-calculator/page.tsx",
    "src/components/threshold-calculator.tsx",
    "src/lib/qualifying-income.ts",
  ],
  "/take-home-pay-calculator": ["src/app/take-home-pay-calculator/page.tsx"],
  "/rental-income-tax-calculator": ["src/app/rental-income-tax-calculator/page.tsx", "src/lib/rental-tax.ts"],
  "/what-to-charge-calculator": ["src/app/what-to-charge-calculator/page.tsx"],
  "/quarterly-totals-template": ["src/app/quarterly-totals-template/page.tsx"],
  "/mtd-landlord-spreadsheet": ["src/app/mtd-landlord-spreadsheet/page.tsx", "src/data/sa105-boxes.json"],
  "/mtd-deadline-calendar": ["src/app/mtd-deadline-calendar/page.tsx", "src/lib/calendar.ts"],
  "/embed": ["src/app/embed/page.tsx"],
  "/how-we-test": ["src/app/how-we-test/page.tsx"],
  "/badger-score": ["src/app/badger-score/page.tsx"],
  "/badges": ["src/app/badges/page.tsx"],
  "/about": ["src/app/about/page.tsx"],
  "/about/rob-doughty": ["src/app/about/rob-doughty/page.tsx"],
  "/contact": ["src/app/contact/page.tsx"],
  "/privacy": ["src/app/privacy/page.tsx"],
  "/terms": ["src/app/terms/page.tsx"],
  "/guides": ["src/app/guides/page.tsx"],
  "/compare": ["src/app/compare/page.tsx"],
  "/software": ["src/app/software/page.tsx"],
  "/hmrc-recognised-mtd-software": [
    "src/app/hmrc-recognised-mtd-software/page.tsx",
    "src/data/hmrc-software-list.json",
  ],
  "/how-many-free-mtd-tools-are-free": [
    "src/app/how-many-free-mtd-tools-are-free/page.tsx",
    "src/data/free-tools-check.ts",
  ],
  "/changelog": ["src/app/changelog/page.tsx"],
  "/deposits": ["src/app/deposits/page.tsx", "src/data/deposit-guides.ts", "src/data/deposit-rules.ts"],
};
// Deposit guides are built from two shared data files, so they move together.
for (const slug of [...readFileSync("src/data/deposit-guides.ts", "utf8").matchAll(/^ {4}slug: "([^"]+)"|^ {2}"?[a-z-]+"?: "([a-z-]+)",$/gm)].map((m) => m[1] || m[2]).filter((slug) => !["nations", "deadlines", "questions", "schemes"].includes(slug))) {
  filePages[`/deposits/${slug}`] = ["src/app/deposits/[slug]/page.tsx", "src/data/deposit-guides.ts", "src/data/deposit-rules.ts"];
}
for (const [path, files] of Object.entries(filePages)) {
  dates[path] = {
    published: minDay(files.map(fileFirst)),
    updated: maxDay(files.map(fileUpdated)),
  };
}

// --- Hubs follow the pages they list
for (const [hub, prefix] of [
  ["/guides", "/guides/"],
  ["/compare", "/compare/"],
  ["/software", "/software/"],
  ["/deposits", "/deposits/"],
]) {
  const children = Object.entries(dates)
    .filter(([path]) => path.startsWith(prefix))
    .map(([, value]) => value.updated);
  dates[hub].updated = maxDay([dates[hub].updated, ...children]);
}

// --- Changelog: its newest entry
{
  const entries = [...readFileSync("src/data/changelog.ts", "utf8").matchAll(/date: "(\d{4}-\d{2}-\d{2})"/g)];
  dates["/changelog"].updated = maxDay([dates["/changelog"].updated, ...entries.map((m) => m[1])]);
}

// A page can't be updated before it was published.
for (const value of Object.values(dates)) {
  if (value.updated < value.published) value.updated = value.published;
}

const body = Object.keys(dates)
  .sort((a, b) => (a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b)))
  .map((path) => `  "${path}": { published: "${dates[path].published}", updated: "${dates[path].updated}" },`)
  .join("\n");

writeFileSync(
  OUT,
  `/**
 * When each page was first published and when its content last changed.
 * Generated by \`npm run page-dates\` from git history: do not edit by hand.
 * Run it after changing page content, before you commit.
 */
export type PageDate = { published: string; updated: string };

export const pageDates: Record<string, PageDate> = {
${body}
};
`,
);
console.log(`Wrote ${Object.keys(dates).length} page dates to ${OUT}`);
