---
title: Compiler Errors
description: Reference of real error codes emitted by the Sibe compiler.
order: 20
status: stable
---

The Sibe compiler formats diagnostics with the source file, line, column, error code, category, message, and optional suggested fix. All codes listed below are taken directly from the compiler implementation.

## Syntax & Parsing Errors

| Code | Category | Meaning |
| --- | --- | --- |
| `E0101` | Syntax | General syntax or parse error (unexpected token or malformed construct) |
| `E0102` | Declaration | Invalid declaration syntax (for example, mixing `let`/`const` with `:=`/`:==`, missing `let`/`const` on a typed binding, or using `:=`/`:==` for reassignment instead of `=`) |

## Resolution & Redeclaration Errors

| Code | Category | Meaning |
| --- | --- | --- |
| `E0106` | Redeclaration | Duplicate variable, struct, enum, function, or field name |
| `E0107` | Resolution | Undefined variable or format interpolation variable |
| `E0109` | Resolution | Undefined function or package function |
| `E0112` | Field | Undefined field, unknown field in struct literal, or field access on a non-struct |

## Type & Mutability Errors

| Code | Category | Meaning |
| --- | --- | --- |
| `E0201` | Type | Unknown type name in declaration, parameter, return type, field, or `sizeof` |
| `E0202` | Type | Type mismatch in declaration, assignment, call, `assert`, `assertEq`, array literal, struct literal, `if` branch, or return |
| `E0204` | Mutability | Cannot assign to an immutable constant (`const` or `:==`) |
| `E0205` | Type | Incompatible binary operand or ordering types |
| `E0206` | Type | Invalid unary operand (`~` on non-integer, `-` on non-numeric or unsigned integer) |
| `E0207` | Type | Invalid dereference or indexing (non-pointer dereference, non-integer index, non-indexable target) |
| `E0209` | Cycle | Recursive struct embeds itself by value (infinite size); use a pointer `*` |

## Null Safety Errors

| Code | Category | Meaning |
| --- | --- | --- |
| `E0301` | Null safety | Using, dereferencing, calling, indexing, matching, or passing `null` or an unchecked `?T` value where a non-optional `T` is required |
| `E0302` | Type | Operator `!` requires a `bool` operand |
| `E0303` | Null safety | Comparing or initializing a non-optional type with `null` |
| `E0304` | Null safety | Cannot infer concrete type from untyped `null` (add an explicit `?T` annotation) |
| `E0305` | Type | Nested optional type (`??T`) is not allowed |

## Control Flow, Calls & Signatures

| Code | Category | Meaning |
| --- | --- | --- |
| `E0407` | Control | `break` or `continue` used outside a loop |
| `E0502` | Call | Unsupported message type in `assert` or `assertEq` |
| `E0503` | Method | Calling a method on a non-struct/non-enum value |
| `E0504` | Method | Undefined method |
| `E0505` | Signature | Invalid `@test` signature (`@test` functions must take 0 parameters and cannot be `extern`) |

## Ownership, Borrowing & Lifetime Errors

| Code | Category | Meaning |
| --- | --- | --- |
| `E0601` | Ownership | Use of an uninitialized variable |
| `E0602` | Ownership | Use or borrow of a moved/freed value, moving out of a borrowed variable, or moving an outer variable inside a loop |
| `E0603` | Ownership | Taking a mutable borrow of an immutable variable |
| `E0604` | Ownership | Conflicting borrow (mutable while borrowed, immutable while mutably borrowed, or assignment while borrowed) |
| `E0605` | Ownership | Returning or escaping a reference/pointer to a local variable |

## Visibility Errors

| Code | Category | Meaning |
| --- | --- | --- |
| `E0701` | Visibility | `pub` used on a local variable |
| `E0702` | Visibility | Accessing a private function, method, field, struct, or enum from another module |
