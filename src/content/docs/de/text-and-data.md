---
title: Text & Daten
description: API-Referenz für std/bytes, std/hash und std/json.
order: 14
status: stable
---

## `std/bytes`

Dynamische Byte-Puffer, String-Funktionen, UTF-8-Dekodierung und Zahlen-Parsing (`newBytes`, `withCap`, `fromString`, `len`, `isEmpty`, `push`, `appendStr`, `appendLine`, `appendU64`, `appendI64`, `at`, `clear`, `toString`, `strLen`, `strEq`, `strConcat`, `strSlice`, `strSplit`, `strStartsWith`, `strEndsWith`, `strContains`, `strTrim`, `strToLower`, `strToUpper`, `strReplace`, `parseBool`, `parseU64`, `parseI64`, `parseF64`).

## `std/hash`

- `fnv1a64(s: string) u64` und `fnv1a64Bytes(data: *u8, len: usize) u64`
- `sha256(s: string) string` und `sha256Bytes(data: *u8, len: usize) string`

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
