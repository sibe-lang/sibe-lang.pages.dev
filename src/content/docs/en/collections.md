---
title: Collections (List & Map)
description: Dynamic lists (StrList, U8List, UsizeList, PtrList) and StrMap hash maps.
order: 10
---

The `std/list` and `std/map` modules provide typed dynamic lists and string-keyed hash maps.

## Lists (`std/list`)

`std/list` provides `StrList`, `U8List`, `UsizeList`, and `PtrList` with `push`, `get`, `set`, `insert`, `removeAt`, `contains`, `indexOf`, `len`, and `clone`:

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

## Hash Maps (`std/map`)

`std/map` provides `StrMap` with `setStr`, `setU64`, `setPtr`, `getU64`, `getPtr`, `has`, `remove`, `len`, and `clone`:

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
