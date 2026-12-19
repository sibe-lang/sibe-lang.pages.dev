---
title: Visión General del Compilador
description: Flujo conceptual del compilador Sibe hasta producir ejecutables nativos.
order: 21
status: stable
---

```text
Código fuente Sibe (.sib + sibe.gtt)
       |
       v
Análisis Léxico
       |
       v
Parsing
       |
       v
Análisis Semántico
  - Verificación de tipos
  - Seguridad contra null
  - Propiedad y préstamos
  - Visibilidad
       |
       v
Representación Intermedia
       |
       v
Optimización y Generación de Código
       |
       v
Enlazado Nativo
       |
       v
Ejecutable Nativo
```

El compilador valida el código antes de emitir objetos nativos cacheados por hash y enlazarlos con la biblioteca estándar integrada. Consulta [Errores del Compilador](/es/docs/compiler-errors).
