---
title: Memory, I/O, OS & Time
description: API reference for std/mem, std/io, std/os, and std/time.
order: 15
status: stable
---

## `std/mem`

Arena-based allocation and arena-backed string/byte buffers for scoped lifetimes.

| Signature | Description |
| --- | --- |
| `createArena(chunkCap: usize) Arena` | Creates an arena with the requested chunk size |
| `createWorkspaceArena() Arena` | Creates a large arena for long-lived workspace data |
| `createScratchArena() Arena` | Creates a scratch arena for short-lived allocations |
| `isValid(a: *Arena) bool` | Checks whether the arena handle is valid |
| `alloc(a: *Arena, size: usize) ?*u8` | Allocates raw bytes from the arena |
| `allocZeroed(a: *Arena, size: usize) ?*u8` | Allocates zero-initialized bytes |
| `allocArray(a: *Arena, count: usize, elemSize: usize) ?*u8` | Allocates space for an array |
| `dupStr(a: *Arena, s: string) ?string` | Copies a string into the arena |
| `reset(a: *Arena)` | Resets arena offsets for reuse without releasing chunks |
| `destroy(a: *Arena)` | Releases all memory owned by the arena |

`ArenaBuf` provides `newArenaBuf(a: *Arena, initCap: usize) ArenaBuf`, `push`, `appendStr`, `appendLine`, `appendU64`, `appendI64`, `len`, `capacity`, `clear`, and `toString`.

## `std/io`

File reading, writing, and standard error output.

- `readFile(path: string)` reads a file and returns a result with `.ok` and `.text`.
- `writeFile(path: string, content: string)` writes text to disk.
- `copyFile(src: string, dst: string) bool` copies a file.
- `fileExists(path: string) bool` checks whether a file exists.
- `writeStderr(s: string)` writes directly to standard error.

## `std/os`

Process arguments, environment variables, paths, directories, and subprocess execution.

| Signature | Description |
| --- | --- |
| `args() list.StrList` | Returns command-line arguments |
| `getenv(name: string) ?string` | Reads an environment variable |
| `setenv(name: string, val: string) bool` | Sets an environment variable |
| `workDir() ?string` | Returns the current working directory |
| `setDir(path: string) bool` | Changes the working directory |
| `exit(code: i32)` | Exits the process with `code` |
| `targetOS() string` / `targetArch() string` | Returns target OS and architecture names |
| `isWindows() bool` / `isLinux() bool` / `isMacOS() bool` | Target OS predicates |
| `joinPath(a: string, b: string) string` | Joins two path segments |
| `cleanPath(path: string) string` | Normalizes path separators |
| `baseName(path: string) string` / `dirName(path: string) string` / `extName(path: string) string` | Extracts path components |
| `isDir(path: string) bool` / `makeDir(path: string) bool` / `makeDirAll(path: string) bool` | Directory queries and creation |
| `removeFile(path: string) bool` / `removeDir(path: string) bool` / `removeDirAll(path: string) bool` | Removes files or directories |
| `rename(oldPath: string, newPath: string) bool` / `copyFile(src: string, dst: string) bool` / `moveFile(src: string, dst: string) bool` | Moves or copies files |
| `readDir(path: string) list.StrList` / `walkDir(root: string) list.StrList` | Lists or walks directory entries |
| `tempDir() string` / `makeTempDir(prefix: string) string` | Returns or creates a temporary directory |
| `lookPath(name: string) ?string` | Resolves an executable on `PATH` |
| `exec(cmd: string, args: list.StrList) ExecResult` | Runs a subprocess |
| `execInput(cmd: string, args: list.StrList, input: string) ExecResult` | Runs a subprocess with stdin data |

## `std/time`

| Signature | Description |
| --- | --- |
| `nowMs() i64` | Returns current timestamp in milliseconds |
| `nowNs() i64` | Returns current timestamp in nanoseconds |
| `sleepMs(ms: i64)` | Sleeps for `ms` milliseconds |
