import { WORDS, type Lang } from './i18n';
import { amount, duration, label } from './quantity';
import type { Recipe } from './recipes';

/** A recipe as plain Markdown, for AI assistants and other tools that prefer text to web pages. */
export function toMarkdown({ data: r, note }: Recipe, lang: Lang, source: string): string {
  const t = WORDS[lang];
  const times = [[t.prep, r.prep], [t.rest, r.rest], [t.cook, r.cook], [t.total, r.prep + r.rest + r.cook]] as [string, number][];
  return [
    `# ${r.title}`, r.description,
    [`- ${t.makes(r.makes)}`, r.servesUnit === 'people' && `- ${t.serves(r.serves)}`,
      ...times.filter(([, m]) => m).map(([k, m]) => `- ${k}: ${duration(m, lang)}`), `- ${r.tags.map((x) => t.tags[x]).join(', ')}`].filter(Boolean).join('\n'),
    `## ${t.ingredients}`,
    ...r.ingredients.flatMap((g) => [g.group && `### ${g.group}`, g.items.map((i) => {
      const us = amount(i, 1, 'us', lang), si = amount(i, 1, 'metric', lang);
      return `- ${[si, us && us !== si && `(${us})`, label(i, 1, lang)].filter(Boolean).join(' ')}`;
    }).join('\n')]),
    `## ${t.method}`, r.steps.map((s, i) => `${i + 1}. ${s.do}${s.minutes ? ` (${duration(s.minutes, lang)})` : ''}`).join('\n'),
    `## ${t.tip}`, note.body?.trim(), `${source}`,
  ].filter(Boolean).join('\n\n') + '\n';
}
