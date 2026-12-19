---
title: Memoria, E/S, SO y Tiempo
description: Referencia de API para std/mem, std/io, std/os y std/time.
order: 15
status: stable
---

## `std/mem`

Arenas (`createArena`, `createWorkspaceArena`, `createScratchArena`, `isValid`, `alloc`, `allocZeroed`, `allocArray`, `dupStr`, `reset`, `destroy`) y buffers `ArenaBuf` (`newArenaBuf`, `push`, `appendStr`, `appendLine`, `appendU64`, `appendI64`, `len`, `capacity`, `clear`, `toString`).

## `std/io`

`readFile`, `writeFile`, `copyFile`, `fileExists` y `writeStderr`.

## `std/os`

`args`, `getenv`, `setenv`, `workDir`, `setDir`, `exit`, `targetOS`, `targetArch`, `isWindows`, `isLinux`, `isMacOS`, `joinPath`, `cleanPath`, `baseName`, `dirName`, `extName`, `isDir`, `makeDir`, `makeDirAll`, `removeFile`, `removeDir`, `removeDirAll`, `rename`, `copyFile`, `moveFile`, `readDir`, `walkDir`, `tempDir`, `makeTempDir`, `lookPath`, `exec` y `execInput`.

## `std/time`

`nowMs() i64`, `nowNs() i64` y `sleepMs(ms: i64)`.
