# Reference page template

Lists exact interfaces: commands, options, keys, fields, defaults, constraints. No narrative, no
how-to. Every row comes from the source code. Examples: `amaru-light/reference/project-file.mdx`,
`amaru-light/reference/result-file.mdx`. Delete sections that do not apply.

````mdx
---
title: <The thing's name, such as "Daemon file"; at most 60 characters>
description: <120–155 characters: what is listed, naming the main groups of entries.>
---

<One or two sentences: what this is, where it lives or how it is used, and how it is validated.>

```yaml title="<file name>"
<a minimal complete example, copied or derived from the product's examples>
```

## <Group of entries>

| Key | Default | Meaning |
| --- | --- | --- |
| `<key>` | `<default>` or required | <What it does; allowed values; constraints.> |

## <Rules or constraints>

{/* Validation rules, precedence, units (durations, sizes), unknown-field behaviour. */}

Based on [<file>](https://github.com/amaru-oss/<repo>/blob/main/<path>).

## Next steps

- [<Guide that uses these entries>](/docs/<product>/<section>/<slug>): <why>.
- [<Related reference>](/docs/<product>/reference/<slug>): <why>.
````
