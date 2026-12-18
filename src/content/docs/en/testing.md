---
title: Testing (@test)
description: Write unit and integration tests with @test and execute them using sibe test.
order: 7
---

Testing is built into the `sibe` CLI without external frameworks.

## Writing Tests

Mark test functions with `@test` and check conditions with `assert` and `assertEq`:

```sibe
import {
    std/bytes
    std/mem
}

@test
func test_buffer_contains() {
    let raw: mem.Arena = mem.createScratchArena()
    let a: *mem.Arena = &raw
    assert(bytes.strContains("sibe-lang", "sibe"), "expected substring match")
    assertEq(usize(4), usize(2 + 2))
    a.destroy()
}
```

## Running Tests

```bash
sibe test .
sibe test . filter_name
```

- `@test` functions inside regular modules are compiled and executed in test mode.
- Standalone `*_test.sib` files (such as files under `tests/`) are compiled only when running `sibe test`.
- Pass an optional filter argument to run matching tests.
