export const SITE_CONFIG = {
  brandName: 'PawSolve',
  tagline: 'Evidence-informed pet health, medication, behavior, and nutrition guides for US & UK dog and cat owners.',
  siteUrl: 'https://pawsolve-beta.vercel.app',
  contactEmail: 'hello@pawsolve.example.com',
  formspreeEndpoint: 'https://formspree.io/f/placeholder',
  primaryCategories: [
    { slug: 'health', label: 'Health', description: 'Symptoms, conditions, and when to see a vet.' },
    { slug: 'behavior', label: 'Behavior', description: 'Calm, reward-based solutions for dog and cat behavior.' },
    { slug: 'nutrition', label: 'Nutrition', description: 'Safe foods, hydration, and feeding guidance.' },
    { slug: 'emergency', label: 'Emergency', description: 'Urgent red flags, toxicity, and triage checklists.' },
    { slug: 'medications', label: 'Medications', description: 'Evidence-based veterinary medication guides and comparisons.' },
    { slug: 'breeds', label: 'Breeds', description: 'Breed-specific health risks, care, and warning signs.' },
  ] as const,
};

export type CategorySlug = (typeof SITE_CONFIG.primaryCategories)[number]['slug'];
