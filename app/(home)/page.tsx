import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { amaruLogo, productLogos } from '@/lib/brand';
import { docsRoute, githubOrgUrl, products, siteDescription, siteName } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <div className="mx-auto flex w-full max-w-content flex-1 flex-col px-(--layout-gutter) py-16">
      <section className="flex flex-col items-start gap-8 md:flex-row md:items-center">
        <Image
          src={amaruLogo}
          alt="The Amaru emblem: a feathered serpent"
          width={176}
          height={176}
          priority
          className="size-32 shrink-0 md:size-44"
        />
        <div className="flex flex-col gap-4">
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
              className="flex gap-4 rounded-lg border border-border bg-card p-6 text-card-foreground"
            >
              <Image
                src={productLogos[product.slug]}
                alt=""
                width={64}
                height={64}
                className="size-16 shrink-0"
              />
              <div className="flex flex-1 flex-col gap-3">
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
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="why-heading" className="mt-16 flex flex-col gap-3">
        <h2 id="why-heading" className="text-heading">
          Why Amaru
        </h2>
        <p className="max-w-prose-content text-body text-muted-foreground">
          Work handed to AI agents ends up scattered across terminals, chats, CI logs and scripts, with
          no single record of what was asked, what changed and who accepted it. Amaru brings that work
          into one place where the engineer sets the boundaries, approves what matters, and can see the
          evidence behind every result.
        </p>
        <p className="max-w-prose-content text-body text-muted-foreground">
          In Andean tradition the amaru is the serpent that crosses the worlds and carries water
          between them. Here it carries work between people, agents, tools and environments.
        </p>
        <Link href="/about" className="text-control text-primary underline">
          The story behind Amaru
        </Link>
      </section>
    </div>
  );
}
