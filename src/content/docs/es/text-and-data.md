---
title: Texto y Datos
description: Referencia de API para std/bytes, std/hash y std/json.
order: 14
status: stable
---

## `std/bytes`

Buffers dinámicos de bytes, utilidades de cadenas, decodificación UTF-8 y conversión numérica (`newBytes`, `withCap`, `fromString`, `len`, `isEmpty`, `push`, `appendStr`, `appendLine`, `appendU64`, `appendI64`, `at`, `clear`, `toString`, `strLen`, `strEq`, `strConcat`, `strSlice`, `strSplit`, `strStartsWith`, `strEndsWith`, `strContains`, `strTrim`, `strToLower`, `strToUpper`, `strReplace`, `parseBool`, `parseU64`, `parseI64`, `parseF64`).

## `std/hash`

- `fnv1a64(s: string) u64` y `fnv1a64Bytes(data: *u8, len: usize) u64`
- `sha256(s: string) string` y `sha256Bytes(data: *u8, len: usize) string`

## `std/json`

```sibe
import {
    std/json
}

func main() {
    parsed := json.parse("{\"name\": \"Sibe\", \"ok\": true}")
    if parsed.ok {
        name := parsed.value.getStr("name")
        if name != null {
            println("name = {}", name)
        }
    }
}
```
