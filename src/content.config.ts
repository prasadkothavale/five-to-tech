import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const topics = defineCollection({
  loader: glob({ base: './src/content/topics', pattern: '**/*.mdx' }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(1),
    levels: z.object({
      'age-5': z.boolean(),
      general: z.boolean(),
      technical: z.boolean(),
    }),
    widgets: z.array(z.string()).optional(),
  }),
});

export const collections = { topics };
