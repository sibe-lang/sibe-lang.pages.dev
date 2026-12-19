---
title: Módulos e Imports
description: Organização em módulos, importação de pacotes e controle de visibilidade.
order: 8
status: stable
---

Cada arquivo `.sib` faz parte do grafo de módulos do projeto. Use um bloco `import` para importar módulos da biblioteca padrão, do projeto atual ou de dependências declaradas.

## Sintaxe de Import

Importe um único módulo em uma linha:

```sibe
import std/list
```

Ou importe vários módulos em bloco:

```sibe
import {
    std/bytes
    std/io
    std/list
    model/user
}
```

Os itens do módulo são acessados pelo último segmento do caminho, como `io.readFile(...)` ou `list.newStrList()`.

## Visibilidade

Structs, enums, funções, métodos e campos podem ser exportados com `pub`. Um bloco `pub { ... }` agrupa várias declarações públicas:

```sibe
pub {
    struct Config {
        pub port: u16
    }

    func defaultConfig() Config {
        Config{port: 8080}
    }
}
```

- Usar `pub` em variável local é rejeitado (`E0701`).
- Acessar função, método, campo, struct ou enum privado de outro módulo é rejeitado (`E0702`).

## Dependências

Dependências locais ou versionadas são declaradas em `@deps` no `sibe.gtt` ou adicionadas com `sibe add <pkg> <spec>`. Veja [Referência do Manifesto](/pt/docs/manifest).
