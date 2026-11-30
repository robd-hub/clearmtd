import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // The site moved from clearmtd.designimp.com to mtdbadger.co.uk on 30 November 2026.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "clearmtd.designimp.com" }],
        destination: "https://mtdbadger.co.uk/:path*",
        permanent: true,
      },
    ];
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
