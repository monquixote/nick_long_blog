import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/blog',
    generateId: ({ entry }) => {
      const dir = entry.split('/')[0];
      return dir.includes('---') ? dir.split('---')[1] : dir.replace(/\.md$/, '');
    },
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      description: z.string().optional(),
      heroImage: image().optional(),
      category: z.union([z.string(), z.array(z.string())]).optional(),
      categories: z.array(z.string()).optional(),
      tags: z.array(z.string()).optional(),
      draft: z.boolean().optional().default(false),
      layout: z.string().optional(),
      permalink: z.string().optional(),
    }),
});

const pages = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/pages',
  }),
  schema: z.object({
    title: z.string(),
    layout: z.string().optional(),
    path: z.string().optional(),
  }),
});

export const collections = { blog, pages };
