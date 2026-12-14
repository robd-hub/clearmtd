# MTDbadger handover

Last updated: 30 November 2026.

This file is for anyone (person or coding agent) picking up MTDbadger. The site was called ClearMTD until 30 November 2026, when it was renamed to avoid a clash with a similar site. The GitHub repository and the Vercel project are still named `clearmtd`. It explains what the site is, where it stands, how it ships and what is left to do. Coding rules live in [`AGENTS.md`](AGENTS.md) and [`CLAUDE.md`](CLAUDE.md); setup steps live in [`README.md`](README.md).

## What MTDbadger is

MTDbadger is an independent UK guide to Making Tax Digital (MTD) for Income Tax software. It helps sole traders and landlords work out when MTD applies to them and which HMRC-recognised software fits.

- **Audience:** UK sole traders, landlords, and people with both kinds of income.
- **Business model:** affiliate links to software providers. Rankings must stay honest: affiliate status never changes sort order or badges, and tools without an affiliate deal (for example Hammock and FreeAgent) are ranked by the same rules as everyone else.
- **Positioning:** not HMRC and not GOV.UK. This is stated in the header, footer and disclosure.

## Current state

- Next.js 16 (App Router, statically rendered), React 19, TypeScript, Tailwind CSS 4, shadcn components on Base UI.
- 25 providers in the finder, with prices and HMRC status checked in November 2026. Each has a profile page at `/software/<id>` (built only from its entry in `src/data/providers.ts`, via `src/data/provider-profiles.ts`), listed A to Z at `/software`.
- Pages: home finder (start-date checker, filters, cards, compare tray), deadline checker, compare board and 11 head-to-head comparisons, How we test, 9 guides (thresholds, deadlines, combined and jointly owned income, penalties, exemptions and signing up), 8 "best for" segment pages (including landlords with 1 to 3 properties and free MTD software), and About, Contact, Privacy and Terms.
- SEO basics in place: sitemap, robots, canonical tags, a share image on every page, Organization, WebSite, WebPage (with `dateModified`), BreadcrumbList, FAQPage, ItemList of SoftwareApplication and a WebApplication entry for the checker in JSON-LD, and a "verified" stamp on pages. The 404 page is `noindex` with no canonical. `lastReviewed` in `src/config/site.ts` drives the sitemap dates and `dateModified`; update it with `verifiedLabel`.
- Free quarterly totals spreadsheet at `/quarterly-totals-template` (file in `public/downloads/`). It uses HMRC's quarterly update categories, kept in `src/data/hmrc-categories.json` and checked on GOV.UK on 30 November 2026. The page and the spreadsheet read the same file: after changing it, run `python3 scripts/build-quarterly-template.py` (needs openpyxl) and commit the new `.xlsx`.
- Waiting list for a possible MTDbadger filing tool at `/waiting-list`. Until `waitlist.formOn` in `src/config/site.ts` is true, it asks people to email the contact address. It is built for Buttondown's plain HTML form (free for the first 100 subscribers, checked 30 November 2026), which keeps the site static.
- `npm run lint` and `npm run build` pass. There are no automated tests and no CI; the only GitHub Action submits URLs to IndexNow after a deploy.
- Rob Doughty's bio page is at `/about/rob-doughty` (text, photos and links in `author` in `src/config/site.ts`; photos `public/rob-doughty.jpg` and `public/rob-doughty-portrait.jpg`, from designimp.com). It is about Rob only, at his request. Guide and "best for" pages carry a "Written by Rob Doughty" line linking to it, About links to it, and structured data has a Person entry linked as the pages' author and the Organization's founder.
- No affiliate links yet: `affiliateUrls` in `src/config/site.ts` is empty, so every button is a direct link.
- Analytics: Vercel Web Analytics (cookieless) in `src/components/site-analytics.tsx`, loaded from the root layout. It records page views and a "Provider click" event (provider id, affiliate or direct) from links that carry `data-provider` and `data-link`. It sends nothing when the browser has Global Privacy Control or Do Not Track on. Web Analytics must be turned on in the Vercel project's Analytics tab or no data is collected. The privacy page's "Visit statistics" section describes it; update both together. No Search Console yet.

## How it is deployed

- **Host:** Vercel, team `designimp-projects`, project `clearmtd` (renamed from `quick-pulsar-ydu6mtz` on 29 November 2026).
- **Domain:** `mtdbadger.co.uk`, registered with Cloudflare, with DNS records pointing at Vercel. `www.mtdbadger.co.uk` redirects to the apex. `clearmtd.designimp.com` redirects permanently (308) to the same path on `mtdbadger.co.uk`; the rule is in `next.config.ts` (`legacyHosts`). `clearmtd-designimp-projects.vercel.app` still serves the site but Vercel marks it `noindex`, and `quick-pulsar-ydu6mtz-designimp-projects.vercel.app` redirects to the apex.
- **Merging to `main` puts changes live.** Since 29 November 2026 a merge builds a production deployment that goes live on the custom domains and `clearmtd-designimp-projects.vercel.app` automatically. Check the live site after each merge.
- **Deploy from git only.** A past `vercel` deploy run straight from a local machine once put unpushed changes live. Always merge to `main` first, then promote the deployment Vercel built from that commit.
- No environment variables are needed.
- **IndexNow.** After Vercel reports a successful deploy of `main`, the `IndexNow` GitHub Action (`.github/workflows/indexnow.yml`) runs `npm run indexnow`, which sends every URL in the live sitemap to IndexNow so Bing and others recrawl quickly. The key is the `.txt` file in `public/` (it is public by design). You can also run the action by hand from the Actions tab.

