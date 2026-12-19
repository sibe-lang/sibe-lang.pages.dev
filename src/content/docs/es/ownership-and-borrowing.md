---
title: Propiedad y Préstamos
description: Semántica de movimiento, préstamos, préstamos mutables y referencias válidas.
order: 11
status: stable
---

Durante el análisis semántico, Sibe comprueba estáticamente la inicialización, los movimientos, liberaciones, préstamos y referencias.

- **`E0601`**: Uso de una variable no inicializada.
- **`E0602`**: Uso o préstamo de un valor movido o liberado, mover una variable prestada o mover una variable externa dentro de un bucle.
- **`E0603`**: Préstamo mutable de una variable inmutable (`const` o `:==`).
- **`E0604`**: Préstamo conflictivo o asignación mientras existen préstamos activos.
- **`E0605`**: Devolver o escapar una referencia o puntero a una variable local.

Consulta [Seguridad contra null y propiedad](/es/docs/null-safety-and-ownership) y [Errores del Compilador](/es/docs/compiler-errors).
