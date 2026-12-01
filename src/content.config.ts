import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const platform = z.enum(['android', 'ios', 'web']);

const products = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/products' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      platforms: z.array(platform).min(1),
      shortDescription: z.string().max(160),
      icon: image(),
      cover: image(),
      appStoreUrl: z.url().optional(),
      playStoreUrl: z.url().optional(),
      webUrl: z.url().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(100),
      /** Numeric App Store id, used for the build-time iTunes rating lookup. */
      appStoreId: z.string().regex(/^\d+$/).optional(),
      /** Manual / last-known rating (Play Store, or fallback if lookup fails). */
      rating: z.number().min(0).max(5).optional(),
      ratingCount: z.number().int().nonnegative().optional(),
      /** Layout-test entry: shown in `astro dev` only, never in production builds. */
      draft: z.boolean().default(false),
    }),
});

const jobs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/jobs' }),
  schema: z.object({
    title: z.string(),
    department: z.string(),
    type: z.enum(['Full-time', 'Part-time', 'Internship', 'Contract']),
    location: z.string(),
    experience: z.string(),
    deadline: z.coerce.date().optional(),
    open: z.boolean().default(true),
    applyEmail: z.email().optional(),
  }),
});

const team = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/team' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      photo: image(),
      order: z.number().default(100),
      socials: z
        .object({
          linkedin: z.url().optional(),
          github: z.url().optional(),
        })
        .optional(),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(200),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      author: reference('team'),
      cover: image(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { products, jobs, team, blog };
