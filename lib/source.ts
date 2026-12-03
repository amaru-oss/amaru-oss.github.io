import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { defineDocs } from 'fumadocs-mdx/macro';
import { z } from 'zod';
import { docsRoute, getProductBySlug, type Product } from './site';

/**
 * Documentation collection: every `.md`/`.mdx` file under `content/docs`.
 * `description` is required so each page gets distinct SEO metadata;
 * a page without one fails the build.
 */
const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema.extend({
      description: z.string().min(1),
    }),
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

/** The product a page documents, or undefined for the landing and overview pages. */
export function getProduct(page: DocsPage): Product | undefined {
  return getProductBySlug(page.slugs[0]);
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
