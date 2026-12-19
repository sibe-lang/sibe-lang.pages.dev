---
title: Erros do Compilador
description: Referência dos códigos de erro reais emitidos pelo compilador Sibe.
order: 20
status: stable
---

O compilador Sibe formata diagnósticos com arquivo, linha, coluna, código, categoria, mensagem e dica opcional. Todos os códigos abaixo vêm diretamente da implementação atual.

## Sintaxe e Parsing

| Código | Categoria | Significado |
| --- | --- | --- |
| `E0101` | Sintaxe | Erro geral de sintaxe ou parsing |
| `E0102` | Declaração | Sintaxe de declaração inválida (ex.: misturar `let`/`const` com `:=`/`:==`, omitir `let`/`const` em variável tipada ou usar `:=`/`:==` para reatribuição) |

## Resolução e Redeclaração

| Código | Categoria | Significado |
| --- | --- | --- |
| `E0106` | Redeclaração | Variável, struct, enum, função ou campo duplicado |
| `E0107` | Resolução | Variável indefinida ou variável ausente em formatação |
| `E0109` | Resolução | Função ou função de pacote indefinida |
| `E0112` | Campo | Campo indefinido ou acesso de campo em tipo não struct |

## Tipos e Mutabilidade

| Código | Categoria | Significado |
| --- | --- | --- |
| `E0201` | Tipo | Tipo desconhecido |
| `E0202` | Tipo | Incompatibilidade de tipos em declaração, atribuição, chamada, `assert`, `assertEq`, literal, ramo `if` ou retorno |
| `E0204` | Mutabilidade | Não é possível atribuir a uma constante imutável |
| `E0205` | Tipo | Operandos binários ou de ordenação incompatíveis |
| `E0206` | Tipo | Operando unário inválido (`~` em não inteiro, `-` em não numérico ou inteiro sem sinal) |
| `E0207` | Tipo | Desreferência ou indexação inválida |
| `E0209` | Ciclo | Struct recursiva por valor (tamanho infinito); use ponteiro `*` |

## Segurança contra Null

| Código | Categoria | Significado |
| --- | --- | --- |
| `E0301` | Null safety | Uso, desreferência, chamada, indexação, `match` ou passagem de `null` ou `?T` sem verificação |
| `E0302` | Tipo | Operador `!` exige `bool` |
| `E0303` | Null safety | Comparar ou inicializar tipo não opcional com `null` |
| `E0304` | Null safety | Não é possível inferir o tipo concreto de `null` |
| `E0305` | Tipo | Tipo opcional aninhado (`??T`) não é permitido |

## Controle de Fluxo, Chamadas e Assinaturas

| Código | Categoria | Significado |
| --- | --- | --- |
| `E0407` | Controle | `break` ou `continue` fora de laço |
| `E0502` | Chamada | Tipo de mensagem não suportado em `assert`/`assertEq` |
| `E0503` | Método | Chamada de método em tipo que não é struct nem enum |
| `E0504` | Método | Método indefinido |
| `E0505` | Assinatura | Assinatura `@test` inválida (não pode ter parâmetros nem ser `extern`) |

## Posse, Empréstimo e Tempo de Vida

| Código | Categoria | Significado |
| --- | --- | --- |
| `E0601` | Posse | Uso de variável não inicializada |
| `E0602` | Posse | Uso ou empréstimo de valor movido/liberado, mover variável emprestada ou mover variável externa dentro de laço |
| `E0603` | Posse | Empréstimo mutável de variável imutável |
| `E0604` | Posse | Empréstimo conflitante ou atribuição enquanto emprestado |
| `E0605` | Posse | Retornar ou escapar referência/ponteiro para variável local |

## Visibilidade

| Código | Categoria | Significado |
| --- | --- | --- |
| `E0701` | Visibilidade | `pub` em variável local |
| `E0702` | Visibilidade | Acesso a item privado de outro módulo |
