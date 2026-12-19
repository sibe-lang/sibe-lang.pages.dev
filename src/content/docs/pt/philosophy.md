---
title: Design e Filosofia da Linguagem
description: Princípios que orientam a sintaxe, a segurança e as ferramentas da Sibe.
order: 23
status: stable
---

Sibe é projetada em torno de sintaxe direta, checagens estáticas antecipadas, desempenho nativo previsível e ferramentas unificadas.

## Princípios

- **Simplicidade**: Sintaxe compacta com quatro formas explícitas de declaração (`let`, `const`, `:=`, `:==`) e condicionais inline (`if cond : a ?: cond2 : b ? c`).
- **Segurança Estática**: Tipos não opcionais não aceitam `null`. Ponteiros e referências são verificados quanto a inicialização, movimentos, empréstimos e referências pendentes.
- **Desempenho Nativo**: Compilação direta para executáveis nativos com cache incremental e perfis configuráveis (`@dev`, `@no-opt`, `@release`).
- **Fluxo Unificado**: Criação, checagem, formatação, testes, compilação, atualização e desinstalação vivem no binário `sibe`.

## Estabilidade

A Sibe está atualmente na série `0.1.x`. Recursos centrais são testados continuamente, e mudanças de sintaxe são documentadas nas notas do blog e atualizadas em todo o ecossistema.
