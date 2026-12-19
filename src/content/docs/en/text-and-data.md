---
title: Text & Data
description: API reference for std/bytes, std/hash, and std/json.
order: 14
status: stable
---

## `std/bytes`

Dynamic byte buffers, string helpers, UTF-8 decoding, and numeric parsing.

### Buffer Creation & Manipulation

| Signature | Description |
| --- | --- |
| `newBytes() Bytes` | Creates an empty byte buffer |
| `withCap(cap: usize) Bytes` | Creates a byte buffer with initial capacity |
| `fromString(s: string) Bytes` | Copies a string into a new buffer |
| `len(b: *Bytes) usize` | Returns the byte length |
| `isEmpty(b: *Bytes) bool` | Returns `true` if length is zero |
| `push(b: *Bytes, ch: u8)` | Appends a single byte |
| `appendStr(b: *Bytes, s: string)` | Appends a string |
| `appendLine(b: *Bytes, s: string)` | Appends a string followed by `\n` |
| `appendU64(b: *Bytes, v: u64)` | Formats and appends an unsigned integer |
| `appendI64(b: *Bytes, v: i64)` | Formats and appends a signed integer |
| `at(b: *Bytes, idx: usize) u8` | Returns the byte at `idx` |
| `clear(b: *Bytes)` | Clears buffer contents while keeping capacity |
| `toString(b: *Bytes) string` | Returns the buffer contents as a string |

### String Helpers & Parsing

- `strLen(s: string) usize`, `strEq(a: string, b: string) bool`, `strConcat(a: string, b: string) string`
- `strSlice(s: string, start: usize, end: usize) string`, `strSplit(s: string, sep: string) list.StrList`
- `strStartsWith(s: string, prefix: string) bool`, `strEndsWith(s: string, suffix: string) bool`, `strContains(haystack: string, needle: string) bool`
- `strTrim(s: string) string`, `strTrimLeft(s: string) string`, `strTrimRight(s: string) string`
- `strToLower(s: string) string`, `strToUpper(s: string) string`, `strReplace(s: string, oldSub: string, newSub: string) string`
- `parseBool(s: string) ?bool`, `parseU64(s: string) ?u64`, `parseI64(s: string) ?i64`, `parseF64(s: string) ?f64`

## `std/hash`

Non-cryptographic and cryptographic hashing functions.

| Signature | Description |
| --- | --- |
| `fnv1a64(s: string) u64` | Computes the 64-bit FNV-1a hash of a string |
| `fnv1a64Bytes(data: *u8, len: usize) u64` | Computes FNV-1a over raw bytes |
| `sha256(s: string) string` | Returns the lowercase hex SHA-256 digest |
| `sha256Bytes(data: *u8, len: usize) string` | Returns the SHA-256 digest of raw bytes |

## `std/json`

JSON parsing, inspection, and serialization.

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
