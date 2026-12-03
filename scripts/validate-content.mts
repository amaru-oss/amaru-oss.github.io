/**
 * Checks documentation pages against the conventions in
 * docs/writing/documentation-structure.md. Exits with code 1 on any violation.
 *
 * - title: at most 60 characters; description: 120–155 characters
 * - unique descriptions, and unique rendered (browser) titles
 * - every page and sub-section is linked from its folder's index.mdx hub
 * - every page is listed in its folder's meta.json `pages`, when present
 * - every non-hub page ends with a `## Next steps` section
 * - no `## Overview` heading; no H1 in the body; headings stop at H3
 *
 * Run: pnpm validate:content
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { docsRoute, getDocsPageTitle } from '../lib/site.ts';

const contentDir = 'content/docs';
const TITLE_MAX = 60;
const DESCRIPTION_MIN = 120;
const DESCRIPTION_MAX = 155;

interface DocFile {
  file: string;
  slugs: string[];
  url: string;
  isHub: boolean;
  title: string;
  description: string;
  body: string;
}

const errors: string[] = [];
const fail = (file: string, message: string) => errors.push(`${file}: ${message}`);

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!match) return { data: {}, body: raw };
  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z_]+):\s*(.*)$/.exec(line);
    if (kv) data[kv[1]] = kv[2].trim().replace(/^(['"])(.*)\1$/, '$2');
  }
  return { data, body: raw.slice(match[0].length) };
}

/** Remove fenced code blocks so headings inside code are ignored. */
function stripCode(body: string): string {
  return body.replace(/^(```|~~~)[\s\S]*?^\1/gm, '');
}

function toSlugs(file: string): string[] {
  const segments = path
    .relative(contentDir, file)
    .replace(/\.mdx?$/, '')
    .split(path.sep);
  if (segments.at(-1) === 'index') segments.pop();
  return segments;
}

const docs: DocFile[] = walk(contentDir)
  .filter((file) => /\.mdx?$/.test(file))
  .sort()
  .map((file) => {
    const { data, body } = parseFrontmatter(readFileSync(file, 'utf8'));
    const slugs = toSlugs(file);
    return {
      file,
      slugs,
      url: slugs.length ? `${docsRoute}/${slugs.join('/')}` : docsRoute,
      isHub: path.basename(file).startsWith('index.'),
      title: data.title ?? '',
      description: data.description ?? '',
      body,
    };
  });

// Frontmatter budgets and uniqueness.
const seenTitles = new Map<string, string>();
const seenDescriptions = new Map<string, string>();
for (const doc of docs) {
  if (!doc.title) fail(doc.file, 'missing title');
  else if (doc.title.length > TITLE_MAX)
    fail(doc.file, `title is ${doc.title.length} characters (max ${TITLE_MAX})`);

  const length = doc.description.length;
  if (length < DESCRIPTION_MIN || length > DESCRIPTION_MAX)
    fail(doc.file, `description is ${length} characters (${DESCRIPTION_MIN}–${DESCRIPTION_MAX})`);

  const rendered = getDocsPageTitle(doc.title, doc.slugs).title;
  const titleOwner = seenTitles.get(rendered);
  if (titleOwner) fail(doc.file, `title "${rendered}" duplicates ${titleOwner}`);
  else seenTitles.set(rendered, doc.file);

  const descriptionOwner = seenDescriptions.get(doc.description);
  if (descriptionOwner) fail(doc.file, `description duplicates ${descriptionOwner}`);
  else seenDescriptions.set(doc.description, doc.file);
}

// Headings and page skeleton.
for (const doc of docs) {
  const headings = [...stripCode(doc.body).matchAll(/^(#{1,6})\s+(.+?)\s*$/gm)].map(
    (m) => ({ level: m[1].length, text: m[2] }),
  );
  for (const h of headings) {
    if (h.level === 1) fail(doc.file, `H1 in body ("${h.text}"); the title is the H1`);
    if (h.level > 3) fail(doc.file, `heading deeper than H3 ("${h.text}")`);
    if (h.level === 2 && /^overview$/i.test(h.text)) fail(doc.file, 'H2 "Overview" is not allowed');
  }
  if (!doc.isHub) {
    const h2s = headings.filter((h) => h.level === 2);
    if (h2s.at(-1)?.text !== 'Next steps')
      fail(doc.file, 'last H2 must be "## Next steps"');
  }
}

// Hubs link every page and sub-section in their folder.
for (const hub of docs.filter((doc) => doc.isHub)) {
  const dir = path.dirname(hub.file);
  const children = docs.filter(
    (doc) =>
      doc !== hub &&
      (doc.isHub
        ? path.dirname(path.dirname(doc.file)) === dir
        : path.dirname(doc.file) === dir),
  );
  for (const child of children) {
    const linked = new RegExp(`(\\]\\(|href=")${child.url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(#[^)"]*)?[)"]`).test(hub.body);
    if (!linked) fail(hub.file, `hub does not link ${child.url}`);
  }
}

// meta.json `pages` lists every page and folder (unless it uses "...").
for (const metaFile of walk(contentDir).filter((f) => path.basename(f) === 'meta.json')) {
  const dir = path.dirname(metaFile);
  const meta = JSON.parse(readFileSync(metaFile, 'utf8')) as { pages?: string[] };
  if (!meta.pages || meta.pages.includes('...')) continue;
  const listed = new Set(meta.pages.map((entry) => entry.replace(/^\.\.\./, '')));
  for (const name of readdirSync(dir)) {
    // index.mdx is the folder's own page; it may be left out of `pages`.
    if (name === 'meta.json' || /^index\.mdx?$/.test(name)) continue;
    const entry = name.replace(/\.mdx?$/, '');
    if (!listed.has(entry)) fail(metaFile, `"${entry}" is not listed in pages`);
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} problem(s) in ${docs.length} documentation files.`);
  process.exit(1);
}
console.log(`Content conventions OK in ${docs.length} documentation files.`);
