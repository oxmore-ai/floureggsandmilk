import type { APIRoute } from 'astro';
import { LANGS, url, type Lang } from '../lib/i18n';
import { getRecipes } from '../lib/recipes';
import { abs } from '../lib/schema';

export const GET: APIRoute = async ({ site }) => {
  const all = Object.keys(LANGS) as Lang[];
  const pages: { path: string; langs: Lang[]; image?: string }[] = [
    ...['/', '/recipes/', '/basics/', '/equipment/'].map((path) => ({ path, langs: all })),
    ...(await getRecipes('en')).map((r) => ({ path: `/recipes/${r.id}/`, langs: r.langs, image: `/images/${r.id}-4x3.png` })),
  ];
  const link = (l: string, href: string) => `<xhtml:link rel="alternate" hreflang="${l}" href="${href}"/>`;
  const body = pages.flatMap(({ path, langs, image }) => {
    const links = langs.map((l) => link(l, abs(site, url(l, path)))).join('') + link('x-default', abs(site, path));
    return langs.map((l) => `<url><loc>${abs(site, url(l, path))}</loc>${links}${image ? `<image:image><image:loc>${abs(site, image)}</image:loc></image:image>` : ''}</url>`);
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body.join('\n')}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
