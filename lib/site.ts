/**
 * Single source of truth for site-wide strings, URLs and the product registry.
 * Navigation, metadata and the landing page read from here, so labels are not
 * hardcoded across the app (and can be swapped for translations later).
 */

/** Public URL of the site, including its base path; no trailing slash. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
).replace(/\/$/, '');

/**
 * Path the site is served under (e.g. `/docs-site` for a GitHub project page), or `''` at the
 * root. Derived from `siteUrl`; next.config.mjs computes the same value for
 * Next.js `basePath`. Next.js adds it to links and assets; add it yourself
 * only to plain URLs (manifest, robots, search index, llms files).
 */
export const basePath = new URL(siteUrl).pathname.replace(/\/$/, '');

export const siteName = 'Amaru';

export const siteDescription =
  'Amaru is a family of projects for engineering work with AI agents, where the engineer stays in control.';

export const githubOrgUrl = 'https://github.com/amaru-oss';

export const docsRoute = '/docs';

export interface Product {
  /** Top-level folder under `content/docs/` and URL segment under `/docs`. */
  slug: string;
  name: string;
  /** Short description used on cards and in metadata. */
  description: string;
  repoUrl: string;
}

export const products = [
  {
    slug: 'amaru-light',
    name: 'Amaru Light',
    description:
      'A personal daemon that turns GitHub or Jira issues into pull requests using agent CLIs.',
    repoUrl: 'https://github.com/amaru-oss/amaru-light',
  },
  {
    slug: 'amaru',
    name: 'Amaru',
    description:
      'An engineering execution platform that coordinates humans, AI agents, tools and workflows while the engineer stays in control.',
    repoUrl: 'https://github.com/amaru-oss/amaru',
  },
] as const satisfies readonly Product[];

export function getProductBySlug(slug: string | undefined): Product | undefined {
  return products.find((product) => product.slug === slug);
}

/**
 * The browser/SEO title of a docs page. Product pages are qualified with the
 * product name so pages such as "Quickstart" stay unique across products;
 * other pages use the root title template (`%s | Amaru`).
 *
 * Shared by `generateMetadata` and `scripts/validate-content.mts`.
 */
export function getDocsPageTitle(
  pageTitle: string,
  slugs: readonly string[],
): { title: string; absolute: boolean } {
  const product = getProductBySlug(slugs[0]);
  if (!product) return { title: pageTitle, absolute: false };
  const title =
    pageTitle === product.name
      ? `${product.name} documentation`
      : `${pageTitle} – ${product.name} documentation`;
  return { title, absolute: true };
}
