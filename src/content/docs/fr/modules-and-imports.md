---
title: Modules et Imports
description: Organiser le code en modules, importer des paquets et contrôler la visibilité.
order: 8
status: stable
---

Importez un seul module sur une ligne :

```sibe
import std/list
```

Ou plusieurs modules dans un bloc :

```sibe
import {
    std/bytes
    std/io
    std/list
    model/user
}
```

Marquez les déclarations et champs exportés avec `pub` ou un bloc `pub { ... }`.

- `pub` sur une variable locale est refusé (`E0701`).
- L'accès à un élément privé d'un autre module est refusé (`E0702`).
