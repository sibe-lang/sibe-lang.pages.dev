---
title: Null Safety & Ownership
description: Nullable types (?T), pointer distinction, control-flow narrowing, and static checks.
order: 10
status: stable
---

Sibe checks nullability and ownership statically during semantic analysis before code generation.

## Nullable Types vs. Pointers

Sibe keeps nullability strictly separate from pointer validity:

| Type | Meaning |
| --- | --- |
| `string` | Required, non-nullable value |
| `?string` | Value that may be `null` |
| `*Agency` | Non-null pointer, subject to validity and lifetime rules |
| `?*Agency` | Pointer that may also be `null` |

Nested optional types (`??T`) are rejected (`E0305`).

## Control-Flow Narrowing

A plain type `T` cannot hold `null`. Values of type `?T` must be checked against `null` before being used, dereferenced, indexed, matched, or passed where `T` is expected (`E0301`). Checks such as `if x != null`, `if x == null : ...`, and `while x != null` narrow `?T` to `T` inside the guarded scope:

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

Comparing or initializing a non-optional type with `null` is rejected with `E0303`. Untyped `null` where no concrete type can be inferred is rejected with `E0304`.

## Ownership & Borrowing

For move semantics, borrows, mutable borrows, and dangling reference prevention (`E0601`–`E0605`), see [Ownership & Borrowing](/docs/ownership-and-borrowing).
