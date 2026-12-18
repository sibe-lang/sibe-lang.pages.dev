---
title: Sibe 0.1.1
description: Nova sintaxe de condicionais inline, formatação de strings verificada, opção debug no manifesto e atualizações no ecossistema.
date: 2026-12-18
author: Equipe Sibe
version: "0.1.1"
---

Sibe 0.1.1 já está disponível. Esta versão traz uma sintaxe mais clara para condicionais inline, confirma o suporte a formatação de strings e `debug:` no manifesto, e atualiza `whisker-ls` e `sibe-vscode`.

## Condicionais inline

Expressões `if` inline agora suportam múltiplos ramos `elseif` com `?:` e usam `?` para o ramo final `else`:

```sibe
func pick(flag: bool) i32 {
    if flag : 10 ? 20
}

func classify(n: i32) string {
    if n < 0 : "negativo" ?: n == 0 : "zero" ? "positivo"
}

func nested(a: bool, b: bool) i32 {
    if a : if b : 1 ? 2 ? 3
}
```

Em posição de expressão, o ramo final `?` é obrigatório. Na forma de instrução única `if cond : stmt`, o `else` continua opcional.

## Formatação de strings e opção debug

- Interpolação (`"{name}"`), formatação posicional (`"{}", name`) e chaves escapadas (`{{literal}}`) funcionam de forma consistente.
- O campo `debug:` em `sibe.gtt` controla a preservação de informações de depuração nos perfis `@dev`, `@no-opt` e `@release`.

## Atualizações no ecossistema

- O compilador `sibe`, a biblioteca padrão e os exemplos foram atualizados para `0.1.1` e para a nova sintaxe de condicionais inline.
- O `whisker-ls` suporta a nova sintaxe e informa a versão `0.1.1`.
- O `sibe-vscode` atualizou os snippets de condicionais inline e o destaque de `debug:` em arquivos `.gtt`.
- O `sibe-setup` e a página de instalação agora apontam para `0.1.1`.

Acesse [Primeiros passos](/pt/getting-started) para instalar ou atualizar a Sibe, ou teste a nova sintaxe no [Playground](/pt/playground).
