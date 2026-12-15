import type { NextConfig } from "next";
import { siteConfig } from "./src/config/site";
import { renamedProviderIds } from "./src/data/providers";

/**
 * Old addresses that still point at this project. Each one redirects
 * permanently to the same path on the canonical domain, so search engines
 * only ever see one copy of the site.
 */
const legacyHosts = ["clearmtd.designimp.com"];

const nextConfig: NextConfig = {
  cacheComponents: true,
  async redirects() {
    const hostRedirects = legacyHosts.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: `${siteConfig.url}/:path*`,
      permanent: true,
    }));
    const providerRedirects = Object.entries(renamedProviderIds).map(([from, to]) => ({
      source: `/software/${from}`,
      destination: `/software/${to}`,
      permanent: true,
    }));
    // Short, friendly addresses for outreach to accountants, bookkeepers and letting agents.
    const shortLinks = [
      { source: "/for-accountants", destination: "/embed", permanent: true },
      { source: "/for-letting-agents", destination: "/embed", permanent: true },
    ];
    // Pages taken down. Send old links somewhere useful.
    const removedPages = [
      // The tool waiting list, removed 15 December 2026 when the own-tool idea was dropped.
      { source: "/waiting-list", destination: "/", permanent: true },
    ];
    return [...hostRedirects, ...providerRedirects, ...shortLinks, ...removedPages];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
