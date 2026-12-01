import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    category: z.array(z.enum(['Estudos', 'Tech', 'Pensamentos'])).min(1),
    date: z.coerce.date(),
    status: z.enum(['Em evolução', 'Consolidado', 'Rascunho']).default('Em evolução'),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { posts };