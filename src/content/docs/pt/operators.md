---
title: Operadores e Expressões
description: Referência de operadores e tabela de precedência do parser da Sibe.
order: 9
status: stable
---

Os operadores abaixo estão ordenados da menor para a maior precedência, conforme o parser do compilador Sibe.

## Tabela de Precedência

| Precedência | Operadores | Categoria |
| --- | --- | --- |
| 2 | `..` | Intervalo |
| 3 | `\|\|` | OU lógico |
| 4 | `&&` | E lógico |
| 5 | `\|` | OU bit a bit |
| 6 | `^` | XOR bit a bit |
| 7 | `&` | E bit a bit |
| 8 | `==`, `!=` | Igualdade |
| 9 | `<`, `<=`, `>`, `>=` | Comparação |
| 10 | `<<`, `>>` | Deslocamento de bits |
| 11 | `+`, `-` | Adição / Subtração |
| 12 | `*`, `/`, `%` | Multiplicação / Divisão / Resto |
| 13 | `as` | Conversão de tipo |
| 14 | `!`, `~`, `-`, `&`, `*` | Unário / Empréstimo / Desreferência |
| 15 | `()`, `[]`, `.` | Chamada / Índice / Campo e método |

## Regras de Tipo

- `!` exige um operando `bool` (`E0302`).
- `~` exige um inteiro (`E0206`).
- `-` unário exige operando numérico e não pode negar inteiros sem sinal (`E0206`).
- Desreferência `*` exige um ponteiro (`E0207`) e não pode operar em `null` ou valor anulável sem verificação (`E0301`).
- Indexação `[]` exige índice inteiro (`E0207`) e alvo array ou ponteiro (`E0207`).

## Condicionais Inline

Condicionais inline usam `:` após cada condição, `?:` para ramos `elseif` e `?` para o ramo final `else` obrigatório em posição de expressão:

```sibe
func sign(n: i32) string {
    if n < 0 : "negative" ?: n == 0 : "zero" ? "positive"
}
```

Os ramos devem ter tipos compatíveis (`E0202`).
