/**
 * Day-to-day features that matter to particular trades: a phone app,
 * receipt photos, invoicing, mileage tracking and CIS (Construction Industry
 * Scheme) deductions for subcontractors.
 *
 * Every "yes", "plan" or "no" comes from the provider's own page (or HMRC's
 * software finder), and the page goes in `source`. If the provider's pages
 * did not say either way, the feature is "unknown": we do not guess, and the
 * filters treat "unknown" the same as "no".
 *
 * Statuses:
 * - "yes": the provider says the plan we list includes it.
 * - "plan": only on a higher plan or a paid add-on.
 * - "no": the provider (or HMRC's finder) says it is not included.
 * - "unknown": not confirmed on the provider's own pages.
 *
 * Update `checked` for a provider whenever you re-check it.
 */

export type FeatureKey = "mobileApp" | "receiptPhotos" | "invoicing" | "mileage" | "cis";
export type FeatureStatus = "yes" | "plan" | "no" | "unknown";

export type FeatureFact = {
  status: FeatureStatus;
  /** Short plain-English detail, shown in the card's details. */
  note?: string;
  /** Provider page (or HMRC finder page) the status comes from. */
  source?: string;
};

export type ProviderFeatureSet = {
  /** Date the five features were last checked on the provider's pages. */
  checked: string;
} & Record<FeatureKey, FeatureFact>;

export const featureOptions: { key: FeatureKey; label: string; short: string }[] = [
  { key: "mobileApp", label: "Mobile app", short: "mobile app" },
  { key: "receiptPhotos", label: "Receipt photos", short: "receipt photos" },
  { key: "invoicing", label: "Invoicing", short: "invoicing" },
  { key: "mileage", label: "Mileage tracking", short: "mileage tracking" },
  { key: "cis", label: "CIS for construction", short: "CIS deductions" },
];

export type TradeId = "construction" | "cleaners" | "hair" | "drivers" | "freelancers";

/**
 * Trade shortcuts switch on the features a trade usually needs. They only
 * set feature filters; they never change the order or which providers exist.
 */
export const tradePresets: { id: TradeId; label: string; features: FeatureKey[]; why: string }[] = [
  {
    id: "construction",
    label: "Trades & construction",
    features: ["mobileApp", "receiptPhotos", "invoicing", "cis"],
    why: "Snap receipts on site, invoice the job and record CIS deductions taken by a contractor.",
  },
  {
    id: "cleaners",
    label: "Cleaners",
    features: ["mobileApp", "invoicing", "mileage"],
    why: "Invoice regular clients and log the miles between jobs.",
  },
  {
    id: "hair",
    label: "Hair & beauty",
    features: ["mobileApp", "receiptPhotos"],
    why: "Keep products and kit receipts on your phone between appointments.",
  },
  {
    id: "drivers",
    label: "Drivers",
    features: ["mobileApp", "mileage", "receiptPhotos"],
    why: "Log business miles and snap fuel, parking and repair receipts.",
  },
  {
    id: "freelancers",
    label: "Freelancers",
    features: ["invoicing", "receiptPhotos"],
    why: "Send invoices to clients and keep receipts for what you spend.",
  },
];

const checked = "9 December 2026";

const unknown: FeatureFact = { status: "unknown" };

