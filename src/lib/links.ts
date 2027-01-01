import { siteConfig } from "@/config/site";
import { providers } from "@/data/providers";

export function getOutboundUrl(providerId: string, officialUrl: string) {
  const override = siteConfig.affiliateUrls[providerId];
  if (override && override.trim().length > 0) return override;
  return officialUrl;
}

export function isAffiliateLink(providerId: string) {
  const override = siteConfig.affiliateUrls[providerId];
  return Boolean(override && override.trim().length > 0);
}

/** rel for an outbound provider link. Affiliate links are marked sponsored. */
export function outboundRel(providerId: string) {
  return isAffiliateLink(providerId)
    ? "sponsored noopener noreferrer"
    : "noopener noreferrer";
}

/** Names of providers that currently have an affiliate link, in list order. */
export function affiliatePartnerNames() {
  return providers
    .filter((provider) => isAffiliateLink(provider.id))
    .map((provider) => provider.name);
}

/** "A", "A and B", "A, B and C". */
export function joinNames(names: string[]) {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

/** The "file it for me" firm, or null until one is set in the site config. */
export function getFilingPartner() {
  const partner = siteConfig.filingPartner;
  return partner.name.trim() && partner.url.trim() ? partner : null;
}
