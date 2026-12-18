---
title: Variáveis e tipos
description: Declarações, mutabilidade, tipos primitivos, structs e métodos em Sibe.
order: 3
---

Sibe tem tipagem estática com inferência local e mutabilidade explícita.

## Declarações de variáveis

Quatro formas de declaração cobrem todas as combinações de mutabilidade e anotação de tipo:

| Forma | Mutabilidade | Tipo |
| --- | --- | --- |
| `let a: i32 = 8` | mutável | explícito |
| `a := 8` | mutável | inferido |
| `const b: i32 = 8` | imutável | explícito |
| `c :== 8` | imutável | inferido |

Formas mistas como `let a := 8` ou `const b :== 8` são rejeitadas em tempo de compilação.

## Tipos primitivos

Sibe oferece inteiros com e sem sinal de largura fixa (`i8`, `i16`, `i32`, `i64`, `isize`, `u8`, `u16`, `u32`, `u64`, `usize`), ponto flutuante (`f32`, `f64`), `bool`, `string`, ponteiros (`*T`) e tipos anuláveis (`?T`).

```sibe
// Quatro formas de declaração: mutável/imutável x explícito/inferido
func main() {
    let count: i32 = 8      // mutável, tipo explícito
    step := 2               // mutável, tipo inferido
    const limit: i32 = 100  // imutável, tipo explícito
    label :== "sibe"        // imutável, tipo inferido

    count = count + step
    if count <= limit {
        println("{}: {}", label, count)
    }
}
```

## Structs e blocos `impl`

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
