# Sources, snapshots and accuracy hand-offs

Maintainer notes, **not published**: the site renders `content/docs/` only, never `docs/`. This file records
where the published facts come from and what the product repositories' own docs get wrong.

## Snapshots

| Product | Branch | Commit | Date |
| --- | --- | --- | --- |
| amaru-light | tag `0.1.0` (release) | `4478972` | 2026-12-08 |
| amaru | `origin/main` | `116da53` | 2026-12-01 |

Amaru Light is documented at its latest release tag, not `main`; work merged after the tag waits for
the next release. Read a tag with `git -C ../amaru-light show <tag>:<path>`, and check that the
local tag points at the same commit as `git ls-remote origin refs/tags/<tag>`: a local tag left from a
dry run can differ. Work on feature branches (for example amaru's Providers and ADR-0077 onwards) is
**not** documented. When updating, diff the product repository from these commits, update the affected
pages and the "Which version am I reading?" table on each product's index page.

The website build does not read either repository. Every fact is copied into MDX.

"Based on" links point at files on amaru-light `main`, never at a commit. amaru-light no longer
keeps user documentation (it lives here now), so pages cite the code, `examples/`, `Containerfile`,
`Makefile` or the contributor docs that remain on `main`. Before linking a product file, check that
it exists on `main`.

## Precedence

When sources disagree: code and tests, then current architecture docs and the playbook, then
roadmaps (only as *planned*).

The docs playbook (orpiske's "Documentation Restructure Playbook" Gist) is process-only. It governs
structure and conventions, never product facts, so it has no conflict with either product.

## Playbook decisions applied

- Reader-task sections per product, at most two levels, each with an `index.mdx` hub.
- `meta.json` per folder is the navigation manifest (the playbook's `nav.json`).
- Titles at most 60 characters, descriptions 120–155 characters, both unique. The browser title
  adds "– <Product> documentation" (`getDocsPageTitle` in `lib/site.ts`).
- Page skeleton: purpose, "Before you begin" for how-tos, body, "Based on" sources, `## Next steps`.
- One fact, one owner page; terminology pages per product; retired terms listed.
- `llms.txt`, `llms-full.txt` and per-page `.md` routes; self-canonical URLs.
- Guardrails: `pnpm validate:content` and `pnpm validate:links`, both in `pnpm check`.
- Accuracy problems in the product repositories are handed off (below), not fixed here.
- No redirects: none of the old URLs was ever deployed.

## Owner pages

| Fact | Website page | Source |
| --- | --- | --- |
| Amaru Light requirements and install | `amaru-light/get-started/install` | `packaging/install.sh`, `packaging/launch.sh`, `packaging/INSTALL.md`, release assets (install verified from the archive) |
| Project setup tutorial | `amaru-light/get-started/set-up-project` | `examples/*.yaml`, `src/settings.rs`, `docs/coding-bot.md` |
| Agent setup and drivers | `amaru-light/get-started/configure-agents`, `reference/agents` | `src/agent/`, `src/settings.rs`, `src/install.rs`, `src/login.rs`, `src/setup.rs` |
| First ticket, review and publish | `amaru-light/get-started/run-first-ticket`, `review-and-publish` | `src/lifecycle/`, `src/forge/github.rs`, `prompts/` |
| Web interface screens | `amaru-light/use/monitor-tickets`, `operate/web-interface` | `web/src/`, `src/web/`; screenshots in `public/images/amaru-light/` from a live 0.1.0 daemon |
| Worktrees and disk | `amaru-light/use/manage-worktrees` | `src/worktree.rs`, `src/cleanup.rs`, `web/src/features/disk/` |
| Releases and what changed | `amaru-light/changelog` | GitHub release notes, tag diff |
| Ticket lifecycle and states | `amaru-light/get-started/how-it-works`, `reference/terminology` | `docs/architecture.md`, `src/ticket.rs` |
| Result file | `amaru-light/reference/result-file` | `src/contract.rs` |
| Daemon settings | `amaru-light/reference/daemon-file` | `src/settings.rs`, `examples/daemon.yaml` |
| Project settings, intake, Jira keys | `amaru-light/reference/project-file` | `src/settings.rs`, `src/forge/jira.rs`, `examples/project.yaml` |
| Environment variables | `amaru-light/reference/environment-variables` | `src/settings.rs`, `src/web/mod.rs`, `src/setup.rs`, `guard/src/config.rs` |
| CLI | `amaru-light/reference/cli` | `src/bin/amaru.rs` |
| GitHub token and commit author | `amaru-light/operate/github-access` | `src/forge/github.rs`, `docs/coding-bot.md` |
| Containers: base image, image tags, volumes | `amaru-light/operate/run-in-container` | `Containerfile`, `packaging/container-entrypoint.sh`, `docs/coding-bot.md`, `scripts/image-tags.sh` (commands verified against the 0.1.0 image) |
| Container model: base and project images, walkthrough | `amaru-light/get-started/containers` | `Containerfile`, `examples/daemon.yaml`, `src/install.rs`, orpiske/amaru-coding-bots `bots/*/` |
| Web interface | `amaru-light/operate/web-interface` | `src/web/`, `web/src/` |
| Prompt guard | `amaru-light/operate/prompt-guard` | `src/lifecycle/screen.rs`, `guard/src/config.rs` |
| Safe review of other people's pull requests, GitHub merge gate | `amaru-light/operate/review-safely` | `src/settings/pr_review.rs`, `src/scheduler/reviews.rs`, `src/lifecycle/pr_review.rs` at `0.2.0` and `main` (the page needs 0.2.0; the rest of the site is at 0.1.0), GitHub Docs for code owners and rulesets |
| Troubleshooting | `amaru-light/operate/troubleshooting` | `src/settings.rs`, `src/bin/amaru.rs`, `src/scheduler.rs`, `src/lifecycle/` |
| Components and modules | `amaru-light/contributing/architecture` | `docs/architecture.md`, `src/` tree |
| Amaru status and milestones, target architecture diagram | `amaru/get-started/status-and-roadmap` | `README.md`, `docs/architecture/ROADMAP.md`, `docs/architecture/architecture.png` (copied as `public/images/amaru/architecture.webp`, 3000px) |
| Amaru at a glance (counts) | `amaru/index` | Counted at `116da53` from the Git tree: `docs/architecture/adr/` (status lines), `docs/product/FEATURE_CATALOG.md` (`AAA-000` IDs), `packages/contracts/` (OpenAPI `operationId`s and paths, `schemas/`, `fixtures/`, `proto/`), `*.go` and `*_test.go` line counts, `services/platform/internal/store/migrations/`, `docs/**/*.md`, `docs/validation/`, `.github/workflows/spike-m1-02.yml`. Recount on every snapshot update. |
| Amaru terms | `amaru/get-started/terminology` | `docs/product/GLOSSARY.md` |
| Amaru tools and checks | `amaru/get-started/build-from-source`, `contributing/development` | `docs/engineering/validation.md`, `Makefile` |
| Why Amaru, the name, project history (website `/about`, not docs) | `app/(home)/about/page.tsx` | amaru `README.md`, `docs/product/PRD.md` §1, §2, §4, `docs/architecture/ARCHITECTURE.md`, ADR-0031; amaru-light `docs/migrating-from-v1.md` |
| Platform packages and limits | `amaru/architecture/platform-core` | `services/platform/README.md` |
| Contracts and SDK | `amaru/architecture/contracts-and-sdk` | `packages/contracts/README.md` |
| Binary name collision | `overview/compare-projects` | both repositories |

## Accuracy hand-offs

Problems in the product repositories' own documentation, found while writing these pages. They are
reported here only; nothing was filed or changed in the product repositories. The website follows
the code in each case.

### amaru-light (`0.1.0`, `4478972`)

The user documentation moved from the product repository to this site in 0.1.0 (`c4107db`); the
hand-offs about the removed `docs/*.md` files are closed.

| Where | Problem | What the code does |
| --- | --- | --- |
| GitHub release notes for 0.1.0 | Do not mention OpenCode, which landed inside the squashed `c4107db`. | `src/agent/opencode.rs`, `DriverKind::OpenCode`. |
| `docs/architecture.md` "Agent drivers" | Lists `claude`, `codex` and `bob` only. | Four drivers, with `opencode` (`src/agent/`). |
| `packaging/INSTALL.md` | No upgrade or uninstall procedure; `install.sh` refuses a non-empty directory. | Nothing to document beyond that. |
| `Containerfile` | The base image has no Git credential helper; pushes need `gh auth setup-git` or a derived image (`coding-bot/Containerfile` adds one). | Documented on `operate/run-in-container`. |

### amaru (`116da53`)

| Where | Problem |
| --- | --- |
| `ARCHITECTURE.md:3`, `PRD.md:3`, `FEATURE_CATALOG.md:3`, NFR `:3`, `SECURITY_MODEL.md:3`, `TECHNOLOGY_BENCHMARK.md:3`, `EXECUTION_ENVIRONMENTS.md:3`, `GLOSSARY.md:6` | Headers say nothing is implemented; the Platform core is partly implemented (M3). The glossary's "Status" column is stale for the same reason. |
| `AGENTS.md:6`, `SECURITY.md:3` | Say "foundation only". |
| `CONTRIBUTING.md:6`, `docs/engineering/repository-layout.md:28` vs `README.md:93`, `:97` | License statements contradict each other. `README.md:97` says contracts and SDKs have no LICENSE file, but they do. |
| `services/platform/README.md:47`, `:183`, `packages/contracts/README.md:5`, `ARCHITECTURE.md:469` | Say there is no composed API or startup, while `amaru serve` exists. |
| `CLAUDE.md:21` | "Nothing else exists." |
| `README.md:75-78` | Understates what `make check` runs and needs (`buf`, Node, pnpm). |
| 4 `go.mod` files, about 1,225 references | Module path and links use `github.com/rluders/amaru`; links to `users/rluders/projects/2`. |
| `SECURITY.md:10` | Says the repository is private. |
| `docs/.../m3-next-steps.md` | Cites ADRs 0077–0081, absent from `main`, and a stale head `e75801c`. |
| `README.md` layout | Omits `spikes/` and `docs/validation/`. |
| CI | No workflow runs `make check` on `main`; the only one is `spike-m1-02.yml`. |
