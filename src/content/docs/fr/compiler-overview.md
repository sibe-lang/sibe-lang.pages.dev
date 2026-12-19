---
title: Aperçu du Compilateur
description: Pipeline conceptuel du compilateur Sibe jusqu'à l'exécutable natif.
order: 21
status: stable
---

```text
Code source Sibe (.sib + sibe.gtt)
       |
       v
Analyse Lexicale
       |
       v
Analyse Syntaxique
       |
       v
Analyse Sémantique
  - Vérification de types
  - Sûreté null
  - Possession et emprunts
  - Visibilité
       |
       v
Représentation Intermédiaire
       |
       v
Optimisation et Génération de Code
       |
       v
Édition de Liens Native
       |
       v
Exécutable Natif
```

Consultez [Erreurs du Compilateur](/fr/docs/compiler-errors) pour la liste des codes.
