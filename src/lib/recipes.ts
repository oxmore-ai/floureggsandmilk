import { getCollection } from 'astro:content';
import { LANGS, type Lang } from './i18n';

/** Every recipe in one language. Amounts, times and artwork always come from the English file. */
export async function getRecipes(lang: Lang) {
  const recipes = (await getCollection('recipes')).sort((a, b) => a.data.order - b.data.order);
  const translations = new Map((await getCollection('translations')).map((t) => [t.id, t]));
  return recipes.map((r) => {
    /** Languages this recipe really exists in. */
    const langs = (Object.keys(LANGS) as Lang[]).filter((l) => l === 'en' || translations.has(`${l}/${r.id}`));
    const t = lang === 'en' ? undefined : translations.get(`${lang}/${r.id}`);
    if (!t) return { id: r.id, data: r.data, note: r, translated: lang === 'en', langs };
    const items = r.data.ingredients.flatMap((g) => g.items), groups = r.data.ingredients.filter((g) => g.group);
    const check = (what: string, a: number, b: number) => {
      if (a !== b) throw new Error(`Translation ${t.id}.md has ${a} ${what}, but the English recipe has ${b}.`);
    };
    check('ingredients', t.data.ingredients.length, items.length);
    check('groups', t.data.groups.length, groups.length);
    check('steps', t.data.steps.length, r.data.steps.length);
    let i = 0, g = 0;
    const data: typeof r.data = {
      ...r.data, title: t.data.title, seoTitle: t.data.seoTitle, description: t.data.description, makes: t.data.makes,
      ingredients: r.data.ingredients.map((x) => ({
        group: x.group && t.data.groups[g++],
        items: x.items.map((item) => ({ ...item, name: t.data.ingredients[i++] })),
      })),
      steps: r.data.steps.map((s, n) => ({ ...s, do: t.data.steps[n] })),
    };
    return { id: r.id, data, note: t, translated: true, langs };
  });
}
export type Recipe = Awaited<ReturnType<typeof getRecipes>>[number];
