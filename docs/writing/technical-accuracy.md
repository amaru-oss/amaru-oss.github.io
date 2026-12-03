# Technical accuracy

Every technical statement on the site must be traceable to an authoritative source. This file says
which sources count, where to find them for each product, and what to do when they disagree.

## Evidence hierarchy

1. The implementation and its tests.
2. Executable examples shipped with the product (`examples/`, test fixtures).
3. The product's current documentation (README, `docs/`).
4. Explicit architecture decisions (ADRs) and project references.
5. Roadmaps, issues and proposals: **planned work only**, and labelled as planned.

A higher source wins over a lower one. When sources disagree, read the code path before writing,
follow the code, and record the disagreement as a hand-off (below).

## Never invent

APIs, CLI commands or flags, configuration keys or defaults, environment variables, dependencies,
supported platforms or versions, compatibility guarantees, performance figures, or security
properties. If it is not in a source, it is not on the page.

## Implemented, partial, planned

- **Implemented**: present on the product's `main` branch and reachable by a user.
- **Partial**: present but limited; state the limit on the page ("No Provider exists yet, so agent
  Steps are refused at Submit").
- **Planned**: only on the status and roadmap page (`/docs/amaru/get-started/status-and-roadmap`),
  marked as planned. Never describe a planned capability in a guide or reference page.

Work on a feature branch is not implemented. Read Amaru from `origin/main` even when the local
checkout is on another branch.

## Where the sources are

The product repositories are siblings of this one and are **read-only**: read them, never edit,
commit or build in them. The website build must never read them.

```text
amaru-oss/
  website/        this repository
  amaru-light/    https://github.com/amaru-oss/amaru-light
  amaru/          https://github.com/amaru-oss/amaru
```

To read the `main` version of a file whatever is checked out:

```sh
git -C ../amaru show origin/main:services/platform/README.md
git -C ../amaru-light log --oneline -5 main
```

If a sibling is missing, read the file on GitHub (read-only) or stop and ask. Do not write from
memory.

### Amaru Light (Rust)

| Fact | Source |
| --- | --- |
| CLI commands and options | `src/bin/amaru.rs` |
| Configuration keys, defaults, validation | `src/settings.rs`, then `docs/configuration.md`, `examples/*.yaml` |
| Ticket states | `src/ticket.rs` |
| Result file | `src/contract.rs` |
| Lifecycle, review rounds, guard screening | `src/lifecycle/`, `src/scheduler/` |
| Agent drivers | `src/agent/` |
| Web interface and API routes | `src/web/` |
| Prompt guard | `guard/`, `src/guard.rs`, `docs/prompt-guard.md` |
| Install, packaging, image | `Makefile`, `scripts/package.sh`, `packaging/INSTALL.md`, `Containerfile` |
| CI and releases | `.github/workflows/ci.yml`, `README.md#development` |
| End-to-end behaviour | `tests/amaru_cli.rs`, `src/**/tests.rs` |
| Version | `version` in `Cargo.toml` |

### Amaru (Go, TypeScript)

| Fact | Source |
| --- | --- |
| Status and milestones | `README.md`, `docs/architecture/ROADMAP.md` |
| Terms | `docs/product/GLOSSARY.md` (definitions; its status column is stale) |
| Platform packages and limits | `services/platform/README.md`, then `services/platform/internal/` |
| `amaru` binary | `services/platform/cmd/amaru` |
| Contracts and SDK | `packages/contracts/`, `packages/sdk/` |
| Make targets and tools | `Makefile`, `docs/engineering/validation.md` |
| Decisions | `docs/architecture/adr/`, `docs/architecture/DECISIONS.md` |
| Security reporting | `SECURITY.md` |

Some product documents are known to be stale (for example Amaru's "nothing implemented" headers
and Amaru Light's `docs/design.md`). Check
[`docs/sources-and-handoffs.md`](../sources-and-handoffs.md#accuracy-hand-offs) before trusting a
product document over its code.

## Recording what you read

- Product pages end with a "Based on" line linking the files used, as
  `https://github.com/amaru-oss/<repo>/blob/main/<path>`.
- Add or update the fact's row in the owner table in
  [`docs/sources-and-handoffs.md`](../sources-and-handoffs.md#owner-pages).
- The commit each product's pages describe is in the snapshot table there and in the
  "Which version am I reading?" table on each product's `index.mdx`. Update both when you
  re-check a product at a newer commit.

## Hand-offs

When a product repository's own documentation is wrong, incomplete or contradicts its code:

1. Write the website page from the code.
2. Add a row to the product's table under "Accuracy hand-offs" in
   [`docs/sources-and-handoffs.md`](../sources-and-handoffs.md): location (`file:line`), problem,
   what the code does.
3. Do not edit the product repository, and do not file issues unless asked.

When you cannot resolve a disagreement from the code, leave the fact out and report it.
