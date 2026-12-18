---
title: Functions & Control Flow
description: Functions, expression blocks, conditionals, loops, and built-in println.
order: 4
---

Functions are declared with `func`. The final expression in a block is its return value, or `return` can exit early.

## Functions and Built-in `println`

`println` is built into the language and supports both **positional placeholders** (`{}`) and **string interpolation** (`{variable}`), as well as escaped braces (`{{` and `}}`). It is not imported from `std/io`.

```sibe
// Functions return their final expression automatically
func add(x: i32, y: i32) i32 {
    x + y
}

func max(a: i32, b: i32) i32 {
    if a > b {
        return a
    }
    b
}

// Executables start in func main()
func main() {
    name := "Sibe"
    println("Hello, {name}")
    println("add: {}, max: {}", add(3, 4), max(9, 2))
}
```

## Conditionals and Inline Expressions

`if` can be used as a statement or an inline expression. In inline conditionals, `:` separates a condition from its result, `?:` introduces an `elseif` branch, and `?` introduces the final `else` branch. Multiple `?:` branches and nested conditionals are supported:

```sibe
func pick(flag: bool) i32 {
    if flag : 10 ? 20
}

func classify(n: i32) string {
    if n < 0 : "negative" ?: n == 0 : "zero" ? "positive"
}

func grade(score: i32) string {
    if score >= 90 : "A" ?: score >= 80 : "B" ?: score >= 70 : "C" ? "F"
}

func nested(a: bool, b: bool) i32 {
    if a : if b : 1 ? 2 ? 3
}
```

In expression position, the final `?` `else` branch is required. Single-statement `if cond : stmt` keeps `else` optional.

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
