import { llmsFull } from "@/lib/llms";

// Read from the content files only, so it is prerendered at build time.
export function GET() {
	return new Response(llmsFull(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
