# AGENTS.md

Instructions for AI coding agents working in `amaru-oss/website`. Keep this file short and true;
details live in the files it links.

## Purpose and scope

This repository is the website and documentation portal of the Amaru ecosystem: a landing page at
`/` and the docs at `/docs` for two independent products, **Amaru Light** (Rust daemon,
[amaru-oss/amaru-light](https://github.com/amaru-oss/amaru-light)) and **Amaru** (Go/TypeScript
platform, [amaru-oss/amaru](https://github.com/amaru-oss/amaru)). This repository owns the published
pages; each product repository owns its technical facts.

## Stack

- Next.js 16.5 (App Router, Turbopack), React 19.3, TypeScript 6.0, Tailwind CSS 4, pnpm 11.
- Fumadocs: `fumadocs-core` and `fumadocs-ui` 16.19, `fumadocs-mdx` 15.6 with the **macro API**:
  `defineDocs` from `fumadocs-mdx/macro` in `lib/source.ts`. There is no `source.config.ts` and no
  `.source/` directory; do not add them.
- Default Fumadocs UI (neutral theme). No custom theme.
- Pinned on purpose: TypeScript 6.0.x (`eslint-config-next` requires < 6.1) and ESLint 9.39
  (its plugins do not support ESLint 10). Do not upgrade them without checking those peers.
- The Next.js version here postdates most training data: read `node_modules/next/dist/docs/` before
  changing Next.js code (see the managed block below).

## Structure

```text
app/
  (home)/              landing page, /about and /design-system/foundations
  docs/                docs layout and [[...slug]] page (metadata, canonical, OG)
  api/search/          Fumadocs static search index (built at build time)
  og/docs/             Open Graph images
  llms.txt/ llms-full.txt/ llms.mdx/   Markdown for LLMs; copied to /docs/<path>.md by scripts/export-llms.mts
  sitemap.ts robots.ts layout.tsx
app/styles/foundations.css  design tokens (single source)
components/mdx.tsx     MDX components available in every page
components/design-system/  foundations page helpers (read token values at runtime)
content/docs/          the documentation (MDX + meta.json)
lib/site.ts            site URL, product registry, getDocsPageTitle
lib/brand.ts           product logos (next/image imports); files in public/brand/
lib/source.ts          content collection, loader, llms
lib/layout.shared.tsx  header and navigation shared by layouts
scripts/               validate-links.mts, validate-content.mts, export-llms.mts
docs/                  unpublished: writing rules, templates, sources and hand-offs
.agents/skills/        documentation skills (canonical); .claude/skills/ links to them
```

## Documentation architecture

- `content/docs/` has three tabs, each a folder with `"root": true` in `meta.json`: `overview/`,
  `amaru-light/` and `amaru/`.
- Sections by reader task: Amaru Light `get-started/ use/ operate/ reference/ contributing/`;
  Amaru `get-started/ architecture/ contributing/`. At most two levels per product.
- A file's path is its URL. Every folder has an `index.mdx` hub linking all its pages and a
  `meta.json` listing them in order.
- One fact, one owner page; others link to it.
- Rules: [docs/writing/](docs/writing/) (structure, writing, MDX, accuracy, templates). Sources,
  snapshot commits and product-doc hand-offs: [docs/sources-and-handoffs.md](docs/sources-and-handoffs.md).

## Design foundations

- All design tokens live in `app/styles/foundations.css`, in layers: brand (`--amaru-*`), semantic
  (`--background`, `--primary`, … with light and dark values), then Tailwind `@theme` (type roles
  `text-title`…, radius, shadows, containers, easing). Visual reference: `/design-system/foundations`.
- Components use semantic utilities (`bg-primary`, `text-muted-foreground`, `border-border`), never
  brand variables or hex values. Brand colors have no Tailwind utilities on purpose.
- Fumadocs reads the semantic variables through `fumadocs-ui/css/shadcn.css`; theme switching is
  Fumadocs' `RootProvider` (next-themes, `class` attribute, system default). Do not add another
  theme provider or a custom Fumadocs theme.
- Keep text contrast at 4.5:1 and control boundaries and focus at 3:1; the foundations page checks
  every pair live.

## Product boundaries

- Amaru Light and Amaru are separate codebases. Never describe one as an edition of the other or
  mix their terms; each has its own terminology page.
- Both ship a binary named `amaru` with an `amaru serve` command; they are unrelated.
- Document only what the product's `main` branch implements. Planned work appears only on the
  Amaru status and roadmap page, marked as planned.
- The product repositories may be checked out as siblings (`../amaru`, `../amaru-light`). They are
  **read-only research sources**.

## Conventions

- Code: TypeScript strict, `@/*` import alias, ESLint `next/core-web-vitals` + `next/typescript`.
  Follow the style of the surrounding file; there is no Prettier config.
- New MDX components: only when Fumadocs has none; register them in `components/mdx.tsx`.
- Product names, descriptions and repository URLs: only in `lib/site.ts`. Logos: only in
  `lib/brand.ts` (`lib/site.ts` stays image-free; plain Node scripts import it). Favicons follow
  Next.js file conventions in `app/` (`favicon.ico`, `icon*.png`, `apple-icon.png`, `manifest.ts`).
- Docs pages: title ≤60 characters, description 120–155, both unique; purpose first; `## Next steps`
  last; H2/H3 only. Details in [docs/writing/documentation-structure.md](docs/writing/documentation-structure.md).

## Commands

| Command | Use |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Development server at http://localhost:3000 |
| `pnpm build` | Static export to `out/` (then `scripts/export-llms.mts`) |
| `pnpm preview` | Serve `out/` locally |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | `next typegen` + `tsc --noEmit` |
| `pnpm validate:links` | Internal links and `#fragments` in `content/docs` |
| `pnpm validate:content` | Page conventions (frontmatter budgets, uniqueness, hubs, meta.json, headings) |
| `pnpm check` | All of the above and the build |

`NEXT_PUBLIC_SITE_URL` sets the public site URL (default `http://localhost:3000`); it is read at
build time. Its path is the base path (`basePath` in `lib/site.ts` and `next.config.mjs`): Next.js
prefixes links and assets, but plain URLs (manifest, robots, search index, llms files) must use
`basePath` from `lib/site.ts`.

Deployment: static export (`output: 'export'` in `next.config.mjs`) published to GitHub Pages at
`https://amaru-oss.github.io/amaru-oss` by `.github/workflows/deploy.yml` on push to `main`. No server: no
rewrites, no request-time route handlers or image optimization; route handlers and metadata routes
export `dynamic = 'force-static'`.

**Done means `pnpm check` passes.** Report failures as they are; never claim a check that did not
run.

## Documentation skills

Use the skill that matches the task; each is a step-by-step procedure in `.agents/skills/<name>/SKILL.md`:

| Skill | Use for |
| --- | --- |
| `create-doc-page` | A new page |
| `update-doc-page` | Fixing or extending an existing page |
| `document-feature` | Documenting a product feature from its code |
| `review-documentation` | Auditing pages; reports findings, edits only on request |
| `validate-documentation` | The last step of every docs change |
| `documentation-release` | Updating the docs for a product release |

## Do not

- Edit, commit, build or run anything in `../amaru` or `../amaru-light`.
- Make the build, scripts or runtime read the product repositories, or add Git submodules, sync
  jobs or GitHub API calls.
- Invent commands, flags, configuration keys, defaults, environment variables, platforms or
  guarantees.
- Publish anything from `docs/` or move maintainer notes into `content/docs/`.
- Add runtime dependencies or a custom theme without an explicit request.
- Rename a published docs URL without a redirect.
- Edit the managed Next.js blocks below; `next dev` and `next build` rewrite them.
- Push, tag or deploy unless asked.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
