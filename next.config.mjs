import { createMDX } from 'fumadocs-mdx/next';

/**
 * Static export for GitHub Pages: `next build` writes the site to `out/`.
 * Static exports support no rewrites, so the `.md`/`.txt` docs files
 * (`/docs/<path>.md`) are copied from `out/llms.mdx/docs/` by
 * `scripts/export-llms.mts` after the build (part of `pnpm build`).
 *
 * @type {import('next').NextConfig}
 */
const config = {
  reactStrictMode: true,
  output: 'export',
  images: {
    // No image optimization server on a static host.
    unoptimized: true,
  },
};

const withMDX = createMDX();

export default withMDX(config);
