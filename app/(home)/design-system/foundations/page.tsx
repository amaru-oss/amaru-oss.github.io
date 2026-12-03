import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import {
  ContrastTable,
  Sample,
  StyleValue,
  TokenValue,
} from '@/components/design-system/token-value';
import {
  brandColors,
  fontFamilies,
  layoutTokens,
  motionTokens,
  radii,
  semanticColors,
  shadows,
  spacingSteps,
  typeRoles,
} from '@/lib/design-tokens';

export const metadata: Metadata = {
  title: 'Design foundations',
  description:
    'Reference for the Amaru design tokens: brand and semantic colors, typography, spacing, shape, elevation and interaction, in light and dark themes.',
  alternates: { canonical: '/design-system/foundations' },
  robots: { index: false, follow: true },
};

const themes = ['light', 'dark'] as const;

function Section({ id, title, intro, children }: { id: string; title: string; intro: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-6 border-t border-border py-12">
      <div className="flex flex-col gap-2">
        <h2 id={id} className="text-heading">
          {title}
        </h2>
        <p className="max-w-prose-content text-body-sm text-muted-foreground">{intro}</p>
      </div>
      {children}
    </section>
  );
}

/** Renders the same content in a light and a dark theme scope, side by side. */
function ThemePair({ children }: { children: (theme: (typeof themes)[number]) => ReactNode }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {themes.map((theme) => (
        <div
          key={theme}
          className={`${theme} flex flex-col gap-4 rounded-lg border border-border bg-background p-4 text-foreground sm:p-6`}
        >
          <p className="text-label uppercase tracking-wide text-muted-foreground">{theme} theme</p>
          {children(theme)}
        </div>
      ))}
    </div>
  );
}

function Swatch({ name, label, usage }: { name: string; label?: string; usage: string }) {
  return (
    <li className="flex items-center gap-3">
      <span
        aria-hidden
        className="size-10 shrink-0 rounded-md border border-border"
        style={{ backgroundColor: `var(${name})` }}
      />
      <span className="flex min-w-0 flex-col">
        <span className="text-control">{label ?? name}</span>
        <span className="flex flex-wrap gap-x-2 text-caption text-muted-foreground">
          {label ? <span className="font-mono">{name}</span> : null}
          <TokenValue name={name} />
        </span>
        <span className="text-caption text-muted-foreground">{usage}</span>
      </span>
    </li>
  );
}

function InteractionSamples() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          className="rounded-md bg-primary px-4 py-2 text-control text-primary-foreground transition-colors duration-(--duration-fast) ease-standard hover:bg-primary/90 active:bg-primary/80"
        >
          Primary
        </button>
        <button
          type="button"
          className="rounded-md bg-secondary px-4 py-2 text-control text-secondary-foreground transition-colors duration-(--duration-fast) ease-standard hover:bg-secondary/70"
        >
          Secondary
        </button>
        <button
          type="button"
          className="rounded-md border border-border px-4 py-2 text-control transition-colors duration-(--duration-fast) ease-standard hover:bg-secondary"
        >
          Outline
        </button>
        <button
          type="button"
          disabled
          className="rounded-md bg-primary px-4 py-2 text-control text-primary-foreground opacity-50"
        >
          Disabled
        </button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="text-label">Input</span>
          <input
            placeholder="owner/name"
            className="rounded-md border border-input bg-card px-3 py-2 text-body-sm placeholder:text-muted-foreground"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-label">Select</span>
          <select className="rounded-md border border-input bg-card px-3 py-2 text-body-sm">
            <option>Amaru Light</option>
            <option>Amaru</option>
          </select>
        </label>
      </div>
      <div className="flex flex-wrap gap-2">
        <span className="rounded-sm bg-secondary px-2 py-0.5 text-label text-secondary-foreground">Badge</span>
        <span className="rounded-sm bg-accent px-2 py-0.5 text-label text-accent-foreground">Highlight</span>
        <span className="rounded-sm border border-border px-2 py-0.5 text-label text-success">✓ Passed</span>
        <span className="rounded-sm border border-border px-2 py-0.5 text-label text-warning">! Warning</span>
        <span className="rounded-sm border border-border px-2 py-0.5 text-label text-destructive">✕ Failed</span>
        <span className="rounded-sm border border-border px-2 py-0.5 text-label text-info">i Info</span>
      </div>
      <div role="note" className="rounded-md border border-border border-l-4 border-l-warning bg-card p-3 text-body-sm">
        <strong className="text-warning">Warning:</strong> status is shown by text and symbol, not
        color alone.
      </div>
      <div className="rounded-lg border border-border bg-card p-4 text-card-foreground shadow-sm">
        <p className="text-subheading">Card</p>
        <p className="text-body-sm text-muted-foreground">
          A card on the background, with <a href="#interaction" className="text-primary underline">a link</a>.
        </p>
      </div>
    </div>
  );
}

