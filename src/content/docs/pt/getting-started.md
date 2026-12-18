---
title: Início rápido
description: Inicialize um projeto em Sibe e execute sibe check, sibe test e sibe build.
order: 2
---

Uma única CLI `sibe` cuida da criação de projetos, verificação de tipos, execução de testes, formatação e compilação nativa.

## Criando um projeto

Inicialize uma nova aplicação com `sibe init`:

```bash
sibe init hello
cd hello
```

Isso cria `sibe.gtt` e `src/main.sib`. Passe `--lib` para inicializar uma biblioteca (`src/lib.sib`).

```sibe
// Executáveis exigem um ponto de entrada func main() explícito
func main() {
    name :== "Sibe"
    println("Olá do {}!", name)
}
```

## Verificando, testando e compilando

```bash
sibe check .
sibe test .
sibe build
sibe run
```

- `sibe check` executa o parser, a verificação de tipos, o estreitamento de null safety e a verificação de empréstimos sem gerar binário.
- `sibe test` compila o alvo em modo de teste e executa todas as funções `@test`, incluindo arquivos `*_test.sib` avulsos.
- `sibe build` compila e linka um executável nativo.
- `sibe run` compila e executa o binário alvo, repassando argumentos após `--`.

Ao receber um diretório, o `sibe` resolve o ponto de entrada por `entry:` em `sibe.gtt`, depois `src/main.sib` e por fim `main.sib`.
