---
title: Null-Sicherheit & Besitz
description: Nullfähige Typen (?T), Zeiger-Unterscheidung und statische Prüfungen.
order: 10
status: stable
---

| Typ | Bedeutung |
| --- | --- |
| `string` | Pflichtwert, nicht nullfähig |
| `?string` | Wert, der `null` sein kann |
| `*Agency` | Nicht-null Zeiger mit Gültigkeitsregeln |
| `?*Agency` | Zeiger, der auch `null` sein kann |

```sibe
struct Agency {
    model: ?string,
    value: i16
}

impl Agency {
    func getModel(a: *Agency) string {
        if a.model == null : a.model = "default"
        a.model
    }
}

func main() {
    agency := Agency{model: null, value: 42}
    println("{}", agency.getModel())
}
```

Siehe [Besitz & Ausleihe](/de/docs/ownership-and-borrowing) für `E0601`–`E0605`.
