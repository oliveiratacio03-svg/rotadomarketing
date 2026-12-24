import type { APIRoute } from 'astro';
import { SITE_BRAND } from '../data/siteConfig';

const ROUTES: { path: string; changefreq: string; priority: string; lastmod: string }[] = [
  { path: '/', changefreq: 'weekly', priority: '1.0', lastmod: '2026-12-24' },
  { path: '/cursos/', changefreq: 'weekly', priority: '0.9', lastmod: '2026-12-24' },
  { path: '/cursos/cvd/', changefreq: 'weekly', priority: '0.9', lastmod: '2026-12-24' },
  { path: '/cursos/youtube-sem-mimimi/', changefreq: 'weekly', priority: '0.9', lastmod: '2026-12-24' },
  { path: '/sobre/', changefreq: 'monthly', priority: '0.5', lastmod: '2026-12-24' },
  { path: '/contato/', changefreq: 'monthly', priority: '0.4', lastmod: '2026-12-24' },
  { path: '/privacidade/', changefreq: 'yearly', priority: '0.3', lastmod: '2026-12-24' },
  { path: '/termos/', changefreq: 'yearly', priority: '0.3', lastmod: '2026-12-24' },
];

export const GET: APIRoute = () => {
  const urls = ROUTES.map(
    (r) => `  <url>
    <loc>${SITE_BRAND.url}${r.path}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
