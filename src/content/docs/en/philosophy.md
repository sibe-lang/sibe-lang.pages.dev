---
title: Language Design & Philosophy
description: Core principles guiding Sibe's syntax, safety checks, and tooling.
order: 23
status: stable
---

Sibe is designed around straightforward syntax, early static safety checks, predictable native performance, and unified tooling.

## Core Principles

- **Simplicity**: Syntax stays compact and readable, with four explicit binding forms (`let`, `const`, `:=`, `:==`) and inline conditional expressions (`if cond : a ?: cond2 : b ? c`).
- **Static Safety**: Non-optional types cannot hold `null`. Pointers and references are checked for initialization, moves, borrow conflicts, and escaping locals before code generation.
- **Native Performance**: Programs compile directly to standalone native executables with hash-based incremental caching and configurable optimization profiles (`@dev`, `@no-opt`, `@release`).
- **Unified Workflow**: Project creation, type checking, formatting, testing, building, updating, and uninstalling are all provided through the single `sibe` binary.

## Stability Notes

Sibe is currently in the `0.1.x` series. Core features are actively tested, and breaking syntax improvements are documented in the release blog posts and updated across the compiler, standard library, editor tools, and documentation together.
