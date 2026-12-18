---
title: Sibe 0.1.1
description: Neue Inline-Bedingungen, geprüfte String-Formatierung, debug-Option im Manifest und Updates im Ökosystem.
date: 2026-12-18
author: Sibe-Team
version: "0.1.1"
---

Sibe 0.1.1 ist jetzt verfügbar. Diese Version führt eine klarere Syntax für Inline-Bedingungen ein, bestätigt die String-Formatierung und `debug:`-Unterstützung im Manifest und aktualisiert `whisker-ls` sowie `sibe-vscode`.

## Inline-Bedingungen

Inline-`if`-Ausdrücke unterstützen jetzt verkettete `elseif`-Zweige mit `?:` und verwenden `?` für den abschließenden `else`-Zweig:

```sibe
func pick(flag: bool) i32 {
    if flag : 10 ? 20
}

func classify(n: i32) string {
    if n < 0 : "negativ" ?: n == 0 : "null" ? "positiv"
}

func nested(a: bool, b: bool) i32 {
    if a : if b : 1 ? 2 ? 3
}
```

In Ausdrucksposition ist der abschließende `?`-Zweig erforderlich. Bei der einzelnen Anweisung `if cond : stmt` bleibt `else` optional.

## String-Formatierung und Debug-Option

- Interpolation (`"{name}"`), positionsbasierte Formatierung (`"{}", name`) und maskierte Klammern (`{{literal}}`) funktionieren zuverlässig.
- Das Feld `debug:` in `sibe.gtt` steuert Debug-Informationen in den Profilen `@dev`, `@no-opt` und `@release`.

## Ökosystem-Updates

- Der `sibe`-Compiler, die Standardbibliothek und die Beispiele wurden auf `0.1.1` aktualisiert.
- `whisker-ls` parst die neue Syntax und meldet Version `0.1.1`.
- `sibe-vscode` aktualisiert Snippets für Inline-Bedingungen und die Hervorhebung von `debug:` in `.gtt`.
- `sibe-setup` und die Installationsseite verweisen nun auf `0.1.1`.

Siehe [Erste Schritte](/de/getting-started) zum Installieren oder Aktualisieren oder teste die neue Syntax im [Playground](/de/playground).
