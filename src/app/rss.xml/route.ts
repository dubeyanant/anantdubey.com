import { site } from "@/data/site";
import { list } from "@/lib/content";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The technical writing as an RSS feed, for readers, aggregators and crawlers. */
export function GET() {
	const items = list("writing")
		.map((p) => {
			const url = `${site.url}/writing/${p.slug}`;
			return `<item><title>${esc(p.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${new Date(`${p.date}T00:00:00Z`).toUTCString()}</pubDate><description>${esc(p.summary ?? p.excerpt)}</description>${p.tags.map((t) => `<category>${esc(t.trim())}</category>`).join("")}</item>`;
		})
		.join("\n");
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(site.name)}: Writing</title>
<link>${site.url}/writing</link>
<atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml"/>
<description>Technical writing by ${esc(site.name)} on Flutter, Android, Git and building MVPs.</description>
<language>en</language>
${items}
</channel>
</rss>`;
	return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
