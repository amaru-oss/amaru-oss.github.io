---
name: create-doc-page
description: Create a new MDX documentation page for Amaru Light, Amaru or the overview, from authoritative product sources, and wire it into the section's meta.json and hub. Use when a topic has no page yet; for an existing page use update-doc-page.
---

# Create a documentation page

## Purpose

Add one new page under `content/docs/` that is accurate, follows the site's conventions, does not
duplicate an existing page, and is reachable from the sidebar and its section hub.

## When to use

- A requested topic has no page: a new guide, reference, concept or troubleshooting page.
- **document-feature** decided that a feature needs a new page.

Do not use it when a page on the topic exists (use **update-doc-page**), or to restructure several
pages.

## Inputs

- The topic, and the product: Amaru Light, Amaru, or the cross-product overview.
- Optional: the intended reader, the page type, or the sources to use.

If the product cannot be determined from the request, ask before writing.

## Procedure

1. **Define the topic.** Write down, for yourself, the one question the page answers and who asks
   it. If it is two questions, it is two pages.
2. **Place it.** Pick the product folder and section from the layout table in
   [documentation-structure.md](../../../docs/writing/documentation-structure.md#layout).
3. **Check for overlap.** Search existing pages for the topic and its key terms:
   `rg -n -i "<term>" content/docs`. Read the section's `index.mdx` and the closest pages. If a
   page already owns the topic, stop and use **update-doc-page**. If another page owns some of the
   facts you need, link to it instead of repeating them.
4. **Gather sources.** Find the authoritative files with the source map in
   [technical-accuracy.md](../../../docs/writing/technical-accuracy.md#where-the-sources-are).
   Read the code that implements the behaviour, its tests, and the shipped examples, then the
   product's docs. Note every command, key, default, state and limit with the file it came from.
5. **Separate implemented from planned.** Only what is on the product's `main` branch goes on the
   page. Planned work belongs only on the Amaru status and roadmap page.
6. **Fix the reader's starting point.** List the prerequisites (tools, access, earlier pages); they
   become `## Before you begin` on guides and tutorials.
7. **Choose the type** (concept, tutorial, guide, reference, troubleshooting) from
   [documentation-structure.md](../../../docs/writing/documentation-structure.md#page-types) and
   start from its template in `docs/writing/templates/`. Drop template sections that do not apply.
8. **Write the page** at `content/docs/<product>/<section>/<slug>.mdx`, following
   [writing-guidelines.md](../../../docs/writing/writing-guidelines.md) and
   [mdx-conventions.md](../../../docs/writing/mdx-conventions.md):
   - purpose in one to three sentences, no preamble;
   - task-ordered sections; examples only where they help, copied from the source;
   - product terms from the product's terminology page;
   - a "Based on" line linking the source files on GitHub, before `## Next steps`;
   - `## Next steps` last, with two to four links and a reason for each.
9. **Write the frontmatter.** `title` at most 60 characters with no product suffix; `description`
   120–155 characters, specific, unique. Count them.
10. **Add it to navigation.**
    - Add the slug to `pages` in the section's `meta.json`, at its reading position.
    - Add a link with a one-line reason to the section's `index.mdx` hub, in the same order.
    - If the page is the new owner of a fact, link to it from the pages that mention the fact, and
      add a row to the owner table in `docs/sources-and-handoffs.md`.
11. **Record discrepancies.** If a product document disagreed with its code, follow the code and
    add a hand-off row to `docs/sources-and-handoffs.md`.
12. **Validate** with the **validate-documentation** skill.

## Repository inspection

- `content/docs/<product>/meta.json` and `<section>/meta.json`: sections and order.
- `content/docs/<product>/<section>/index.mdx`: the hub to extend.
- `content/docs/<product>/reference/terminology.mdx` or `get-started/terminology.mdx`: terms.
- `components/mdx.tsx`: the components you may use.
- `docs/sources-and-handoffs.md`: snapshot commits, owner table, known stale product docs.

## Output

- The new `.mdx` file, and the edited `meta.json` and hub `index.mdx` (and any owner-table or
  linking-page edits).
- A short report: the page's path and URL, its type, the source files used, anything left out
  because it could not be verified, and the validation results.

## Validation

Run **validate-documentation**. At minimum `pnpm validate:content`, `pnpm validate:links` and
`pnpm build` must pass. Re-read every command and key on the page against its source file.

## Constraints and failure conditions

- Never invent a command, flag, key, default, variable, platform or guarantee. If a needed fact
  cannot be verified, leave it out and say so in the report.
- Never document a roadmap item, open issue or feature-branch change as existing.
- Do not edit the product repositories; do not make the build read them.
- Do not create a page that repeats an existing owner page.
- Stop and report if validation fails and you cannot fix it.

## References

- [documentation-structure.md](../../../docs/writing/documentation-structure.md): sections, types, skeleton, budgets.
- [writing-guidelines.md](../../../docs/writing/writing-guidelines.md): language, terms, tone, examples.
- [mdx-conventions.md](../../../docs/writing/mdx-conventions.md): components, links, pitfalls.
- [technical-accuracy.md](../../../docs/writing/technical-accuracy.md): evidence and source map.
- [templates/](../../../docs/writing/templates/): page skeletons.
