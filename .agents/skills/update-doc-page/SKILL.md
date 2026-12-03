---
name: update-doc-page
description: Correct or extend an existing documentation page with the smallest coherent change, checked against product sources, keeping accurate material and structure. Use when a page is outdated, wrong, incomplete or unclear, or when a product change affects it.
---

# Update a documentation page

## Purpose

Bring one existing page back in line with its sources while keeping everything on it that is still
accurate. The result is a focused diff, not a rewrite.

## When to use

- A page is reported wrong, outdated, incomplete or confusing.
- A product change (found by **document-feature** or **documentation-release**) affects the page.
- A review (from **review-documentation**) asked for remediation on the page.

Do not use it to create a page (use **create-doc-page**) or for wording-only rewrites.

## Inputs

- The page, by URL (`/docs/amaru-light/use/claim-issues`) or file path.
- What is wrong or what changed, if known: a report, a diff range, a review finding.

## Procedure

1. **Locate the file.** A URL maps to `content/docs/<url after /docs>.mdx`, or `.../index.mdx` for
   a folder URL.
2. **Understand the page.** Read it in full. Note its type, reader, the question it answers, the
   facts it owns, and its "Based on" sources.
3. **Read the sources.** Open each "Based on" file and the code behind each technical claim, using
   the source map in
   [technical-accuracy.md](../../../docs/writing/technical-accuracy.md#where-the-sources-are). For
   Amaru, read `origin/main`.
4. **List the problems.** For each claim on the page decide: correct, outdated, incorrect,
   incomplete or unclear, with the source line that shows it. Also note missing prerequisites and
   broken examples.
5. **Plan the smallest coherent change.** Fix the listed problems only. Keep correct sentences,
   headings and order. Change the structure only if the problem is structural (for example a
   procedure in the wrong order). Do not reword correct text for style.
6. **Edit.** Update text, examples, commands and tables. Copy new values from the source. Keep
   placeholders, terms and link forms consistent with the rest of the page.
7. **Update metadata only if needed.** Change `title` or `description` only when the page's scope
   changed; keep them within budget and unique. Never change the slug of a published page without a
   redirect in `next.config.mjs`.
8. **Update sources.** Adjust the "Based on" line if you used different files.
9. **Check related pages.** Search for the same fact elsewhere: `rg -n "<key or command>" content/docs`.
   If the fact has an owner page, fix it there and make the others link to it. Update the section
   hub's one-line description if the page's scope changed.
10. **Record discrepancies.** Add a hand-off row to `docs/sources-and-handoffs.md` when a product
    document contradicted its code.
11. **Validate** with the **validate-documentation** skill.

## Repository inspection

- The page, its section `index.mdx` and `meta.json`.
- `docs/sources-and-handoffs.md`: the owner table (which page owns the fact) and known stale
  product docs.
- `git log -p -- <file>` in this repository, to see why the current text was written.

## Output

- The edited page and any related pages changed for consistency.
- A short report: each problem found, its source evidence, what changed, what was deliberately
  kept, and the validation results.

## Validation

Run **validate-documentation**. Confirm `git diff` contains only changes tied to the listed
problems.

## Constraints and failure conditions

- Do not rewrite a page to improve wording alone; do not make unrelated changes.
- Do not remove accurate content because it was not part of the request.
- Never invent facts; if a source is unclear, leave the existing text, flag it in the report, and
  record a hand-off.
- Do not edit the product repositories.

## References

- [technical-accuracy.md](../../../docs/writing/technical-accuracy.md)
- [writing-guidelines.md](../../../docs/writing/writing-guidelines.md)
- [documentation-structure.md](../../../docs/writing/documentation-structure.md)
- [mdx-conventions.md](../../../docs/writing/mdx-conventions.md)
