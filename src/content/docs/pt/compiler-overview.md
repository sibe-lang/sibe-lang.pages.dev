---
title: Visão Geral do Compilador
description: Pipeline conceitual de como o compilador Sibe transforma código-fonte em executáveis nativos.
order: 21
status: stable
---

O compilador Sibe lê arquivos `.sib` e manifestos `sibe.gtt`, valida tudo estaticamente e gera executáveis nativos, arquivos objeto ou saída intermediária.

## Etapas do Pipeline

```text
Código-fonte Sibe (.sib + sibe.gtt)
       |
       v
Análise Léxica
       |
       v
Parsing
       |
       v
Análise Semântica
  - Checagem de tipos
  - Segurança contra null e estreitamento
  - Posse, movimentos e empréstimos
  - Checagem de visibilidade
       |
       v
Representação Intermediária
       |
       v
Otimização e Geração de Código
       |
       v
Linkagem Nativa
       |
       v
Executável Nativo
```

## Resumo

1. **Análise Léxica**: Converte o texto em tokens rastreando arquivo, linha e coluna.
2. **Parsing**: Constrói a árvore sintática e reporta erros como `E0101` e `E0102`.
3. **Análise Semântica**: Valida tipos (`E0201`–`E0209`), segurança contra null (`E0301`–`E0305`), posse (`E0601`–`E0605`) e visibilidade (`E0701`–`E0702`).
4. **Representação Intermediária**: Gera a representação interna verificável com `--verify-ir`.
5. **Otimização e Geração de Código**: Aplica o nível de otimização do perfil (`opt: 0`–`3`) com cache incremental por hash.
6. **Linkagem Nativa**: Combina objetos gerados e a biblioteca padrão embutida no executável final.

Veja [Erros do Compilador](/pt/docs/compiler-errors) para a lista completa de códigos.
