---
title: Manifesto do projeto (sibe.gtt)
description: Configure pacotes, dependências SemVer e perfis de build no sibe.gtt.
order: 6
---

Todo projeto Sibe é configurado por um manifesto `sibe.gtt` na raiz do projeto.

## Exemplo completo

```gtt
// Configuração do alvo da aplicação (use @lib para bibliotecas reutilizáveis)
@app
name: example
description: Aplicação de exemplo em Sibe
version: 0.1.0
syntax: 2026
entry: src/example.sib
authors: example
license: MIT
homepage: https://example.com

// Dependências externas no GitHub por SemVer e pacotes locais
// Restrições suportadas: exata (1.0.0), ~1.0.0, ^1.0.0, >=1.0.0, >1.0.0, <=1.0.0, <1.0.0
@deps
github/example/example: 1.0.0
github/example/utils: ^1.2.0
github/example/core: ~0.4.0
local_pkg: ../local-lib

// Perfis de build (@release, @dev, @no-opt) são sobrescritas opcionais sobre os padrões do compilador.
// Qualquer campo omitido mantém o padrão daquele perfil (campos válidos: opt, lto, debug).

// Perfil de release (sibe build --release)
@release
opt: 3
lto: true
debug: false

// Perfil de desenvolvimento (padrão para sibe build / sibe run)
@dev
opt: 0
lto: false
debug: true

// Perfil sem otimização (sibe build --no-opt)
@no-opt
opt: 0
lto: false
debug: true
```

## Seções

- **`@app`** / **`@lib`**: Define metadados do pacote (`name`, `description`, `version`, `syntax`, `entry`, `authors`, `license`, `homepage`). Use `@app` para executáveis e `@lib` para bibliotecas.
- **`@deps`**: Declara dependências no GitHub (`github/<owner>/<repo>`) com restrições SemVer estritas (`1.0.0`, `~1.0.0`, `^1.0.0`, `>=1.0.0`, `>1.0.0`, `<=1.0.0`, `<1.0.0`) ou pacotes locais (`../local-lib`). Pacotes do GitHub ficam em cache em `~/.sibe/cache/`.
- **`@release`**, **`@dev`**, **`@no-opt`**: Seções de perfil totalmente opcionais com padrões embutidos no compilador. Elas funcionam apenas como sobrescritas parciais: se você definir só um campo (por exemplo `@dev` apenas com `opt: 3`), somente esse campo é alterado enquanto `lto` e `debug` mantêm os valores padrão do perfil. Os campos válidos são `opt` (`0..3`), `lto` (`true`/`false`) e `debug` (`true`/`false`).

## Cache incremental

Os arquivos objeto ficam em cache pelo hash do código-fonte, assinatura do compilador, alvo e hash do manifesto, recompilando apenas o que mudou.
