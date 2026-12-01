import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '../config/site';

export async function GET() {
  const articles = await getCollection('articles');
  const staticPages = [
    '/',
    '/about',
    '/contact',
    '/tools',
    '/tools/toxicity-calculator',
    '/tools/daily-food-calculator',
    '/tools/quality-of-life',
    '/tools/can-my-pet-eat',
    '/tools/pet-age-calculator',
    '/privacy-policy',
    '/cookie-policy',
    '/terms',
    '/editorial-policy',
    '/affiliate-disclosure',
    '/medical-disclaimer',
    ...SITE_CONFIG.primaryCategories.map((c) => `/category/${c.slug}`),
  ];

  const urls = [
    ...staticPages.map((p) => ({ loc: `${SITE_CONFIG.siteUrl}${p}`, lastmod: '2026-12-01' })),
    ...articles.map((a) => ({ loc: `${SITE_CONFIG.siteUrl}/articles/${a.id}`, lastmod: a.data.lastUpdated })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
