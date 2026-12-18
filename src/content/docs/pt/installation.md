---
title: Instalação
description: Instale o Sibe com o sibe-setup, arquivos manuais ou compile do código-fonte.
order: 1
---

O Sibe é distribuído como um único executável `sibe` acompanhado da pasta da biblioteca padrão `std/` para Windows, Linux e macOS.

## Usando o `sibe-setup`

O instalador [sibe-setup](https://github.com/sibe-lang/sibe-setup) baixa a release mais recente para o seu sistema e arquitetura em `~/.sibe/bin/` (`%USERPROFILE%\.sibe\bin\` no Windows) e configura o `PATH`.

Baixe o binário para o seu sistema em [github.com/sibe-lang/sibe/releases](https://github.com/sibe-lang/sibe/releases), execute-o e verifique em um novo terminal:

```bash
sibe version
```

No Windows:

```powershell
sibe.exe version
```

## Instalação manual por arquivo

1. Baixe o arquivo de release para o seu sistema e arquitetura (`windows`, `linux`, `macos` em `x86_64`, `x86`, `aarch64`) em [github.com/sibe-lang/sibe/releases](https://github.com/sibe-lang/sibe/releases).
2. Extraia de forma que `sibe` (`sibe.exe` no Windows) e `std/` fiquem na mesma pasta.
3. Adicione essa pasta ao seu `PATH`.

## Atualizando e desinstalando

Atualize uma instalação existente para a última release:

```bash
sibe update
```

Remova o Sibe (`~/.sibe` / `%USERPROFILE%\.sibe` e a entrada no `PATH`):

```bash
sibe uninstall
```

Passe `--yes` (ou `-y`) para pular a confirmação interativa.

## Compilando a partir do código-fonte

Compilar o compilador a partir do código-fonte exige um executável `sibe` já disponível no seu `PATH`. Para detalhes completos de configuração, consulte `BUILD.md` no repositório [sibe-lang/sibe](https://github.com/sibe-lang/sibe).

```bash
git clone https://github.com/sibe-lang/sibe.git
cd sibe/compiler
sibe test .
sibe build --release . -o ../sibe-new
```

## Localizando a biblioteca padrão

O `sibe` encontra a pasta `std/` automaticamente em relação ao executável e ao diretório de trabalho atual. Defina `SIBE_STD` para apontar explicitamente outro caminho.
