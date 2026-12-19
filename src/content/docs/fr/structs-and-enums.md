---
title: Structs et Enums
description: Définition des structures de données, des méthodes impl et des variantes enum.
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

Les structures récursives par valeur sont refusées (`E0209`). Utilisez un pointeur (`*Node` ou `?*Node`). Un `match` sur une valeur annulable exige d'abord une vérification contre `null` (`E0301`).
