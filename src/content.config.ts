import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    status: z.enum(['stable', 'experimental', 'unstable', 'planned']).optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.union([z.string(), z.date().transform((d) => d.toISOString().slice(0, 10))]),
    author: z.string().default('Sibe Team'),
    version: z.string().optional(),
  }),
});

export const collections = { docs, blog };
