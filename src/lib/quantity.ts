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

const metric = (n: number) => (n >= 20 ? Math.round(n / 5) * 5 : Math.max(1, Math.round(n)));

function cups(n: number): string {
  if (n >= 0.24) return `${fraction(n)} ${n > 1.05 ? 'cups' : 'cup'}`;
  const tbsp = n * 16;
  return tbsp >= 0.9 ? `${fraction(tbsp)} tbsp` : `${fraction(tbsp * 3)} tsp`;
}

export function amount({ qty, unit, cup }: Ingredient, scale: number, units: Units): string {
  if (qty === undefined) return '';
  const n = qty * scale;
  if (unit === 'pinch') return n > 1.5 ? `${Math.round(n)} pinches` : '1 pinch';
  if (unit === 'g' || unit === 'ml') {
    if (units === 'metric') return `${metric(n)} ${unit}`;
    if (unit === 'ml') return cups(n / 240);
    return cup ? cups(n / cup) : `${fraction(n / 28.35)} oz`;
  }
  // Three teaspoons read better as a tablespoon once a recipe is scaled up.
  if (unit === 'tsp' && n >= 3) return `${fraction(n / 3)} tbsp`;
  return `${fraction(n)}${unit ? ` ${unit}` : ''}`;
}

export function label({ qty, unit, name }: Ingredient, scale: number): string {
  const [one, many = one] = name.split('|');
  return !unit && qty !== undefined && qty * scale > 1 ? many : one;
}

export function duration(min: number): string {
  const h = Math.floor(min / 60), m = min % 60;
  return [h && `${h} hr`, m && `${m} min`].filter(Boolean).join(' ');
}
