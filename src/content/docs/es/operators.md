---
title: Operadores y Expresiones
description: Referencia de operadores y precedencia del parser de Sibe.
order: 9
status: stable
---

| Precedencia | Operadores | Categoría |
| --- | --- | --- |
| 2 | `..` | Rango |
| 3 | `\|\|` | O lógico |
| 4 | `&&` | Y lógico |
| 5 | `\|` | O bit a bit |
| 6 | `^` | XOR bit a bit |
| 7 | `&` | Y bit a bit |
| 8 | `==`, `!=` | Igualdad |
| 9 | `<`, `<=`, `>`, `>=` | Comparación |
| 10 | `<<`, `>>` | Desplazamiento |
| 11 | `+`, `-` | Suma / Resta |
| 12 | `*`, `/`, `%` | Multiplicación / División / Resto |
| 13 | `as` | Conversión de tipo |
| 14 | `!`, `~`, `-`, `&`, `*` | Unario / Préstamo / Desreferencia |
| 15 | `()`, `[]`, `.` | Llamada / Índice / Campo y método |

## Condicionales en Línea

```sibe
func sign(n: i32) string {
    if n < 0 : "negative" ?: n == 0 : "zero" ? "positive"
}
```

En posición de expresión, la rama final `?` es obligatoria y las ramas deben ser compatibles (`E0202`).
