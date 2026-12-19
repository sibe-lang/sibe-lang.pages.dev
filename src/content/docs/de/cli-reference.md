---
title: CLI-Referenz
description: Vollständige Referenz der sibe-Befehlszeile.
order: 19
status: stable
---

| Befehl | Beschreibung |
| --- | --- |
| `sibe init [name] [--lib]` | Erstellt `sibe.gtt` und `src/main.sib` (oder `src/lib.sib`) |
| `sibe build [ziel] [optionen]` | Baut Binärdatei, Objekt oder Zwischendarstellung |
| `sibe run [ziel] [-- args...]` | Baut und führt aus |
| `sibe test [ziel] [filter]` | Führt `@test`-Funktionen aus |
| `sibe check [--syntax] [ziel]` | Prüft Typen und Ausleihen |
| `sibe add <pkg> <spec>` | Fügt Abhängigkeit in `sibe.gtt` hinzu |
| `sibe fmt [ziel]` | Formatiert `sibe.gtt` |
| `sibe update` | Aktualisiert `sibe` auf die neueste Version |
| `sibe uninstall [--yes\|-y]` | Deinstalliert `sibe`, entfernt `~/.sibe` und bereinigt `PATH` |
| `sibe clean` | Leert den Build-Cache |
| `sibe version` | Zeigt die Version |
| `sibe help` | Zeigt die Hilfe |

Wichtige Flags: `--release`, `--no-opt`, `-O <0..3>`, `--verify-ir`, `--no-cache`, `--target <triple>`, `-o <pfad>`.
