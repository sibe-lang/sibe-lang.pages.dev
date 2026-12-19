---
title: Compiler Overview
description: Conceptual pipeline of how the Sibe compiler turns source files into native executables.
order: 21
status: stable
---

The Sibe compiler reads `.sib` source files and `sibe.gtt` manifests, checks them statically, and produces native executables, object files, or intermediate output.

## Pipeline Stages

```text
Sibe Source Code (.sib + sibe.gtt)
       |
       v
Lexical Analysis
       |
       v
Parsing
       |
       v
Semantic Analysis
  - Type checking
  - Null safety & narrowing
  - Ownership, moves & borrows
  - Visibility checks
       |
       v
Intermediate Representation
       |
       v
Optimization & Code Generation
       |
       v
Native Linking
       |
       v
Native Executable
```

## Stage Summary

1. **Lexical Analysis**: Converts source text into tokens while tracking file, line, and column positions.
2. **Parsing**: Builds the syntax tree for declarations, expressions, inline conditionals, and control flow, reporting syntax errors such as `E0101` and `E0102`.
3. **Semantic Analysis**: Resolves names, validates types (`E0201`–`E0209`), enforces null safety (`E0301`–`E0305`), checks ownership and borrows (`E0601`–`E0605`), and enforces module visibility (`E0701`–`E0702`).
4. **Intermediate Representation**: Lowers validated modules into an internal representation that can be verified with `--verify-ir`.
5. **Optimization & Code Generation**: Applies the selected profile optimization level (`opt: 0` through `3`) and produces machine code object files, cached incrementally by hash.
6. **Native Linking**: Combines generated objects and embedded standard library code into the final executable.

## Diagnostics

Errors are formatted consistently with source location, error code, category, a short message, the offending line, and optional help text when available. See [Compiler Errors](/docs/compiler-errors) for the full code list.
