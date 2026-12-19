---
title: Structure du Projet
description: Organisation standard des répertoires pour les applications et bibliothèques Sibe.
order: 3
status: stable
---

Un projet Sibe s'articule autour du manifeste `sibe.gtt` et d'un répertoire `src/` contenant les fichiers `.sib`.

```text
my-app/
├── sibe.gtt
└── src/
    └── main.sib
```

- Les applications utilisent `@app` et `src/main.sib` avec `func main()`.
- Les bibliothèques (`sibe init my-lib --lib`) utilisent `@lib` et `src/lib.sib`.

Consultez [Référence du Manifeste](/fr/docs/manifest) et [Modules et Imports](/fr/docs/modules-and-imports).
