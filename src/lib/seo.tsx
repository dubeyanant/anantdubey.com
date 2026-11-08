import type { Metadata } from "next";
import { alt as ogAlt, size as ogSize } from "@/app/opengraph-image";
import { experience, site, skills } from "@/data/site";

/**
 * Metadata for one page. Next merges metadata shallowly, so a page that sets only a title
 * keeps the home page's Open Graph title and URL in link previews. Every page sets all of it here.
 */
export function pageMeta({
	title,
	description,
	path,
	article,
}: {
	title: string;
	description: string;
	path: string;
	article?: { published: string; tags?: string[] };
}): Metadata {
	return {
		title,
		description,
		alternates: { canonical: path },
		openGraph: {
			siteName: site.name,
			url: path,
			title,
			description,
			locale: "en_IN",
			// Setting openGraph here drops the root's generated image, so name it again.
			images: [{ url: "/opengraph-image", width: ogSize.width, height: ogSize.height, alt: ogAlt }],
			...(article
				? { type: "article", publishedTime: article.published, authors: [site.url], tags: article.tags }
				: { type: "website" }),
		},
	};
}

/** The person behind the site, as schema.org sees him. Other pages point at it by its @id. */
export const personId = `${site.url}/#person`;

export function personLd() {
	const [current] = experience;
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Person",
				"@id": personId,
				name: site.name,
				alternateName: site.nameDeva,
				url: site.url,
				email: `mailto:${site.email}`,
				jobTitle: current.role,
				worksFor: { "@type": "Organization", name: current.org.split(",")[0] },
				alumniOf: { "@type": "CollegeOrUniversity", name: "MIT World Peace University" },
				address: { "@type": "PostalAddress", addressLocality: site.location, addressCountry: "IN" },
				description: site.description,
				// Only what the skills list on the home page already claims.
				knowsAbout: skills.flatMap(([, list]) => list.split(", ")),
				sameAs: Object.values(site.social),
			},
			{
				"@type": "WebSite",
				"@id": `${site.url}/#website`,
				url: site.url,
				name: site.name,
				inLanguage: "en",
				author: { "@id": personId },
			},
		],
	};
}

/** Structured data as a script tag. `<` is escaped so text in the data can never close the tag. */
export function JsonLd({ data }: { data: object }) {
	return (
		<script
			type="application/ld+json"
			// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON with "<" escaped, per the Next.js JSON-LD guide
			dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
		/>
	);
}
