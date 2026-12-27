import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// Everybody may read everything. The AI search robots are named so that it is a decision and not an accident:
// OAI-SearchBot = ChatGPT search, Claude-SearchBot = Claude, PerplexityBot = Perplexity; the others read for their models.
const readers = ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "GPTBot", "Claude-SearchBot", "Claude-User", "ClaudeBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot", "Applebot-Extended", "DuckAssistBot", "meta-externalagent"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }, { userAgent: readers, allow: "/", disallow: "/api/" }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
