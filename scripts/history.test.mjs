import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseHistory, serializeHistory, mergeBars } from './lib/history.mjs';

const b = (d, c) => ({ d, o: c, h: c, l: c, c, v: 10 });

test('history CSV round-trips', () => {
  const bars = [b('2026-12-23', 712.73), b('2026-12-24', 717.21)];
  assert.deepEqual(parseHistory(serializeHistory(bars)), bars);
});

test('mergeBars keeps old days, adds new ones, and lets the fresh bar win on the same date', () => {
  const stored = [b('2024-01-02', 100), b('2026-12-23', 712)];
  const fresh = [b('2026-12-23', 712.73), b('2026-12-24', 717.21)];
  const merged = mergeBars(stored, fresh);
  assert.deepEqual(merged.map((x) => x.d), ['2024-01-02', '2026-12-23', '2026-12-24']);
  assert.equal(merged[1].c, 712.73);
});
