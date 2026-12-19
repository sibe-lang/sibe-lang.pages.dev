---
title: Referencia de la CLI
description: Referencia completa de la interfaz de línea de comandos sibe.
order: 19
status: stable
---

| Comando | Descripción |
| --- | --- |
| `sibe init [nombre] [--lib]` | Inicializa `sibe.gtt` y `src/main.sib` (o `src/lib.sib`) |
| `sibe build [objetivo] [opciones]` | Compila binario nativo, objeto o salida intermedia |
| `sibe run [objetivo] [-- args...]` | Compila y ejecuta |
| `sibe test [objetivo] [filtro]` | Ejecuta funciones `@test` |
| `sibe check [--syntax] [objetivo]` | Comprueba tipos y préstamos |
| `sibe add <pkg> <spec>` | Añade o actualiza dependencias en `sibe.gtt` |
| `sibe fmt [objetivo]` | Formatea `sibe.gtt` |
| `sibe update` | Actualiza `sibe` a la última versión |
| `sibe uninstall [--yes\|-y]` | Desinstala `sibe`, elimina `~/.sibe` y limpia `PATH` |
| `sibe clean` | Limpia el caché |
| `sibe version` | Muestra la versión |
| `sibe help` | Muestra la ayuda |

Flags comunes: `--release`, `--no-opt`, `-O <0..3>`, `--verify-ir`, `--no-cache`, `--target <triple>`, `-o <ruta>`.
