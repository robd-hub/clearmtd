import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * AI crawlers named outright, so it is clear they are welcome: search and
 * answer engines (ChatGPT, Claude, Perplexity, Gemini, Copilot, Apple, Meta)
 * and their training crawlers. Being in their indexes and training data makes
 * it more likely MTDbadger is quoted and linked in AI answers. Every bot is
 * allowed anyway by the "*" rule; this list states it, and is the place to
 * block one later. Owner decision, Dec 2026: allow training bots too.
 */
const aiCrawlers = [
  // OpenAI
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  // Anthropic
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google (Gemini) and Apple
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  // Microsoft, Meta, DuckDuckGo, Amazon, Mistral, Common Crawl
  "bingbot",
  "Meta-ExternalAgent",
  "Meta-WebIndexer",
  "DuckAssistBot",
  "Amazonbot",
  "MistralAI-User",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, allow: "/" },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
