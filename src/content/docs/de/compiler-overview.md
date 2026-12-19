---
title: Compiler-Überblick
description: Konzeptionelle Pipeline des Sibe-Compilers.
order: 21
status: stable
---

```text
Sibe-Quellcode (.sib + sibe.gtt)
       |
       v
Lexikalische Analyse
       |
       v
Parsing
       |
       v
Semantische Analyse
  - Typprüfung
  - Null-Sicherheit
  - Besitz & Ausleihen
  - Sichtbarkeit
       |
       v
Zwischendarstellung
       |
       v
Optimierung & Codegenerierung
       |
       v
Natives Linken
       |
       v
Natives Executable
```

Siehe [Compiler-Fehler](/de/docs/compiler-errors) für alle Fehlercodes.
