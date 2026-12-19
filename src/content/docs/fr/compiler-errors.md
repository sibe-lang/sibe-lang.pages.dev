---
title: Erreurs du Compilateur
description: Référence des codes d'erreur réels émis par le compilateur Sibe.
order: 20
status: stable
---

| Code | Catégorie | Signification |
| --- | --- | --- |
| `E0101` | Syntaxe | Erreur générale de syntaxe ou d'analyse |
| `E0102` | Déclaration | Syntaxe de déclaration invalide |
| `E0106` | Redéclaration | Variable, struct, enum, fonction ou champ en double |
| `E0107` | Résolution | Variable non définie |
| `E0109` | Résolution | Fonction ou fonction de paquet non définie |
| `E0112` | Champ | Champ non défini ou accès sur un type non struct |
| `E0201` | Type | Type inconnu |
| `E0202` | Type | Incompatibilité de types |
| `E0204` | Mutabilité | Affectation à une constante immuable |
| `E0205` | Type | Opérandes binaires incompatibles |
| `E0206` | Type | Opérande unaire invalide |
| `E0207` | Type | Déréférencement ou indexation invalide |
| `E0209` | Cycle | Struct récursive par valeur ; utilisez un pointeur `*` |
| `E0301` | Sûreté null | Utilisation de `null` ou d'un `?T` non vérifié |
| `E0302` | Type | `!` exige `bool` |
| `E0303` | Sûreté null | Type non optionnel comparé/initialisé avec `null` |
| `E0304` | Sûreté null | Type de `null` non déductible |
| `E0305` | Type | Optionnel imbriqué (`??T`) interdit |
| `E0407` | Contrôle | `break`/`continue` hors d'une boucle |
| `E0502` | Appel | Message invalide dans `assert`/`assertEq` |
| `E0503` | Méthode | Appel de méthode sur un type non struct/enum |
| `E0504` | Méthode | Méthode non définie |
| `E0505` | Signature | Signature `@test` invalide |
| `E0601` | Possession | Variable non initialisée |
| `E0602` | Possession | Utilisation/emprunt d'une valeur déplacée ou libérée |
| `E0603` | Possession | Emprunt mutable d'une variable immuable |
| `E0604` | Possession | Emprunt conflictuel ou affectation pendant emprunt |
| `E0605` | Possession | Référence/pointeur vers une variable locale qui s'échappe |
| `E0701` | Visibilité | `pub` sur une variable locale |
| `E0702` | Visibilité | Accès à un élément privé d'un autre module |
