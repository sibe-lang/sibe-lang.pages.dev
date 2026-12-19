---
title: Diseño y Filosofía
description: Principios que guían la sintaxis, la seguridad y las herramientas de Sibe.
order: 23
status: stable
---

- **Simplicidad**: Cuatro formas explícitas de enlace (`let`, `const`, `:=`, `:==`) y condicionales en línea (`if cond : a ?: cond2 : b ? c`).
- **Seguridad Estática**: Los tipos no opcionales no aceptan `null`, y el análisis semántico valida movimientos, préstamos y referencias.
- **Rendimiento Nativo**: Ejecutables nativos con caché incremental y perfiles `@dev`, `@no-opt` y `@release`.
- **Flujo Unificado**: Todo se ejecuta con el binario `sibe`.

Sibe se encuentra en la serie `0.1.x`.
