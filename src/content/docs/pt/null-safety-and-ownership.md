---
title: Segurança contra null e posse
description: Tipos anuláveis (?T), distinção de ponteiros, estreitamento por fluxo e checagens estáticas.
order: 10
status: stable
---

Sibe verifica nulabilidade e posse estaticamente durante a análise semântica antes da geração de código.

## Tipos Anuláveis vs. Ponteiros

| Tipo | Significado |
| --- | --- |
| `string` | Valor obrigatório, não anulável |
| `?string` | Valor que pode ser `null` |
| `*Agency` | Ponteiro não nulo, sujeito a regras de validade e tempo de vida |
| `?*Agency` | Ponteiro que também pode ser `null` |

Tipos opcionais aninhados (`??T`) são rejeitados (`E0305`).

## Estreitamento por Fluxo de Controle

Um tipo `T` não pode conter `null`. Valores `?T` precisam ser verificados antes do uso (`E0301`). Checagens como `if x != null`, `if x == null : ...` e `while x != null` estreitam `?T` para `T` dentro do escopo protegido:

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

Comparar ou inicializar um tipo não opcional com `null` gera `E0303`. `null` sem tipo inferível gera `E0304`.

## Posse e Empréstimo

Para semântica de movimento, empréstimos e referências pendentes (`E0601`–`E0605`), veja [Posse e Empréstimo](/pt/docs/ownership-and-borrowing).
