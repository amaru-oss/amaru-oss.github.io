# Contributing to the documentation

The rules for writing pages are in [docs/writing/](docs/writing/): structure, writing guidelines,
MDX conventions, technical accuracy and page templates. This file summarizes them and lists the
mechanics. Step-by-step workflows (create, update, review, validate, release) are skills in
[.agents/skills/](.agents/skills/), usable by people and agents alike.

## In short

- **This repository owns the published pages**; the product repositories
  ([amaru-light](https://github.com/amaru-oss/amaru-light), [amaru](https://github.com/amaru-oss/amaru))
  own the technical facts. Document only what their `main` branch implements; planned work appears
  only on status and roadmap pages. When a page and its repository disagree, fix the page.
- **No synchronization.** Facts are copied into MDX by hand; the build never reads the product
  repositories.
- **Structure:** each product is a tab with reader-task sections (`get-started`, `use`, `operate`,
  `reference`, `contributing` for Amaru Light; `get-started`, `architecture`, `contributing` for
  Amaru). Each section has an `index.mdx` hub that links every page; its `meta.json` sets the order.
- **Each page:** `title` at most 60 characters, `description` 120–155 characters, both unique; a
  short purpose; "Before you begin" for how-tos; a "Based on" line with the source files; and
  `## Next steps` last.
- **One fact, one owner page.** Others link to it.

## Adding a page

1. Create `content/docs/<product>/<section>/<slug>.mdx` with `title` and `description` frontmatter.
   A file's path is its URL.
2. Add the slug to the section's `meta.json` `pages`, and link it from the section's `index.mdx`.
3. Run the checks below.

## Components and MDX

The components available in every page are listed in
[docs/writing/mdx-conventions.md](docs/writing/mdx-conventions.md) and registered in
`components/mdx.tsx`. In MDX, put placeholders such as `<ticket>` in backticks and write links as
`[text](url)`.

Product names, descriptions and repository URLs live in `lib/site.ts`.

## Before opening a pull request

```sh
pnpm check   # lint, typecheck, validate:links, validate:content, build
```

Record any inaccuracy you find in a product repository's own docs in
[docs/sources-and-handoffs.md](docs/sources-and-handoffs.md); fix the product
repository through its own pull request, not here.
