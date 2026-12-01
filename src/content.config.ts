import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pet: z.enum(['dog', 'cat']),
    category: z.enum([
      'Health',
      'Behavior',
      'Training',
      'Nutrition',
      'Grooming',
      'Senior Care',
      'New Pet',
      'Emergency & First Aid',
    ]),
    severity: z.enum(['low', 'moderate', 'high', 'critical']),
    updatedAt: z.string(),
    region: z.enum(['US & UK', 'US', 'UK']).default('US & UK'),
    quickAnswer: z.string(),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { articles };
