// Daily data pipeline: downloads two years of daily OHLCV bars for each ETF,
// merges them into the history kept in the repository (data/history/),
// validates the result, computes indicators and writes src/data/market.json.
// Runs in GitHub Actions after the Euronext close (see .github/workflows).
//
// Primary source: Euronext's official historical price download.
// Fallback: Yahoo Finance's unofficial chart endpoint.
// Last resort: the stored history, so one bad evening does not stop the site.
// If a product has neither fresh data nor a usable history, the script exits
// with an error and nothing is published: GitHub Pages keeps the previous site.

import { ETFS } from '../src/data/etfs.mjs';
import { UNIVERSE } from '../src/data/universe.mjs';
import { writeMarket } from './lib/write-market.mjs';
import { fromEuronext, fromYahoo, clean } from './lib/sources.mjs';
import { readHistory, writeHistory, mergeBars } from './lib/history.mjs';

const SOURCES = [
  ['Euronext', fromEuronext],
  ['Yahoo Finance', fromYahoo],
];

const series = {};
const used = new Set();
const errors = [];

for (const etf of ETFS) {
  const tried = [];
  const stored = await readHistory(etf.ticker);
  for (const [name, fetcher] of SOURCES) {
    try {
      const fresh = clean(await fetcher(etf), `${etf.ticker} (${name})`);
      const bars = clean(mergeBars(stored, fresh), `${etf.ticker} (${name} + history)`);
      series[etf.id] = bars;
      used.add(name);
      await writeHistory(etf.ticker, bars);
      console.log(
        `ok   ${etf.ticker.padEnd(5)} ${name.padEnd(13)} ${fresh.length} fresh + history = ${bars.length} bars, last ${bars.at(-1).d} close ${bars.at(-1).c}`,
      );
      break;
    } catch (e) {
      tried.push(`${name}: ${e.message}`);
      console.warn(`warn ${etf.ticker.padEnd(5)} ${e.message}`);
    }
  }
  if (!series[etf.id] && stored.length) {
    try {
      series[etf.id] = clean(stored, `${etf.ticker} (history)`);
      used.add('stored history');
      console.warn(`warn ${etf.ticker.padEnd(5)} both sources failed: using stored history, last ${stored.at(-1).d}`);
    } catch (e) {
      tried.push(`history: ${e.message}`);
    }
  }
  if (!series[etf.id]) errors.push(`${etf.ticker}: ${tried.join(' | ')}`);
}

// Wider universe (watchlist page). Same sources, spaced out to stay polite with
// Euronext; a product that fails is skipped, never blocking the publication.
const universe = {};
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
for (const etf of UNIVERSE) {
  await pause(1500);
  const stored = await readHistory(etf.ticker);
  for (const [name, fetcher] of SOURCES) {
    try {
      const fresh = clean(await fetcher(etf), `${etf.ticker} (${name})`);
      universe[etf.id] = clean(mergeBars(stored, fresh), `${etf.ticker} (${name} + history)`);
      await writeHistory(etf.ticker, universe[etf.id]);
      console.log(`ok   ${etf.ticker.padEnd(5)} ${name.padEnd(13)} watchlist, last ${universe[etf.id].at(-1).d}`);
      break;
    } catch (e) {
      console.warn(`warn ${etf.ticker.padEnd(5)} ${e.message}`);
    }
  }
  if (!universe[etf.id] && stored.length) {
    try {
      universe[etf.id] = clean(stored, `${etf.ticker} (history)`);
      console.warn(`warn ${etf.ticker.padEnd(5)} watchlist: using stored history, last ${stored.at(-1).d}`);
    } catch {}
  }
  if (!universe[etf.id]) console.warn(`warn ${etf.ticker.padEnd(5)} watchlist: unavailable today`);
}
console.log(`watchlist universe: ${Object.keys(universe).length}/${UNIVERSE.length} available`);

if (errors.length) {
  console.error(`\nFAILED for ${errors.length} product(s); market.json not written:\n  ${errors.join('\n  ')}`);
  process.exit(1);
}

const names = [...used].join(' + ');
const payload = await writeMarket(series, {
  universe,
  source: { en: `${names} (daily bars, Euronext Paris, EUR)`, fr: `${names} (cours quotidiens, Euronext Paris, EUR)` },
});
for (const [id, m] of Object.entries(payload.etfs))
  console.log(`perf ${id.padEnd(10)} 1M from ${m.perfBase.m1}  3M from ${m.perfBase.m3}  1Y from ${m.perfBase.y1}`);
console.log('market.json written');
