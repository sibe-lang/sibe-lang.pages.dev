---
title: Troubleshooting
description: Solutions for common installation, CLI, and compilation issues.
order: 4
status: stable
---

## `sibe` command not found

After running `sibe-setup`, open a new terminal window so updated `PATH` settings take effect.

- **Windows**: verify that `%USERPROFILE%\.sibe\bin` is listed in your user `PATH`, then run `sibe.exe version`.
- **Linux and macOS**: verify that your shell profile (`.profile`, `.bashrc`, or `.zshrc`) exports `$HOME/.sibe/bin` on `PATH`, then run `sibe version`.

## Missing `main` function when building an executable

Standalone applications require an explicit `func main()` in the entry file. Library targets (`@lib`), `sibe check` on non-executable modules, and `sibe test` do not require `func main()`.

## Stale build cache

If you suspect cached build artifacts are out of date, clean the cache or bypass it for a single build:

```bash
sibe clean
sibe build --no-cache
```

## Updating or uninstalling Sibe

```bash
sibe update
sibe uninstall
```

Pass `--yes` (or `-y`) to `sibe uninstall` to skip the interactive confirmation prompt.

## Compiler errors

Every static error includes a file path, line, column, error code, and message. Look up codes in [Compiler Errors](/docs/compiler-errors).
