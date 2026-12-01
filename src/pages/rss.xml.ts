import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '../config/site';

export async function GET() {
  const articles = await getCollection('articles');
  const items = articles
    .map(
      (a) => `
    <item>
      <title><![CDATA[${a.data.title}]]></title>
      <link>${SITE_CONFIG.siteUrl}/articles/${a.id}</link>
      <description><![CDATA[${a.data.description}]]></description>
      <pubDate>${new Date(a.data.updatedAt).toUTCString()}</pubDate>
    </item>`
    )
    .join('');

  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>${SITE_CONFIG.brandName}</title>
    <link>${SITE_CONFIG.siteUrl}</link>
    <description>${SITE_CONFIG.tagline}</description>
    ${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
