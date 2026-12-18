---
title: Null safety e posse
description: Tipos anuláveis (?T), estreitamento no fluxo de controle, posse e empréstimos.
order: 5
---

O Sibe verifica nulidade e posse estaticamente durante a análise semântica antes da geração de código.

## Tipos anuláveis (`?T`)

Um tipo simples `T` não aceita `null`. Valores que podem estar ausentes usam `?T` e precisam ser verificados contra `null` antes de serem usados como `T`. Checagens no fluxo de controle (`if x != null`, `if x == null : ...`, `while x != null`) estreitam `?T` para `T` dentro do escopo protegido:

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

## Posse e verificação de empréstimos

O compilador rastreia posse de variáveis, movimentações e empréstimos entre blocos e laços. Usar um valor após movê-lo ou retornar referências inválidas é rejeitado na compilação com código de erro, arquivo, linha, coluna e sugestão de correção.
