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
    "Check your Making Tax Digital start date, then compare HMRC-recognised MTD software for sole traders and landlords: price, year-end filing, bank deals.",
  locale: "en_GB",
  verifiedLabel: "HMRC status & pricing verified Dec 2026, tools tested and features checked Dec 2026",
  /**
   * Date the site's content was last reviewed (YYYY-MM-DD). Update it with
   * verifiedLabel. Pages have their own dates in `src/data/page-dates.ts`;
   * this is only the fallback for a page missing from that file.
   */
  lastReviewed: "2026-12-26",
  disclosure:
    "MTDbadger is an independent UK guide. We are not HMRC and we are not GOV.UK. Some buttons to providers are affiliate links. If you visit a provider through one, we may earn a commission, at no extra cost to you. Tools with no affiliate link — including Hammock and FreeAgent — are ordered with the same rules as every other tool: year-end filing first, then a lower ongoing price.",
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
    /** Rob's bio page. */
    bioPath: "/about/rob-doughty",
    /** Square crop, for the small "Written by" photo and structured data. */
    photo: "/rob-doughty.jpg",
    /** Portrait crop (4:5), for the bio page. */
    portrait: "/rob-doughty-portrait.jpg",
    /** Short line under the name on the bio page. */
    role: "Founder, Designimp.com · Lincoln, UK",
    photoAlt: "Rob Doughty",
    /** Bio page text, in Rob's own voice. Facts only from his designimp.com About page. */
    bio: [
      "I’m Rob Doughty. I live in Lincoln, where I run Designimp.com, a one-person studio that builds websites for small businesses.",
      "I started it in 2026 after working with a local boutique beauty salon. Once they had a website that showed how good they really were, their business changed completely.",
      "That made me realise how many good businesses are held back by websites that don’t do them justice. Fixing that is what I do.",
      "I work with people anywhere, by video call, email and screen share. Everyone works directly with me, from the first mockup to launch, with no account managers and no handoffs.",
    ],
    /** Rob's studio site, linked from the bio page. */
    studioUrl: "https://www.designimp.com",
    /** Other public profiles for the same person (used in structured data). */
    sameAs: ["https://www.designimp.com/about"],
  },
  /**
   * Site-ownership meta tags that affiliate networks ask for, rendered in the
   * <head> of every page. Key = meta name, value = content.
   */
  siteVerification: {
    /** Impact (Tide, Clear Books, Sage), added 7 December 2026. */
    "impact-site-verification": "93f0bf19-5331-4d44-8e26-2067d47326c1",
    /** FlexOffers (QuickBooks UK), added 9 December 2026. */
    "fo-verify": "60693bf6-49c3-4ab6-8ea3-7d94850e9e6b",
  } as Record<string, string>,
  /**
   * Affiliate or campaign URLs, keyed by provider id from
   * `src/data/providers.ts`. Example:
   * freeagent: "https://www.freeagent.com/?ref=mtdbadger"
   */
  affiliateUrls: {
    /** Landlord Studio UK referral programme, approved December 2026. */
    "landlord-studio": "https://www.landlordstudio.com/uk?refer=mtdbadger",
    /** Landlord Vision affiliate programme (FirstPromoter), approved December 2026. */
    "landlord-vision": "https://www.landlordvision.co.uk?fpr=robert-9d4e85",
    /** PaTMa affiliate programme, approved December 2026. */
    patma: "https://www.patma.co.uk/mtdbadger",
    /** Coconut affiliate link, sent by the owner December 2026. */
    coconut: "https://www.getcoconut.com/?utm_source=MTDBadger&utm_medium=affiliate",
  } as Record<string, string>,
  /**
   * The accountant or bookkeeper we send "file it for me" visitors to. Leave
   * `name` and `url` empty until a firm is agreed: /file-it-for-me then shows
   * only how to choose a firm, with no partner box. Once both are set, the box
   * appears with a tracked, sponsored link. Every other field is optional and
   * must come from the firm's own published page.
   */
  filingPartner: {
    /** The firm's public name. */
    name: "",
    /** The tracked link, such as https://example.co.uk/?ref=mtdbadger */
    url: "",
    /** One or two plain sentences on what the firm does, for whom. */
    summary: "",
    /** Price as published, saying whether VAT is included. */
    price: "",
    /** The firm's own page showing that price. */
    priceSource: "",
    /** When we checked the summary and price, such as "12 January 2027". */
    checked: "",
  },
};

export type SiteConfig = typeof siteConfig;
