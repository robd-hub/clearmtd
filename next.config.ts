import type { NextConfig } from "next";
import { siteConfig } from "./src/config/site";

/**
 * Old addresses that still point at this project. Each one redirects
 * permanently to the same path on the canonical domain, so search engines
 * only ever see one copy of the site.
 */
const legacyHosts = ["clearmtd.designimp.com"];

const nextConfig: NextConfig = {
  cacheComponents: true,
  async redirects() {
    return legacyHosts.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: `${siteConfig.url}/:path*`,
      permanent: true,
    }));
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
