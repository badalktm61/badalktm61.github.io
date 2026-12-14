import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TOPICS, LEVELS, BOOK_CATEGORIES, BRAND_COLOURS } from './consts';

const colour = z.enum(Object.keys(BRAND_COLOURS) as [keyof typeof BRAND_COLOURS, ...(keyof typeof BRAND_COLOURS)[]]);

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    topic: z.enum(TOPICS),
    level: z.enum(LEVELS),
    colour: colour.default('purple'),
    // Optional picture for the article's card and header (wide, about 16:9).
    image: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const books = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/books' }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    category: z.enum(BOOK_CATEGORIES),
    published: z.number().int().optional(),
    rating: z.number().int().min(1).max(5).optional(),
    summary: z.string(),
    threeSentences: z.array(z.string()).max(3).default([]),
    apply: z
      .object({ begin: z.string(), build: z.string(), beyond: z.string() })
      .optional(),
    link: z.string().url().optional(),
    cover: z.string().optional(),
    colour: colour.default('purple'),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

const videos = defineCollection({
  loader: glob({ pattern: '**/*.{md,yml,yaml}', base: './src/content/videos' }),
  schema: z.object({
    title: z.string(),
    // Paste the full link to a YouTube video/short or a TikTok video.
    url: z
      .string()
      .url()
      .refine((u) => /youtube\.com|youtu\.be|tiktok\.com/.test(u), 'Must be a YouTube or TikTok link'),
    date: z.coerce.date(),
    level: z.enum(LEVELS).optional(),
    // Featured videos are shown first.
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.{md,yml,yaml}', base: './src/content/testimonials' }),
  schema: z.object({
    // Only add quotes you have permission to share.
    name: z.string(),
    role: z.string().optional(),
    quote: z.string(),
    photo: z.string().optional(),
    // Link to the person's LinkedIn profile (optional).
    linkedin: z.string().url().optional(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles, books, videos, testimonials };
