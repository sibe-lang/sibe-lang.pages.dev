---
title: Quick Start
description: Initialize a Sibe project and run sibe check, sibe test, and sibe build.
order: 2
---

A single `sibe` CLI handles project initialization, type checking, testing, formatting, and native compilation.

## Creating a Project

Initialize a new application with `sibe init`:

```bash
sibe init hello
cd hello
```

This creates `sibe.gtt` and `src/main.sib`. Pass `--lib` to initialize a library project (`src/lib.sib`) instead.

```sibe
// Executables require an explicit func main() entry point
func main() {
    name :== "Sibe"
    println("Hello from {}!", name)
}
```

## Checking, Testing, and Building

```bash
sibe check .
sibe test .
sibe build
sibe run
```

- `sibe check` runs parsing, type checking, null-safety narrowing, and borrow checking without emitting a binary.
- `sibe test` compiles the target in test mode and executes every `@test` function, including standalone `*_test.sib` files.
- `sibe build` compiles and links a native executable.
- `sibe run` builds and executes the target binary, forwarding arguments after `--`.

When given a directory, `sibe` resolves the entry point from `entry:` in `sibe.gtt`, then `src/main.sib`, then `main.sib`.
