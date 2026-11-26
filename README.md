# ClearMTD

Independent UK guide to Making Tax Digital for Income Tax software. It is a Next.js app (App Router, TypeScript, Tailwind CSS) meant to deploy on Vercel.

ClearMTD is not HMRC and not GOV.UK. Prices, year-end filing, free-via-bank terms and HMRC status come from provider pages and from HMRC software-finder checks published in November 2026. If a price could not be verified, the card says **Check provider site** or **Pricing varies**.

## Run it locally

```bash
npm install
npm run dev
```

The dev server listens on port **38471**.

```bash
npm run build
npm start
```

`npm start` serves the production build on the same port. `npm run lint` and `npm run typecheck` are available.

## Change the brand or domain

Edit one file: [`src/config/site.ts`](src/config/site.ts).

- `name` — the public brand. It is used in the header, titles and JSON-LD.
- `url` — the canonical base URL, with `https://` and no trailing slash. Sitemap, robots, Open Graph and canonical tags all use it.
- `disclosure` — the affiliate sentence in the header and footer.

The placeholder domain is `https://www.clearmtd.co.uk`. Change it before you point a real domain at the deployment.

## Update software, prices and HMRC status

All cards read from [`src/data/providers.ts`](src/data/providers.ts). Each provider has:

- `priceLabel` / `priceDetail` — what the card shows. Use **Check provider site** when you cannot verify a figure. Do not invent a price.
- `sortMonthlyExVat` — the ongoing monthly equivalent used only for sorting. Set `null` when the price is unverified.
- `yearEnd` — `"yes"`, `"quarterly-only"`, or `"confirm"`.
- `freeViaBank`, `bridging`, `audiences`, `foreignProperty`.
- `url` — the provider’s own page, used when no affiliate URL is set.
- `sources` — the pages the figures came from.

Launch-page copy lives in [`src/data/launch-pages.ts`](src/data/launch-pages.ts). The start-date rules live in [`src/lib/deadlines.ts`](src/lib/deadlines.ts).

Recommended order is not a score. It puts year-end filing first, then a lower ongoing price. The rules are written on [How we test](/how-we-test).

## Affiliate links

In `src/config/site.ts`, add a provider id to `affiliateUrls`:

```ts
affiliateUrls: {
  xero: "https://www.xero.com/uk/signup/?ref=clearmtd",
},
```

Ids match `provider.id` in `src/data/providers.ts` (`freeagent`, `hammock`, `xero`, `coconut`, and the rest).

- A provider **with** an entry is labelled **Affiliate link** and the button uses `rel="sponsored"`.
- A provider **without** an entry stays a **Direct link** to `provider.url`.
- Hammock and FreeAgent stay in the ranking either way. Affiliate URLs do not change sort order or badges.

Leave the map empty to ship with no affiliate links.

## Deploy on Vercel

1. Push the repository.
2. Import it in Vercel. Framework preset: Next.js. No environment variables are required.
3. Set `url` in `src/config/site.ts` to the production domain and redeploy so canonical tags and the sitemap match the live host.
4. After deploy, open `/sitemap.xml` and `/robots.txt` and confirm the domain.

The app is statically rendered. `ensureStatic` is set to `navigation` on the root layout so a later change cannot quietly turn a page into a per-request render.

## Routes

- `/` — start-date checker, filters, software cards, compare tray
- `/deadline-checker`
- `/compare` and `/compare/[slug]`
- `/how-we-test`
- `/guides` and four threshold guides
- Six best-for pages (landlords, sole traders, mixed income, free via a bank, bridging, year-end filing)
- `/sitemap.xml` and `/robots.txt`
