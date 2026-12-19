---
title: Modules & Imports
description: Organizing Sibe code into modules, importing packages, and controlling visibility.
order: 8
status: stable
---

Each `.sib` file participates in the project module graph. Import modules from the standard library, the current project, or declared dependencies using an `import` block.

## Import Syntax

Import a single module on one line:

```sibe
import std/list
```

Or import multiple modules together in a block:

```sibe
import {
    std/bytes
    std/io
    std/list
    model/user
}
```

Module items are accessed through the module's final path segment, such as `io.readFile(...)` or `list.newStrList()`.

## Visibility

Top-level structs, enums, functions, methods, and struct fields can be exported with `pub`. A `pub { ... }` block can group multiple public declarations:

```sibe
pub {
    struct Config {
        pub port: u16
    }

    func defaultConfig() Config {
        Config{port: 8080}
    }
}
```

- Using `pub` on a local variable is rejected (`E0701`).
- Accessing a private function, method, field, struct, or enum from another module is rejected (`E0702`).

## Dependencies

External and local package dependencies are declared under `@deps` in `sibe.gtt` or added with `sibe add <pkg> <spec>`. See [Manifest Reference](/docs/manifest) for details.
