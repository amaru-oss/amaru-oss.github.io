import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { docsRoute, githubOrgUrl, products, siteName } from './site';

/**
 * Layout options shared by the home layout and the docs layout,
 * so the header (title, links, GitHub) is identical across the site.
 */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: siteName,
    },
    githubUrl: githubOrgUrl,
    links: [
      {
        text: 'Documentation',
        url: docsRoute,
        active: 'url',
      },
      ...products.map((product) => ({
        text: product.name,
        url: `${docsRoute}/${product.slug}`,
        active: 'nested-url' as const,
      })),
    ],
  };
}
