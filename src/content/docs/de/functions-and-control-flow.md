---
title: Funktionen & Kontrollfluss
description: Funktionen, Ausdrucksblöcke, Bedingungen, Schleifen und println.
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

## Bedingungen und Inline-Ausdrücke

`if` kann als Anweisung oder als Inline-Ausdruck verwendet werden. In Inline-Bedingungen trennt `:` die Bedingung vom Ergebnis, `?:` leitet einen `elseif`-Zweig ein und `?` den abschließenden `else`-Zweig. Mehrere `?:`-Zweige und verschachtelte Bedingungen werden unterstützt:

```sibe
func pick(flag: bool) i32 {
    if flag : 10 ? 20
}

func classify(n: i32) string {
    if n < 0 : "negativ" ?: n == 0 : "null" ? "positiv"
}

func nested(a: bool, b: bool) i32 {
    if a : if b : 1 ? 2 ? 3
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
