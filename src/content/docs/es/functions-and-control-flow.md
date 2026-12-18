---
title: Funciones y control de flujo
description: Funciones, bloques de expresión, condicionales, bucles y println.
order: 4
---

Functions are declared with `func`. The final expression in a block is its return value, or `return` can exit early.

## Functions and Built-in `println`

`println` is built into the language and supports `{}` formatting placeholders. It is not imported from `std/io`.

```sibe
func add(x: i32, y: i32) i32 {
    x + y
}

func max(a: i32, b: i32) i32 {
    if a > b {
        return a
    }
    b
}

func main() {
    println("add: {}, max: {}", add(3, 4), max(9, 2))
}
```

## Conditionals and Ternary Expressions

`if` can be used as a statement or an inline expression:

```sibe
func pick(flag: bool) i32 {
    if flag : 10 ?: 20
}
```

## Loops

Sibe supports `while` loops and `for` range loops (`0..N`):

```sibe
func main() {
    for i in (0..5) {
        println("i = {}", i)
    }

    let n: i32 = 3
    while n > 0 {
        n = n - 1
    }
}
```
