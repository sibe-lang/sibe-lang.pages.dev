---
title: Project Structure
description: Standard directory layout for Sibe applications and libraries.
order: 3
status: stable
---

A Sibe project is centered around a `sibe.gtt` manifest file and a `src/` directory containing `.sib` source files.

## Application Layout

Create a new application with `sibe init my-app`:

```text
my-app/
├── sibe.gtt
└── src/
    └── main.sib
```

- `sibe.gtt` declares the package metadata, entry file (`src/main.sib`), dependencies, and build profiles.
- `src/main.sib` contains the `func main()` entry point for the executable.

## Library Layout

Create a library project with `sibe init my-lib --lib`:

```text
my-lib/
├── sibe.gtt
└── src/
    └── lib.sib
```

Libraries use `@lib` in `sibe.gtt` and do not require a `func main()` function.

## Organizing Modules and Tests

Larger projects group related code into subdirectories under `src/` and place tests either inside regular modules or in `*_test.sib` files:

```text
my-app/
├── sibe.gtt
├── src/
│   ├── main.sib
│   ├── model/
│   │   └── user.sib
│   └── support/
│       └── format.sib
└── tests/
    └── user_test.sib
```

See [Manifest Reference](/docs/manifest) for all `sibe.gtt` fields and [Modules & Imports](/docs/modules-and-imports) for how files reference one another.
