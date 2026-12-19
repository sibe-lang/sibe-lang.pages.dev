---
title: Sûreté null et possession
description: Types annulables (?T), distinction des pointeurs et vérifications statiques.
order: 10
status: stable
---

| Type | Signification |
| --- | --- |
| `string` | Valeur obligatoire, non annulable |
| `?string` | Valeur pouvant être `null` |
| `*Agency` | Pointeur non nul soumis aux règles de validité |
| `?*Agency` | Pointeur pouvant aussi être `null` |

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

Consultez [Possession et Emprunt](/fr/docs/ownership-and-borrowing) pour `E0601`–`E0605`.
