/**
 * Validates internal links (including #fragments) in all documentation pages.
 *
 * Builds the list of valid URLs from `content/docs` the same way the Fumadocs
 * loader does (file path → slug, `index` → parent), then checks every link in
 * every page with next-validate-link. Exits with code 1 on broken links.
 *
 * Run: pnpm validate:links
 */
import path from 'node:path';
import { getTableOfContents } from 'fumadocs-core/content/toc';
import {
  type FileObject,
  printErrors,
  readFiles,
  scanURLs,
  validateFiles,
} from 'next-validate-link';

const contentDir = 'content/docs';
const docsRoute = '/docs';

function fileToSlugs(file: string): string[] {
  const relative = path.relative(contentDir, file).replace(/\.mdx?$/, '');
  const segments = relative.split(path.sep);
  if (segments.at(-1) === 'index') segments.pop();
  return segments;
}

function fileToUrl(file: string): string | undefined {
  if (!file.startsWith(contentDir)) return undefined;
  const slugs = fileToSlugs(file);
  return slugs.length > 0 ? `${docsRoute}/${slugs.join('/')}` : docsRoute;
}

function stripFrontmatter(content: string): string {
  return content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
}

const files: FileObject[] = await readFiles(`${contentDir}/**/*.{md,mdx}`, {
  pathToUrl: fileToUrl,
});

const scanned = await scanURLs({
  preset: 'next',
  populate: {
    'docs/[[...slug]]': files.map((file) => ({
      value: fileToSlugs(file.path),
      hashes: getTableOfContents(stripFrontmatter(file.content)).map((item) =>
        item.url.slice(1),
      ),
    })),
  },
});

const results = await validateFiles(files, {
  scanned,
  pathToUrl: fileToUrl,
  markdown: {
    components: {
      Card: { attributes: ['href'] },
    },
  },
  checkRelativePaths: 'as-url',
});

printErrors(results, true);
console.log(`Checked links in ${files.length} documentation files.`);
