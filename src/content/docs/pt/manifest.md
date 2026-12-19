---
title: Referência do Manifesto (sibe.gtt)
description: Referência completa do manifesto declarativo sibe.gtt.
order: 17
status: stable
---

Todo projeto Sibe usa um manifesto `sibe.gtt` na raiz. Os cabeçalhos de seção começam com `@` em sua própria linha e **não** usam chaves de abertura ou fechamento (`{` / `}`).

## Exemplo

```gtt
@app
name: my-app
description: Example application
version: 0.1.1
syntax: 2026
entry: src/main.sib
license: MIT

@deps
my-lib: ../my-lib

@release
opt: 3
lto: true
verify-ir: false
debug: false

@dev
opt: 1
lto: false
verify-ir: false
debug: true

@no-opt
opt: 0
lto: false
verify-ir: false
debug: true
```

## Seções

- **`@app` / `@lib`**: Metadados do pacote (`name`, `description`, `version`, `syntax`, `entry`, `authors`, `license`, `homepage`).
- **`@deps`**: Dependências locais ou versionadas (`sibe add <pkg> <spec>`).
- **`@dev`**, **`@release`**, **`@no-opt`**: Perfis com `opt` (`0`–`3`), `lto`, `verify-ir` e `debug` (`true` por padrão em `@dev`/`@no-opt`, `false` em `@release`).

Formate qualquer manifesto com `sibe fmt`.
