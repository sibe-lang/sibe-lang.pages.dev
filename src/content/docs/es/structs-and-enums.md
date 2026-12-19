---
title: Structs y Enums
description: Definición de estructuras de datos, métodos con impl y variantes enum.
order: 7
status: stable
---

Sibe usa `struct` para registros tipados, `impl` para métodos y `enum` para variantes.

## Structs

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

Las structs recursivas por valor están prohibidas (`E0209`). Usa un puntero (`*Node` o `?*Node`).

## Métodos con `impl`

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

Hacer `match` sobre un valor anulable sin comprobar `null` produce `E0301`.