export const providerFeatureSets: Record<string, ProviderFeatureSet> = {
  flonancial: {
    checked,
    mobileApp: {
      status: "no",
      note: "Browser-based: flonancial says it is “purely browser-based” and needs no plug-ins.",
      source: "https://www.flonancial.co.uk/",
    },
    receiptPhotos: unknown,
    invoicing: unknown,
    mileage: unknown,
    cis: unknown,
  },
  "my-tax-digital": {
    checked: "16 December 2026",
    mobileApp: {
      status: "no",
      note: "Browser-based: My Tax Digital says it is a web app “optimised for mobile browsers”, with nothing to download.",
      source: "https://mytaxdigital.co.uk/docs/faqs",
    },
    receiptPhotos: {
      status: "yes",
      note: "You can attach a photo of a receipt to a transaction. It does not read the receipt for you.",
      source: "https://mytaxdigital.co.uk/docs/transactions",
    },
    invoicing: {
      status: "yes",
      note: "Its e-invoicing feature creates, sends and reconciles invoices.",
      source: "https://mytaxdigital.co.uk/",
    },
    mileage: unknown,
    cis: {
      status: "yes",
      note: "CIS deductions go in at year end, and HMRC’s finder lists CIS as ready.",
      source: "https://mytaxdigital.co.uk/docs/faqs",
    },
  },
  "sage-sole-trader": {
    checked: "1 January 2027",
    mobileApp: {
      status: "yes",
      note: "Sage calls it a “free accounting app for sole traders”.",
      source: "https://www.sage.com/en-gb/products/sage-sole-trader/features/free-accounting-app/",
    },
    receiptPhotos: {
      status: "plan",
      note: "“Snap and scan receipt records” is on the £7 + VAT plan. On the free plan you enter receipts by hand.",
      source: "https://www.sage.com/en-gb/products/sage-sole-trader/",
    },
    invoicing: {
      status: "yes",
      note: "Create and send invoices in the app. The free plan is capped at 5 sales invoices a month.",
      source: "https://www.sage.com/en-gb/products/sage-sole-trader/features/free-accounting-app/",
    },
    mileage: unknown,
    cis: {
      status: "plan",
      note: "“Calculate and manage CIS” is on the £7 + VAT plan.",
      source: "https://www.sage.com/en-gb/products/sage-sole-trader/",
    },
  },
  "123-sheets": {
    checked,
    mobileApp: unknown,
    receiptPhotos: unknown,
    invoicing: unknown,
    mileage: unknown,
    cis: unknown,
  },
  vitaltax: {
    checked,
    mobileApp: unknown,
    receiptPhotos: unknown,
    invoicing: unknown,
    mileage: unknown,
    cis: unknown,
  },
  hammock: {
    checked: "1 January 2027",
    mobileApp: {
      status: "yes",
      note: "Hammock says you can use it “on our mobile apps for Apple and Android”.",
      source: "https://www.usehammock.com/hammock-app/",
    },
    receiptPhotos: {
      status: "yes",
      note: "Hammock says to “get all your receipts in one place”, and a customer quote on its pricing page describes attaching a receipt photo to a transaction.",
      source: "https://www.usehammock.com/pricing/",
    },
    invoicing: unknown,
    mileage: unknown,
    cis: unknown,
  },
  xero: {
    checked,
    mobileApp: {
      status: "yes",
      note: "Xero says the Xero Accounting app is included in your subscription, on iPhone and Android.",
      source: "https://www.xero.com/uk/xero-me/",
    },
    receiptPhotos: {
      status: "yes",
      note: "Simple includes “smart document capture (receipts only)”.",
      source: "https://www.xero.com/uk/pricing-plans/simple-business/",
    },
    invoicing: {
      status: "yes",
      note: "Simple includes quotes and 10 invoices a month.",
      source: "https://www.xero.com/uk/pricing-plans/simple-business/",
    },
    mileage: {
      status: "plan",
      note: "Not on Simple or Ignite. Mileage claims start on the Grow plan.",
      source: "https://www.xero.com/uk/accounting-software/claim-expenses/track-mileage/",
    },
    cis: {
      status: "yes",
      note: "Simple includes subcontractor CIS calculations and reports.",
      source: "https://www.xero.com/uk/pricing-plans/simple-business/",
    },
  },
  freeagent: {
    checked,
    mobileApp: {
      status: "yes",
      note: "FreeAgent app on iOS and Android.",
      source: "https://www.freeagent.com/features/mobile/",
    },
    receiptPhotos: {
      status: "yes",
      note: "Snap a receipt and Smart Capture reads it. FreeAgent’s pricing page caps this at 10 a month unless you add a £5 a month extra.",
      source: "https://www.freeagent.com/features/mobile/",
    },
    invoicing: {
      status: "yes",
      source: "https://www.freeagent.com/features/invoicing/",
    },
    mileage: {
      status: "yes",
      note: "Log mileage at HMRC rates, including from the app.",
      source: "https://www.freeagent.com/features/expenses/",
    },
    cis: {
      status: "yes",
      note: "Tracks CIS deductions suffered by subcontractors, including sole traders.",
      source: "https://www.freeagent.com/accountants/features/cis/",
    },
  },
  quickbooks: {
    checked,
    mobileApp: {
      status: "yes",
      note: "Apps for iPhone, iPad and Android.",
      source: "https://quickbooks.intuit.com/uk/mobile-apps/",
    },
    receiptPhotos: {
      status: "yes",
      note: "“Snap receipts and bills with our easy to use app.”",
      source: "https://quickbooks.intuit.com/uk/business-expenses/",
    },
    invoicing: {
      status: "yes",
      source: "https://quickbooks.intuit.com/uk/invoicing/",
    },
    mileage: {
      status: "yes",
      note: "In the iOS and Android app only.",
      source: "https://quickbooks.intuit.com/uk/business-expenses/",
    },
    cis: unknown,
  },
  coconut: {
    checked,
    mobileApp: {
      status: "yes",
      note: "Mobile app on iOS and Android.",
      source: "https://www.getcoconut.com/pricing",
    },
    receiptPhotos: {
      status: "yes",
      note: "“Snap and store receipts instantly.”",
      source: "https://www.getcoconut.com/pricing",
    },
    invoicing: {
      status: "yes",
      note: "Unlimited invoices.",
      source: "https://www.getcoconut.com/pricing",
    },
    mileage: {
      status: "no",
      note: "Coconut says it does not have a built-in mileage tracker; you add mileage by hand.",
      source: "https://help.getcoconut.com/expenses/how-do-i-track-mileage",
    },
    cis: {
      status: "yes",
      note: "“Track CIS deductions taken by contractors.”",
      source: "https://www.getcoconut.com/mtd-software/cis-subcontractors",
    },
  },
  "landlord-vision": {
    checked: "1 January 2027",
    mobileApp: unknown,
    receiptPhotos: {
      status: "yes",
      note: "“Data extraction from scanned receipts” is listed from the Starter plan.",
      source: "https://www.landlordvision.co.uk/landlord-software-pricing.html",
    },
    invoicing: unknown,
    mileage: unknown,
    cis: unknown,
  },
  provestor: {
    checked,
    mobileApp: unknown,
    receiptPhotos: unknown,
    invoicing: {
      status: "yes",
      note: "Provestor describes its app as “day-to-day bookkeeping and invoicing”.",
      source: "https://www.provestor.co.uk/tour",
    },
    mileage: unknown,
    cis: unknown,
  },
  tide: {
    checked,
    mobileApp: {
      status: "yes",
      note: "Banking and tax filings are managed in the Tide app.",
      source: "https://www.tide.co/making-tax-digital/",
    },
    receiptPhotos: {
      status: "yes",
      note: "Tide’s free MTD tools let you capture receipts.",
      source: "https://www.tide.co/making-tax-digital/",
    },
    invoicing: {
      status: "yes",
      note: "3 invoices a month on Lite, Smart and Pro; unlimited on Max.",
      source: "https://www.tide.co/pricing/",
    },
    mileage: unknown,
    cis: {
      status: "no",
      note: "Tide says its Self Assessment filing is for sole traders not using the Construction Industry Scheme.",
      source: "https://www.tide.co/features/accounting-software/",
    },
  },
  starling: {
    checked,
    mobileApp: {
      status: "yes",
      note: "Starling says you can create invoices “in the Starling app or online bank”.",
      source: "https://www.starlingbank.com/features/create-and-send-invoices/",
    },
    receiptPhotos: unknown,
    invoicing: {
      status: "yes",
      source: "https://www.starlingbank.com/features/create-and-send-invoices/",
    },
    mileage: unknown,
    cis: unknown,
  },
  patma: {
    checked,
    mobileApp: unknown,
    receiptPhotos: unknown,
    invoicing: unknown,
    mileage: unknown,
    cis: unknown,
  },
  "landlord-studio": {
    checked,
    mobileApp: {
      status: "yes",
      note: "Apps on the App Store and Google Play.",
      source: "https://www.landlordstudio.com/uk/pricing",
    },
    receiptPhotos: {
      status: "yes",
      note: "Smart receipt scanner on every plan.",
      source: "https://www.landlordstudio.com/uk/pricing",
    },
    invoicing: unknown,
    mileage: {
      status: "yes",
      note: "Mileage tracker on every plan.",
      source: "https://www.landlordstudio.com/uk/pricing",
    },
    cis: unknown,
  },
  monzo: {
    checked,
    mobileApp: {
      status: "yes",
      note: "Part of the Monzo app on iOS and Android.",
      source: "https://monzo.com/business-banking/features/making-tax-digital",
    },
    receiptPhotos: {
      status: "yes",
      note: "“Add photos or files to your transaction.”",
      source: "https://monzo.com/business-banking/features/making-tax-digital",
    },
    invoicing: {
      status: "plan",
      note: "Invoices are on Monzo Business Pro, from £9 a month.",
      source: "https://monzo.com/business-banking/features/invoices",
    },
    mileage: unknown,
    cis: unknown,
  },
  "lloyds-bank": {
    checked,
    mobileApp: {
      status: "no",
      note: "Online for Business only for now. Lloyds says it is “working on bringing you an app-based experience soon”.",
      source: "https://www.lloydsbank.com/business/accounting-software/making-tax-digital.html",
    },
    receiptPhotos: {
      status: "yes",
      note: "“Snap a photo to save receipts.”",
      source: "https://www.lloydsbank.com/business/accounting-software/making-tax-digital.html",
    },
    invoicing: unknown,
    mileage: unknown,
    cis: unknown,
  },
  anna: {
    checked,
    mobileApp: {
      status: "yes",
      note: "ANNA mobile app.",
      source: "https://anna.money/plus-taxes/self-assessment/",
    },
    receiptPhotos: {
      status: "yes",
      note: "ANNA prompts you to photograph receipts after card payments.",
      source: "https://anna.money/receipt-scanner/",
    },
    invoicing: {
      status: "yes",
      note: "Invoicing with card payments.",
      source: "https://anna.money/plus-taxes/self-assessment/",
    },
    mileage: unknown,
    cis: unknown,
  },
  pandle: {
    checked,
    mobileApp: {
      status: "yes",
      note: "Pandle app on the App Store and Google Play.",
      source: "https://www.pandle.com/features/mobile-app/",
    },
    receiptPhotos: {
      status: "plan",
      note: "Receipt uploads are a Pandle Pro feature.",
      source: "https://www.pandle.com/pricing/",
    },
    invoicing: {
      status: "yes",
      note: "Free. Only the premium invoice templates need Pro.",
      source: "https://www.pandle.com/features/invoicing/",
    },
    mileage: {
      status: "plan",
      note: "The mileage tracker is a Pandle Pro feature.",
      source: "https://www.pandle.com/pricing/",
    },
    cis: unknown,
  },
  "clear-books": {
    checked,
    mobileApp: {
      status: "yes",
      note: "Free with your account, on iPhone and Android.",
      source: "https://www.clearbooks.co.uk/mobile/",
    },
    receiptPhotos: {
      status: "plan",
      note: "Receipt scanning from photos is on the paid Sole Trader and Property plans, not the free ones.",
      source: "https://www.clearbooks.co.uk/pricing/",
    },
    invoicing: {
      status: "plan",
      note: "Invoice creation is listed on the paid Sole Trader plans, not Sole Trader Free.",
      source: "https://www.clearbooks.co.uk/pricing/",
    },
    mileage: unknown,
    cis: {
      status: "yes",
      note: "Clear Books says Sole Trader Free “works for CIS subcontractors”.",
      source: "https://www.clearbooks.co.uk/pricing/",
    },
  },
  "zoho-books": {
    checked,
    mobileApp: {
      status: "yes",
      note: "Apps on iOS and Android.",
      source: "https://www.zoho.com/uk/books/accounting-mobile-apps/",
    },
    receiptPhotos: {
      status: "yes",
      note: "Receipt autoscans, 50 a month on the free plan.",
      source: "https://www.zoho.com/uk/books/pricing/",
    },
    invoicing: {
      status: "yes",
      source: "https://www.zoho.com/uk/books/pricing/",
    },
    mileage: {
      status: "yes",
      note: "“Track mileage” is listed on the free plan.",
      source: "https://www.zoho.com/uk/books/pricing/",
    },
    cis: {
      status: "yes",
      note: "“Track CIS contractors” is listed on the free plan.",
      source: "https://www.zoho.com/uk/books/pricing/",
    },
  },
  quickfile: {
    checked,
    mobileApp: {
      status: "yes",
      note: "QuickFile app for iOS and Android.",
      source: "https://www.quickfile.co.uk/mobile",
    },
    receiptPhotos: {
      status: "yes",
      note: "“Snap your receipts on the move, right from the mobile app.”",
      source: "https://www.quickfile.co.uk/mobile",
    },
    invoicing: {
      status: "yes",
      source: "https://www.quickfile.co.uk/home/pricing",
    },
    mileage: unknown,
    cis: unknown,
  },
  taxfix: {
    checked: "22 December 2026",
    mobileApp: unknown,
    receiptPhotos: {
      status: "yes",
      note: "“Snap receipts”, with an AI receipt scanner.",
      source: "https://taxfix.com/en-uk/making-tax-digital",
    },
    invoicing: {
      status: "yes",
      note: "Raise invoices in the MTD product.",
      source: "https://taxfix.com/en-uk/making-tax-digital",
    },
    mileage: unknown,
    cis: {
      status: "no",
      note: "HMRC’s software finder lists the Construction Industry Scheme as not included.",
      source: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3740",
    },
  },
  "iris-kashflow": {
    checked,
    mobileApp: {
      status: "yes",
      note: "Free mobile app on both plans.",
      source: "https://www.kashflow.com/pricing/",
    },
    receiptPhotos: {
      status: "yes",
      note: "Receipt capture with your phone or tablet camera.",
      source: "https://help-iris.co.uk/accountancy/kashflow/quick/landing-quick-capture.htm",
    },
    invoicing: {
      status: "yes",
      note: "Starter sends 10 invoices a month; Business is unlimited.",
      source: "https://www.kashflow.com/pricing/",
    },
    mileage: {
      status: "yes",
      note: "“Track Mileage” on both plans.",
      source: "https://www.kashflow.com/pricing/",
    },
    cis: unknown,
  },
  getground: {
    checked,
    mobileApp: unknown,
    receiptPhotos: unknown,
    invoicing: unknown,
    mileage: unknown,
    cis: {
      status: "no",
      note: "HMRC’s software finder lists the Construction Industry Scheme as not included.",
      source: "https://www.tax.service.gov.uk/find-making-tax-digital-income-tax-software/product-details?productId=3234",
    },
  },
};

export function getFeatureSet(id: string): ProviderFeatureSet | undefined {
  return providerFeatureSets[id];
}

/** True when the feature is confirmed, on the plan we list or a higher one. */
export function hasFeature(id: string, key: FeatureKey) {
  const status = providerFeatureSets[id]?.[key].status;
  return status === "yes" || status === "plan";
}

export const featureStatusLabel: Record<FeatureStatus, string> = {
  yes: "Yes",
  plan: "Higher plan",
  no: "No",
  unknown: "Not confirmed",
};

/** Feature sources as provider-style source entries, without duplicates. */
export function featureSources(id: string): { label: string; url: string }[] {
  const set = providerFeatureSets[id];
  if (!set) return [];
  const byUrl = new Map<string, string[]>();
  for (const option of featureOptions) {
    const url = set[option.key].source;
    if (!url) continue;
    byUrl.set(url, [...(byUrl.get(url) ?? []), option.short]);
  }
  return [...byUrl.entries()].map(([url, names]) => ({
    label: `Features: ${names.join(", ")} (checked ${set.checked})`,
    url,
  }));
}
