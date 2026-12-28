// sitemap.xml for search engines: every page in every language, with hreflang
// alternates so Google links the English and French versions of each page.
import type { APIRoute } from 'astro';
import { LANGS, DEFAULT_LANG, localizedUrl } from '../i18n';

// Language-neutral paths, taken from the English pages ('/', '/core', ...).
const PATHS = Object.keys(import.meta.glob('./*.astro'))
  .map((f) => f.replace(/^\.\//, '/').replace(/\.astro$/, '').replace(/^\/index$/, '/'))
  .sort();

export const GET: APIRoute = ({ site }) => {
  const abs = (lang: (typeof LANGS)[number], path: string) => {
    const u = new URL(localizedUrl(lang, path), site);
    if (!u.pathname.endsWith('/')) u.pathname += '/';
    return u.href;
  };
  const urls = PATHS.flatMap((path) =>
    LANGS.map(
      (lang) => `  <url>
    <loc>${abs(lang, path)}</loc>
${LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(l, path)}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(DEFAULT_LANG, path)}"/>
  </url>`,
    ),
  );
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
