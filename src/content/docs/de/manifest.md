---
title: Manifest-Referenz (sibe.gtt)
description: Vollständige Referenz des deklarativen sibe.gtt-Manifests.
order: 17
status: stable
---

Abschnittsüberschriften beginnen mit `@` in einer eigenen Zeile und verwenden **keine** geschweiften Klammern (`{` / `}`).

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

Die Profile `@dev`, `@release` und `@no-opt` unterstützen `opt`, `lto`, `verify-ir` und `debug`. Formatierung mit `sibe fmt`.
