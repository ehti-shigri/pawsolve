import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '../config/site';

export async function GET() {
  const articles = await getCollection('articles');
  const staticPages = [
    '',
    '/about',
    '/contact',
    '/tools',
    '/tools/can-my-pet-eat',
    '/tools/pet-age-calculator',
    '/tools/daily-food-calculator',
    '/privacy-policy',
    '/cookie-policy',
    '/terms',
    '/editorial-policy',
    '/affiliate-disclosure',
    '/medical-disclaimer',
  ];

  const urls = [
    ...staticPages.map((p) => `${SITE_CONFIG.siteUrl}${p}`),
    ...articles.map((a) => `${SITE_CONFIG.siteUrl}/articles/${a.id}`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
