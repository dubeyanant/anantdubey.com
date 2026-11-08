import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// Pages are open to search engines and AI crawlers alike. The voice demo's API is not:
// every call to it costs model time, so no crawler should walk into it.
const closed = ["/api/", "/coach/admin", "/coach/admin.html"];

// AI crawlers named on purpose, so the welcome reads as a choice rather than a default.
const aiCrawlers = [
	"GPTBot",
	"OAI-SearchBot",
	"ChatGPT-User",
	"ClaudeBot",
	"Claude-SearchBot",
	"Claude-User",
	"PerplexityBot",
	"Perplexity-User",
	"Google-Extended",
	"Applebot-Extended",
	"CCBot",
];

export default function robots(): MetadataRoute.Robots {
	return {
		rules: [
			{ userAgent: "*", allow: "/", disallow: closed },
			{ userAgent: aiCrawlers, allow: "/", disallow: closed },
		],
		sitemap: `${site.url}/sitemap.xml`,
		host: site.url,
	};
}
