---
title: Visão geral e E/S
description: Visão geral da biblioteca padrão, bytes, hash e leitura/escrita de arquivos em std/.
order: 9
---

A biblioteca padrão do Sibe fica em `std/`. `println` já é embutido na linguagem e não exige importação.

## Módulos disponíveis

- **Texto, buffers e hash**: `std/bytes`, `std/hash`, `std/json`
- **Coleções e memória**: `std/list`, `std/map`, `std/mem`
- **E/S e sistema operacional**: `std/io`, `std/os`, `std/time`
- **Rede e concorrência**: `std/net`, `std/http`, `std/thread`, `std/atomic`

## Exemplo: strings, hash e arquivos

```sibe
import {
    std/bytes
    std/hash
    std/io
}

func main() {
    trimmed := bytes.strTrim("  sibe  ")
    digest := hash.sha256(trimmed)
    println("sha256: {}", digest)

    if io.writeFile("out.txt", trimmed) {
        res := io.readFile("out.txt")
        if res.ok {
            println("read: {}", res.text)
        }
    }
}
```
