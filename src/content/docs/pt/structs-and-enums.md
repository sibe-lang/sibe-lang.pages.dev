---
title: Structs e Enums
description: Definição de estruturas de dados, métodos com blocos impl e variantes enum.
order: 7
status: stable
---

Sibe usa `struct` para registros nomeados, `impl` para métodos e `enum` para tipos de variantes.

## Structs

Declare uma struct com campos tipados. Por padrão, os campos são privados fora do módulo, a menos que marcados com `pub`.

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

Structs recursivas não podem conter a si mesmas diretamente por valor (`E0209`). Use um ponteiro (`*Node` ou `?*Node`).

## Métodos com `impl`

Adicione métodos a uma struct ou enum em um bloco `impl`:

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

Defina um conjunto fixo de variantes com `enum`:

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

Fazer `match` em um valor anulável sem verificar `null` primeiro gera `E0301`.
