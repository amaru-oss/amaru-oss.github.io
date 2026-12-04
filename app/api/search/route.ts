import { createFromSource } from 'fumadocs-core/search/server';
import { source } from '@/lib/source';

export const dynamic = 'force-static';
export const revalidate = false;

// Built-in Fumadocs search index, exported at build time as static JSON and
// searched in the browser (see the `search` option of RootProvider in app/layout.tsx).
export const { staticGET: GET } = createFromSource(source, {
  language: 'english',
});
