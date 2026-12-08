# Sources, snapshots and accuracy hand-offs

Maintainer notes, **not published**: the site renders `content/docs/` only, never `docs/`. This file records
where the published facts come from and what the product repositories' own docs get wrong.

## Snapshots

| Product | Branch | Commit | Date |
| --- | --- | --- | --- |
| amaru-light | `main` | `a581702` | 2026-12-04 |
| amaru | `origin/main` | `116da53` | 2026-12-01 |

Work on feature branches (for example amaru's Providers and ADR-0077 onwards) is **not**
documented. When updating, diff the product repository from these commits, update the affected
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
| Amaru Light requirements and install | `amaru-light/get-started/install` | `README.md`, `packaging/INSTALL.md`, `docs/prompt-guard.md`, `Makefile` |
| Ticket lifecycle, states and recovery | `amaru-light/get-started/how-it-works`, `reference/terminology` | `README.md`, `docs/design.md`, `src/ticket.rs`, `src/scheduler.rs`, `src/lifecycle/` |
| Result file | `amaru-light/reference/result-file` | `src/contract.rs`, `src/lifecycle/settle.rs`, `src/lifecycle/scope.rs` |
| Daemon settings | `amaru-light/reference/daemon-file` | `docs/configuration.md`, `examples/daemon.yaml` |
| Project settings, intake, Jira keys | `amaru-light/reference/project-file` | `docs/configuration.md`, `docs/jira.md`, `src/settings.rs` |
| Environment variables | `amaru-light/reference/environment-variables` | `docs/configuration.md`, `docs/prompt-guard.md`, `docs/web-ui.md` |
| CLI | `amaru-light/reference/cli` | `src/bin/amaru.rs` |
| GitHub token and commit author | `amaru-light/operate/github-access` | `docs/github-access.md` |
| Containers: base image, image tags, volumes | `amaru-light/operate/run-in-container` | `Containerfile`, `README.md`, `examples/daemon.yaml`, `scripts/image-tags.sh`, `.github/workflows/nightly.yml` |
| Container model: base and project images, walkthrough | `amaru-light/get-started/containers` | `Containerfile`, `examples/daemon.yaml`, `src/install.rs`, orpiske/amaru-coding-bots `bots/*/` |
| Web interface | `amaru-light/operate/web-interface` | `docs/web-ui.md`, `web/src/` |
| Prompt guard | `amaru-light/operate/prompt-guard` | `docs/prompt-guard.md` |
| Troubleshooting | `amaru-light/operate/troubleshooting` | `docs/troubleshooting.md` |
| Components and modules | `amaru-light/contributing/architecture` | `docs/design.md`, `src/` tree |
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

### amaru-light (`b385122`)

| Where | Problem | What the code does |
| --- | --- | --- |
| `docs/design.md:95` | Lists Codex as "next". | Three drivers exist: Claude Code, Codex, IBM Bob (`src/agent/`). |
| `docs/design.md:3`, `:12` | Omit Jira and Bob. | Both are implemented. |
| `docs/design.md:65` | Says removing the label cancels the ticket. | Only closing the issue cancels it. |
| `docs/design.md:133` | Says `review.reviewers` defaults to "the operator". | Default is an empty list (`docs/configuration.md`; `src/settings.rs` `Vec<String>` default). |
| `docs/design.md` component table | Missing the web UI/API and the prompt guard. | Both exist. |
| `docs/migrating-from-v1.md:30`, `:142`, `:145` | Stale rows. | — |
| `docs/web-ui.md:1` | Stray "publish" table row before the title. | — |
| `docs/web-ui.md` API table | Missing the publish route and the three agent install routes. | `src/web/agents.rs:29-33`. |
| `packaging/INSTALL.md:9`, `:3` | No IBM Bob in requirements; no mention of `amaru-guard`. | Both are needed or supported. |
| `docs/troubleshooting.md:43-45` | Says every project needs intake labels or assignee. | A project with `jira` may omit `intake` (`src/settings.rs:809-813`). |
| `README.md` module table | Omits `web/`, `login/`, `setup/`, `install.rs`, `cleanup.rs`, `actions.rs`, `init.rs`, `testing.rs`. | — |
| `README.md` guide table | Incomplete. | — |
| `Makefile` `install` | `make install` builds only the root crate, not `amaru-guard`, though the guard is on by default. | Docs should say `cargo build -p amaru-guard`. Not verified by a build. |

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
