<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# MTDbadger agent guide

MTDbadger is an independent UK guide to Making Tax Digital for Income Tax software for sole traders and landlords, funded by affiliate links with honest rankings. Read [`HANDOVER.md`](HANDOVER.md) for context, deployment and next steps.

## Stack

Next.js 16 App Router (statically rendered, `cacheComponents` on), React 19, TypeScript, Tailwind CSS 4, shadcn components on Base UI (`src/components/ui/`). npm is the package manager.

## Commands

- `npm install`: install dependencies.
- `npm run dev`: dev server on port 38471.
- `npm run lint`: ESLint.
- `npm run typecheck`: `tsc --noEmit`. It needs generated route types (`LayoutProps`), so run `npx next typegen` or `npm run build` first on a fresh clone.
- `npm run build`: production build. It must pass before a change is done.

There are no tests. Before finishing, run lint, typecheck and build.

## Where content lives

- `src/config/site.ts`: the only place for brand name, canonical URL, verified label, disclosure, legal and contact details, and affiliate URLs.
- `src/data/providers.ts`: all provider facts (prices, year-end filing, free via bank, bridging, HMRC notes, sources).
- `src/data/badger-scores.ts`: Badger Scores (marks out of 5 per criterion, reasons, sources and check date). Every mark must come from the provider's own published pages or HMRC.
- `src/data/launch-pages.ts`: segment pages, comparisons and guides.
- `src/lib/deadlines.ts`: MTD start dates and deadlines.
- `src/lib/filters.ts`: filters and the "Recommended" sort.

Keep content in these data files rather than hard-coding it in components.

## Conventions

- TypeScript throughout, `@/` imports from `src/`, `cn()` from `src/lib/utils.ts` for class names.
- Server components by default; add `"use client"` only where state or events need it.
- Pages must stay static. Do not remove `ensureStatic` from the root layout or add per-request data.
- UK English, plain language, short sentences. Prices in pounds, and say whether VAT is included.

## Rules

- **Layout:** keep the centred layout (`mx-auto max-w-6xl` with side padding). Nothing sticks to the top of the page: no sticky or fixed headers or bars at the top.
- **No invented facts.** Never make up prices, plan limits, HMRC status or other claims. If a figure cannot be checked on the provider's own site, show "Check provider site" or "Pricing varies" and set `sortMonthlyExVat` to `null`.
- **Cite the provider.** Every provider fact needs a `sources` entry pointing to the provider's own page (or HMRC/GOV.UK for HMRC status), not a third-party site.
- **Update the verified date.** When provider data changes, update the check date in the provider's text and sources, and `verifiedLabel` in `src/config/site.ts`.
- **Honest rankings.** Affiliate URLs must never change sort order, badges or which providers appear. Affiliate links use `rel="sponsored"`. The owner decided (Dec 2026) not to label buttons; the footer, About, How we test and Terms carry the affiliate disclosure.
- **Never fabricate contact or legal details** (names, emails, addresses, ICO numbers). Leave a value empty and ask the owner.
- **Not HMRC.** Say once that we are independent and not HMRC or GOV.UK: in the footer disclosure, on About and in the home FAQ. Do not repeat it on other pages, in meta descriptions or in the embeddable checker; "General information, not tax advice" is enough there (owner decision, Dec 2026). Check MTD thresholds and dates against GOV.UK before changing them.
- **Deploys.** Do not deploy from a local machine. Changes go through a pull request to `main`; putting a build live needs a manual promote in Vercel by the owner.
- Do not show code, file paths or config names in user-facing copy.
