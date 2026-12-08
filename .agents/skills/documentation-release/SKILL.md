---
name: documentation-release
description: Update the documentation for a release of Amaru Light or Amaru by diffing the product between two versions, finding affected pages, and documenting added, changed, deprecated and removed behaviour. Use when a product version is tagged or about to be.
---

# Prepare documentation for a product release

## Purpose

Make the site describe a new product version: every user-visible change between the documented
commit and the release reflected on the right pages, breaking changes and migration explained, and
the version information updated.

## When to use

- A product version is being released or was just tagged.
- The docs need to move from the documented snapshot commit to a newer commit of `main`.

## Inputs

- The product (Amaru Light or Amaru).
- The target: a tag, version or commit. The starting point is the snapshot commit in
  `docs/sources-and-handoffs.md` unless another is given.

## Procedure

1. **Fix the range.** Read the snapshot commit from `docs/sources-and-handoffs.md` (Snapshots). Fetch
   nothing that changes the product repository's checkout; use the refs as they are:
   `git -C ../<repo> log --oneline <from>..<to>`. If the target ref does not exist locally, stop
   and ask.
2. **Read the release information.** Release notes, `CHANGELOG`, the tag message or the version in
   `Cargo.toml` (Amaru Light), if they exist. Do not write release notes that the product does not
   have.
3. **Find user-visible changes.**
   `git -C ../<repo> diff --stat <from>..<to>`, then read the diffs of user-facing areas from the
   source map in
   [technical-accuracy.md](../../../docs/writing/technical-accuracy.md#where-the-sources-are): CLI,
   settings, states, files, API, install and packaging, examples, product docs.
4. **Classify each change**: added, changed, deprecated, removed, with its commit and file. Mark
   changes that break existing configurations or commands.
5. **Map changes to pages.** Use the owner table in `docs/sources-and-handoffs.md` and
   `rg -n "<key or command>" content/docs`. List every affected page, and any new page a new
   feature needs.
6. **Update installation and configuration pages first** (`get-started/install`, `reference/`
   pages, `build-from-source`), then guides, concepts and troubleshooting. Run **update-doc-page**
   for each page; run **document-feature** for each added feature that needs new pages.
7. **Update examples and references** so every command, key and default matches `<to>`.
8. **Document breaking changes.** For each, state what changed, who is affected, and the exact
   migration steps, on the owning page. If a release has several, add a migration page in the
   product's `get-started` or `operate` section with **create-doc-page**.
9. **Update version information:**
   - the "Which version am I reading?" table on `content/docs/<product>/index.mdx` (commit, date,
     version);
   - the Snapshots table in `docs/sources-and-handoffs.md`;
   - status pages (`/docs/amaru/get-started/status-and-roadmap`, `/docs/overview` status column)
     only if the product's own status sources changed.
10. **Add the release to the changelog** (Amaru Light: `content/docs/amaru-light/changelog.mdx`).
    Add an H2 `## <version> (<YYYY-MM-DD>)` above the previous release, with a line linking the
    GitHub release, the archives, the image tag and the install page. Under it, use the H3 groups the
    previous release uses (Highlights, Features, Improvements, Bug fixes, Security, Documentation,
    Operations, Upgrade notes), leaving out empty ones. Write each entry for the person who runs the
    product, from the release notes checked against the code; do not paste the commit list. Breaking
    changes go first under Upgrade notes, with a link to the page that explains the migration. Keep
    `## Next steps` last. Retake the screenshots of any screen the release changed.
11. **Re-check hand-offs.** Remove rows in `docs/sources-and-handoffs.md` that the release fixed;
    add new ones.
12. **Validate** with **validate-documentation**; optionally run **review-documentation** on the
    changed pages.

## Repository inspection

- Product repository history and diffs, read-only.
- `docs/sources-and-handoffs.md`: snapshots, owner table, hand-offs.
- `content/docs/<product>/`: index, install, reference pages.

## Output

- Updated pages and version tables.
- A report: the range, the classified change list with commits, pages changed or created, breaking
  changes and their migration notes, changes deliberately not documented and why, and validation
  results.

## Validation

Run **validate-documentation**. Confirm the version tables name the same commit everywhere.

## Constraints and failure conditions

- Do not invent release notes, changes or version numbers; document only what the diff shows.
- Do not create tags, releases, branches or commits in the product repositories, and do not publish
  or deploy the website. Commit in this repository only when asked.
- Do not document changes that are not on the release ref.
- If the range is unclear, stop and ask.

## References

- [technical-accuracy.md](../../../docs/writing/technical-accuracy.md)
- [documentation-structure.md](../../../docs/writing/documentation-structure.md)
- Skills: **update-doc-page**, **create-doc-page**, **document-feature**, **review-documentation**, **validate-documentation**.
