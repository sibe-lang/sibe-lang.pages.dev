---
title: Solução de Problemas
description: Soluções para problemas comuns de instalação, CLI e compilação.
order: 4
status: stable
---

## Comando `sibe` não encontrado

Depois de executar `sibe-setup`, abra um novo terminal para que o `PATH` atualizado seja carregado.

- **Windows**: confira se `%USERPROFILE%\.sibe\bin` está no `PATH` do usuário e execute `sibe.exe version`.
- **Linux e macOS**: confira se `.profile`, `.bashrc` ou `.zshrc` adiciona `$HOME/.sibe/bin` ao `PATH` e execute `sibe version`.

## Falta `func main()` ao compilar executável

Aplicações exigem uma `func main()` explícita no arquivo de entrada. Bibliotecas (`@lib`), `sibe check` em módulos não executáveis e `sibe test` não exigem `func main()`.

## Cache de compilação desatualizado

Se suspeitar de artefatos antigos no cache, limpe ou ignore o cache:

```bash
sibe clean
sibe build --no-cache
```

## Atualizar ou desinstalar a Sibe

```bash
sibe update
sibe uninstall
```

Passe `--yes` (ou `-y`) para `sibe uninstall` para pular a confirmação interativa.

## Erros do compilador

Todo erro estático exibe arquivo, linha, coluna, código e mensagem. Consulte os códigos em [Erros do Compilador](/pt/docs/compiler-errors).
