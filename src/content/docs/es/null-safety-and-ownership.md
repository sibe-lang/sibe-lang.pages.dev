---
title: Seguridad contra null y propiedad
description: Tipos anulables (?T), distinción de punteros y comprobaciones estáticas.
order: 10
status: stable
---

| Tipo | Significado |
| --- | --- |
| `string` | Valor obligatorio, no anulable |
| `?string` | Valor que puede ser `null` |
| `*Agency` | Puntero no nulo sujeto a validez |
| `?*Agency` | Puntero que también puede ser `null` |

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

Consulta [Propiedad y Préstamos](/es/docs/ownership-and-borrowing) para `E0601`–`E0605`.
