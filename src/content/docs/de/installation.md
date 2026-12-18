---
title: Installation
description: Vorkompilierte Releases herunterladen, PATH einrichten oder aus dem Quellcode bauen.
order: 1
---

Sibe ships as a single `sibe` executable paired with its `std/` standard library folder for Windows, Linux, and macOS.

## Using `sibe-setup`

The [sibe-setup](https://github.com/sibe-lang/sibe-setup) installer downloads the latest release for your OS and architecture into `~/.sibe/bin/` (`%USERPROFILE%\.sibe\bin\` on Windows) and adds it to your `PATH`.

Download the binary for your system from [github.com/sibe-lang/sibe/releases](https://github.com/sibe-lang/sibe/releases) and run it, then verify in a new terminal:

```bash
sibe version
```

On Windows:

```powershell
sibe.exe version
```

## Manual Archive Installation

1. Download the release archive for your OS and CPU architecture (`windows`, `linux`, `macos` across `x86_64`, `x86`, `aarch64`) from [github.com/sibe-lang/sibe/releases](https://github.com/sibe-lang/sibe/releases).
2. Extract it so `sibe` (`sibe.exe` on Windows) and `std/` sit in the same directory.
3. Add that directory to your `PATH`.

## Updating & Uninstalling

Update an existing installation to the latest release:

```bash
sibe update
```

Remove Sibe (`~/.sibe` / `%USERPROFILE%\.sibe` and its `PATH` entry):

```bash
sibe uninstall
```

Pass `--yes` (or `-y`) to skip the confirmation prompt.

## Building from Source

Building the Sibe compiler from source requires an existing `sibe` executable on your `PATH`. For full contributor setup details, see `BUILD.md` in the [sibe-lang/sibe](https://github.com/sibe-lang/sibe) repository.

```bash
git clone https://github.com/sibe-lang/sibe.git
cd sibe/compiler
sibe test .
sibe build --release . -o ../sibe-new
```

## Locating the Standard Library

`sibe` locates `std/` automatically relative to the executable and the current working directory. Set `SIBE_STD` to override the standard library path explicitly.
