---
title: Référence du Manifeste (sibe.gtt)
description: Référence complète du manifeste déclaratif sibe.gtt.
order: 17
status: stable
---

Les en-têtes de section commencent par `@` sur leur propre ligne et n'utilisent **pas** d'accolades (`{` / `}`).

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

Les profils `@dev`, `@release` et `@no-opt` acceptent `opt`, `lto`, `verify-ir` et `debug`. Formatez avec `sibe fmt`.
