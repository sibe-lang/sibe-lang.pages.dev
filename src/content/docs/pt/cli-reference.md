---
title: Referência da CLI
description: Referência completa da interface de linha de comando sibe.
order: 19
status: stable
---

Todas as tarefas do compilador e do projeto usam o comando `sibe`:

```bash
sibe <comando> [alvo] [opções]
```

## Comandos

| Comando | Descrição |
| --- | --- |
| `sibe init [nome] [--lib]` | Inicializa `sibe.gtt` e `src/main.sib` (ou `src/lib.sib` com `--lib`) |
| `sibe build [alvo] [opções]` | Compila executável nativo, objeto ou saída intermediária |
| `sibe run [alvo] [-- args...]` | Compila e executa o alvo |
| `sibe test [alvo] [filtro]` | Compila e executa funções `@test` |
| `sibe check [--syntax] [alvo]` | Checa tipos e empréstimos (ou `--syntax` em diretórios) |
| `sibe add <pkg> <spec>` | Adiciona ou atualiza dependência em `sibe.gtt` |
| `sibe fmt [alvo]` | Formata o manifesto `sibe.gtt` |
| `sibe update` | Atualiza `sibe` para a versão mais recente |
| `sibe uninstall [--yes\|-y]` | Desinstala `sibe`, remove `~/.sibe` e limpa o `PATH` |
| `sibe clean` | Limpa o cache de compilação |
| `sibe version` | Exibe a versão |
| `sibe help` | Exibe a ajuda |

## Flags Comuns de Build

- `--release`: Usa o perfil `@release` (`opt: 3`, `lto: true`, `debug: false`).
- `--no-opt`: Usa o perfil `@no-opt` (`opt: 0`, `lto: false`, `debug: true`).
- `-O <nível>`: Define o nível de otimização (`0..3`).
- `--verify-ir`: Verifica a representação intermediária antes de emitir objetos.
- `--no-cache`: Ignora o cache incremental.
- `--target <triple>`: Compilação cruzada para o alvo especificado.
- `-o <caminho>`: Define o caminho do binário final.
