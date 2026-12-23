import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TAGS } from './lib/tags';

const ingredient = z.object({
  /** Leave out for "to serve" items with no fixed amount. */
  qty: z.number().positive().optional(),
  /** Leave out for things you count, like eggs. */
  unit: z.enum(['g', 'ml', 'tsp', 'tbsp', 'pinch']).optional(),
  /** Use "large egg|large eggs" when the word changes with the amount. */
  name: z.string(),
  /** Grams in one US cup, so weights can be shown as cups. Without it, US mode shows ounces. */
  cup: z.number().positive().optional(),
});

const recipes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/recipes' }),
  schema: z.object({
    title: z.string(),
    /** The words people search for, used in the browser tab and search results. Defaults to the title. */
    seoTitle: z.string().optional(),
    /** Where the dish comes from, for search engines. */
    cuisine: z.string().optional(),
    published: z.coerce.date(),
    description: z.string(),
    order: z.number(),
    serves: z.number().int().positive(),
    /** Set to batches when servings for people make no sense. */
    servesUnit: z.enum(['people', 'batches']).default('people'),
    makes: z.string(),
    prep: z.number(),
    cook: z.number(),
    rest: z.number().default(0),
    tags: z.array(z.enum(TAGS)),
    color: z.enum(['butter', 'sky', 'pink', 'mint', 'berry', 'tomato']),
    art: z.object({
      kind: z.enum(['stack', 'folded', 'souffle', 'skillet', 'galette', 'torn', 'bites', 'bowl']),
      toppings: z.array(z.enum(['syrup', 'butter', 'blueberries', 'cherries', 'banana', 'lemon', 'corn', 'strawberries'])).default([]),
      batter: z.enum(['golden', 'chocolate', 'oat']).default('golden'),
    }),
    ingredients: z.array(z.object({ group: z.string().optional(), items: z.array(ingredient) })),
    steps: z.array(z.object({ do: z.string(), minutes: z.number().optional() })),
  }),
});

/** src/content/translations/<language>/<recipe>.md: the words only, in the same order as the English recipe. */
const translations = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/translations' }),
  schema: z.object({
    title: z.string(), seoTitle: z.string().optional(), description: z.string(), makes: z.string(),
    groups: z.array(z.string()), ingredients: z.array(z.string()), steps: z.array(z.string()),
  }).strict(),
});

export const collections = { recipes, translations };
