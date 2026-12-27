import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseRss } from './lib/news.mjs';

const rss = `<rss><channel>
<item><title><![CDATA[Monetary policy decisions]]></title><link>https://www.ecb.europa.eu//press/pr/date/2026/html/a.en.html</link><pubDate>Thu, 17 Dec 2026 13:15:00 +0100</pubDate></item>
<item><title>Rates &amp; outlook &#8211; Q&amp;A</title><link>https://www.ecb.europa.eu/press/b.html#xts=1</link><pubDate>Fri, 18 Dec 2026 09:00:00 GMT</pubDate></item>
<item><title>Off-site link</title><link>https://evil.example.com/x</link><pubDate>Fri, 18 Dec 2026 09:00:00 GMT</pubDate></item>
<item><title>No date</title><link>https://www.ecb.europa.eu/press/c.html</link></item>
</channel></rss>`;

test('parseRss: decodes titles, cleans links, drops off-site or undated items, newest first', () => {
  const items = parseRss(rss, 'www.ecb.europa.eu');
  assert.equal(items.length, 2);
  assert.deepEqual(items[0], { title: 'Rates & outlook – Q&A', link: 'https://www.ecb.europa.eu/press/b.html', date: '2026-12-18' });
  assert.equal(items[1].link, 'https://www.ecb.europa.eu/press/pr/date/2026/html/a.en.html');
});

test('parseRss: AMF tracking parameters are removed', () => {
  const amf = `<item><title>Communiqué</title><link>https://www.amf-france.org/fr/actu/x?xtor=RSS-3&amp;type=RSS#xts=607212</link><pubDate>Mon, 21 Dec 2026 10:00:00 +0100</pubDate></item>`;
  assert.equal(parseRss(amf, 'www.amf-france.org')[0].link, 'https://www.amf-france.org/fr/actu/x?type=RSS');
});
