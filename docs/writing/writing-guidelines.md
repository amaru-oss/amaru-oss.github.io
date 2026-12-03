# Writing guidelines

The editorial standard for every page under `content/docs/`. Structure rules are in
[documentation-structure.md](documentation-structure.md), MDX rules in
[mdx-conventions.md](mdx-conventions.md), and sourcing rules in
[technical-accuracy.md](technical-accuracy.md).

## Language

- Write in English, the language of the whole site.
- Use the official product names exactly: **Amaru Light** and **Amaru**. Never "amaru light",
  "Amaru-Light", "the Light edition" or "mini-amaru" (the name of Amaru Light version 1).
- Never translate or restyle identifiers: commands, flags, configuration keys, environment
  variables, file names, state names (`AWAITING_REVIEW`) and API names stay exactly as in the code,
  in backticks.
- Explain a specialized term the first time a page uses it, or link to the product's terminology
  page.

## Terminology

Each product has its own vocabulary, owned by its terminology page. Use one term per concept and
never borrow a term from the other product.

| Product | Owner page | Use | Not |
| --- | --- | --- | --- |
| Amaru Light | `/docs/amaru-light/reference/terminology` | ticket | task, job |
| Amaru Light | same | daemon file, project file | config, settings file (when one of the two is meant) |
| Amaru | `/docs/amaru/get-started/terminology` | Step Execution | Task |
| Amaru | same | Delivery loop | Autoloop |
| Amaru | same | Execution | WorkflowRun |
| Both | — | Amaru Light | mini-amaru, Amaru Light v2 |

Both products ship a binary named `amaru` with an `amaru serve` command. A command shown on a page
belongs to the product whose tab the page is in; say so when a page mentions both.

## Tone

Technical, direct, approachable. The reader wants to understand something or get something done.

Do:

- Start with what the page lets the reader do or know, in one to three sentences.
- Use the second person and the imperative for steps: "Run `amaru doctor`."
- Use short sentences and concrete nouns. Prefer a table to a paragraph of parallel facts.
- State limits and failure modes plainly.

Avoid:

- Marketing language: "powerful", "seamless", "blazing fast", "best-in-class", "revolutionary".
- Empty openings ("In this guide we will explore…") and closing summaries that repeat the page.
- Artificial enthusiasm, exclamation marks, emoji in prose.
- Unsupported claims of speed, security, scale or compatibility.
- Philosophy and history the reader does not need for the task.
- Long explanations of simple things, and hedging such as "simply", "just", "obviously".

## Code examples

- Copy commands, keys and defaults from the source; see
  [technical-accuracy.md](technical-accuracy.md). Never invent a flag or key to make an example
  read better.
- Make every example valid for its language: YAML that parses, shell that runs.
- Give a code block a language, and a `title` when it is a file:
  ` ```yaml title="amaru.yaml" `.
- Show the smallest example that works, with the context it needs (where to run it, which file).
- Use placeholders consistently: `owner/name`, `<ticket>`, `my-bot`. Explain a non-obvious line in
  a comment or in the sentence before the block.
- Mark output and input apart: a command block holds commands; show output in a separate `text`
  block if needed.

## Uncertainty

If a fact cannot be verified, do not state it as fact. Either leave it out, or say what is known and
where it comes from ("The Makefile's `install` target builds the `amaru` crate only."), and record
the doubt in [`docs/sources-and-handoffs.md`](../sources-and-handoffs.md).
