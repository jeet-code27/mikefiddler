import type { MetadataRoute } from "next";
import { site } from "@/content/home";

// AI search and assistant crawlers are named on purpose: the site wants to be read and cited by them.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "GoogleOther",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "meta-externalagent",
  "Meta-ExternalFetcher",
  "Amazonbot",
  "DuckAssistBot",
  "YouBot",
  "MistralAI-User",
  "CCBot",
  "cohere-ai",
  "Bytespider",
];

const allow = ["/", "/llms.txt", "/llms-full.txt"];
const disallow = ["/admin", "/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_CRAWLERS, allow, disallow },
      { userAgent: "*", allow, disallow },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
