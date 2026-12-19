---
title: Possession et Emprunt
description: Sémantique de déplacement, emprunts, emprunts mutables et validité des références.
order: 11
status: stable
---

Le compilateur Sibe vérifie statiquement l'initialisation, les déplacements, libérations, emprunts et références :

- **`E0601`** : Utilisation d'une variable non initialisée.
- **`E0602`** : Utilisation ou emprunt d'une valeur déplacée ou libérée.
- **`E0603`** : Emprunt mutable d'une variable immuable (`const` / `:==`).
- **`E0604`** : Emprunt conflictuel ou affectation pendant un emprunt.
- **`E0605`** : Retour ou fuite d'une référence/pointeur vers une variable locale.

Consultez [Sûreté null et possession](/fr/docs/null-safety-and-ownership) et [Erreurs du Compilateur](/fr/docs/compiler-errors).
