---
title: Structs & Enums
description: Definition von Datenstrukturen, impl-Methoden und Enum-Varianten.
order: 7
status: stable
---

```sibe
struct Point {
    pub x: i32,
    pub y: i32
}

impl Point {
    func sum(self: *Point) i32 {
        self.x + self.y
    }
}

enum Status {
    Idle,
    Running,
    Failed
}

func main() {
    p := Point{x: 3, y: 4}
    println("sum = {}", p.sum())
}
```

Rekursive Structs per Wert sind verboten (`E0209`). Verwende Zeiger (`*Node` oder `?*Node`). `match` auf nullfähige Werte erfordert eine vorherige `null`-Prüfung (`E0301`).
