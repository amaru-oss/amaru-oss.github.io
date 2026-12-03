# Troubleshooting page template

Maps symptoms to causes and verified fixes. Every fix must come from the product's code or
documentation; never add a fix you have not been able to trace. Example:
`amaru-light/operate/troubleshooting.mdx`. Delete sections that do not apply.

````mdx
---
title: Troubleshooting
description: <120–155 characters: how to diagnose the product and which areas of errors the page covers.>
---

<One or two sentences: start by finding out what happened, then look up the symptom.>

## See what happened

- **<Diagnostic source, such as the log>.** <Where to find it and what it shows.>
- **<Status command>.** `<command>` <shows what>.

## <Area, such as GitHub>

| Symptom | Fix |
| --- | --- |
| <Exact error message in backticks, or the observed behaviour> | <Cause in a few words, then the fix: a command, key or link.> |

## <Another area>

{/* One H2 per area (settings, access, agents, containers) so readers can link to it. */}

Based on [<file>](https://github.com/amaru-oss/<repo>/blob/main/<path>).

## Next steps

- [<Reference with the keys used above>](/docs/<product>/reference/<slug>): <why>.
- [<Guide>](/docs/<product>/<section>/<slug>): <why>.
````
