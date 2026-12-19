---
title: Ecosystem & Contributing
description: Official tools in the Sibe ecosystem and how to work on them locally.
order: 22
status: stable
---

The Sibe project is organized across dedicated repositories under the `sibe-lang` organization.

## Tools

- **`sibe`**: The compiler, command-line tool, test runner, and standard library.
- **`sibe-setup`**: Standalone installer that detects host OS and CPU architecture, downloads the latest `sibe` and `whisker-ls` binaries into `~/.sibe/bin` (`%USERPROFILE%\.sibe\bin` on Windows), and adds that directory to `PATH`.
- **`whisker-ls`**: The official language server providing parsing, diagnostics, semantic indexing, hover information, and navigation features.
- **`sibe-vscode`**: Visual Studio Code extension bundling syntax highlighting for `.sib` and `.gtt` files, snippets, and integration with `whisker-ls`.

## Running the Compiler Tests

Inside the `sibe` repository:

```bash
cd compiler
sibe test
```

## Contributing Guidelines

- Keep changes focused and run the relevant checks (`sibe check`, `sibe test`, and `sibe build`) before submitting.
- Update documentation whenever syntax, standard library signatures, CLI flags, or error codes change.
- Follow existing formatting conventions and keep line endings as LF.
