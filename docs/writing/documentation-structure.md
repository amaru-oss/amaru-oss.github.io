# Documentation structure

How the documentation is organized and what every page must contain. `pnpm validate:content`
(`scripts/validate-content.mts`) enforces the rules marked **[checked]**.

## Ownership

- The website owns the published pages: every page is an MDX file under `content/docs/`.
- The product repositories own the technical facts; see
  [technical-accuracy.md](technical-accuracy.md).
- **One fact, one owner page.** A command, key, default or state is described on one page; other
  pages summarize it in a sentence and link there. The owner table is in
  [`docs/sources-and-handoffs.md`](../sources-and-handoffs.md#owner-pages).

## Layout

A file's path is its URL: `content/docs/amaru-light/use/claim-issues.mdx` is
`/docs/amaru-light/use/claim-issues`, and `index.mdx` is its folder's page.

```text
content/docs/
  index.mdx                docs home: who should read what
  overview/                tab: what Amaru is, project comparison, writing summary
  amaru-light/             tab (root: true)
    get-started/ use/ operate/ reference/ contributing/
  amaru/                   tab (root: true)
    get-started/ architecture/ contributing/
```

| Section | Holds | Page types |
| --- | --- | --- |
| `get-started` | First install, first run, core concepts, status | tutorial, concept |
| `use` | Day-to-day tasks | guide |
| `operate` | Running it reliably: access, deployment, safety, troubleshooting | guide, troubleshooting |
| `architecture` (Amaru) | How the system is built | concept |
| `reference` | Exact commands, keys, files, variables, terms | reference |
| `contributing` | Changing the product's code | guide, concept |

- At most two levels inside a product: `<product>/<section>/<page>.mdx`.
- Put a page in the section that matches the reader's task, not the code's module.
- Add a section only when no existing one fits at least three pages.

## Hubs and navigation

- Every folder has an `index.mdx` **hub**. It links every page and sub-section of its folder, in
  reading order, each with a short reason. **[checked]**
- Every folder has a `meta.json`. Its `pages` list sets the sidebar order and must list every page
  and folder; `index` may be left out, because it is the folder's own page. **[checked]**

```json
{ "title": "Use", "pages": ["claim-issues", "steer-tickets", "handle-reviews", "jira-tickets"] }
```

A product folder's `meta.json` also has `"root": true`, an `icon` (a
[Lucide](https://lucide.dev/icons) name) and a `description`; that makes it a tab. Other entries:
`"---Label---"` adds a separator, `"...folder"` inlines a folder, `"..."` adds the remaining pages
alphabetically. Prefer explicit lists.

## Page types

Choose one type per page. Templates are in [templates/](templates/); they are guidance, not
boilerplate: drop sections that do not apply.

| Type | Answers | Template |
| --- | --- | --- |
| Concept | What is it, why, how does it work, how does it relate? | [concept.md](templates/concept.md) |
| Tutorial | Take me from nothing to a working result | [guide.md](templates/guide.md), learning-ordered |
| Guide (how-to) | How do I accomplish this task? | [guide.md](templates/guide.md) |
| Reference | What exactly are the commands, keys, fields, defaults? | [reference.md](templates/reference.md) |
| Troubleshooting | Why does this fail, and how do I fix it? | [troubleshooting.md](templates/troubleshooting.md) |
| Hub | What is in this section? | none: a purpose line and a linked list |

## Page skeleton

1. **Frontmatter**
   - `title`: at most 60 characters, unique, no product or brand suffix (the site adds
     "– Amaru Light documentation"). **[checked]**
   - `description`: 120 to 155 characters, unique, specific; it is the search snippet and the
     page subtitle. **[checked]**
2. **Purpose**: one to three sentences on what the page lets the reader do or know.
3. **`## Before you begin`**: prerequisites, on guides and tutorials.
4. **Body** in H2 and H3 sections. The title is the only H1; no H4 or deeper; no `## Overview`;
   no numbered headings; no hand-written table of contents. **[checked]**
5. **Sources**: product pages end the body with a line "Based on [file](https://github.com/…), …"
   linking the product files the page was written from.
6. **`## Next steps`**: the last H2 **[checked]**, with two to four links, each with a reason.
   Hubs have no Next steps.

## Slugs

Lowercase kebab-case, at most four words. Verb-object for guides (`claim-issues`), nouns for
reference and concepts (`daemon-file`, `how-it-works`). No version numbers. Slugs are public URLs:
choose them once; a renamed published page needs a redirect in `next.config.mjs`.
