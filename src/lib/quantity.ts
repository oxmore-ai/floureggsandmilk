import { WORDS, type Lang } from './i18n';

export type Units = 'metric' | 'us';
export interface Ingredient { qty?: number; unit?: string; name: string; cup?: number }

const GLYPHS: [number, string][] = [
  [0, ''], [1 / 8, '⅛'], [1 / 4, '¼'], [1 / 3, '⅓'], [1 / 2, '½'], [2 / 3, '⅔'], [3 / 4, '¾'], [1, ''],
];

/** 1.5 → "1½", snapped to the nearest measurable fraction. */
export function fraction(n: number): string {
  let whole = Math.floor(n);
  const rest = n - whole;
  const [value, glyph] = GLYPHS.reduce((a, b) => (Math.abs(b[0] - rest) < Math.abs(a[0] - rest) ? b : a));
  if (value === 1) whole++;
  if (!whole && !glyph) return '⅛';
  return `${whole || ''}${glyph}`;
}

/** French only uses the plural from two upwards: 1½ tasse, 2 tasses. */
const isMany = (n: number, lang: Lang) => (lang === 'fr' ? n >= 1.95 : n > 1.05);

const metric = (n: number) => (n >= 20 ? Math.round(n / 5) * 5 : Math.max(1, Math.round(n)));

function cups(n: number, lang: Lang): string {
  const { cup, tbsp: spoon, tsp } = WORDS[lang].units;
  if (n >= 0.24) return `${fraction(n)} ${cup[isMany(n, lang) ? 1 : 0]}`;
  const tbsp = n * 16;
  return tbsp >= 0.9 ? `${fraction(tbsp)} ${spoon}` : `${fraction(tbsp * 3)} ${tsp}`;
}

export function amount({ qty, unit, cup }: Ingredient, scale: number, units: Units, lang: Lang): string {
  if (qty === undefined) return '';
  const words = WORDS[lang].units;
  const n = qty * scale;
  if (unit === 'pinch') return n > 1.5 ? `${Math.round(n)} ${words.pinch[1]}` : `1 ${words.pinch[0]}`;
  if (unit === 'g' || unit === 'ml') {
    if (units === 'metric') return `${metric(n)} ${unit}`;
    if (unit === 'ml') return cups(n / 240, lang);
    return cup ? cups(n / cup, lang) : `${fraction(n / 28.35)} ${words.oz}`;
  }
  // Three teaspoons read better as a tablespoon once a recipe is scaled up.
  if (unit === 'tsp' && n >= 3) return `${fraction(n / 3)} ${words.tbsp}`;
  return `${fraction(n)}${unit ? ` ${words[unit as 'tsp' | 'tbsp']}` : ''}`;
}

export function label({ qty, unit, name }: Ingredient, scale: number, lang: Lang): string {
  const [one, many = one] = name.split('|');
  return !unit && qty !== undefined && isMany(qty * scale, lang) ? many : one;
}

export function duration(min: number, lang: Lang): string {
  const h = Math.floor(min / 60), m = Math.floor(min % 60), s = Math.round((min % 1) * 60), words = WORDS[lang].units;
  return [h && `${h} ${words.hour}`, m && `${m} ${words.min}`, s && `${s} ${words.sec}`].filter(Boolean).join(' ');
}
