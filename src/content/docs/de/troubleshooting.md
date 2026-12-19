---
title: Fehlerbehebung
description: Lösungen für häufige Installations-, CLI- und Compiler-Probleme.
order: 4
status: stable
---

## `sibe`-Befehl nicht gefunden

Öffne nach `sibe-setup` ein neues Terminal, damit der aktualisierte `PATH` aktiv wird.

- **Windows**: Prüfe `%USERPROFILE%\.sibe\bin` im Benutzer-`PATH` und starte `sibe.exe version`.
- **Linux und macOS**: Prüfe `$HOME/.sibe/bin` in `.profile`, `.bashrc` oder `.zshrc` und starte `sibe version`.

## Build-Cache leeren

```bash
sibe clean
sibe build --no-cache
```

## Aktualisieren oder Deinstallieren

```bash
sibe update
sibe uninstall --yes
```

Siehe [Compiler-Fehler](/de/docs/compiler-errors).
