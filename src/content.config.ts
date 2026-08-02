import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['published', 'forthcoming', 'draft']),
    era: z.string(),
    organizations: z.array(z.string()).default([]),
    technologies: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    confidential: z.boolean().default(false),
    order: z.number().default(99),
    relatedEssays: z.array(z.string()).default([]),
  }),
});

const essays = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/essays' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    category: z.enum(['AI & Society', 'Architecture', 'Engineering', 'Leadership', 'NASA', 'Personal Reflections']),
    series: z.string().optional(),
    status: z.enum(['published', 'forthcoming', 'draft']),
    date: z.coerce.date().optional(),
    featured: z.boolean().default(false),
  }),
});

const archiveSchema = z.object({
  title: z.string(),
  status: z.enum(['published', 'forthcoming', 'draft']).default('forthcoming'),
  date: z.coerce.date().optional(),
  summary: z.string().optional(),
});

export const collections = {
  projects,
  essays,
  timeline: defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/timeline' }), schema: archiveSchema }),
  books: defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/books' }), schema: archiveSchema }),
  patents: defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/patents' }), schema: archiveSchema }),
  talks: defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/talks' }), schema: archiveSchema }),
};
