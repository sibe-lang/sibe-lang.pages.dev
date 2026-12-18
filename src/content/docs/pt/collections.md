---
title: Coleções (List e Map)
description: Listas dinâmicas (StrList, U8List, UsizeList, PtrList) e mapas hash StrMap.
order: 10
---

Os módulos `std/list` e `std/map` fornecem listas dinâmicas tipadas e tabelas hash com chave `string`.

## Listas (`std/list`)

`std/list` oferece `StrList`, `U8List`, `UsizeList` e `PtrList` com `push`, `get`, `set`, `insert`, `removeAt`, `contains`, `indexOf`, `len` e `clone`:

```sibe
import {
    std/list
}

func main() {
    items := list.newStrList()
    items.push("alpha")
    items.push("gamma")
    items.insert(1, "beta")
    println("joined: {}", items.join(","))
}
```

## Mapas hash (`std/map`)

`std/map` oferece `StrMap` com `setStr`, `setU64`, `setPtr`, `getU64`, `getPtr`, `has`, `remove`, `len` e `clone`:

```sibe
import {
    std/map
}

func main() {
    cfg := map.newStrMap()
    cfg.setStr("mode", "fast")
    if cfg.has("mode") {
        println("mode configured (len={})", cfg.len())
    }
}
```
