---
name: validate-documentation
description: Validate documentation after any change by running the site's content, link, lint, type and build checks plus manual MDX checks, and report exact results. Use as the last step of every documentation change.
---

# Validate documentation

## Purpose

Prove that changed documentation compiles, follows the conventions and links correctly, and report
exactly what was checked. A check that was not run is reported as not run.

## When to use

- As the final step of **create-doc-page**, **update-doc-page**, **document-feature** and
  **documentation-release**.
- Before committing any change under `content/docs/`, `components/mdx.tsx`, `lib/source.ts` or
  `next.config.mjs`.

## Inputs

- The changed files: `git status --short` and `git diff --name-only` if not given.

## Procedure

1. **List the changed pages** and their URLs.
2. **Run the automated checks**, in this order, from the repository root. Stop at the first failure,
   fix it, and rerun from that step.

   | Command | Checks |
   | --- | --- |
   | `pnpm validate:content` | Title ≤60 and description 120–155 characters, both unique (rendered titles too); every page linked from its hub and listed in `meta.json`; `## Next steps` last; no H1, H4+ or `## Overview` |
   | `pnpm validate:links` | Every internal link and `#fragment` resolves to a page and heading |
   | `pnpm lint` | ESLint on the TypeScript code |
   | `pnpm typecheck` | Route types and `tsc --noEmit` |
   | `pnpm build` | MDX compilation, frontmatter schema (`description` required), static generation of every page, `llms.txt` and Open Graph routes |

   `pnpm check` runs all five (`lint`, `typecheck`, `validate:links`, `validate:content`, `build`);
   use it when the change is ready.
3. **Check what the scripts do not**, on each changed page:
   - every code fence has a language; file contents have `title="..."`;
   - images referenced exist under `public/`, with alt text;
   - links to the other product's pages are intended and correct;
   - no `<https://…>` autolinks, no bare `<placeholder>` outside backticks, no HTML comments;
   - `## Next steps` has two to four links, each with a reason;
   - product pages have a "Based on" line linking the source files;
   - the page is in the right section and the hub's line describes it.
4. **Optional rendered check** when layout or components changed: `pnpm build && pnpm start`, open the
   changed URLs, and check the sidebar entry, breadcrumb, table of contents and the page's `.md`
   version (`/docs/<path>.md`).
5. **Report.**

## Repository inspection

- `package.json` scripts; `scripts/validate-content.mts`; `scripts/validate-links.mts`.
- `lib/source.ts` for the frontmatter schema.

## Output

A report listing each command with its result (passed, failed with the error, or not run and why),
the manual checks done, and the fixes made.

## Validation

The report must match what ran. Quote failures exactly.

## Constraints and failure conditions

- Never report a check as passed if it was not executed in this task, or if it failed.
- Do not silence a check (editing the validators, deleting a page from `meta.json`, loosening a
  rule) to make it pass; fix the content. Change a validator only when the task is about the
  validator.
- If a failure cannot be fixed, report it with its full message and stop.

## References

- [documentation-structure.md](../../../docs/writing/documentation-structure.md): the rules behind `validate:content`.
- [mdx-conventions.md](../../../docs/writing/mdx-conventions.md): MDX pitfalls and link forms.
