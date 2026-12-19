---
title: Estructura del Proyecto
description: Organización estándar de directorios para aplicaciones y bibliotecas Sibe.
order: 3
status: stable
---

Un proyecto Sibe se organiza alrededor del manifiesto `sibe.gtt` y un directorio `src/` con archivos `.sib`.

## Aplicación

```text
my-app/
├── sibe.gtt
└── src/
    └── main.sib
```

- `sibe.gtt` declara los metadatos, el punto de entrada (`src/main.sib`), las dependencias y los perfiles de compilación.
- `src/main.sib` contiene `func main()`.

## Biblioteca

Crea una biblioteca con `sibe init my-lib --lib`. Usa `@lib` en `sibe.gtt` y no requiere `func main()`.

## Módulos y Pruebas

Agrupa el código en subdirectorios bajo `src/` y coloca pruebas en módulos regulares o archivos `*_test.sib`. Consulta [Referencia del Manifiesto](/es/docs/manifest) y [Módulos e Imports](/es/docs/modules-and-imports).
