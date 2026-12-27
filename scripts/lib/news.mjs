// Official announcements shown on the dashboard: headlines and links only,
// read once a day from the public RSS feeds of central banks and the French
// market regulator. Never copies article text; a feed that fails is skipped.

export const FEEDS = [
  {
    id: 'ecb',
    name: { en: 'European Central Bank', fr: 'Banque centrale européenne' },
    host: 'www.ecb.europa.eu',
    url: { en: 'https://www.ecb.europa.eu/rss/press.xml', fr: 'https://www.ecb.europa.eu/rss/press.xml' },
    english: { fr: true },
  },
  {
    id: 'fed',
    name: { en: 'US Federal Reserve (monetary policy)', fr: 'Réserve fédérale américaine (politique monétaire)' },
    host: 'www.federalreserve.gov',
    url: { en: 'https://www.federalreserve.gov/feeds/press_monetary.xml', fr: 'https://www.federalreserve.gov/feeds/press_monetary.xml' },
    english: { fr: true },
  },
  {
    id: 'amf',
    name: { en: 'AMF, French market regulator', fr: 'AMF, gendarme de la Bourse' },
    host: 'www.amf-france.org',
    url: { en: 'https://www.amf-france.org/en/flux-rss/display/23', fr: 'https://www.amf-france.org/fr/flux-rss/display/23' },
    english: {},
  },
];

const PER_FEED = 4;

const decode = (s) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

const tag = (block, name) => {
  const m = new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i').exec(block);
  return m ? decode(m[1]) : '';
};

/** RSS 2.0 items -> [{ title, link, date }], newest first. Links must stay on the feed's own site. */
export function parseRss(xml, host) {
  const items = [];
  for (const [, block] of xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)) {
    const title = tag(block, 'title');
    let link = tag(block, 'link').replace('//press', '/press');
    const when = new Date(tag(block, 'pubDate'));
    try {
      const u = new URL(link);
      if (u.protocol !== 'https:' || u.hostname !== host) continue;
      u.hash = '';
      for (const k of [...u.searchParams.keys()]) if (/^(xtor|xts|at_)/.test(k)) u.searchParams.delete(k);
      link = u.href;
    } catch {
      continue;
    }
    if (!title || Number.isNaN(when.getTime())) continue;
    items.push({ title: title.slice(0, 220), link, date: when.toISOString().slice(0, 10) });
  }
  return items.sort((a, b) => b.date.localeCompare(a.date));
}

async function getText(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Leon Market Compass; educational site)', Accept: 'application/rss+xml, application/xml, text/xml' },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

/** { generatedAt, feeds: [{ id, name, english, items: { en: [...], fr: [...] } }] } */
export async function fetchNews() {
  const feeds = [];
  for (const f of FEEDS) {
    const items = {};
    const cache = new Map();
    for (const lang of ['en', 'fr']) {
      const url = f.url[lang];
      try {
        if (!cache.has(url)) cache.set(url, parseRss(await getText(url), f.host).slice(0, PER_FEED));
        items[lang] = cache.get(url);
        console.log(`ok   news ${f.id} ${lang}: ${items[lang].length} items`);
      } catch (e) {
        items[lang] = [];
        console.warn(`warn news ${f.id} ${lang}: ${e.message}`);
      }
    }
    feeds.push({ id: f.id, name: f.name, english: f.english, items });
  }
  return { generatedAt: new Date().toISOString(), feeds };
}
