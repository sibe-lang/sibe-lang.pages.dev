---
title: Module & Imports
description: Code in Module gliedern, Pakete importieren und Sichtbarkeit steuern.
order: 8
status: stable
---

Importiere ein einzelnes Modul in einer Zeile:

```sibe
import std/list
```

Oder mehrere Module in einem Block:

```sibe
import {
    std/bytes
    std/io
    std/list
    model/user
}
```

Markiere exportierte Deklarationen und Felder mit `pub` oder einem `pub { ... }`-Block.

- `pub` auf lokalen Variablen wird abgelehnt (`E0701`).
- Zugriff auf private Elemente anderer Module wird abgelehnt (`E0702`).
