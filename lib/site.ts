/**
 * Single source of truth for site-wide strings, URLs and the product registry.
 * Navigation, metadata and the landing page read from here, so labels are not
 * hardcoded across the app (and can be swapped for translations later).
 */

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
).replace(/\/$/, '');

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