## Where things live

| What | Where |
| --- | --- |
| Brand name, canonical URL, verified label, disclosure, legal and contact details, affiliate links | `src/config/site.ts` (the single config file) |
| Provider data: prices, year-end filing, free via bank, bridging, HMRC notes, sources | `src/data/providers.ts` |
| Segment pages, comparisons and guides copy | `src/data/launch-pages.ts` |
| Audience hubs and "Keep reading" links | `src/data/hubs.ts` |
| Published and updated dates on guides, comparisons and "best for" pages | `src/data/page-dates.json`, written from git history by `npm run page-dates` (needs a full clone, not a shallow one). Run it after changing page copy in `launch-pages.ts`, just before committing, and commit the JSON with the change |
| Public changelog ("What changed" page) | `src/data/changelog.ts`: add an entry whenever a provider fact, score, rule or page changes |
| Per-provider "Last verified" date on cards and profiles | `lastVerified` in `src/data/providers.ts`: update it when you recheck a provider |
| Start-date rules and quarterly deadlines | `src/lib/deadlines.ts` |
| Filter and "Recommended" sort logic | `src/lib/filters.ts` |
| Affiliate vs direct outbound links | `src/lib/links.ts` |
| JSON-LD helpers | `src/lib/seo.ts`, `src/components/json-ld.tsx` |
| Routes | `src/app/` |

The canonical URL in `src/config/site.ts` is `https://mtdbadger.co.uk`.

## SEO strategy

1. **Long-tail, high-intent pages:** segments (landlords with 1 to 3 properties, sole trader and landlord, free via a bank, spreadsheet bridging), head-to-head comparisons (Hammock vs Landlord Studio, FreeAgent vs Coconut, Xero vs QuickBooks and others), and threshold and date queries.
2. **The checker is the hook,** backed by real testing notes and structured data (FAQPage now; SoftwareApplication and comparison/ItemList schema still to add).
3. **10 to 20 early UK backlinks:** Reddit and landlord forums, outreach to smaller vendors (Hammock, PaTMa, Coconut, Landlord Studio), and an embeddable start-date checker widget for accountants.
4. **Technical basics:** clean URLs, sitemap, Search Console from day one, and "Last verified" stamps.
5. **Timing:** launch early so pages can rank before searches peak from January to April 2027, ahead of the £30,000 threshold starting in April 2027.

## Known gaps and next steps

1. **Domain checks.** Check `/sitemap.xml` and `/robots.txt` on `mtdbadger.co.uk` after changes. `clearmtd.designimp.com` now redirects to it; add any other old hostname to `legacyHosts` in `next.config.ts`.
2. **Affiliate programmes.** Apply to provider programmes and add approved URLs to `affiliateUrls`. Ranking rules must not change.
3. **Search Console.** Verify the domain in Google Search Console, then submit the sitemap. (Analytics is in; turn on Web Analytics in Vercel if it is not on yet.)
4. **Price recheck process.** Prices go stale. Recheck every provider against its own pricing page on a regular schedule (at least monthly, and before January 2027), update `sources`, and update `verifiedLabel` in `src/config/site.ts`.
5. **Sage data is unverified.** Sage's pages could not be fetched automatically. Check the Sage Sole Trader figures by hand on sage.com.
6. **SEO additions.** Author or hands-on testing detail for trust, and backlink outreach. The embeddable checker is live: `/embed` has the copy-and-paste code, and `/embed/checker` (a route handler in `src/app/embed/checker/route.ts`, `noindex`, no cookies) serves the frame from the same `deadlineResult()` as the site checker. Offer it to accountants in outreach. SoftwareApplication entries carry no prices or ratings on purpose: add ratings only from real reviews.
7. **Badges and picks.** Badger’s pick tags come from `src/lib/picks.ts` (rules in `pickRules`, shown on the home page and How we test). Card feature badges come from `src/components/feature-badges.tsx`, with bank feeds from `bankFeeds` in `src/data/badger-scores.ts`. The checker countdown uses `countdownFor()` in `src/lib/deadlines.ts`.
8. **Hands-on scores.** December 2026 scores for the 11 wave-1 tools live in `src/data/badger-tests.ts`. "Badger tested" means Rob used the app up to the HMRC connect step; "Badger checked" means website and help pages only. Tested and checked tools rank before desk scores. Rob's notes and marks are in the testing Sheet (https://claude.ai/artifact/AnsvSHQCMM1GFeQ2QxEZrg). We never connect to HMRC or link a bank.
9. **Waiting list.** Before switching on the form: pay the ICO data protection fee and add the reference to `legal.icoRegistration`, then set `waitlist.formOn` to true (the Buttondown account exists, username `MTDbadger` in `waitlist.buttondownUsername`; no API key is needed), and check the privacy page's waiting-list section (it names the provider, says it is US-based, and promises to delete the list by 31 December 2028). The plan behind it, with a go/no-go in March 2027, is in the "Building a simple MTD reporting tool" doc.
10. **Housekeeping.** Remove the default Next.js SVGs in `public/`, and consider a basic CI check (lint, typecheck, build).
