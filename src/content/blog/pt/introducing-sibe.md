---
title: Apresentando o Sibe
description: Uma linguagem compilada focada em binários nativos previsíveis, sintaxe limpa e ferramentas unificadas.
date: 2026-12-17
author: Equipe Sibe
version: "0.1.0"
---

O Sibe é uma linguagem de programação compilada construída em torno de simplicidade, segurança, ergonomia, desempenho e satisfação ao programar.

## O que já está disponível

- **Binários nativos sem coletor de lixo**: Compile programas `.sib` diretamente para executáveis independentes com `sibe build`.
- **CLI unificada `sibe`**: Criação de projetos (`sibe init`), verificação estática (`sibe check`), execução de testes `@test` (`sibe test`) e formatação de manifestos (`sibe fmt`) em um único binário.
- **Manifestos `sibe.gtt` declarativos**: Configure pontos de entrada, dependências locais ou versionadas e perfis de build (`@release`, `@dev`, `@no-opt`) com cache incremental por hash.
- **Suporte em editores**: `whisker-ls` e `sibe-vscode` entregam realce de sintaxe, diagnósticos, informações ao passar o mouse e ir para a definição.

Experimente o Sibe no [Playground](/pt/playground) ou siga o guia de [Primeiros passos](/pt/getting-started) para instalar localmente.
