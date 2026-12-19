---
title: Besitz & Ausleihe
description: Move-Semantik, Ausleihen, veränderbare Ausleihen und gültige Referenzen.
order: 11
status: stable
---

Der Sibe-Compiler prüft Initialisierung, Moves, Freigaben, Ausleihen und Referenzen statisch:

- **`E0601`**: Verwendung einer nicht initialisierten Variable.
- **`E0602`**: Verwendung oder Ausleihe eines verschobenen/freigegebenen Werts.
- **`E0603`**: Veränderbare Ausleihe einer unveränderbaren Variable (`const` / `:==`).
- **`E0604`**: Konfliktierende Ausleihe oder Zuweisung während einer Ausleihe.
- **`E0605`**: Rückgabe oder Entkommen einer Referenz/eines Zeigers auf eine lokale Variable.

Siehe [Null-Sicherheit & Besitz](/de/docs/null-safety-and-ownership) und [Compiler-Fehler](/de/docs/compiler-errors).
