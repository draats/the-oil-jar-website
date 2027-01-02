import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    author: z.string().default('Nicolette Raats'),
    category: z.enum([
      'Blending & Workshops',
      'Botanical Guides',
      'Natural Living',
      'Oilgrow & Purity',
    ]),
    readingTime: z.string().default('3 min read'),
    image: z.string().default('/assets/images/workshop-blending.jpg'),
    imageAlt: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { journal };
