import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaperHeader, PostBox } from "@/components/Chrome";
import { Letter } from "@/components/Letter";
import { site } from "@/data/site";
import { type Kind, list, read } from "@/lib/content";
import { JsonLd, pageMeta, personId } from "@/lib/seo";

const kinds: Kind[] = ["logs", "tales", "verses"];

/** A verse's first lines, or a piece's summary, folded onto one line for previews. */
const describe = (e: ReturnType<typeof read>) => (e.summary ?? e.excerpt).replace(/\s*\n\s*/g, " / ");

export function generateStaticParams() {
	return kinds.flatMap((kind) => list(kind).map((e) => ({ kind, slug: e.slug })));
}

export async function generateMetadata({ params }: PageProps<"/after-hours/[kind]/[slug]">): Promise<Metadata> {
	const { kind, slug } = await params;
	const e = list(kind as Kind).find((x) => x.slug === slug);
	if (!e) return {};
	return pageMeta({ title: e.title, description: describe(e), path: `/after-hours/${kind}/${slug}`, article: { published: e.date, tags: e.tags } });
}

export default async function AfterHoursPiece({ params }: PageProps<"/after-hours/[kind]/[slug]">) {
	const { kind, slug } = await params;
	if (!kinds.includes(kind as Kind)) notFound();
	const all = list(kind as Kind);
	const i = all.findIndex((x) => x.slug === slug);
	if (i < 0) notFound();
	const link = (e?: (typeof all)[number]) => e && { href: `/after-hours/${kind}/${e.slug}`, title: e.title };
	const e = all[i];
	return (
		<>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": kind === "logs" ? "BlogPosting" : "CreativeWork",
					...(kind === "verses" && { genre: "Poetry" }),
					...(kind === "tales" && { genre: "Short story" }),
					headline: e.title,
					description: describe(e),
					datePublished: e.date,
					url: `${site.url}/after-hours/${kind}/${slug}`,
					author: { "@id": personId },
				}}
			/>
			<PaperHeader />
			<Letter entry={read(kind as Kind, slug)} back={{ href: `/after-hours#${kind}`, label: "After hours" }} prev={link(all[i - 1])} next={link(all[i + 1])} />
			<PostBox />
		</>
	);
}
