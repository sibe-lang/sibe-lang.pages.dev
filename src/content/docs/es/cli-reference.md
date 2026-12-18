---
title: Referencia de la CLI
description: Referencia completa de los comandos y opciones de sibe.
order: 8
---

All compiler and project tasks are invoked through the `sibe` command:

```bash
sibe <command> [target] [options]
```

## Commands

| Command | Description |
| --- | --- |
| `sibe init [name] [--lib]` | Initialize `sibe.gtt` and `src/main.sib` (or `src/lib.sib` with `--lib`) |
| `sibe build [target] [options]` | Build a native binary, object file, or IR |
| `sibe run [target] [-- args...]` | Build and execute the target binary |
| `sibe test [target] [filter]` | Compile and execute `@test` functions |
| `sibe check [--syntax] [target]` | Type-check and borrow-check (or `--syntax` on directories) |
| `sibe add <pkg> <spec>` | Add or update a dependency in `sibe.gtt` |
| `sibe fmt [target]` | Format a `sibe.gtt` manifest |
| `sibe clean` | Clean cached build artifacts |
| `sibe version` | Show compiler version |
| `sibe help` | Show CLI help |

## Common Build Flags

- `--release`: Use the `@release` profile (`opt: 3`, `lto: true` by default).
- `--no-opt`: Disable optimization (`opt: 0`).
- `-O <level>`: Set optimization level (`0..3`).
- `--verify-ir`: Verify generated IR before emitting object files.
- `--no-cache`: Bypass the incremental object cache.
- `--target <triple>`: Cross-compile for a specific target triple.
- `-o <path>`: Specify the output binary path.
