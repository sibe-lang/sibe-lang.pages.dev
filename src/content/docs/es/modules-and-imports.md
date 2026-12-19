---
title: Módulos e Imports
description: Organización en módulos, importaciones y control de visibilidad.
order: 8
status: stable
---

Cada archivo `.sib` forma parte del grafo de módulos del proyecto.

Importa un solo módulo en una línea:

```sibe
import std/list
```

O importa varios módulos en bloque:

```sibe
import {
    std/bytes
    std/io
    std/list
    model/user
}
```

## Visibilidad

Marca declaraciones o campos con `pub` o agrúpalos en un bloque `pub { ... }`.

- `pub` en una variable local se rechaza (`E0701`).
- Acceder a elementos privados de otro módulo se rechaza (`E0702`).

## Dependencias

Declara dependencias en `@deps` dentro de `sibe.gtt` o usa `sibe add <pkg> <spec>`.
