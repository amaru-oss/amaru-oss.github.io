---
name: document-feature
description: Document a feature of Amaru Light or Amaru from its implementation, tests and configuration, separating implemented from planned, and create or update the pages it affects. Use when a feature, command, setting or behaviour needs documentation.
---

# Document a product feature

## Purpose

Turn what a product actually implements into documentation: the right pages created or updated,
with every interface, default and limit traced to the code.

## When to use

- A feature, command, configuration key, environment variable or behaviour of Amaru Light or Amaru
  is missing from the docs or documented incompletely.
- A user asks how a feature works and the answer belongs on the site.

## Inputs

- The feature: a name, a command, a key, a pull request, a commit or a file.
- Optional: the product, if it is not obvious.

## Procedure

1. **Identify the owning product.** Amaru Light (Rust, repository `../amaru-light`) or Amaru (Go and
   TypeScript, `../amaru`). Both have a binary named `amaru`; decide from the code, not the
   command name. If the feature belongs to neither, stop and report.
2. **Find the implementation.** Use the source map in
   [technical-accuracy.md](../../../docs/writing/technical-accuracy.md#where-the-sources-are), then
   search: `rg -n "<name>" ../amaru-light/src` or
   `git -C ../amaru grep -n "<name>" origin/main -- services packages`. Read the code path from
   entry point (CLI command, config key, API route) to effect.
3. **Read the tests and examples.** They show intended behaviour, defaults and edge cases
   (`../amaru-light/tests/`, `src/**/tests.rs`, `examples/`; Amaru `*_test.go`, `packages/*/fixtures`).
4. **Map integration points.** Note which other components, external tools (Git, `gh`, agent CLIs,
   PostgreSQL) and settings the feature depends on or changes.
5. **List the public interface.** Commands and flags, configuration keys with defaults and allowed
   values, environment variables, files read or written, states and events, API routes. Record the
   file and line for each.
6. **Classify status.** Implemented on `main`, partial (state the limit), or planned. Feature-branch
   work, open issues and ADRs without code are planned. Only the Amaru status and roadmap page may
   mention planned work.
7. **Identify prerequisites and limits.** Required tools, access, versions stated by the source,
   platforms the code supports, failure modes and their messages.
8. **Choose the pages.** Search the docs for each interface item: `rg -n "<item>" content/docs`.
   Using the owner table in `docs/sources-and-handoffs.md`, decide for each fact which page owns it:
   - reference facts (keys, flags, variables) → the matching `reference/` page;
   - the task the feature enables → a guide in `use/` or `operate/`;
   - how it works → a concept page (`get-started/how-it-works` or `architecture/`);
   - known failures → the troubleshooting page.
9. **Write.** For each existing page run **update-doc-page**; for each missing page run
   **create-doc-page**. Link the guide to the reference entries instead of repeating them.
10. **Verify accuracy.** Re-read every command, key, default and message on the changed pages
    against the recorded source lines. Where practical, confirm a command's syntax from its
    argument parser (`src/bin/amaru.rs`) or `--help` output described in the source; do not run
    the product.
11. **Record.** Add owner-table rows and any hand-offs (product docs that contradict the code) to
    `docs/sources-and-handoffs.md`.

## Repository inspection

- Product code, tests and examples (read-only), per the source map.
- `content/docs/<product>/`: the existing pages and terminology.
- `docs/sources-and-handoffs.md`: owner table, snapshot commits, known stale product docs.

## Output

- Created and updated pages, plus `meta.json`, hub and `docs/sources-and-handoffs.md` edits.
- A report: the product, the feature's status (implemented, partial, planned), the interface items
  with their source lines, the pages created or changed, anything left undocumented and why, and
  validation results.

## Validation

Run **validate-documentation** once after all page changes.

## Constraints and failure conditions

- Never document an issue, proposal, ADR or roadmap item as an existing capability.
- Never infer a default, platform or guarantee the code does not state.
- Do not build, run or modify the product repositories; read them only.
- If the implementation cannot be found, stop and report instead of writing from descriptions.

## References

- [technical-accuracy.md](../../../docs/writing/technical-accuracy.md)
- [documentation-structure.md](../../../docs/writing/documentation-structure.md)
- Skills: **create-doc-page**, **update-doc-page**, **validate-documentation**.
