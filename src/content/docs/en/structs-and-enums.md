---
title: Structs & Enums
description: Defining data structures, methods with impl blocks, and enum variants.
order: 7
status: stable
---

Sibe uses `struct` for named record types, `impl` for attaching methods, and `enum` for tagged variant types.

## Structs

Declare a struct with typed fields. Fields default to private outside their module unless marked `pub`.

```sibe
struct Point {
    pub x: i32,
    pub y: i32
}

func main() {
    p := Point{x: 3, y: 4}
    println("({}, {})", p.x, p.y)
}
```

Recursive structs cannot embed themselves directly by value (error `E0209`). Use a pointer (`*Node` or `?*Node`) for recursive links.

## Methods with `impl`

Attach methods to a struct or enum inside an `impl` block:

```sibe
struct Counter {
    pub value: i32
}

impl Counter {
    func inc(self: *Counter) {
        self.value = self.value + 1
    }

    func get(self: *Counter) i32 {
        self.value
    }
}

func main() {
    c := Counter{value: 0}
    c.inc()
    println("{}", c.get())
}
```

## Enums

Define a fixed set of variants with `enum`. Variants can be plain names, tuple payloads, or struct payloads:

```sibe
enum Status {
    Idle,
    Running,
    Failed
}

func label(s: Status) string {
    match s {
        Status.Idle => "idle",
        Status.Running => "running",
        Status.Failed => "failed"
    }
}

func main() {
    println("{}", label(Status.Running))
}
```

Matching on a nullable value without checking for `null` first is rejected with `E0301`.
