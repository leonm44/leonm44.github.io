// Daily price history kept in the repository (data/history/<ticker>.csv).
// Every run merges the freshly downloaded bars into it and the workflow
// commits the result, so the site no longer depends on a single download:
// if both sources fail one evening, the stored history is used instead.

import { mkdir, readFile, writeFile } from 'node:fs/promises';

export const HISTORY_DIR = new URL('../../data/history/', import.meta.url);
const HEADER = 'date,open,high,low,close,volume';

export function parseHistory(text) {
  return text
    .split(/\r?\n/)
    .slice(1)
    .filter(Boolean)
    .map((line) => {
      const [d, o, h, l, c, v] = line.split(',');
      return { d, o: +o, h: +h, l: +l, c: +c, v: +v };
    });
}

export const serializeHistory = (bars) =>
  [HEADER, ...bars.map((b) => [b.d, b.o, b.h, b.l, b.c, b.v].join(','))].join('\n') + '\n';

/** Union by date; on the same date the fresh bar wins (the exchange may correct a figure). */
export function mergeBars(stored, fresh) {
  const byDate = new Map(stored.map((b) => [b.d, b]));
  for (const b of fresh) byDate.set(b.d, b);
  return [...byDate.values()].sort((a, b) => a.d.localeCompare(b.d));
}

export async function readHistory(ticker) {
  try {
    return parseHistory(await readFile(new URL(`${ticker.toLowerCase()}.csv`, HISTORY_DIR), 'utf8'));
  } catch {
    return [];
  }
}

export async function writeHistory(ticker, bars) {
  await mkdir(HISTORY_DIR, { recursive: true });
  await writeFile(new URL(`${ticker.toLowerCase()}.csv`, HISTORY_DIR), serializeHistory(bars));
}
