---
title: Design & Philosophie
description: Leitprinzipien für Syntax, Sicherheit und Werkzeuge in Sibe.
order: 23
status: stable
---

- **Einfachheit**: Vier explizite Deklarationsformen (`let`, `const`, `:=`, `:==`) und Inline-Bedingungen (`if cond : a ?: cond2 : b ? c`).
- **Statische Sicherheit**: Nicht-optionale Typen erlauben kein `null`; Besitz und Ausleihen werden statisch geprüft.
- **Native Leistung**: Direkte Kompilierung zu nativen ausführbaren Dateien mit inkrementellem Cache.
- **Einheitlicher Workflow**: Alle Werkzeuge befinden sich im `sibe`-Programm.

Sibe befindet sich derzeit in der `0.1.x`-Reihe.
