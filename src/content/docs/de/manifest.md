---
title: Projekt-Manifest (sibe.gtt)
description: Pakete, Abhängigkeiten und Profile in sibe.gtt konfigurieren.
order: 6
---

Every Sibe project is configured by a `sibe.gtt` manifest at the project root.

## Complete Example

```gtt
// Application target configuration (use @lib for reusable libraries)
@app
name: example
description: Pakete, Abhängigkeiten und Profile in sibe.gtt konfigurieren.
version: 0.1.0
syntax: 2026
entry: src/example.sib
authors: example
license: MIT
homepage: https://example.com

// External GitHub SemVer dependencies and local path packages
// Supported constraints: exact (1.0.0), ~1.0.0, ^1.0.0, >=1.0.0, >1.0.0, <=1.0.0, <1.0.0
@deps
github/example/example: 1.0.0
github/example/utils: ^1.2.0
github/example/core: ~0.4.0
local_pkg: ../local-lib

// Build profiles (@release, @dev, @no-opt) are optional overrides over compiler defaults.
// Any omitted field keeps its default value for that profile (valid fields: opt, lto, debug).

// Release build profile (sibe build --release)
@release
opt: 3
lto: true
debug: false

// Development build profile (default for sibe build / sibe run)
@dev
opt: 0
lto: false
debug: true

// Unoptimized build profile (sibe build --no-opt)
@no-opt
opt: 0
lto: false
debug: true
```

## Sections

- **`@app`** / **`@lib`**: Defines package metadata (`name`, `description`, `version`, `syntax`, `entry`, `authors`, `license`, `homepage`). Use `@app` for executables and `@lib` for libraries.
- **`@deps`**: Declares GitHub dependencies (`github/<owner>/<repo>`) using strict SemVer constraints (`1.0.0`, `~1.0.0`, `^1.0.0`, `>=1.0.0`, `>1.0.0`, `<=1.0.0`, `<1.0.0`) or local path packages (`../local-lib`). GitHub packages are cached under `~/.sibe/cache/`.
- **`@release`**, **`@dev`**, **`@no-opt`**: Completely optional build profile sections with built-in compiler defaults. They act strictly as partial overrides: if you only specify one field (for example `@dev` with only `opt: 3`), only that field is overridden while `lto` and `debug` retain their profile defaults. Valid fields are `opt` (`0..3`), `lto` (`true`/`false`), and `debug` (`true`/`false`).

## Incremental Cache

Object files are cached by source hash, compiler signature, target triple, and manifest hash, so rebuilds only recompile modified units.
