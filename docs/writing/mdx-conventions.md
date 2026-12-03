# MDX conventions

Pages are MDX compiled by Fumadocs MDX (macro API, `lib/source.ts`) and rendered with the default
Fumadocs UI. Use the components below; do not build a custom component for something Fumadocs
already provides.

## Frontmatter

```mdx
---
title: Claim issues
description: Choose which issues Amaru Light works on through autonomous intake, a milestone drain or a manual claim, plus analysis mode and per-ticket agents.
---
```

`title` and `description` are required; the build fails without a description
(`lib/source.ts` schema). Optional: `icon` (a Lucide icon name) and `full: true` (full width, no
table of contents). Length and uniqueness rules are in
[documentation-structure.md](documentation-structure.md#page-skeleton).

## Components

Available in every page without an import; they are registered in `components/mdx.tsx`.

| Component | Use for | Example in the docs |
| --- | --- | --- |
| `<Callout type="warn" title="...">` | A warning or note the reader must not miss. Types: `info` (default), `warn`, `error`, `success`, `idea`. | `amaru-light/index.mdx` (Safety) |
| `<Cards>` with `<Card title href>` | A few link cards on a landing or index page | `content/docs/index.mdx` |
| `<Steps>` with `<Step>` | A numbered procedure whose steps hold code or several paragraphs | `amaru-light/get-started/quickstart.mdx` |
| `<Tabs items={['A', 'B']}>` with `<Tab value="A">` | The same task done two ways, such as Podman and Docker | — |
| `<Files>`, `<Folder name defaultOpen>`, `<File name>` | A directory tree | `amaru/architecture/building-blocks.mdx` |
| `<Accordions>` with `<Accordion title>` | Optional detail most readers skip | — |
| Markdown image `![alt](/images/x.png)` | Screenshots and diagrams; rendered with zoom. Put files in `public/`. | — |
| Markdown tables | Parallel facts: keys, states, commands | most reference pages |

Use callouts sparingly: one or two per page. A plain short list of steps does not need `<Steps>`.

## Code blocks

- Always give a language: `sh`, `yaml`, `json`, `text`, `rust`, `go`, `ts`.
- Add `title="file-name"` when the block is the content of a file.
- Shiki highlights the code at build time. Use a common language name; check the rendered page if you use an unusual one.
- Do not put prompts (`$ `) in shell blocks, so the copy button gives a runnable command.

## Links

| Target | Form |
| --- | --- |
| Another docs page | Its URL: `[CLI](/docs/amaru-light/reference/cli)`. A relative file path such as `[CLI](./cli.mdx)` also works (`createRelativeLink`). |
| A section of a page | `/docs/amaru-light/reference/project-file#intake`. Link only to H2 and H3 headings; their IDs are the heading text in lowercase kebab-case. |
| Outside the site | The full URL: `[docs/jira.md](https://github.com/amaru-oss/amaru-light/blob/main/docs/jira.md)` |

`pnpm validate:links` fails on a link to a missing page or heading.

## MDX pitfalls

- `<` and `{` outside code start JSX. Put placeholders in backticks: `` `<ticket>` ``, never bare
  `<ticket>`.
- `<https://example.com>` autolinks are not supported; write `[text](https://example.com)`.
- Indent content inside `<Step>` and other components consistently; a blank line is needed between
  a component tag and Markdown content.
- HTML comments (`<!-- -->`) are not valid MDX; use `{/* comment */}`.
- Inside a Markdown table, escape `|` in code as `\|`.
