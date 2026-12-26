/**
 * Pictures of each provider's own homepage, shown at the top of its profile.
 *
 * Each picture is the first screen at 1280 by 800, saved as
 * `public/homepages/<provider id>.webp`. `url` is the page it shows. To refresh
 * one, replace the file and change its `date`. A provider with no entry here
 * simply shows no picture.
 */
export type HomepageSnapshot = {
  url: string;
  /** Day the picture was taken, YYYY-MM-DD. */
  date: string;
};

export const snapshotSize = { width: 1280, height: 800 };

export const homepageSnapshots: Record<string, HomepageSnapshot> = {
  flonancial: { url: "https://www.flonancial.co.uk/", date: "2026-12-22" },
  "sage-sole-trader": { url: "https://www.sage.com/en-gb/", date: "2026-12-22" },
  "123-sheets": { url: "https://123sheets.com/", date: "2026-12-22" },
  vitaltax: { url: "https://vitaltax.uk/", date: "2026-12-22" },
  hammock: { url: "https://www.usehammock.com/", date: "2026-12-22" },
  xero: { url: "https://www.xero.com/uk/", date: "2026-12-22" },
  freeagent: { url: "https://www.freeagent.com/", date: "2026-12-22" },
  quickbooks: { url: "https://quickbooks.intuit.com/uk/", date: "2026-12-22" },
  coconut: { url: "https://www.getcoconut.com/", date: "2026-12-22" },
  "landlord-vision": { url: "https://www.landlordvision.co.uk/", date: "2026-12-22" },
  provestor: { url: "https://www.provestor.co.uk/", date: "2026-12-22" },
  tide: { url: "https://www.tide.co/", date: "2026-12-22" },
  starling: { url: "https://www.starlingbank.com/", date: "2026-12-22" },
  patma: { url: "https://www.patma.co.uk/", date: "2026-12-22" },
  "landlord-studio": { url: "https://www.landlordstudio.com/uk", date: "2026-12-22" },
  monzo: { url: "https://monzo.com/", date: "2026-12-22" },
  "lloyds-bank": { url: "https://www.lloydsbank.com/", date: "2026-12-22" },
  anna: { url: "https://anna.money/", date: "2026-12-22" },
  pandle: { url: "https://www.pandle.com/", date: "2026-12-22" },
  "clear-books": { url: "https://www.clearbooks.co.uk/", date: "2026-12-22" },
  "zoho-books": { url: "https://www.zoho.com/uk/books/", date: "2026-12-22" },
  quickfile: { url: "https://www.quickfile.co.uk/", date: "2026-12-22" },
  taxfix: { url: "https://taxfix.com/en-uk/", date: "2026-12-22" },
  "iris-kashflow": { url: "https://www.kashflow.com/", date: "2026-12-22" },
  getground: { url: "https://www.getground.co.uk/", date: "2026-12-22" },
  "my-tax-digital": { url: "https://mytaxdigital.co.uk/", date: "2026-12-26" },
};
