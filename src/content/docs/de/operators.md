---
title: Operatoren & Ausdrücke
description: Operatoren-Referenz und Präzedenztabelle des Sibe-Parsers.
order: 9
status: stable
---

| Präzedenz | Operatoren | Kategorie |
| --- | --- | --- |
| 2 | `..` | Bereich |
| 3 | `\|\|` | Logisches ODER |
| 4 | `&&` | Logisches UND |
| 5 | `\|` | Bitweises ODER |
| 6 | `^` | Bitweises XOR |
| 7 | `&` | Bitweises UND |
| 8 | `==`, `!=` | Gleichheit |
| 9 | `<`, `<=`, `>`, `>=` | Vergleich |
| 10 | `<<`, `>>` | Bit-Shift |
| 11 | `+`, `-` | Addition / Subtraktion |
| 12 | `*`, `/`, `%` | Multiplikation / Division / Rest |
| 13 | `as` | Typumwandlung |
| 14 | `!`, `~`, `-`, `&`, `*` | Unär / Ausleihe / Dereferenzierung |
| 15 | `()`, `[]`, `.` | Aufruf / Index / Feld & Methode |

```sibe
func sign(n: i32) string {
    if n < 0 : "negative" ?: n == 0 : "zero" ? "positive"
}
```
