# CLAUDE.md

Repository instructions (authoritative, loaded via import):

@AGENTS.md

## Claude Code specifics

This file only adds Claude Code-specific operation. If anything here conflicts with `AGENTS.md`,
`AGENTS.md` wins; fix this file.

- **Skills.** Project skills load from `.claude/skills/`, which are symlinks to the canonical
  `.agents/skills/`. Edit skills only under `.agents/skills/`. Invoke one with `/<name>` (for
  example `/create-doc-page Amaru Light: environment variables`), or let Claude choose it from its
  description. Map documentation tasks to skills:
  - a new page → `create-doc-page`
  - a fix or extension of an existing page → `update-doc-page`
  - a product feature, command or setting to document → `document-feature`
  - an audit or a review request → `review-documentation` (findings only, unless fixes are asked for)
  - a product release → `documentation-release`
  - the last step of every documentation change → `validate-documentation`
- **Documentation tasks.** Read the relevant file in `docs/writing/` before writing. Gather facts from
  the product code first (`technical-accuracy.md` has the source map); leave out what you cannot
  verify and say so in your reply.
- **Product repositories.** Read `../amaru` and `../amaru-light` with Read, Grep and read-only Git
  (`git -C ../amaru show origin/main:<path>`, since its checkout may be on a feature branch). Never
  write, commit, build or check out branches there.
- **Library documentation.** For Next.js and Fumadocs APIs, check the installed version's
  documentation (`node_modules/next/dist/docs/`, Fumadocs docs for the version in `package.json`)
  rather than relying on memory.
- **Git.** Commit only when asked, with Conventional Commit messages; never push, tag or deploy
  unless asked.
- **Boundaries.** All changes stay inside this repository.
