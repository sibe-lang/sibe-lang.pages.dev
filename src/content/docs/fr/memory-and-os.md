---
title: Mémoire, E/S, OS et Temps
description: Référence API pour std/mem, std/io, std/os et std/time.
order: 15
status: stable
---

## `std/mem`

Arènes (`createArena`, `createWorkspaceArena`, `createScratchArena`, `isValid`, `alloc`, `allocZeroed`, `allocArray`, `dupStr`, `reset`, `destroy`) et `ArenaBuf` (`newArenaBuf`, `push`, `appendStr`, `appendLine`, `appendU64`, `appendI64`, `len`, `capacity`, `clear`, `toString`).

## `std/io`

`readFile`, `writeFile`, `copyFile`, `fileExists` et `writeStderr`.

## `std/os`

`args`, `getenv`, `setenv`, `workDir`, `setDir`, `exit`, `targetOS`, `targetArch`, `isWindows`, `isLinux`, `isMacOS`, `joinPath`, `cleanPath`, `baseName`, `dirName`, `extName`, `isDir`, `makeDir`, `makeDirAll`, `removeFile`, `removeDir`, `removeDirAll`, `rename`, `copyFile`, `moveFile`, `readDir`, `walkDir`, `tempDir`, `makeTempDir`, `lookPath`, `exec` et `execInput`.

## `std/time`

`nowMs() i64`, `nowNs() i64` et `sleepMs(ms: i64)`.
