# sibe-lang.pages.dev

Source for the [Sibe](https://sibe-lang.pages.dev) programming language website, documentation, and in-browser playground. Built as a static multi-page site with Astro and Tailwind CSS.

Related repositories:

- [sibe](https://github.com/sibe-lang/sibe): compiler and standard library.
- [sibe-setup](https://github.com/sibe-lang/sibe-setup): standalone installer.
- [whisker-ls](https://github.com/sibe-lang/whisker-ls): language server for Sibe.
- [sibe-vscode](https://github.com/sibe-lang/sibe-vscode): Visual Studio Code extension.

## Development

```bash
npm install
npm run dev
```

Build the static output into `dist/`:

```bash
npm run build
```

## Layout

- `src/pages/`: static page routes across `en`, `pt`, `es`, `de`, and `fr`.
- `src/content/docs/`: Markdown documentation pages highlighted with the grammars from `sibe-vscode`.
- `src/content/blog/`: release posts read by the home page version link.
- `src/lib/sibe-runtime/`: lexer, parser, type checker, and evaluator for the playground.

## License

This repository is distributed under the MIT license.
