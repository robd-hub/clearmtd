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
  verifiedLabel: "HMRC status & pricing verified Nov 2026",
  /**
   * Date the site's content was last reviewed (YYYY-MM-DD). Used for the
   * sitemap and for dateModified in structured data. Update it with
   * verifiedLabel.
   */
  lastReviewed: "2026-11-30",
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
   * The person who writes and checks the site. Shown on /about, in the
   * "Written by" line on guide pages, and as the author in structured data.
   * Keep the bio to facts Rob has published or confirmed.
   */
  author: {
    name: "Rob Doughty",
    /** Anchor on /about where the bio sits. */
    aboutAnchor: "rob-doughty",
    photo: "/rob-doughty.jpg",
    photoAlt: "Rob Doughty",
    bio: [
      "I’m Rob Doughty. I’m based in Lincoln, where I run Designimp.com, a one-person studio that builds websites for small businesses.",
      "I started it in 2026 after building a site for a local beauty salon and seeing how much a good website changed their business. I work directly with every client, from the first mockup to launch.",
    ],
    /** Rob's write-up of how MTDbadger was built, on his studio's Labs page. */
    labsUrl: "https://www.designimp.com/labs/mtdbadger",
    /** Other public profiles for the same person (used in structured data). */
    sameAs: ["https://www.designimp.com/about"],
  },
  /**
   * Waiting list for a possible MTDbadger filing tool, shown on /waiting-list.
   *
   * The form is a plain HTML form that posts straight to an email list
   * service, so the site stays static and sets no cookies. It is built for
   * Buttondown, using the account username in `buttondownUsername`.
   * While `formOn` is false, `formAction` is empty and the page asks people
   * to email `contactEmail` instead, and the privacy page describes that.
   *
   * To turn the form on, set `formOn` to true. Before you do: pay the ICO
   * data protection fee (and add the reference to `legal.icoRegistration`),
   * and check `provider` and `providerPrivacyUrl` below, which the privacy
   * page shows. If the Buttondown username changes, update it here.
   */
  waitlist: {
    formOn: false,
    buttondownUsername: "MTDbadger",
    get formAction(): string {
      return this.formOn && this.buttondownUsername
        ? `https://buttondown.com/api/emails/embed-subscribe/${this.buttondownUsername}`
        : "";
    },
    /** The email list service, as named on the privacy page. */
    provider: "Buttondown",
    /** That service's own privacy notice. */
    providerPrivacyUrl: "https://buttondown.com/legal/privacy",
  },
  /**
   * Optional affiliate or campaign URLs, keyed by provider id from
   * `src/data/providers.ts`. Example:
   * freeagent: "https://www.freeagent.com/?ref=mtdbadger"
   */
  affiliateUrls: {} as Record<string, string>,
};

export type SiteConfig = typeof siteConfig;
