---
title: Ecossistema e Contribuição
description: Ferramentas oficiais do ecossistema Sibe e como trabalhar localmente nelas.
order: 22
status: stable
---

O projeto Sibe é organizado em repositórios dedicados na organização `sibe-lang`.

## Ferramentas

- **`sibe`**: Compilador, CLI, executor de testes e biblioteca padrão.
- **`sibe-setup`**: Instalador que detecta SO e arquitetura, baixa `sibe` e `whisker-ls` em `~/.sibe/bin` (`%USERPROFILE%\.sibe\bin` no Windows) e adiciona ao `PATH`.
- **`whisker-ls`**: Servidor de linguagem oficial com parsing, diagnósticos, indexação semântica e navegação.
- **`sibe-vscode`**: Extensão para Visual Studio Code com destaque de sintaxe para `.sib` e `.gtt`, snippets e integração com `whisker-ls`.

## Executando os Testes do Compilador

```bash
cd compiler
sibe test
```

## Diretrizes de Contribuição

- Mantenha mudanças focadas e execute `sibe check`, `sibe test` e `sibe build`.
- Atualize a documentação sempre que sintaxe, biblioteca padrão, flags de CLI ou códigos de erro mudarem.
- Preserve finais de linha LF.
