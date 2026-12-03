# Contributing to the documentation

## Content ownership

- **This repository owns the published pages.** Every documentation page is an MDX file under
  `content/docs/`.
- **The product repositories are the source of truth for technical facts.** Commands,
  configuration keys, defaults and status come from
  [amaru-light](https://github.com/amaru-oss/amaru-light) and
  [amaru](https://github.com/amaru-oss/amaru). Do not document anything those repositories do not
  support. When a page and the product repository disagree, the repository wins; fix the page.
- End product pages with a `Source:` line that links to the files the page is based on.

There is no automatic synchronization. Each product has its own folder, so publishing from the
product repositories later only has to write into `content/docs/<product>/`.

## Layout

```text
content/docs/
  index.mdx          /docs
  meta.json          order of the top-level areas
  overview/          tab "Overview"     → /docs/overview/...
  amaru-light/       tab "Amaru Light"  → /docs/amaru-light/...
  amaru/             tab "Amaru"        → /docs/amaru/...
```

A file's path is its URL: `content/docs/amaru-light/guides/jira.mdx` is
`/docs/amaru-light/guides/jira`, and `index.mdx` is the folder's own page.

Each top-level folder has `"root": true` in its `meta.json`. That makes it a tab in the sidebar
with its own navigation tree.

## Adding a page

1. Create an `.mdx` file in the right folder.
2. Add frontmatter. `title` and `description` are **required**; the build fails without a
   description. Descriptions become the page's meta description, so make each one specific.

   ```mdx
   ---
   title: Jira tickets
   description: Use Amaru Light with Jira issues while the code and pull requests stay on GitHub.
   ---
   ```

   Optional: `icon` (a [Lucide](https://lucide.dev/icons) icon name) and `full: true` (full-width
   page without a table of contents).
3. If the folder's `meta.json` has a `pages` list, add the file name (without extension). Folders
   without a `meta.json` list their pages alphabetically.
4. Run `pnpm validate:links` and `pnpm build`.

Start headings at `##`; the page title is the `h1`.

## `meta.json`

```json
{
  "title": "Amaru Light",
  "description": "Shown under the tab name",
  "icon": "Feather",
  "root": true,
  "pages": ["index", "getting-started", "---Guides---", "...guides", "troubleshooting"]
}
```

| Entry | Meaning |
| --- | --- |
| `"name"` | A page (`name.mdx`) or folder (`name/`) |
| `"---Label---"` | A separator with a label |
| `"...folder"` | Insert the folder's items in place, without a folder level |
| `"..."` | All remaining pages, alphabetically |
| `"!name"` | Exclude a page from `...` |

Reference: [Fumadocs page conventions](https://fumadocs.dev/docs/page-conventions).

## Links

- Link to other pages by URL (`/docs/amaru-light/web-ui`) or by relative file path
  (`./web-ui.mdx`); both are resolved and checked.
- `pnpm validate:links` fails on links to pages or `#anchors` that do not exist.

## MDX components

Available in every page without an import (see `components/mdx.tsx`):

| Component | Use |
| --- | --- |
| `<Callout type="warn" title="...">` | Notes and warnings (`type`: `info`, `warn` or `error`) |
| `<Cards>` / `<Card title href>` | Link cards |
| `<Tabs items={[...]}>` / `<Tab value>` | Tabbed content |
| `<Steps>` / `<Step>` | Numbered procedures |
| `<Files>` / `<Folder name>` / `<File name>` | File trees |
| `<Accordions>` / `<Accordion title>` | Collapsible sections |
| Code blocks | Syntax highlighting; ` ```yaml title="amaru.yaml" ` adds a file name |
| Images | `![alt](/path.png)` with zoom; put files in `public/` |
| Tables | GitHub-flavored Markdown tables |

To add a component, import it in `components/mdx.tsx` and add it to the returned object. Prefer
the [Fumadocs UI components](https://fumadocs.dev/docs/ui/components) before writing a new one.

MDX caveats: `<` and `{` outside code are parsed as JSX. Wrap placeholders such as `<ticket>` in
backticks, and write links as `[text](url)`, since `<https://...>` autolinks are not supported.

## Product names and URLs

Product names, descriptions and repository URLs live in `lib/site.ts`. The header, the landing
page and page metadata read them from there, so change names in one place.

## Before opening a pull request

```sh
pnpm check   # lint, typecheck, validate:links, build
```
