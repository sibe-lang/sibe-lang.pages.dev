---
title: Estrutura de Projeto
description: Organização padrão de diretórios para aplicações e bibliotecas Sibe.
order: 3
status: stable
---

Um projeto Sibe gira em torno do manifesto `sibe.gtt` e de um diretório `src/` com arquivos `.sib`.

## Aplicação

Crie uma nova aplicação com `sibe init my-app`:

```text
my-app/
├── sibe.gtt
└── src/
    └── main.sib
```

- `sibe.gtt` declara os metadados do pacote, o arquivo de entrada (`src/main.sib`), as dependências e os perfis de compilação.
- `src/main.sib` contém a função `func main()` do executável.

## Biblioteca

Crie uma biblioteca com `sibe init my-lib --lib`:

```text
my-lib/
├── sibe.gtt
└── src/
    └── lib.sib
```

Bibliotecas usam `@lib` em `sibe.gtt` e não exigem `func main()`.

## Módulos e Testes

Projetos maiores organizam o código em subdiretórios dentro de `src/` e mantêm testes em módulos comuns ou em arquivos `*_test.sib`:

```text
my-app/
├── sibe.gtt
├── src/
│   ├── main.sib
│   ├── model/
│   │   └── user.sib
│   └── support/
│       └── format.sib
└── tests/
    └── user_test.sib
```

Veja [Referência do Manifesto](/pt/docs/manifest) e [Módulos e Imports](/pt/docs/modules-and-imports).
