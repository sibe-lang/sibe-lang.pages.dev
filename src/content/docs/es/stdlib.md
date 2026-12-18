---
title: Resumen y E/S
description: Resumen de la biblioteca estándar, cadenas, hash y archivos en std/.
order: 9
---

The Sibe standard library lives in `std/`. `println` is built into the language and does not require an import.

## Available Modules

- **Text, Buffers & Hashing**: `std/bytes`, `std/hash`, `std/json`
- **Collections & Memory**: `std/list`, `std/map`, `std/mem`
- **I/O & OS**: `std/io`, `std/os`, `std/time`
- **Networking & Concurrency**: `std/net`, `std/http`, `std/thread`, `std/atomic`

## Example: Strings, Hashing, and File I/O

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
