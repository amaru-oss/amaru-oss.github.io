import type { Metadata } from 'next';
import Link from 'next/link';
import { docsRoute, githubOrgUrl, products, siteDescription, siteName } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <div className="mx-auto flex w-full max-w-content flex-1 flex-col px-(--layout-gutter) py-16">
      <section className="flex flex-col gap-4">
        <h1 className="text-title tracking-tight md:text-display">{siteName}</h1>
        <p className="max-w-prose-content text-body-lg text-muted-foreground">{siteDescription}</p>
        <div className="flex flex-wrap gap-3">
          <Link
            href={docsRoute}
            className="rounded-md bg-primary px-4 py-2 text-control text-primary-foreground transition-colors duration-(--duration-fast) ease-standard hover:bg-primary/90 active:bg-primary/80"
          >
            Read the documentation
          </Link>
          <a
            href={githubOrgUrl}
            className="rounded-md border border-border px-4 py-2 text-control transition-colors duration-(--duration-fast) ease-standard hover:bg-secondary active:bg-secondary/80"
          >
            GitHub
          </a>
        </div>
      </section>

      <section aria-labelledby="projects-heading" className="mt-16">
        <h2 id="projects-heading" className="text-heading">
          Projects
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {products.map((product) => (
            <li
              key={product.slug}
              className="flex flex-col gap-3 rounded-lg border border-border bg-card p-6 text-card-foreground"
            >
              <h3 className="text-subheading">{product.name}</h3>
              <p className="flex-1 text-body-sm text-muted-foreground">
                {product.description}
              </p>
              <div className="flex gap-4 text-control text-primary">
                <Link href={`${docsRoute}/${product.slug}`} className="underline">
                  Documentation
                </Link>
                <a href={product.repoUrl} className="underline">
                  Repository
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
