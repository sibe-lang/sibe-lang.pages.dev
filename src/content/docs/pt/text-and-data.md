---
title: Texto e Dados
description: Referência de API para std/bytes, std/hash e std/json.
order: 14
status: stable
---

## `std/bytes`

Buffers dinâmicos de bytes, utilitários de string, decodificação UTF-8 e conversão numérica.

### Criação e Manipulação

| Assinatura | Descrição |
| --- | --- |
| `newBytes() Bytes` | Cria um buffer de bytes vazio |
| `withCap(cap: usize) Bytes` | Cria um buffer com capacidade inicial |
| `fromString(s: string) Bytes` | Copia uma string para um novo buffer |
| `len(b: *Bytes) usize` | Retorna o tamanho em bytes |
| `isEmpty(b: *Bytes) bool` | Retorna `true` se o tamanho for zero |
| `push(b: *Bytes, ch: u8)` | Adiciona um único byte |
| `appendStr(b: *Bytes, s: string)` | Adiciona uma string |
| `appendLine(b: *Bytes, s: string)` | Adiciona uma string seguida de `\n` |
| `appendU64(b: *Bytes, v: u64)` | Formata e adiciona um inteiro sem sinal |
| `appendI64(b: *Bytes, v: i64)` | Formata e adiciona um inteiro com sinal |
| `at(b: *Bytes, idx: usize) u8` | Retorna o byte em `idx` |
| `clear(b: *Bytes)` | Limpa o conteúdo mantendo a capacidade |
| `toString(b: *Bytes) string` | Retorna o conteúdo como string |

### Utilitários de String e Parsing

- `strLen(s: string) usize`, `strEq(a: string, b: string) bool`, `strConcat(a: string, b: string) string`
- `strSlice(s: string, start: usize, end: usize) string`, `strSplit(s: string, sep: string) list.StrList`
- `strStartsWith(s: string, prefix: string) bool`, `strEndsWith(s: string, suffix: string) bool`, `strContains(haystack: string, needle: string) bool`
- `strTrim(s: string) string`, `strTrimLeft(s: string) string`, `strTrimRight(s: string) string`
- `strToLower(s: string) string`, `strToUpper(s: string) string`, `strReplace(s: string, oldSub: string, newSub: string) string`
- `parseBool(s: string) ?bool`, `parseU64(s: string) ?u64`, `parseI64(s: string) ?i64`, `parseF64(s: string) ?f64`

## `std/hash`

Funções de hash não criptográficas e criptográficas.

| Assinatura | Descrição |
| --- | --- |
| `fnv1a64(s: string) u64` | Calcula o hash FNV-1a de 64 bits de uma string |
| `fnv1a64Bytes(data: *u8, len: usize) u64` | Calcula FNV-1a sobre bytes brutos |
| `sha256(s: string) string` | Retorna o digest SHA-256 em hexadecimal minúsculo |
| `sha256Bytes(data: *u8, len: usize) string` | Retorna o digest SHA-256 de bytes brutos |

## `std/json`

Análise, inspeção e serialização JSON.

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
