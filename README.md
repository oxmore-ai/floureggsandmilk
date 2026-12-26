# Flour, Eggs and Milk

A pancake recipe site. Built with [Astro](https://astro.build) as plain static pages.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check, then write the site to dist/
npm run preview  # serve dist/ locally
```

## Add a recipe

Copy a file in `src/content/recipes/` and edit it. The file name becomes the web address
(`dutch-baby.md` → `/recipes/dutch-baby/`), and the text below the second `---` is the "Worth knowing" note.
The build stops with a clear message if a field is missing or misspelt.

- `ingredients`: amounts are metric. Add `cup` (grams in one US cup) so the US toggle can show cups.
- `steps`: add `minutes` to give a step a timer. Keep amounts out of the text, because they don't scale.
- `art`: picks the illustration. `kind` is `stack`, `folded`, `souffle`, `skillet`, `galette`, `torn`, `bites` or `bowl`;
  the toppings and batter options are listed in `src/content.config.ts`.
- `order`: the first six appear on the home page.

## Languages

The site is in English, French, German and Spanish. English is at the root and the others are at `/fr/`, `/de/` and `/es/`.

- Recipe translations: `src/content/translations/<language>/<recipe>.md`, with the same file name as the English recipe.
  They hold words only, in the same order as the English file. Amounts, times and artwork come from the English one.
  The build stops if the number of ingredients or steps differs. A recipe with no translation shows in English with a note.
- Menus and buttons: `src/lib/i18n.ts`. The batter tips page: `src/lib/basics.ts`.
- To add a language, add it to `LANGS` in `src/lib/i18n.ts`; the type check then lists everything left to translate.

## Equipment page and Amazon links

Everything is in `src/lib/equipment.ts`. Put your Amazon Associates tag for each country in `AMAZON` at the top.
The affiliate notice appears on a language's page as soon as its tag is set. To link to one product instead of a
search, replace an item's `search` with the full Amazon product address. Amazon doesn't allow its prices or photos
to be copied onto the page.

## Search and AI assistants

All of this is generated at build time, using the address in `astro.config.mjs`:

- Structured data on every page (`src/lib/schema.ts`), `/sitemap.xml`, `/robots.txt` and links between languages.
- `/llms.txt`, plus a Markdown copy of each recipe (`/recipes/dutch-baby.md`).
- Per recipe: `seoTitle` is the search-result title, `cuisine` and `published` feed structured data.
- Questions and answers on the batter page: `src/lib/faq.ts`.

Don't add ratings, reviews or nutrition to the structured data unless they are real and visible on the page.

## Publish

On Cloudflare Workers, connect the repository and use build command `npm run build` and deploy command
`npx wrangler deploy`. `wrangler.jsonc` does the rest.
Any other static host works too: build command `npm run build`, output folder `dist`.
The live address is set in `astro.config.mjs`. Change it there if the domain changes: canonical links, the sitemap,
share images and structured data all use it.
The site expects to live at the root of a domain, not in a subfolder.
