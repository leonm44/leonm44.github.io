// Downloads the official announcements (see scripts/lib/news.mjs) into
// src/data/news.json. Never fails the site build: a feed that cannot be read
// is shown as unavailable.
import { writeFile } from 'node:fs/promises';
import { fetchNews } from './lib/news.mjs';

const out = new URL('../src/data/news.json', import.meta.url);
try {
  await writeFile(out, JSON.stringify(await fetchNews()));
  console.log('news.json written');
} catch (e) {
  console.warn(`warn news: ${e.message}`);
  await writeFile(out, JSON.stringify({ generatedAt: new Date().toISOString(), feeds: [] }));
}
