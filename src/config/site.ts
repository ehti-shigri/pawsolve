export const SITE_CONFIG = {
  brandName: 'PawSolve',
  tagline: 'Calm, practical solutions for dog and cat owners in the US & UK.',
  siteUrl: 'https://pawsolve.vercel.app',
  contactEmail: 'hello@pawsolve.example.com',
  formspreeEndpoint: 'https://formspree.io/f/placeholder',
  categories: [
    'Health',
    'Behavior',
    'Training',
    'Nutrition',
    'Grooming',
    'Senior Care',
    'New Pet',
    'Emergency & First Aid',
  ] as const,
};

export type Category = (typeof SITE_CONFIG.categories)[number];
