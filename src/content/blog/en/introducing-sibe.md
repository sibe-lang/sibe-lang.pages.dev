---
title: Introducing Sibe
description: A compiled language focused on predictable native binaries, clean syntax, and unified tooling.
date: 2026-12-17
author: Sibe Team
version: "0.1.0"
---

Sibe is a compiled programming language built around simplicity, safety, ergonomics, performance, and developer satisfaction.

## What Ships Today

- **Native binaries without a garbage collector**: Compile `.sib` programs directly to standalone executables with `sibe build`.
- **Unified `sibe` CLI**: Project scaffolding (`sibe init`), static checking (`sibe check`), built-in `@test` execution (`sibe test`), and manifest formatting (`sibe fmt`) live in one binary.
- **Declarative `sibe.gtt` manifests**: Configure entry points, local or versioned dependencies, and build profiles (`@release`, `@dev`, `@no-opt`) with hash-based incremental caching.
- **Editor tooling**: `whisker-ls` and `sibe-vscode` provide syntax highlighting, diagnostics, hover information, and go-to-definition.

Try Sibe directly in the [Playground](/playground) or follow the [Getting Started](/getting-started) guide to install it locally.
