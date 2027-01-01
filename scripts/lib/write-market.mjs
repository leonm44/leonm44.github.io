import { mkdir, writeFile } from 'node:fs/promises';
import { analyze } from './analyze.mjs';
import { ETFS } from '../../src/data/etfs.mjs';

export const CSV_DIR = new URL('../../public/data/', import.meta.url);

/**
 * Raw daily prices as CSV, so anyone can check the figures: one file per ETF
 * (date, open, high, low, close, volume) and one file with every close side by side.
 */
export async function writeCsv(seriesById) {
  await mkdir(CSV_DIR, { recursive: true });
  const files = [];
  for (const etf of ETFS) {
    const bars = seriesById[etf.id];
    if (!bars) continue;
    const file = `${etf.ticker.toLowerCase()}.csv`;
    const rows = bars.map((b) => [b.d, b.o, b.h, b.l, b.c, b.v].join(','));
    await writeFile(new URL(file, CSV_DIR), ['date,open,high,low,close,volume', ...rows].join('\n') + '\n');
    files.push({ id: etf.id, ticker: etf.ticker, file, rows: bars.length, from: bars[0].d, to: bars.at(-1).d });
  }
  const ids = files.map((f) => f.id);
  const maps = ids.map((id) => new Map(seriesById[id].map((b) => [b.d, b.c])));
  const dates = [...new Set(ids.flatMap((id) => seriesById[id].map((b) => b.d)))].sort();
  const lines = dates.map((d) => [d, ...maps.map((m) => m.get(d) ?? '')].join(','));
  const header = ['date', ...files.map((f) => f.ticker)].join(',');
  await writeFile(new URL('closes.csv', CSV_DIR), [header, ...lines].join('\n') + '\n');
  return { closes: 'closes.csv', files };
}

/**
 * Pearson correlation of daily returns over the last `window` common dates.
 * Returns are aligned on dates so a holiday on one series does not shift the others.
 */
export function correlationMatrix(seriesById, window = 252) {
  const ids = Object.keys(seriesById);
  const maps = ids.map((id) => new Map(seriesById[id].map((b) => [b.d, b.c])));
  const common = [...maps[0].keys()].filter((d) => maps.every((m) => m.has(d))).sort().slice(-(window + 1));
  const rets = maps.map((m) => common.slice(1).map((d, i) => Math.log(m.get(d) / m.get(common[i]))));
  const corr = (a, b) => {
    const n = a.length;
    const ma = a.reduce((s, v) => s + v, 0) / n;
    const mb = b.reduce((s, v) => s + v, 0) / n;
    let cov = 0, va = 0, vb = 0;
    for (let i = 0; i < n; i++) {
      cov += (a[i] - ma) * (b[i] - mb);
      va += (a[i] - ma) ** 2;
      vb += (b[i] - mb) ** 2;
    }
    return cov / Math.sqrt(va * vb);
  };
  return {
    ids,
    sessions: common.length - 1,
    matrix: rets.map((a) => rets.map((b) => +corr(a, b).toFixed(3))),
  };
}

export const OUT = new URL('../../src/data/market.json', import.meta.url);

/**
 * seriesById: { [etfId]: [{d,o,h,l,c,v}] } sorted by date ascending.
 * source: data source description shown in the footer, as { en, fr }.
 */
/** Compact record for the watchlist page: what a card shows, nothing more. */
export function summarize(bars) {
  const a = analyze(bars);
  return { asOf: a.asOf, last: a.last, perf: a.perf, vol: a.vol, mdd1y: a.mdd1y, trend: a.trend, rsi: a.rsi, spark: bars.slice(-63).map((b) => b.c) };
}

export async function writeMarket(seriesById, { source, sample = false, universe = {} }) {
  const etfs = {};
  for (const [id, bars] of Object.entries(seriesById)) etfs[id] = analyze(bars);
  const payload = {
    generatedAt: new Date().toISOString(),
    source,
    sample,
    etfs,
    correlation: correlationMatrix(seriesById, 252),
    downloads: await writeCsv(seriesById),
    universe: Object.fromEntries(Object.entries(universe).map(([id, bars]) => [id, summarize(bars)])),
  };
  await mkdir(new URL('.', OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(payload));
  return payload;
}
