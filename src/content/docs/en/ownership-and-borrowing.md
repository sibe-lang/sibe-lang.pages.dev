---
title: Ownership & Borrowing
description: Move semantics, borrows, mutable borrows, and dangling reference prevention.
order: 11
status: stable
---

During semantic analysis, the Sibe compiler tracks initialization, moves, frees, borrows, and reference lifetimes statically.

## Initialization

Reading a variable before it is initialized is rejected with `E0601`.

## Move Semantics

When a value is moved or freed, subsequent reads or borrows of that binding are rejected with `E0602`:

- Use of a moved value.
- Use after free.
- Moving out of a variable that currently has active borrows.
- Moving a variable declared outside a loop inside the loop body.
- Borrowing a moved or freed value.

## Borrowing and Mutable Borrowing

- Taking a mutable borrow of an immutable binding (`const` or `:==`) is rejected with `E0603`. Declare mutable bindings with `let` or `:=`.
- Conflicting borrows are rejected with `E0604`:
  - Taking a mutable borrow while already borrowed.
  - Taking an immutable borrow while mutably borrowed.
  - Assigning to a variable while active borrows exist.

## Dangling References and Pointers

The compiler rejects references or pointers that would outlive the local variable they target with `E0605`:

- Returning a reference to a local variable.
- Returning a pointer referencing a local variable.
- Assigning a reference to an inner-scope local variable into an outer-scope binding.

Return values directly by value when data must outlive the current function or block.

## Related

See [Null Safety & Ownership](/docs/null-safety-and-ownership) for the distinction between nullable types (`?T`) and pointers (`*T`, `?*T`), and [Compiler Errors](/docs/compiler-errors) for the complete `E0601`–`E0605` list.
