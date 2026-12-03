import type { Metadata } from 'next';
import Link from 'next/link';
import { docsRoute, githubOrgUrl, products, siteDescription, siteName } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-16">
      <section className="flex flex-col gap-4">
        <h1 className="text-4xl font-semibold tracking-tight">{siteName}</h1>
        <p className="max-w-2xl text-lg text-fd-muted-foreground">{siteDescription}</p>
        <div className="flex flex-wrap gap-3">
          <Link
            href={docsRoute}
            className="rounded-md bg-fd-primary px-4 py-2 text-sm font-medium text-fd-primary-foreground"
          >
            Read the documentation
          </Link>
          <a
            href={githubOrgUrl}
            className="rounded-md border px-4 py-2 text-sm font-medium"
          >
            GitHub
          </a>
        </div>
      </section>

      <section aria-labelledby="projects-heading" className="mt-16">
        <h2 id="projects-heading" className="text-2xl font-semibold">
          Projects
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {products.map((product) => (
            <li
              key={product.slug}
              className="flex flex-col gap-3 rounded-lg border bg-fd-card p-6"
            >
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="flex-1 text-sm text-fd-muted-foreground">
                {product.description}
              </p>
              <div className="flex gap-4 text-sm font-medium">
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
    </main>
  );
}
