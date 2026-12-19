---
title: Référence CLI
description: Référence complète de l'interface en ligne de commande sibe.
order: 19
status: stable
---

| Commande | Description |
| --- | --- |
| `sibe init [nom] [--lib]` | Initialise `sibe.gtt` et `src/main.sib` (ou `src/lib.sib`) |
| `sibe build [cible] [options]` | Compile binaire natif, objet ou sortie intermédiaire |
| `sibe run [cible] [-- args...]` | Compile et exécute |
| `sibe test [cible] [filtre]` | Exécute les fonctions `@test` |
| `sibe check [--syntax] [cible]` | Vérifie types et emprunts |
| `sibe add <pkg> <spec>` | Ajoute une dépendance dans `sibe.gtt` |
| `sibe fmt [cible]` | Formate `sibe.gtt` |
| `sibe update` | Met à jour `sibe` |
| `sibe uninstall [--yes\|-y]` | Désinstalle `sibe`, supprime `~/.sibe` et nettoie `PATH` |
| `sibe clean` | Nettoie le cache |
| `sibe version` | Affiche la version |
| `sibe help` | Affiche l'aide |

Options courantes : `--release`, `--no-opt`, `-O <0..3>`, `--verify-ir`, `--no-cache`, `--target <triple>`, `-o <chemin>`.
