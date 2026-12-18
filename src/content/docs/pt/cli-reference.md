---
title: Referência da CLI
description: Referência completa dos comandos e flags da interface de linha de comando sibe.
order: 8
---

Todas as tarefas do compilador e do projeto são invocadas pelo comando `sibe`:

```bash
sibe <command> [target] [options]
```

## Comandos

| Comando | Descrição |
| --- | --- |
| `sibe init [name] [--lib]` | Inicializa `sibe.gtt` e `src/main.sib` (ou `src/lib.sib` com `--lib`) |
| `sibe build [target] [options]` | Compila um binário nativo, arquivo objeto ou IR |
| `sibe run [target] [-- args...]` | Compila e executa o binário alvo |
| `sibe test [target] [filter]` | Compila e executa funções `@test` |
| `sibe check [--syntax] [target]` | Verifica tipos e empréstimos (ou `--syntax` em diretórios) |
| `sibe add <pkg> <spec>` | Adiciona ou atualiza uma dependência no `sibe.gtt` |
| `sibe fmt [target]` | Formata um manifesto `sibe.gtt` |
| `sibe clean` | Limpa artefatos de build em cache |
| `sibe version` | Mostra a versão do compilador |
| `sibe help` | Mostra a ajuda da CLI |

## Flags comuns de compilação

- `--release`: Usa o perfil `@release` (`opt: 3`, `lto: true` por padrão).
- `--no-opt`: Desativa otimizações (`opt: 0`).
- `-O <nível>`: Define o nível de otimização (`0..3`).
- `--verify-ir`: Verifica a IR gerada antes de emitir arquivos objeto.
- `--no-cache`: Ignora o cache incremental de objetos.
- `--target <triple>`: Compila de forma cruzada para um alvo específico.
- `-o <caminho>`: Define o caminho do binário de saída.
