// Works out a published and an updated date for every guide, segment,
// audience and comparison page from git history, and writes them to
// src/data/page-dates.json. Run it with `npm run page-dates` after changing
// page copy in src/data/launch-pages.ts, and commit the JSON with the change.
//
// Published: the day the page's path (or comparison slug) first appeared.
// Updated: the newest change to any line of the page's entry (git blame).
// Lines not yet committed count as today, so run it just before committing.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const file = "src/data/launch-pages.ts";
const out = "src/data/page-dates.json";
const today = new Date().toISOString().slice(0, 10);
const git = (...args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });

if (git("rev-parse", "--is-shallow-repository").trim() === "true") {
  throw new Error("This clone is shallow, so the dates would be wrong. Run `git fetch --unshallow` first.");
}

const lines = readFileSync(file, "utf8").split("\n");

// Day of each line's last change, from one blame of the whole file.
const lineDay = [];
let current = null;
const commitDay = new Map();
for (const row of git("blame", "--line-porcelain", file).split("\n")) {
  const header = /^([0-9a-f]{40}) \d+ (\d+)/.exec(row);
  if (header) {
    current = { sha: header[1], line: Number(header[2]) };
    continue;
  }
  if (row.startsWith("committer-time ") && current) {
    const day = /^0+$/.test(current.sha)
      ? today
      : new Date(Number(row.slice(15)) * 1000).toISOString().slice(0, 10);
    commitDay.set(current.sha, day);
    lineDay[current.line - 1] = day;
  }
}

function firstSeen(needle) {
  const days = git("log", "--follow", "--reverse", "--format=%cs", `-S${needle}`, "--", file)
    .split("\n")
    .filter(Boolean);
  return days[0] ?? today;
}

const dates = {};
lines.forEach((line, index) => {
  const match = /^ {4}(path|slug): "([^"]+)",$/.exec(line);
  if (!match) return;
  let start = index;
  while (start > 0 && lines[start] !== "  {") start -= 1;
  let end = index;
  while (end < lines.length - 1 && lines[end] !== "  },") end += 1;
  // Lines with only brackets or commas are skipped: git can credit them to a
  // neighbouring page that was added next to this one.
  const updated =
    lineDay
      .slice(start, end + 1)
      .filter((day, offset) => day && /[A-Za-z0-9]/.test(lines[start + offset]))
      .sort()
      .at(-1) ?? today;
  const key = match[1] === "slug" ? `/compare/${match[2]}` : match[2];
  const published = firstSeen(`${match[1]}: "${match[2]}"`);
  dates[key] = { published, updated: updated < published ? published : updated };
});

const sorted = Object.fromEntries(Object.entries(dates).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(out, `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`Wrote ${Object.keys(sorted).length} page dates to ${out}`);
