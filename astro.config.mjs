// @ts-check
import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const sibeGrammar = {
  ...JSON.parse(
    readFileSync(new URL('./src/grammars/sibe.tmLanguage.json', import.meta.url), 'utf8')
  ),
  name: 'sibe',
  aliases: ['sib'],
};

const gttGrammar = {
  ...JSON.parse(
    readFileSync(new URL('./src/grammars/gtt.tmLanguage.json', import.meta.url), 'utf8')
  ),
  name: 'gtt',
  aliases: ['sibe-gtt'],
};

export default defineConfig({
  site: 'https://sibe-lang.pages.dev',
  output: 'static',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pt', 'es', 'de', 'fr'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
      langs: [sibeGrammar, gttGrammar],
    },
  },
});
