import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    petType: z.enum(['dog', 'cat', 'both']),
    category: z.enum([
      'health',
      'behavior',
      'nutrition',
      'emergency',
      'medications',
      'breeds',
    ]),
    urgencyLevel: z.enum(['emergency', 'vet-soon', 'home-care']),
    lastUpdated: z.string(),
    readTime: z.number().int().positive(),
    quickVerdict: z.string(),
    triageBox: z.object({
      goToVetNow: z.array(z.string()),
      contactVetSoon: z.array(z.string()).optional(),
      monitorAtHome: z.array(z.string()),
    }),
    localizedMetrics: z.object({
      us: z.string(),
      uk: z.string(),
    }),
    faqs: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    ),
    tags: z.array(z.string()),
    searchTerms: z.array(z.string()),
    relatedArticles: z.array(z.string()).optional(),
    sources: z
      .array(
        z.object({
          title: z.string(),
          url: z.string().url(),
        })
      )
      .optional(),
    medicallyReviewedBy: z.string().optional(),
    medicalReviewDate: z.string().optional(),
    medicationMeta: z
      .object({
        genericName: z.string(),
        brandNames: z.array(z.string()).optional(),
        drugClass: z.string(),
        speciesApproved: z.string(),
        regulatoryNotes: z.string(),
      })
      .optional(),
    breedMeta: z
      .object({
        species: z.enum(['dog', 'cat']),
        size: z.string(),
        lifespan: z.string(),
        keyRisks: z.array(z.string()),
      })
      .optional(),
  }),
});

export const collections = { articles };
