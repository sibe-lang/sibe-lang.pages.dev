---
title: Sibe 0.1.1
description: Updated inline conditionals, string formatting verification, manifest debug options, and tooling updates across the Sibe ecosystem.
date: 2026-12-18
author: Sibe Team
version: "0.1.1"
---

Sibe 0.1.1 is now available. This release introduces a cleaner inline conditional syntax, verifies string formatting and manifest debug support, and brings `whisker-ls` and `sibe-vscode` up to date.

## Inline conditionals

Inline `if` expressions now support chained `elseif` branches with `?:` and use `?` for the final `else` branch:

```sibe
func pick(flag: bool) i32 {
    if flag : 10 ? 20
}

func classify(n: i32) string {
    if n < 0 : "negative" ?: n == 0 : "zero" ? "positive"
}

func nested(a: bool, b: bool) i32 {
    if a : if b : 1 ? 2 ? 3
}
```

In expression position, the final `?` branch is required. Single-statement `if cond : stmt` keeps `else` optional.

## String formatting and debug settings

- String interpolation (`"{name}"`), positional formatting (`"{}", name`), and escaped braces (`{{literal}}`) work consistently across formatted output.
- The `debug:` field in `sibe.gtt` controls whether debug information is preserved in build profiles (`@dev`, `@no-opt`, and `@release`).

## Ecosystem updates

- `sibe` compiler, standard library, and examples are updated to `0.1.1` and the new inline conditional syntax.
- `whisker-ls` parses the new inline conditional syntax and reports version `0.1.1`.
- `sibe-vscode` updates inline conditional snippets and `.gtt` highlighting for `debug:`.
- `sibe-setup` and the installation page now target `0.1.1`.

See the [Getting Started](/getting-started) page to install or update Sibe, or try the new syntax in the [Playground](/playground).
