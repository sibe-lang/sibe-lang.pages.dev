---
title: Posse e Empréstimo
description: Semântica de movimento, empréstimos, empréstimos mutáveis e prevenção de referências pendentes.
order: 11
status: stable
---

Durante a análise semântica, o compilador Sibe rastreia inicialização, movimentos, liberações, empréstimos e tempo de vida de referências estaticamente.

## Inicialização

Ler uma variável antes de inicializá-la é rejeitado com `E0601`.

## Semântica de Movimento

Quando um valor é movido ou liberado, leituras ou empréstimos posteriores são rejeitados com `E0602`:

- Uso de valor movido.
- Uso após liberação.
- Mover uma variável que possui empréstimos ativos.
- Mover dentro de um laço uma variável declarada fora dele.
- Emprestar um valor movido ou liberado.

## Empréstimos e Empréstimos Mutáveis

- Tomar empréstimo mutável de uma variável imutável (`const` ou `:==`) é rejeitado com `E0603`. Declare com `let` ou `:=`.
- Empréstimos conflitantes são rejeitados com `E0604`:
  - Empréstimo mutável enquanto já emprestado.
  - Empréstimo imutável enquanto emprestado de forma mutável.
  - Atribuição enquanto existem empréstimos ativos.

## Referências e Ponteiros Pendentes

O compilador rejeita com `E0605` referências ou ponteiros que sobreviveriam à variável local apontada:

- Retornar referência para variável local.
- Retornar ponteiro apontando para variável local.
- Atribuir referência de variável local interna a um escopo externo.

Retorne valores por cópia quando os dados precisarem sobreviver à função ou ao bloco atual.

## Relacionados

Veja [Segurança contra null e posse](/pt/docs/null-safety-and-ownership) e [Erros do Compilador](/pt/docs/compiler-errors).
