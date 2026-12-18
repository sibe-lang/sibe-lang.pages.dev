---
title: Sibe 0.1.1
description: Nuevas condicionales en línea, formato de cadenas verificado, opción debug en el manifiesto y actualizaciones del ecosistema.
date: 2026-12-18
author: Equipo Sibe
version: "0.1.1"
---

Sibe 0.1.1 ya está disponible. Esta versión introduce una sintaxis más clara para condicionales en línea, verifica el formato de cadenas y la opción `debug:` del manifiesto, y actualiza `whisker-ls` y `sibe-vscode`.

## Condicionales en línea

Las expresiones `if` en línea ahora admiten ramas `elseif` con `?:` y usan `?` para la rama final `else`:

```sibe
func pick(flag: bool) i32 {
    if flag : 10 ? 20
}

func classify(n: i32) string {
    if n < 0 : "negativo" ?: n == 0 : "cero" ? "positivo"
}

func nested(a: bool, b: bool) i32 {
    if a : if b : 1 ? 2 ? 3
}
```

En posición de expresión, la rama final `?` es obligatoria. En la forma de sentencia única `if cond : stmt`, `else` sigue siendo opcional.

## Formato de cadenas y depuración

- La interpolación (`"{name}"`), el formato posicional (`"{}", name`) y las llaves escapadas (`{{literal}}`) funcionan de forma consistente.
- El campo `debug:` en `sibe.gtt` controla la información de depuración en los perfiles `@dev`, `@no-opt` y `@release`.

## Actualizaciones del ecosistema

- El compilador `sibe`, la biblioteca estándar y los ejemplos están actualizados a `0.1.1`.
- `whisker-ls` analiza la nueva sintaxis e informa la versión `0.1.1`.
- `sibe-vscode` actualiza los snippets de condicionales en línea y el resaltado de `debug:` en `.gtt`.
- `sibe-setup` y la página de instalación ahora apuntan a `0.1.1`.

Visita [Primeros pasos](/es/getting-started) para instalar o actualizar Sibe, o pruébalo en el [Playground](/es/playground).
