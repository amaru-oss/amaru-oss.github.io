import { createRelativeLink } from 'fumadocs-ui/mdx';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from 'fumadocs-ui/layouts/docs/page';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/components/mdx';
import { productLogos } from '@/lib/brand';
import { getDocsPageTitle } from '@/lib/site';
import { getPageImage, source } from '@/lib/source';

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();

  const MDX = page.data.body;
  // A product's index page shows the product emblem above its title.
  const logo = page.slugs.length === 1 ? productLogos[page.slugs[0]] : undefined;

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      // Show the product (root folder) and sidebar section in the breadcrumb,
      // so readers always know which product's docs they are in.
      breadcrumb={{ includeRoot: true, includeSeparator: true }}
    >
      {logo ? (
        <Image src={logo} alt={`${page.data.title} logo`} width={96} height={96} priority className="size-24" />
      ) : null}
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

  // Product pages are qualified ("Quickstart – Amaru Light documentation") and
  // skip the root "%s | Amaru" template; see getDocsPageTitle.
  const { title, absolute } = getDocsPageTitle(page.data.title, page.slugs);
  const image = getPageImage(page).url;

  return {
    title: absolute ? { absolute: title } : title,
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
