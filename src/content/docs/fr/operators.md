---
title: Opérateurs et Expressions
description: Référence des opérateurs et table de précédence du parseur Sibe.
order: 9
status: stable
---

| Précédence | Opérateurs | Catégorie |
| --- | --- | --- |
| 2 | `..` | Plage |
| 3 | `\|\|` | OU logique |
| 4 | `&&` | ET logique |
| 5 | `\|` | OU binaire |
| 6 | `^` | XOR binaire |
| 7 | `&` | ET binaire |
| 8 | `==`, `!=` | Égalité |
| 9 | `<`, `<=`, `>`, `>=` | Comparaison |
| 10 | `<<`, `>>` | Décalage de bits |
| 11 | `+`, `-` | Addition / Soustraction |
| 12 | `*`, `/`, `%` | Multiplication / Division / Reste |
| 13 | `as` | Conversion de type |
| 14 | `!`, `~`, `-`, `&`, `*` | Unaire / Emprunt / Déréférencement |
| 15 | `()`, `[]`, `.` | Appel / Indice / Champ et méthode |

```sibe
func sign(n: i32) string {
    if n < 0 : "negative" ?: n == 0 : "zero" ? "positive"
}
```
