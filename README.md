# Lohix Docs

The public help site for Lohix apps: https://docs.lohixsolutions.com

This repository is public. Keep customer names, internal notes, tokens and unreleased features out of it.

## Change a page

1. Edit the page in `src/content/docs/<app>/`.
2. Commit to `main`. The site updates by itself in a few minutes.

To add a page, create the file and add its name to the `sidebar` list in `astro.config.mjs`.

## Run it on your computer

Needs Node 24.

```bash
npm install
npm run dev
```

`npm run build && npm run check` builds the site and checks every link.

## Where things are

| What | Where |
| --- | --- |
| Pages | `src/content/docs/` |
| Home page | `src/pages/index.astro` |
| Colors and fonts | `src/styles/lohix.css` |
| Menu | `astro.config.mjs` |
| Search engines on or off | `ALLOW_SEARCH_ENGINES` in `astro.config.mjs` |
