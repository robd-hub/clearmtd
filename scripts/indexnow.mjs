#!/usr/bin/env node
/**
 * Submit every URL in the live sitemap to IndexNow (Bing, Yandex, Seznam,
 * Naver and others share submissions). Run after a production deploy:
 *
 *   npm run indexnow
 *
 * The key is the file in public/ named <key>.txt whose content is the key.
 * IndexNow fetches it from the live site to confirm we own the domain.
 * SITE_URL overrides the site address (default https://mtdbadger.co.uk).
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const siteUrl = (process.env.SITE_URL ?? "https://mtdbadger.co.uk").replace(/\/$/, "");
const publicDir = join(import.meta.dirname, "..", "public");

const keyFile = readdirSync(publicDir).find((name) => {
  const match = /^([a-f0-9]{32})\.txt$/.exec(name);
  return match && readFileSync(join(publicDir, name), "utf8").trim() === match[1];
});
if (!keyFile) {
  console.error("No IndexNow key file found in public/.");
  process.exit(1);
}
const key = keyFile.replace(/\.txt$/, "");

const keyCheck = await fetch(`${siteUrl}/${keyFile}`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== key) {
  console.error(`The key file is not live at ${siteUrl}/${keyFile} yet.`);
  process.exit(1);
}

const sitemap = await fetch(`${siteUrl}/sitemap.xml`);
if (!sitemap.ok) {
  console.error(`Could not fetch the sitemap: HTTP ${sitemap.status}`);
  process.exit(1);
}
const urlList = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (urlList.length === 0) {
  console.error("The sitemap has no URLs.");
  process.exit(1);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(siteUrl).host,
    key,
    keyLocation: `${siteUrl}/${keyFile}`,
    urlList,
  }),
});

console.log(`IndexNow: HTTP ${response.status} for ${urlList.length} URLs.`);
if (!response.ok) {
  console.error(await response.text());
  process.exit(1);
}
