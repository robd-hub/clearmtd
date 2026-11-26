import { siteConfig } from "@/config/site";

export function getOutboundUrl(providerId: string, officialUrl: string) {
  const override = siteConfig.affiliateUrls[providerId];
  if (override && override.trim().length > 0) return override;
  return officialUrl;
}

export function isAffiliateLink(providerId: string) {
  const override = siteConfig.affiliateUrls[providerId];
  return Boolean(override && override.trim().length > 0);
}
