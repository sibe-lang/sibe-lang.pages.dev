---
title: Operators & Expressions
description: Complete operator reference and precedence table derived from the Sibe parser.
order: 9
status: stable
---

Operators are grouped below from lowest to highest precedence, matching the Sibe compiler parser.

## Precedence Table

| Precedence | Operators | Category |
| --- | --- | --- |
| 2 | `..` | Range |
| 3 | `\|\|` | Logical OR |
| 4 | `&&` | Logical AND |
| 5 | `\|` | Bitwise OR |
| 6 | `^` | Bitwise XOR |
| 7 | `&` | Bitwise AND |
| 8 | `==`, `!=` | Equality |
| 9 | `<`, `<=`, `>`, `>=` | Comparison |
| 10 | `<<`, `>>` | Bit shift |
| 11 | `+`, `-` | Addition / Subtraction |
| 12 | `*`, `/`, `%` | Multiplication / Division / Remainder |
| 13 | `as` | Type cast |
| 14 | `!`, `~`, `-`, `&`, `*` | Prefix unary / Borrow / Dereference |
| 15 | `()`, `[]`, `.` | Call / Index / Field & method access |

## Type Rules

- `!` requires a `bool` operand (`E0302`).
- `~` requires an integer operand (`E0206`).
- Unary `-` requires a numeric operand and cannot negate unsigned integers (`E0206`).
- Dereference `*` requires a pointer type (`E0207`) and cannot target `null` or an unchecked nullable value (`E0301`).
- Indexing `[]` requires an integer index (`E0207`) and an array or pointer target (`E0207`).

## Inline Conditional Expressions

Inline conditionals use `:` after each condition, `?:` for `elseif` branches, and `?` for the required final `else` branch in expression position:

```sibe
func sign(n: i32) string {
    if n < 0 : "negative" ?: n == 0 : "zero" ? "positive"
}
```

Both branches of an inline conditional must have compatible types (`E0202`).
