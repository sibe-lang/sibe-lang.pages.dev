---
title: Funções e fluxo de controle
description: Funções, blocos de expressão, condicionais, laços e println embutido.
order: 4
---

Funções são declaradas com `func`. A última expressão de um bloco é seu valor de retorno, ou `return` pode encerrar antes.

## Funções e `println` embutido

`println` é embutido na linguagem e aceita tanto **marcadores posicionais** (`{}`) quanto **interpolação de string** (`{variavel}`), além de chaves escapadas (`{{` e `}}`). Ele não precisa ser importado de `std/io`.

```sibe
// Funções retornam a última expressão do bloco automaticamente
func add(x: i32, y: i32) i32 {
    x + y
}

func max(a: i32, b: i32) i32 {
    if a > b {
        return a
    }
    b
}

// Executáveis iniciam em func main()
func main() {
    name := "Sibe"
    println("Olá, {name}")
    println("add: {}, max: {}", add(3, 4), max(9, 2))
}
```

## Condicionais e expressão ternária

`if` pode ser usado como instrução ou expressão inline com `:` separando a condição do resultado e `?:` separando o ramo `else`. Condicionais inline também podem ser aninhadas para múltiplos ramos:

```sibe
func pick(flag: bool) i32 {
    if flag : 10 ?: 20
}

func classify(n: i32) string {
    if n < 0 : "negativo" ?: if n == 0 : "zero" ?: "positivo"
}
```

## Laços

Sibe possui laços `while` e laços `for` por intervalo (`0..N`):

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
