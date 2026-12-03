# Guide and tutorial template

A guide (how-to) gets a reader who knows what they want through one task. A tutorial takes a new
reader from nothing to a working result; use the same shape, ordered for learning, with every step
runnable. Examples: `amaru-light/use/steer-tickets.mdx` (guide), `amaru-light/get-started/quickstart.mdx`
(tutorial). Delete sections that do not apply.

````mdx
---
title: <Verb + object, such as "Claim issues"; at most 60 characters>
description: <120–155 characters: the task and its outcome.>
---

<One to three sentences: what the reader will have done at the end, and when to do it.>

## Before you begin

- <Prerequisite, linked to the page that sets it up.>
- <Required access, token or tool, with its minimum version if the source states one.>

## <Do the first thing>

<Instruction in the imperative.>

```sh
<command copied from the source>
```

<What the reader should see, or how to check it worked.>

## <Do the next thing>

{/* For a procedure with code in most steps, use <Steps> with <Step> and an H3 per step instead. */}

## <Variations or options>

{/* Optional: other ways to do the task, as a table or <Tabs>. */}

Based on [<file>](https://github.com/amaru-oss/<repo>/blob/main/<path>).

## Next steps

- [<Page>](/docs/<product>/<section>/<slug>): <why>.
- [<Page>](/docs/<product>/<section>/<slug>): <why>.
````
