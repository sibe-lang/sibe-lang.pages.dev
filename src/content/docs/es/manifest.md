---
title: Referencia del Manifiesto (sibe.gtt)
description: Referencia completa del manifiesto sibe.gtt.
order: 17
status: stable
---

Los encabezados de sección comienzan con `@` en su propia línea y **no** usan llaves de apertura ni cierre (`{` / `}`).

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

Los perfiles `@dev`, `@release` y `@no-opt` admiten `opt`, `lto`, `verify-ir` y `debug`. Formatea con `sibe fmt`.
