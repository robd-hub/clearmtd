/**
 * MTDbadger site configuration.
 *
 * Change the brand name and canonical URL here before you deploy.
 * Affiliate or tracked outbound URLs live in `affiliateUrls` below.
 * Leave a provider out of that map to send people to its own website.
 */

export const siteConfig = {
  name: "MTDbadger",
  url: "https://mtdbadger.co.uk",
  description:
    "Independent UK guide to HMRC-recognised Making Tax Digital for Income Tax software. Compare prices, year-end filing and free bank deals. Not HMRC and not GOV.UK.",
  locale: "en_GB",
  verifiedLabel: "HMRC status & pricing verified Nov 2026, tools tested Dec 2026",
  /**
   * Date the site's content was last reviewed (YYYY-MM-DD). Used for the
   * sitemap and for dateModified in structured data. Update it with
   * verifiedLabel.
   */
  lastReviewed: "2026-12-04",
  disclosure:
    "MTDbadger is an independent UK guide. We are not HMRC and we are not GOV.UK. Where a button says Affiliate link, we may earn a commission if you visit that provider, at no extra cost to you. Tools with no affiliate link — including Hammock and FreeAgent — are ordered with the same rules as every other tool: year-end filing first, then a lower ongoing price.",
  /** One-line version of the disclosure, shown under the header on every page. */
  shortDisclosure:
    "Independent guide, not HMRC or GOV.UK. Some links are affiliate links; they never change the order.",
  /**
   * Legal and contact details shown on /about, /contact, /privacy and /terms.
   * Empty optional values are left off the pages.
   */
  legal: {
    /** The person or company that runs the site, as it should appear publicly. */
    operatorName: "Rob Doughty",
    /** The name shown in "run by" credits across the site, and where it links. */
    runBy: { label: "Designimp.com", url: "https://designimp.com" },
    /** Registered or correspondence address. Leave empty to leave it off the pages. */
    operatorAddress: "",
    /** Inbox for corrections, privacy requests and general contact. */
    contactEmail: "rob@designimp.com",
    /** ICO data protection fee reference, if you pay the fee. Leave empty to leave it off. */
    icoRegistration: "",
    /** Date the privacy notice and terms were last reviewed. */
    lastUpdated: "30 November 2026",
  },
  /**
   * Optional affiliate or campaign URLs, keyed by provider id from
   * `src/data/providers.ts`. Example:
   * freeagent: "https://www.freeagent.com/?ref=mtdbadger"
   */
  affiliateUrls: {} as Record<string, string>,
};

export type SiteConfig = typeof siteConfig;
