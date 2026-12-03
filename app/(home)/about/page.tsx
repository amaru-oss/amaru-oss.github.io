import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { productLogos } from '@/lib/brand';
import { docsRoute, githubOrgUrl, products } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Why Amaru exists, the problem it works on, what its name means in Andean tradition, and how Amaru and Amaru Light came to be.',
  alternates: { canonical: '/about' },
};

/*
 * Sources (see docs/sources-and-handoffs.md):
 * - amaru README.md (the name), docs/product/PRD.md §1 Vision, §2 Problem, §4 Principles
 * - amaru docs/architecture/ARCHITECTURE.md ([Prototype] label), ADR-0031
 * - amaru-light docs/migrating-from-v1.md (mini-amaru, v1 → v2)
 * Cultural background on the amaru is general, widely documented knowledge, kept deliberately brief.
 */

const problems = [
  {
    term: 'No shared record',
    text: 'What an agent was asked, with which context, what it changed and why the result was accepted is rarely kept in one place.',
  },
  {
    term: 'No consistent control',
    text: 'Permissions, approvals and boundaries differ per tool, and consequential actions can happen without a deliberate human decision.',
  },
  {
    term: 'No coordination',
    text: 'Multi-step work (investigate, implement, validate, review) is stitched together by hand, and a crash or restart loses its state.',
  },
  {
    term: 'Machine and vendor lock-in',
    text: 'Specialized tools live on specific machines, and workflows written for one agent vendor break when you switch.',
  },
  {
    term: 'Wasted runs',
    text: 'Agent runs that repeat, review without evidence or produce nothing cost money and attention, while the cost of an accepted change stays invisible.',
  },
];

const principles = [
  ['Human authority', 'Consequential actions need an explicit, recorded human decision.'],
  ['Evidence over claims', 'Results carry the evidence that produced them.'],
  ["Orchestrate, don't replace", 'Your repositories and tools stay authoritative.'],
  ['Vendor and tool neutrality', 'Workflows name capabilities, not vendors.'],
  ['Optimize for accepted work', 'Measure the cost of a correct, reviewed change, not of one model call.'],
] as const;

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4">
      <h2 id={id} className="text-heading">
        {title}
      </h2>
      {children}
    </section>
  );
}

const prose = 'max-w-prose-content text-body text-muted-foreground';

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-content flex-1 flex-col gap-16 px-(--layout-gutter) py-16">
      <header className="flex flex-col gap-4">
        <p className="text-label uppercase tracking-wide text-muted-foreground">About</p>
        <h1 className="font-display text-title tracking-wide md:text-display">Why Amaru</h1>
        <p className="max-w-prose-content text-body-lg text-muted-foreground">
          Amaru is about keeping the engineer in charge of work done by AI agents and tools: what was
          asked, what was changed, what it cost, and who decided it was good enough.
        </p>
      </header>

      <Section id="problem" title="The problem">
        <p className={prose}>
          Engineers delegate more and more work to AI agents and automated tools, but that work ends up
          scattered across terminals, chat windows, CI logs and ad-hoc scripts.
        </p>
        <dl className="grid max-w-prose-content gap-4">
          {problems.map((p) => (
            <div key={p.term} className="rounded-lg border border-border bg-card p-4">
              <dt className="text-subheading text-card-foreground">{p.term}</dt>
              <dd className="mt-1 text-body-sm text-muted-foreground">{p.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="approach" title="What Amaru tries to do">
        <p className={prose}>
          The engineer remains the maestro of execution. People set intent, scope, priorities, quality
          criteria and approval boundaries; agents carry out delegated work inside explicit policies;
          and every result, decision and piece of evidence stays observable. Amaru does not replace
          Git, issue trackers, editors or CI: it works with them.
        </p>
        <ul className="grid max-w-prose-content gap-2 text-body text-muted-foreground">
          {principles.map(([name, text]) => (
            <li key={name}>
              <strong className="font-semibold text-foreground">{name}.</strong> {text}
            </li>
          ))}
        </ul>
        <p className={prose}>
          Two independent projects carry this idea.{' '}
          <strong className="font-semibold text-foreground">Amaru Light</strong> is usable today: a
          personal daemon that turns issues into pull requests and never merges them.{' '}
          <strong className="font-semibold text-foreground">Amaru</strong> is the platform being built
          for the wider vision. They share a name and a philosophy, not code.{' '}
          <Link href={`${docsRoute}/overview/compare-projects`} className="text-primary underline">
            Compare the projects
          </Link>
          .
        </p>
      </Section>

      <Section id="name" title="The name">
        <p className={prose}>
          <em>Amaru</em> is the Quechua word for serpent. In Andean tradition the amaru is a mythical
          serpent, often linked to water, rivers and springs, that moves between the worlds of the
          Andean cosmos: the world above, the world we live in and the world below. It is often
          pictured with features borrowed from other creatures, such as feathers or wings.
        </p>
        <p className={prose}>
          The project takes the image literally. The amaru crosses the worlds and carries water between
          them; Amaru carries work between people, AI agents, tools and execution environments, and
          the engineer decides where it flows. The emblem shows that serpent, feathered and
          bird-headed, coiled around a single star.
        </p>
      </Section>

      <Section id="history" title="Where it came from">
        {/* Room for the founder's own story: who started Amaru, when, and why. */}
        <p className={prose}>
          Amaru did not start on a blank page. Two earlier internal prototypes came first: a per-user
          runtime, driven at one point from an Obsidian plugin, and a second, earlier prototype. They
          are not part of Amaru&apos;s code, but they are the evidence behind its design. Running them
          on real work showed, for instance, a cycle in which one accepted change took two useful and
          six wasted model runs, which is why Amaru measures the cost of accepted work rather than of
          single calls.
        </p>
        <p className={prose}>
          Amaru Light began as <code className="font-mono text-code">mini-amaru</code>, a job runner
          driven by prompts. Its second version rebuilt it as a daemon that takes work from GitHub or
          Jira issues and delivers pull requests. Amaru itself is being built milestone by milestone;
          its{' '}
          <Link href={`${docsRoute}/amaru/get-started/status-and-roadmap`} className="text-primary underline">
            status and roadmap
          </Link>{' '}
          shows what exists today.
        </p>
      </Section>

      <Section id="emblems" title="The emblems">
        <ul className="grid gap-6 sm:grid-cols-2">
          {products.map((product) => (
            <li
              key={product.slug}
              className="flex flex-col items-center gap-4 rounded-lg border border-border bg-card p-6 text-center"
            >
              <Image
                src={productLogos[product.slug]}
                alt={`The ${product.name} emblem`}
                width={192}
                height={192}
                className="size-48"
              />
              <p className="text-subheading text-card-foreground">{product.name}</p>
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
        <p className="text-body-sm text-muted-foreground">
          Follow both projects on{' '}
          <a href={githubOrgUrl} className="text-primary underline">
            GitHub
          </a>
          .
        </p>
      </Section>
    </div>
  );
}
