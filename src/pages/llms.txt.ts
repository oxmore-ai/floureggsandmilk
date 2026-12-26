import type { APIRoute } from 'astro';
import { FAQ } from '../lib/faq';
import { LANGS, WORDS, url, type Lang } from '../lib/i18n';
import { duration } from '../lib/quantity';
import { getRecipes } from '../lib/recipes';
import { BRAND, abs } from '../lib/schema';

/** A short guide to the site for AI assistants: https://llmstxt.org */
export const GET: APIRoute = async ({ site }) => {
  const recipes = await getRecipes('en');
  const others = (Object.keys(LANGS) as Lang[]).filter((l) => l !== 'en');
  const text = `# ${BRAND}

> ${WORDS.en.homeDescription}

Every recipe has metric and US amounts, step-by-step instructions and a plain Markdown version, linked below. All pages also exist in ${others.map((l) => `${LANGS[l]} (${abs(site, url(l, '/'))})`).join(', ')}.

## Recipes

${recipes.map((r) => `- [${r.data.seoTitle ?? r.data.title}](${abs(site, `/recipes/${r.id}.md`)}): ${r.data.description} ${duration(r.data.prep + r.data.cook + r.data.rest, 'en')}, makes ${r.data.makes}.`).join('\n')}

## Guides

- [Batter basics](${abs(site, '/basics/')}): Batter ratios, resting, heat, fixes for common problems and ingredient swaps.
- [Pancake equipment](${abs(site, '/equipment/')}): What to look for in a pan, which tools help and what to skip.

## Quick answers

${FAQ.en.items.map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n')}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
