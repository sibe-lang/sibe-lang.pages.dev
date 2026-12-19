---
title: Texte et Données
description: Référence API pour std/bytes, std/hash et std/json.
order: 14
status: stable
---

## `std/bytes`

Tampons dynamiques d'octets, utilitaires de chaînes, décodage UTF-8 et conversion numérique (`newBytes`, `withCap`, `fromString`, `len`, `isEmpty`, `push`, `appendStr`, `appendLine`, `appendU64`, `appendI64`, `at`, `clear`, `toString`, `strLen`, `strEq`, `strConcat`, `strSlice`, `strSplit`, `strStartsWith`, `strEndsWith`, `strContains`, `strTrim`, `strToLower`, `strToUpper`, `strReplace`, `parseBool`, `parseU64`, `parseI64`, `parseF64`).

## `std/hash`

- `fnv1a64(s: string) u64` et `fnv1a64Bytes(data: *u8, len: usize) u64`
- `sha256(s: string) string` et `sha256Bytes(data: *u8, len: usize) string`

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
