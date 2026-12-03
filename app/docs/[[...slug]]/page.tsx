import { createRelativeLink } from 'fumadocs-ui/mdx';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from 'fumadocs-ui/layouts/docs/page';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/components/mdx';
import { getPageImage, getProduct, source } from '@/lib/source';

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();

  const MDX = page.data.body;

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      // Show the product (root folder) and sidebar section in the breadcrumb,
      // so readers always know which product's docs they are in.
      breadcrumb={{ includeRoot: true, includeSeparator: true }}
    >
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            // Allows linking to other pages with relative file paths, e.g. [CLI](./reference/cli.mdx).
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();

  const product = getProduct(page);
  // Qualify product page titles so pages such as "Getting started" stay
  // distinguishable across products, e.g. "Getting started – Amaru Light documentation".
  const title = product
    ? page.data.title === product.name
      ? `${product.name} documentation`
      : `${page.data.title} – ${product.name} documentation`
    : page.data.title;
  const image = getPageImage(page).url;

  return {
    // Product titles are already qualified, so skip the root "%s | Amaru" template.
    title: product ? { absolute: title } : title,
    description: page.data.description,
    alternates: {
      canonical: page.url,
    },
    openGraph: {
      type: 'article',
      title,
      description: page.data.description,
      url: page.url,
      images: image,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: page.data.description,
      images: image,
    },
  };
}
