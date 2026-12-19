---
title: Speicher, E/A, OS & Zeit
description: API-Referenz für std/mem, std/io, std/os und std/time.
order: 15
status: stable
---

## `std/mem`

Arenas (`createArena`, `createWorkspaceArena`, `createScratchArena`, `isValid`, `alloc`, `allocZeroed`, `allocArray`, `dupStr`, `reset`, `destroy`) und `ArenaBuf` (`newArenaBuf`, `push`, `appendStr`, `appendLine`, `appendU64`, `appendI64`, `len`, `capacity`, `clear`, `toString`).

## `std/io`

`readFile`, `writeFile`, `copyFile`, `fileExists` und `writeStderr`.

## `std/os`

`args`, `getenv`, `setenv`, `workDir`, `setDir`, `exit`, `targetOS`, `targetArch`, `isWindows`, `isLinux`, `isMacOS`, `joinPath`, `cleanPath`, `baseName`, `dirName`, `extName`, `isDir`, `makeDir`, `makeDirAll`, `removeFile`, `removeDir`, `removeDirAll`, `rename`, `copyFile`, `moveFile`, `readDir`, `walkDir`, `tempDir`, `makeTempDir`, `lookPath`, `exec` und `execInput`.

## `std/time`

`nowMs() i64`, `nowNs() i64` und `sleepMs(ms: i64)`.
