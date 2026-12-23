import { WORDS, url, type Lang } from './i18n';
export const BRAND = 'Flour, Eggs and Milk';

/** Structured data shared by several pages. Without a site address, URLs stay relative. */
export const abs = (site: URL | undefined, path: string) => (site ? new URL(path, site).href : path);
export const org = (site?: URL) => ({
  '@type': 'Organization', '@id': abs(site, '/#org'), name: BRAND, url: abs(site, '/'),
  logo: abs(site, '/images/logo.png'),
});
export const website = (site: URL | undefined, lang: Lang) => ({
  '@type': 'WebSite', '@id': abs(site, `${url(lang, '/')}#site`), name: BRAND, alternateName: WORDS[lang].heading,
  description: WORDS[lang].homeDescription, inLanguage: lang, url: abs(site, url(lang, '/')), publisher: { '@id': abs(site, '/#org') },
});
export const crumbs = (site: URL | undefined, trail: [name: string, path: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(site, path) })),
});
export const list = (site: URL | undefined, lang: Lang, recipes: { id: string; data: { title: string } }[]) => ({
  '@type': 'ItemList', name: WORDS[lang].listHeading, numberOfItems: recipes.length,
  itemListElement: recipes.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.data.title, url: abs(site, url(lang, `/recipes/${r.id}/`)) })),
});
