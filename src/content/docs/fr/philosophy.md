---
title: Conception et Philosophie
description: Principes guidant la syntaxe, la sûreté et les outils de Sibe.
order: 23
status: stable
---

- **Simplicité** : Quatre formes explicites (`let`, `const`, `:=`, `:==`) et conditions en ligne (`if cond : a ?: cond2 : b ? c`).
- **Sûreté Statique** : Les types non optionnels refusent `null`, et les déplacements/emprunts sont vérifiés statiquement.
- **Performance Native** : Exécutables natifs avec cache incrémental et profils `@dev`, `@no-opt` et `@release`.
- **Flux Unifié** : Tout passe par le binaire `sibe`.

Sibe est actuellement dans la série `0.1.x`.
