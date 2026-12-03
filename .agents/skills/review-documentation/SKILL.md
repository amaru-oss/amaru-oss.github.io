---
name: review-documentation
description: Review documentation pages for technical accuracy, completeness, clarity, structure, terminology, examples and links, and report prioritized findings with evidence. Use for audits and before releases; it does not edit pages unless remediation is requested.
---

# Review documentation

## Purpose

Find what is wrong with a set of pages and report it so someone can act: each finding located,
evidenced, classified and ranked. Reviewing does not change files.

## When to use

- Auditing a page, a section or a whole product's docs.
- Checking pages written by someone else before they merge.
- Before a release (**documentation-release** may call it).

## Inputs

- The scope: one or more URLs, files, a section (`content/docs/amaru-light/operate/`) or a product.
- Optional: focus areas, and whether remediation is requested.

## Procedure

1. **List the files in scope** (`ls content/docs/<path>`), with their URLs.
2. **Run the automated checks** and keep their output:
   `pnpm validate:content` and `pnpm validate:links`. Each failure in scope is a finding.
3. **Check accuracy, page by page.** For each technical claim (command, flag, key, default, state,
   variable, platform, limit), find it in the source using
   [technical-accuracy.md](../../../docs/writing/technical-accuracy.md#where-the-sources-are). Mark it
   verified, incorrect, outdated or unverifiable. Check that nothing planned is presented as
   implemented.
4. **Check completeness.** Missing prerequisites, missing steps, interface items present in the code
   but absent from the reference page, missing limits or failure modes.
5. **Check clarity.** Ambiguous instructions, undefined terms, steps that depend on unstated context.
6. **Check structure.** Page type mixing (a guide that turns into reference), wrong section, hub or
   `meta.json` out of order, headings that do not describe their content, against
   [documentation-structure.md](../../../docs/writing/documentation-structure.md).
7. **Check consistency and terminology.** Terms against the product's terminology page and
   [writing-guidelines.md](../../../docs/writing/writing-guidelines.md#terminology); the same fact
   stated differently on two pages (`rg -n "<fact>" content/docs`); product names.
8. **Check examples.** Language tags, valid syntax, values that match the source, placeholders
   consistent.
9. **Check navigation and links.** Next steps relevant and 2–4 links; cross-product links correct;
   "Based on" links point at the files actually used.
10. **Check redundancy.** Facts repeated instead of linked to their owner page.
11. **Classify and rank** every finding (below), then write the report.
12. **Remediate only if requested.** If the task asks for fixes, apply them with **update-doc-page**
    per page, then **validate-documentation**.

## Classification

| Severity | Meaning |
| --- | --- |
| Blocker | Incorrect technical information that makes a reader fail or act unsafely; build or link failure |
| Major | Missing information needed for the task; planned work shown as existing; outdated facts |
| Minor | Ambiguity, inconsistent terms, structural problems, weak navigation |
| Nit | Editorial improvements |

Categories: **incorrect**, **missing**, **ambiguous**, **structural**, **editorial**.

## Repository inspection

- The pages in scope, their hubs and `meta.json`.
- Product sources (read-only) and `docs/sources-and-handoffs.md`.

## Output

A findings table, sorted by severity:

| # | Severity | Category | Location | Finding | Evidence | Suggested fix |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Blocker | incorrect | `content/docs/…/x.mdx:42` | States default `60s` | `src/settings.rs:120` sets `30s` | Change to `30s` |

Then: the automated check results, claims that could not be verified, and the files reviewed.

## Validation

Every finding has a location and evidence (a source line, a command output or a quoted rule). A
claim of "incorrect" cites the source that contradicts it.

## Constraints and failure conditions

- Do not edit files unless remediation is requested.
- Do not report taste as a defect; editorial findings are nits.
- Do not mark a claim incorrect without a source; mark it unverifiable instead.

## References

- [technical-accuracy.md](../../../docs/writing/technical-accuracy.md)
- [documentation-structure.md](../../../docs/writing/documentation-structure.md)
- [writing-guidelines.md](../../../docs/writing/writing-guidelines.md)
- [mdx-conventions.md](../../../docs/writing/mdx-conventions.md)
