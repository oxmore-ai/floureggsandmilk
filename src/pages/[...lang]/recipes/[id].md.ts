import type { APIRoute } from 'astro';
import { langPaths, toLang, url } from '../../../lib/i18n';
import { toMarkdown } from '../../../lib/markdown';
import { getRecipes } from '../../../lib/recipes';
import { abs } from '../../../lib/schema';

export async function getStaticPaths() {
  const pages = await Promise.all(langPaths().map(async ({ params }) =>
    (await getRecipes(toLang(params.lang))).filter((r) => r.translated).map((recipe) => ({ params: { ...params, id: recipe.id }, props: { recipe } }))));
  return pages.flat();
}
export const GET: APIRoute = ({ params, props, site }) => {
  const lang = toLang(params.lang);
  return new Response(toMarkdown(props.recipe, lang, abs(site, url(lang, `/recipes/${params.id}/`))), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
