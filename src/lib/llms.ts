import { album, caseStudies, experience, site, skills } from "@/data/site";
import { type Kind, list } from "@/lib/content";

// The site as plain Markdown for language models, following https://llmstxt.org.
// Built only from data the pages already show, so it can never claim more than the site does.

const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path}`);
const afterHours: Kind[] = ["logs", "tales", "verses"];
const socialLabel: Record<string, string> = { github: "GitHub", linkedin: "LinkedIn", playStore: "Google Play" };

function about() {
	return [
		`# ${site.name}`,
		"",
		`> ${site.description}`,
		"",
		`${site.claim.lead} ${site.claim.chip}${site.claim.tail}`,
		"",
		`- Location: ${site.location}, India`,
		`- Email: ${site.email}`,
		...Object.entries(site.social).map(([k, v]) => `- ${socialLabel[k] ?? k}: ${v}`),
		"",
		"## Experience",
		"",
		...experience.map((e) => `- ${e.years} · ${e.role}, ${e.org}. ${e.detail}`),
		"",
		"## Skills",
		"",
		...skills.map(([area, items]) => `- ${area}: ${items}`),
	];
}

/** The index: who he is, and a link with a one-line note for every page worth reading. */
export function llmsIndex() {
	const work = caseStudies.map((c) => `- [${c.title}](${abs(`/work/${c.slug}`)}): ${c.summary}`);
	const more = album.filter((a) => !a.href?.startsWith("/work/")).map((a) => `- ${a.href ? `[${a.title}](${abs(a.href)})` : a.title} (${a.kind}, ${a.status}): ${a.blurb}`);
	const writing = list("writing").map((p) => `- [${p.title}](${abs(`/writing/${p.slug}`)}): ${p.summary ?? p.excerpt}`);
	return [
		...about(),
		"",
		"## Work",
		"",
		...work,
		...more,
		"",
		"## Writing",
		"",
		...writing,
		"",
		"## Optional",
		"",
		`- [After hours](${abs("/after-hours")}): personal logs, short stories and verses in English and Hindi.`,
		`- [Full text](${abs("/llms-full.txt")}): every case study and technical post in one file.`,
		"",
	].join("\n");
}

/** Everything in one file: the case studies in full, then each technical post's Markdown. */
export function llmsFull() {
	const work = caseStudies.flatMap((c) => [
		`## ${c.title}`,
		"",
		`URL: ${abs(`/work/${c.slug}`)}`,
		`Role: ${c.role}`,
		`Year: ${c.year}`,
		`Stack: ${c.stack.join(", ")}`,
		...(c.links?.length ? [`Links: ${c.links.map((l) => `${l.label} (${abs(l.href)})`).join(", ")}`] : []),
		"",
		c.summary,
		"",
		...c.sections.flatMap((s) => [`### ${s.heading}`, "", ...s.body.flatMap((b) => [b, ""])]),
	]);
	const writing = list("writing").flatMap((p) => [
		`## ${p.title}`,
		"",
		`URL: ${abs(`/writing/${p.slug}`)}`,
		`Published: ${p.date}`,
		"",
		// Demote the post's own headings so they sit under its title.
		p.body.trim().replace(/^(#{1,4}) /gm, "##$1 "),
		"",
	]);
	const pieces = afterHours.flatMap((k) => list(k).map((e) => `- [${e.title}](${abs(`/after-hours/${k}/${e.slug}`)}) (${k}, ${e.date})`));
	return [...about(), "", "# Work", "", ...work, "# Writing", "", ...writing, "# After hours", "", ...pieces, ""].join("\n");
}
