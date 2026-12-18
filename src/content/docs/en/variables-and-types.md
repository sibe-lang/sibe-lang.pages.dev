---
title: Variables & Types
description: Declarations, mutability, primitive types, structs, and enums in Sibe.
order: 3
---

Sibe is statically typed with local type inference and explicit mutability.

## Variable Declarations

Four binding forms cover every combination of mutability and type annotation:

| Form | Mutability | Type |
| --- | --- | --- |
| `let a: i32 = 8` | mutable | explicit |
| `a := 8` | mutable | inferred |
| `const b: i32 = 8` | immutable | explicit |
| `c :== 8` | immutable | inferred |

Mixed forms such as `let a := 8` or `const b :== 8` are rejected at compile time.

## Primitive Types

Sibe provides fixed-width signed and unsigned integers (`i8`, `i16`, `i32`, `i64`, `isize`, `u8`, `u16`, `u32`, `u64`, `usize`), floating-point numbers (`f32`, `f64`), `bool`, `string`, pointers (`*T`), and nullable types (`?T`).

```sibe
// Four declaration forms: mutable/immutable x explicit/inferred
func main() {
    let count: i32 = 8      // mutable, explicit type
    step := 2               // mutable, inferred type
    const limit: i32 = 100  // immutable, explicit type
    label :== "sibe"        // immutable, inferred type

    count = count + step
    if count <= limit {
        println("{}: {}", label, count)
    }
}
```

## Structs and `impl` Blocks

```sibe
struct Point {
    x: i64,
    y: i64
}

impl Point {
    func sum(p: *Point) i64 {
        p.x + p.y
    }
}

func main() {
    pt := Point{x: 10, y: 20}
    println("sum = {}", pt.sum())
}
```
