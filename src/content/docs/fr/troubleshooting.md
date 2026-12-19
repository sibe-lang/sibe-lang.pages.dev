---
title: Dépannage
description: Solutions aux problèmes courants d'installation, de CLI et de compilation.
order: 4
status: stable
---

## Commande `sibe` introuvable

Après avoir exécuté `sibe-setup`, ouvrez un nouveau terminal pour recharger le `PATH`.

- **Windows** : vérifiez `%USERPROFILE%\.sibe\bin` dans le `PATH` utilisateur et exécutez `sibe.exe version`.
- **Linux et macOS** : vérifiez `$HOME/.sibe/bin` dans `.profile`, `.bashrc` ou `.zshrc` et exécutez `sibe version`.

## Nettoyer le cache

```bash
sibe clean
sibe build --no-cache
```

## Mettre à jour ou désinstaller

```bash
sibe update
sibe uninstall --yes
```

Consultez [Erreurs du Compilateur](/fr/docs/compiler-errors).
