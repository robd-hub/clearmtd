/**
 * Every product on HMRC's MTD for Income Tax software finder, as listed for
 * sole traders and landlords. Read from the finder's "show a list of all
 * available software" results on the date in `checked`. HMRC shows the list
 * in random order; it is stored A to Z here.
 *
 * `providerId` links a product to its profile on this site, where we cover
 * it. Re-check the finder at least monthly and update `checked`.
 */
import data from "./hmrc-software-list.json";

export type HmrcProduct = {
  name: string;
  /** HMRC's product page: product-details?productId=… */
  productId: number;
  /** HMRC shows "Free version" rather than "Paid version". */
  free: boolean;
  /** "Software that creates digital records". */
  records: boolean;
  /** "Bridging software that connects to records". */
  bridging: boolean;
  /** Submission type includes the tax return, not just quarterly updates. */
  taxReturn: boolean;
  soleTrader: boolean;
  ukProperty: boolean;
  foreignProperty: boolean;
  providerId?: string;
};

export const hmrcList: { checked: string; source: string; products: HmrcProduct[] } = data;

export function hmrcProductUrl(product: HmrcProduct) {
  return `${hmrcList.source}product-details?productId=${product.productId}`;
}

/** Counts for the summary line. */
export const hmrcCounts = {
  total: hmrcList.products.length,
  taxReturn: hmrcList.products.filter((product) => product.taxReturn).length,
  free: hmrcList.products.filter((product) => product.free).length,
  bridging: hmrcList.products.filter((product) => product.bridging).length,
  foreignProperty: hmrcList.products.filter((product) => product.foreignProperty).length,
  covered: new Set(hmrcList.products.flatMap((product) => (product.providerId ? [product.providerId] : []))).size,
};
