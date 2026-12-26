import type { NextConfig } from "next";
import { siteConfig } from "./src/config/site";
import { renamedProviderIds } from "./src/data/providers";

/**
 * Old addresses that still point at this project. Each one redirects
 * permanently to the same path on the canonical domain, so search engines
 * only ever see one copy of the site.
 */
const legacyHosts = ["clearmtd.designimp.com"];

/**
 * What a page may load. Everything the site uses comes from its own domain:
 * fonts, pictures, videos and Vercel Web Analytics (served from /_vercel).
 * To add a script, picture or frame from another site, allow it here first.
 *
 * Scripts need 'unsafe-inline' because the pages are static: Next.js puts
 * inline scripts in them, and nonces would mean rendering on every request.
 * `next dev` also needs eval, and loads the analytics debug script from Vercel.
 */
const isDev = process.env.NODE_ENV === "development";
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  "frame-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const nextConfig: NextConfig = {
  cacheComponents: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
          },
        ],
      },
      {
        // Everything except the tools under /embed/, which other sites put in
        // a frame. Those set their own policy in src/lib/embed/shell.ts. The
        // /embed page itself is an ordinary page, so it is covered here.
        source: "/((?!embed/).*)",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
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