export default function FoundationsPage() {
  return (
    <div className="mx-auto w-full max-w-content px-(--layout-gutter) py-12">
      <header className="flex flex-col gap-3 pb-8">
        <p className="text-label uppercase tracking-wide text-muted-foreground">Design system</p>
        <h1 className="text-title">Foundations</h1>
        <p className="max-w-prose-content text-body-lg text-muted-foreground">
          The Amaru design tokens, rendered from <code className="font-mono text-code">app/styles/foundations.css</code>.
          Every value on this page is read from that file at runtime. Use the theme toggle to switch
          the page; the paired panels always show both themes.
        </p>
      </header>

      <Section
        id="brand"
        title="Brand colors"
        intro="The identity palette. Components never use these directly: they use the semantic tokens below, which reference the brand colors where the values match."
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {brandColors.map((color) => (
            <Swatch key={color.name} name={color.name} label={color.label} usage={color.usage} />
          ))}
        </ul>
      </Section>

      <Section
        id="semantic"
        title="Semantic colors"
        intro="How color is used. Both themes share the token names; switching theme changes the values, never the components. Tailwind utilities: bg-<token>, text-<token>, border-<token>."
      >
        <ThemePair>
          {() => (
            <ul className="grid gap-4 sm:grid-cols-2">
              {semanticColors.map((color) => (
                <li key={color.surface} className="flex flex-col gap-2">
                  <ul className="flex flex-col gap-2">
                    <Swatch name={color.surface} usage={color.usage} />
                    {color.text ? <Swatch name={color.text} usage="Text on it" /> : null}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </ThemePair>
      </Section>

      <Section
        id="contrast"
        title="Contrast"
        intro="WCAG 2.2 AA, computed live from the tokens: 4.5:1 for text, 3:1 for control boundaries and focus indicators. Borders (--border) are decorative and deliberately below 3:1."
      >
        <ThemePair>{() => <ContrastTable />}</ThemePair>
      </Section>

      <Section
        id="typography"
        title="Typography"
        intro="Inter for interface, headings, body and all documentation; JetBrains Mono for code, paths and commands; Cinzel only for occasional display titles. Utilities: text-<role>, font-sans, font-mono, font-display."
      >
        <ul className="grid gap-4 md:grid-cols-3">
          {fontFamilies.map((font) => (
            <li key={font.name} className="flex flex-col gap-2 rounded-lg border border-border bg-card p-4">
              <span className={`${font.className} text-subheading`}>{font.label}</span>
              <span className="font-mono text-caption text-muted-foreground">{font.name}</span>
              <span className="text-body-sm text-muted-foreground">{font.usage}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col">
          {typeRoles.map((role) => (
            <div
              key={role.role}
              className="grid gap-2 border-t border-border py-4 md:grid-cols-[14rem_1fr]"
            >
              <div className="flex flex-col text-caption text-muted-foreground">
                <span className="text-label text-foreground">{role.role}</span>
                <span className="font-mono">text-{role.token.replace('--text-', '')}</span>
                <span>
                  <TokenValue name={role.token} /> / <TokenValue name={`${role.token}--line-height`} /> ·{' '}
                  <TokenValue name={`${role.token}--font-weight`} />
                </span>
                <span>{role.usage}</span>
              </div>
              <p className={`${role.className} min-w-0 break-words`}>
                {role.role === 'Code' ? 'amaru -c amaru.yaml doctor' : 'Engineering work with AI agents'}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="spacing"
        title="Spacing and layout"
        intro="A 4px unit: Tailwind's spacing utilities (p-4, gap-6, mt-12) are the scale, so there are no custom spacing classes. Documentation widths stay Fumadocs' own; marketing and reference pages use the content container."
      >
        <ul className="flex flex-col gap-2">
          {spacingSteps.map((step) => (
            <li key={step} className="grid grid-cols-[4rem_5rem_1fr] items-center gap-3 text-body-sm">
              <span className="font-mono text-code">{step}</span>
              <span className="text-muted-foreground">{step * 4}px</span>
              <span aria-hidden className="h-3 rounded-sm bg-primary" style={{ width: `calc(var(--spacing) * ${step})` }} />
            </li>
          ))}
        </ul>
        <ul className="flex flex-col gap-2">
          {layoutTokens.map((token) => (
            <li key={token.name} className="flex flex-wrap gap-x-3 text-body-sm">
              <span className="font-mono text-code">{token.name}</span>
              <TokenValue name={token.name} fallback="Fumadocs default" />
              <span className="text-muted-foreground">{token.usage}</span>
            </li>
          ))}
          <li className="text-body-sm text-muted-foreground">
            Breakpoints are Tailwind&apos;s defaults: sm 640px, md 768px, lg 1024px, xl 1280px, 2xl 1536px.
          </li>
        </ul>
      </Section>

      <Section
        id="shape"
        title="Shape"
        intro="Radius scale for rounded-* utilities, shared with the documentation. Borders are subtle and use border-border; gold borders are not a default treatment."
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {radii.map((radius) => (
            <li key={radius.name} className="flex flex-col gap-2">
              <span aria-hidden className={`${radius.className} h-20 border border-border bg-secondary`} />
              <span className="font-mono text-code">
                {radius.className} · <TokenValue name={radius.name} />
              </span>
              <span className="text-caption text-muted-foreground">{radius.usage}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="elevation"
        title="Elevation"
        intro="Three levels communicate hierarchy, not decoration. In dark mode shadows are stronger, and the card and popover surface steps carry most of the hierarchy."
      >
        <ThemePair>
          {() => (
            <ul className="grid gap-6 sm:grid-cols-3">
              {shadows.map((shadow) => (
                <li key={shadow.name}>
                  <Sample className="flex flex-col gap-3">
                    <span data-sample className={`${shadow.className} block h-16 rounded-lg bg-card`} />
                    <span className="text-control">{shadow.label}</span>
                    <StyleValue property="box-shadow" />
                    <span className="text-caption text-muted-foreground">{shadow.usage}</span>
                  </Sample>
                </li>
              ))}
            </ul>
          )}
        </ThemePair>
      </Section>

      <Section
        id="interaction"
        title="Interaction"
        intro="Focus: a 2px --ring outline with a 2px offset on :focus-visible (press Tab to see it). Hover: a slightly lighter or tinted surface. Active: a further step. Disabled: 50% opacity and a not-allowed cursor, never color alone. Motion is restrained and disabled under prefers-reduced-motion."
      >
        <ThemePair>{() => <InteractionSamples />}</ThemePair>
        <ul className="flex flex-col gap-2">
          {motionTokens.map((token) => (
            <li key={token.name} className="flex flex-wrap gap-x-3 text-body-sm">
              <span className="font-mono text-code">{token.name}</span>
              <TokenValue name={token.name} />
              <span className="text-muted-foreground">{token.usage}</span>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
