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

## Condicionales y expresiones en línea

`if` puede usarse como sentencia o como expresión en línea. En las condicionales en línea, `:` separa la condición de su resultado, `?:` introduce una rama `elseif` y `?` introduce la rama final `else`. Se admiten múltiples ramas `?:` y condicionales anidadas:

```sibe
func pick(flag: bool) i32 {
    if flag : 10 ? 20
}

func classify(n: i32) string {
    if n < 0 : "negativo" ?: n == 0 : "cero" ? "positivo"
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
