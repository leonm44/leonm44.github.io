// robots.txt: every page may be indexed; points search engines to the sitemap.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', new URL(import.meta.env.BASE_URL, site)).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
