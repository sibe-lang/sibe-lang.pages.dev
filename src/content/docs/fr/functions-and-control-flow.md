---
title: Fonctions et flux de contrôle
description: Fonctions, blocs d’expression, conditions, boucles et println.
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

## Conditions et expressions en ligne

`if` peut être utilisé comme instruction ou expression en ligne. Dans les conditions en ligne, `:` sépare la condition de son résultat, `?:` introduit une branche `elseif` et `?` introduit la branche finale `else`. Plusieurs branches `?:` et les conditions imbriquées sont prises en charge :

```sibe
func pick(flag: bool) i32 {
    if flag : 10 ? 20
}

func classify(n: i32) string {
    if n < 0 : "négatif" ?: n == 0 : "zéro" ? "positif"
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
