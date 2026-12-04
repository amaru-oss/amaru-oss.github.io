/**
 * Publishes the Markdown docs files at their public URLs in the static export.
 *
 * `app/llms.mdx/[...path]` renders one `.md` file per docs page and an
 * `llms(-full).txt` file per section to `out/llms.mdx/docs/`. `/llms.txt`
 * links to them as `/docs/<path>.md`, and a static export has no rewrites, so
 * this script copies them to `out/docs/`. Runs after `next build` as part of `pnpm build`.
 *
 * Run: pnpm build
 */
import { cp, stat } from 'node:fs/promises';

const from = 'out/llms.mdx/docs';
const to = 'out/docs';

try {
  await stat(from);
} catch {
  console.error(`export-llms: ${from} not found; run next build first.`);
  process.exit(1);
}

await cp(from, to, { recursive: true, force: true });
console.log(`export-llms: copied ${from}/ to ${to}/`);
