import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'zod';

const image = z.object({
  src: z.string(),
  alt: z.string().default(''),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    location: z.string(),
    year: z.number().int(),
    discipline: z.enum(['Residential', 'Interior', 'Hospitality', 'Adaptive reuse']),
    summary: z.string(),
    // Photography. Optional so a project can be published before its shoot.
    cover: z.string().optional(),
    coverAlt: z.string().default(''),
    gallery: z.array(image).default([]),
    // Placeholder plate colour until real photography lands.
    tone: z.enum(['clay', 'moss', 'sand']).default('sand'),
    featured: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

export const collections = { projects };
