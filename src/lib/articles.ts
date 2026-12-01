import type { CollectionEntry } from 'astro:content';
import { SITE_CONFIG, type CategorySlug } from '../config/site';

export type ArticleEntry = CollectionEntry<'articles'>;

export const CATEGORY_LABELS: Record<CategorySlug, string> = {
  health: 'Health',
  behavior: 'Behavior',
  nutrition: 'Nutrition',
  emergency: 'Emergency',
  medications: 'Medications',
  breeds: 'Breeds',
};

export const URGENCY_META = {
  emergency: {
    label: 'Emergency — Seek Immediate Vet Care',
    badgeClass: 'bg-[#FDF2F0] text-[#A83223] border-[#F3C8C2] dark:bg-[#331D1A] dark:text-[#F49B8E] dark:border-[#5C312B]',
  },
  'vet-soon': {
    label: 'Contact a Vet Soon',
    badgeClass: 'bg-[#FEF7E6] text-[#9A5B13] border-[#F6DFAC] dark:bg-[#332814] dark:text-[#F4C478] dark:border-[#5C4620]',
  },
  'home-care': {
    label: 'Monitor at Home (Escalate if Worsening)',
    badgeClass: 'bg-[#E8EFE6] text-[#3B6447] border-[#C8DAC4] dark:bg-[#24302A] dark:text-[#9BC4A6] dark:border-[#36493E]',
  },
} as const;

export function requiresVeterinaryDisclaimer(category: CategorySlug): boolean {
  return category === 'health' || category === 'medications' || category === 'emergency' || category === 'breeds';
}

export function getCategoryLabel(slug: string): string {
  return CATEGORY_LABELS[slug as CategorySlug] ?? slug;
}

export function formatPetLabel(petType: 'dog' | 'cat' | 'both'): string {
  if (petType === 'dog') return '🐶 Dog';
  if (petType === 'cat') return '🐱 Cat';
  return '🐾 Dog & Cat';
}

export function resolveRelatedArticles(
  current: ArticleEntry,
  all: ArticleEntry[]
): ArticleEntry[] {
  const byId = new Map(all.map((a) => [a.id, a]));
  const explicit = (current.data.relatedArticles ?? [])
    .map((slug) => byId.get(slug))
    .filter((a): a is ArticleEntry => a !== undefined && a.id !== current.id);

  if (explicit.length >= 3) return explicit.slice(0, 4);

  const fallback = all.filter(
    (a) =>
      a.id !== current.id &&
      !explicit.some((e) => e.id === a.id) &&
      (a.data.category === current.data.category || a.data.petType === current.data.petType)
  );

  return [...explicit, ...fallback].slice(0, 4);
}

export function getCategoryInfo(slug: string) {
  return SITE_CONFIG.primaryCategories.find((c) => c.slug === slug);
}
