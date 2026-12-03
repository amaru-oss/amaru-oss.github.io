# Concept page template

Explains what something is, why it exists, how it works and how it relates to other parts.
Copy the block into `content/docs/<product>/<section>/<slug>.mdx`, then delete every section that
does not apply. Example in the docs: `amaru-light/get-started/how-it-works.mdx`.

````mdx
---
title: <Noun phrase, at most 60 characters>
description: <120–155 characters: what it is and what the reader will understand after reading.>
---

<One to three sentences: what this is and why it matters to the reader.>

## <How it works>

{/* The mechanism, in the order things happen. A diagram or a text block of states helps. */}

## <Key part or rule>

{/* One H2 per idea the reader needs. Tables for parallel facts (states, roles). */}

## <Limits>

{/* What it does not do, or what is not built yet. Omit if there are none. */}

Based on [<file>](https://github.com/amaru-oss/<repo>/blob/main/<path>).

## Next steps

- [<Page>](/docs/<product>/<section>/<slug>): <why to read it next>.
- [<Page>](/docs/<product>/<section>/<slug>): <why>.
````
