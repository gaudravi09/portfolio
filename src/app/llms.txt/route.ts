import { resume } from '@/data/resume';
import { siteUrl } from '@/data/site';
import { llmsText } from '@/lib/llms-text';

// Needed for the static export: this is written to a file at build time.
export const dynamic = 'force-static';

// Served as /llms.txt: the page's content as plain Markdown, for AI assistants.
export function GET() {
  return new Response(llmsText(resume, siteUrl), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
