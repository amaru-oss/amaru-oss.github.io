import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { defineDocs } from 'fumadocs-mdx/macro';
import { z } from 'zod';
import { basePath, docsRoute } from './site';

/**
 * Documentation collection: every `.md`/`.mdx` file under `content/docs`.
 * `description` is required so each page gets distinct SEO metadata;
 * a page without one fails the build. Length and uniqueness rules are
 * checked by `pnpm validate:content`.
 */
const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema.extend({
      description: z.string().min(1),
    }),
    postprocess: {
      // Plain Markdown of each page, used by llms.txt and the `.md` routes.
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

export type DocsPage = NonNullable<ReturnType<typeof source.getPage>>;

/**
 * Files for LLMs and agents: `/llms.txt`, `/llms-full.txt`, one `.md` file per
 * page and an `llms-full.txt` per product section.
 */
export const docsLlms = llms(source, {
  renderPage: async (page) =>
    `# ${page.data.title} (${basePath}${page.url})\n\n> ${page.data.description}\n\n${await page.data.getText('processed')}`,
});

/**
 * Serves an llms file (`/llms.txt`, a page's `.md`, …) with its root-relative
 * Markdown links (`](/docs/…)`) prefixed with the site's base path, so they
 * resolve when the site is served under a path. Next.js does not rewrite them.
 */
export async function serveLlms(path: string): Promise<Response> {
  const res = await docsLlms.serve(path);
  if (!res) return new Response(null, { status: 404 });
  if (!basePath) return res;
  const text = (await res.text()).replaceAll('](/', `](${basePath}/`);
  return new Response(text, { status: res.status, headers: res.headers });
}

export const docsImageRoute = '/og/docs';

/** Open Graph image URL for a page (served by `app/og/docs/[...slug]`). */
export function getPageImage(page: DocsPage) {
  const segments = [...page.slugs, 'image.png'];
  return {
    segments,
    url: `${docsImageRoute}/${segments.join('/')}`,
  };
}
