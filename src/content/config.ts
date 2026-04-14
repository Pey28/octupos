import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    /** Post title — 5 to 120 characters */
    title: z
      .string()
      .min(5, 'El título debe tener al menos 5 caracteres.')
      .max(120, 'El título no puede superar los 120 caracteres.'),

    /** Meta description — 15 to 160 characters */
    description: z
      .string()
      .min(15, 'La descripción debe tener al menos 15 caracteres.')
      .max(160, 'La descripción no puede superar los 160 caracteres.'),

    /** ISO 8601 publish date */
    publishedAt: z.coerce.date(),

    /** ISO 8601 last update (optional) */
    updatedAt: z.coerce.date().optional(),

    /** Author display name */
    author: z.string().default('Atai Solutions'),

    /** Absolute or root-relative path to cover image */
    cover: z.string().optional(),
    coverAlt: z.string().optional(),

    /** Taxonomy */
    tags: z.array(z.string()).default([]),
    category: z.string().optional(),

    /** OG image override (falls back to cover, then site default) */
    ogImage: z.string().optional(),

    /** Exclude from sitemap / search indexing */
    draft: z.boolean().default(false),

    /** Canonical URL override */
    canonical: z.string().url().optional(),
  }),
});

export const collections = { blog };
