---
title: Manifest Reference (sibe.gtt)
description: Complete reference for the declarative sibe.gtt project manifest.
order: 17
status: stable
---

Every Sibe project uses a `sibe.gtt` manifest at its root. Section headers start with `@` on their own line and do **not** use opening or closing curly braces (`{` / `}`).

## Example

```gtt
@app
name: my-app
description: Example application
version: 0.1.1
syntax: 2026
entry: src/main.sib
license: MIT

@deps
my-lib: ../my-lib

@release
opt: 3
lto: true
verify-ir: false
debug: false

@dev
opt: 1
lto: false
verify-ir: false
debug: true

@no-opt
opt: 0
lto: false
verify-ir: false
debug: true
```

## Sections

- **`@app` / `@lib`**: Package metadata (`name`, `description`, `version`, `syntax`, `entry`, `authors`, `license`, `homepage`). Applications default to `src/main.sib`; libraries default to `src/lib.sib`.
- **`@deps`**: Local path or versioned dependencies. Add or update entries with `sibe add <pkg> <spec>`.
- **`@dev`**, **`@release`**, **`@no-opt`**: Build profiles supporting:
  - `opt`: optimization level (`0`–`3`)
  - `lto`: enable link-time optimization (`true`/`false`)
  - `verify-ir`: verify intermediate representation (`true`/`false`)
  - `debug`: preserve debug information (`true`/`false`; defaults to `true` for `@dev` and `@no-opt`, `false` for `@release`)

Format any manifest with `sibe fmt`.
