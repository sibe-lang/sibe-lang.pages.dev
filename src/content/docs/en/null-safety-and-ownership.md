---
title: Null Safety & Ownership
description: Nullable types (?T), control-flow narrowing, ownership moves, and borrow checks.
order: 5
---

Sibe checks nullability and ownership statically during semantic analysis before code generation.

## Nullable Types (`?T`)

A plain type `T` cannot hold `null`. Values that may be absent use `?T`, and must be checked against `null` before being used as `T`. Control-flow checks (`if x != null`, `if x == null : ...`, `while x != null`) narrow `?T` to `T` inside the guarded scope:

```sibe
struct Agency {
    model: ?string,
    value: i16
}

impl Agency {
    func getModel(a: *Agency) string {
        if a.model == null : a.model = "default"
        a.model
    }
}

func main() {
    agency := Agency{model: null, value: 42}
    println("{}", agency.getModel())
}
```

## Ownership and Borrow Checking

The compiler tracks variable ownership, moves, and borrows across blocks and loops. Using a value after it has been moved or returning invalid references is rejected at compile time with an error code, file, line, column, and suggested fix.
