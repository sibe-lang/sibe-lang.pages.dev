---
title: Projektstruktur
description: Standard-Verzeichnisstruktur für Sibe-Anwendungen und Bibliotheken.
order: 3
status: stable
---

Ein Sibe-Projekt besteht aus einem `sibe.gtt`-Manifest und einem `src/`-Verzeichnis mit `.sib`-Dateien.

```text
my-app/
├── sibe.gtt
└── src/
    └── main.sib
```

- Anwendungen verwenden `@app` und `src/main.sib` mit `func main()`.
- Bibliotheken (`sibe init my-lib --lib`) verwenden `@lib` und `src/lib.sib`.

Siehe [Manifest-Referenz](/de/docs/manifest) und [Module & Imports](/de/docs/modules-and-imports).
