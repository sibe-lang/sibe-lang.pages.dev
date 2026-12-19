---
title: Errores del Compilador
description: Referencia de códigos de error reales del compilador Sibe.
order: 20
status: stable
---

| Código | Categoría | Significado |
| --- | --- | --- |
| `E0101` | Sintaxis | Error general de sintaxis o parsing |
| `E0102` | Declaración | Sintaxis de declaración inválida |
| `E0106` | Redeclaración | Variable, struct, enum, función o campo duplicado |
| `E0107` | Resolución | Variable indefinida o ausente en formato |
| `E0109` | Resolución | Función o función de paquete indefinida |
| `E0112` | Campo | Campo indefinido o acceso en tipo no struct |
| `E0201` | Tipo | Tipo desconocido |
| `E0202` | Tipo | Incompatibilidad de tipos |
| `E0204` | Mutabilidad | Asignación a una constante inmutable |
| `E0205` | Tipo | Operandos binarios u ordenación incompatibles |
| `E0206` | Tipo | Operando unario inválido |
| `E0207` | Tipo | Desreferencia o indexación inválida |
| `E0209` | Ciclo | Struct recursiva por valor; usa un puntero `*` |
| `E0301` | Null safety | Uso de `null` o `?T` sin comprobación |
| `E0302` | Tipo | `!` requiere `bool` |
| `E0303` | Null safety | Comparación o inicialización de tipo no opcional con `null` |
| `E0304` | Null safety | No se puede inferir el tipo de `null` |
| `E0305` | Tipo | Opcional anidado (`??T`) no permitido |
| `E0407` | Control | `break` o `continue` fuera de bucle |
| `E0502` | Llamada | Mensaje no válido en `assert`/`assertEq` |
| `E0503` | Método | Método llamado en tipo no struct ni enum |
| `E0504` | Método | Método indefinido |
| `E0505` | Firma | Firma `@test` inválida |
| `E0601` | Propiedad | Variable no inicializada |
| `E0602` | Propiedad | Uso o préstamo de valor movido o liberado |
| `E0603` | Propiedad | Préstamo mutable de variable inmutable |
| `E0604` | Propiedad | Préstamo conflictivo o asignación durante préstamo |
| `E0605` | Propiedad | Referencia o puntero que escapa a una variable local |
| `E0701` | Visibilidad | `pub` en variable local |
| `E0702` | Visibilidad | Acceso a elemento privado de otro módulo |
