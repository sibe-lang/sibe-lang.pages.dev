---
title: Sibe 0.1.1
description: Nouvelles conditions en ligne, formatage de chaînes vérifié, option debug dans le manifeste et mises à jour de l’écosystème.
date: 2026-12-18
author: Équipe Sibe
version: "0.1.1"
---

Sibe 0.1.1 est maintenant disponible. Cette version introduit une syntaxe plus claire pour les conditions en ligne, vérifie le formatage des chaînes ainsi que l’option `debug:` du manifeste, et met à jour `whisker-ls` et `sibe-vscode`.

## Conditions en ligne

Les expressions `if` en ligne prennent désormais en charge des branches `elseif` enchaînées avec `?:` et utilisent `?` pour la branche finale `else` :

```sibe
func pick(flag: bool) i32 {
    if flag : 10 ? 20
}

func classify(n: i32) string {
    if n < 0 : "négatif" ?: n == 0 : "zéro" ? "positif"
}

func nested(a: bool, b: bool) i32 {
    if a : if b : 1 ? 2 ? 3
}
```

En position d’expression, la branche finale `?` est obligatoire. Dans la forme à instruction unique `if cond : stmt`, `else` reste optionnel.

## Formatage des chaînes et option debug

- L’interpolation (`"{name}"`), le formatage positionnel (`"{}", name`) et les accolades échappées (`{{literal}}`) fonctionnent de manière cohérente.
- Le champ `debug:` dans `sibe.gtt` contrôle les informations de débogage pour les profils `@dev`, `@no-opt` et `@release`.

## Mises à jour de l’écosystème

- Le compilateur `sibe`, la bibliothèque standard et les exemples sont passés à `0.1.1`.
- `whisker-ls` analyse la nouvelle syntaxe et indique la version `0.1.1`.
- `sibe-vscode` met à jour les extraits pour les conditions en ligne et la coloration de `debug:` dans `.gtt`.
- `sibe-setup` et la page d’installation ciblent désormais `0.1.1`.

Consultez [Premiers pas](/fr/getting-started) pour installer ou mettre à jour Sibe, ou essayez la nouvelle syntaxe dans le [Playground](/fr/playground).
