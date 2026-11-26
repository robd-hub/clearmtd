/**
 * ClearMTD site configuration.
 *
 * Change the brand name and canonical URL here before you deploy.
 * Affiliate or tracked outbound URLs live in `affiliateUrls` below.
 * Leave a provider out of that map to send people to its own website.
 */

export const siteConfig = {
  name: "ClearMTD",
  url: "https://www.clearmtd.co.uk",
  description:
    "Independent UK guide to HMRC-recognised Making Tax Digital for Income Tax software. Compare prices, year-end filing and free bank deals. Not HMRC and not GOV.UK.",
  locale: "en_GB",
  verifiedLabel: "HMRC status & pricing verified Nov 2026",
  disclosure:
    "ClearMTD is an independent UK guide. We are not HMRC and we are not GOV.UK. Where a button says Affiliate link, we may earn a commission if you visit that provider, at no extra cost to you. Tools with no affiliate link — including Hammock and FreeAgent — are ordered with the same rules as every other tool: year-end filing first, then a lower ongoing price.",
  /**
   * Optional affiliate or campaign URLs, keyed by provider id from
   * `src/data/providers.ts`. Example:
   * freeagent: "https://www.freeagent.com/?ref=clearmtd"
   */
  affiliateUrls: {} as Record<string, string>,
};

export type SiteConfig = typeof siteConfig;
