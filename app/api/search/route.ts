import { createFromSource } from 'fumadocs-core/search/server';
import { source } from '@/lib/source';

// Built-in Fumadocs search index, built in-process from the docs source.
export const { GET } = createFromSource(source, {
  language: 'english',
});
