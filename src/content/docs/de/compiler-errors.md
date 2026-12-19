---
title: Compiler-Fehler
description: Referenz der tatsächlichen Fehlercodes des Sibe-Compilers.
order: 20
status: stable
---

| Code | Kategorie | Bedeutung |
| --- | --- | --- |
| `E0101` | Syntax | Allgemeiner Syntax- oder Parse-Fehler |
| `E0102` | Deklaration | Ungültige Deklarationssyntax |
| `E0106` | Redeklaration | Doppelte Variable, Struct, Enum, Funktion oder Feld |
| `E0107` | Auflösung | Undefinierte Variable |
| `E0109` | Auflösung | Undefinierte Funktion oder Paketfunktion |
| `E0112` | Feld | Undefiniertes Feld oder Zugriff auf Nicht-Struct |
| `E0201` | Typ | Unbekannter Typ |
| `E0202` | Typ | Typfehler |
| `E0204` | Mutabilität | Zuweisung an unveränderbare Konstante |
| `E0205` | Typ | Inkompatible binäre Operanden |
| `E0206` | Typ | Ungültiger unärer Operand |
| `E0207` | Typ | Ungültige Dereferenzierung oder Indizierung |
| `E0209` | Zyklus | Rekursive Struct per Wert; Zeiger `*` verwenden |
| `E0301` | Null-Sicherheit | Verwendung von `null` oder ungeprüftem `?T` |
| `E0302` | Typ | `!` erfordert `bool` |
| `E0303` | Null-Sicherheit | Nicht-optionaler Typ mit `null` verglichen/initialisiert |
| `E0304` | Null-Sicherheit | Typ von `null` nicht ableitbar |
| `E0305` | Typ | Verschachteltes Optional (`??T`) nicht erlaubt |
| `E0407` | Steuerung | `break`/`continue` außerhalb einer Schleife |
| `E0502` | Aufruf | Ungültiger Nachrichtentyp in `assert`/`assertEq` |
| `E0503` | Methode | Methodenaufruf auf Nicht-Struct/Enum |
| `E0504` | Methode | Undefinierte Methode |
| `E0505` | Signatur | Ungültige `@test`-Signatur |
| `E0601` | Besitz | Nicht initialisierte Variable |
| `E0602` | Besitz | Verwendung/Ausleihe eines verschobenen/freigegebenen Werts |
| `E0603` | Besitz | Veränderbare Ausleihe einer unveränderbaren Variable |
| `E0604` | Besitz | Konfliktierende Ausleihe oder Zuweisung während Ausleihe |
| `E0605` | Besitz | Referenz/Zeiger auf lokale Variable entkommt |
| `E0701` | Sichtbarkeit | `pub` auf lokaler Variable |
| `E0702` | Sichtbarkeit | Zugriff auf privates Element eines anderen Moduls |
