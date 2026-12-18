import type { APIRoute } from 'astro';
import { SITE } from '../config';

const routes = [
  '/',
  '/servicos/rebobinamento',
  '/servicos/manutencao-preventiva',
  '/servicos/troca-de-rolamento',
  '/servicos/troca-de-selo-mecanico',
  '/planos-de-manutencao',
  '/sobre',
  '/area-de-atendimento',
  '/contato',
];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString();
  const urls = routes
    .map(
      (route) => `  <url>
    <loc>${SITE.url}${route === '/' ? '/' : route}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${route === '/' ? '1.0' : '0.8'}</priority>
  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
