import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildSummary, buildSummaries } from './lib/commentary.mjs';
import { detectPattern } from './lib/analyze.mjs';
import { frenchTypography, NBSP, NNBSP } from '../src/i18n/typography.mjs';

const metrics = {
  trend: 'Uptrend',
  cross: { type: 'golden', sessionsAgo: 3 },
  rsi: 72.4,
  rsiZone: 'Overbought',
  macdHist: -0.2,
  perf: { y1: -0.03949 },
  vol: 0.1205,
};

test('English summary is unchanged', () => {
  assert.deepEqual(buildSummary(metrics, 'en'), [
    'The price trades above its 50-day average, which is itself above the 200-day average: the classic definition of an uptrend.',
    'A "golden cross" (50-day average crossing above the 200-day) happened 3 session(s) ago.',
    'RSI at 72: the recent rise has been fast, often followed by a pause.',
    'MACD is below its signal line: short-term momentum is fading.',
    'Over one year: -3.9%, with an annualised volatility of 12%.',
  ]);
});

test('French summary: same rules, French wording, numbers and typography', () => {
  const fr = buildSummary(metrics, 'fr');
  assert.equal(fr.length, 5);
  assert.match(fr[0], /tendance haussière\.$/);
  assert.equal(fr[1], `Un «${NBSP}golden cross${NBSP}» (croisement haussier${NBSP}: la moyenne 50 jours passe au-dessus de la 200 jours) s'est produit il y a 3 séances.`);
  assert.equal(fr[2], `RSI à 72${NBSP}: la hausse récente a été rapide${NNBSP}; elle est souvent suivie d'une pause.`);
  assert.match(fr[3], /^Le MACD est sous sa ligne de signal/);
  assert.equal(fr[4], `Sur un an${NBSP}: -3,9${NNBSP}%, avec une volatilité annualisée de 12${NNBSP}%.`);
});

test('French cross wording handles today and singular', () => {
  const at = (n) => buildSummary({ ...metrics, cross: { type: 'death', sessionsAgo: n } }, 'fr')[1];
  assert.match(at(0), /lors de la dernière séance\.$/);
  assert.match(at(1), /il y a 1 séance\.$/);
});

test('buildSummaries emits one list per language', () => {
  const s = buildSummaries(metrics);
  assert.deepEqual(Object.keys(s), ['en', 'fr']);
  assert.equal(s.en.length, s.fr.length);
});

test('Detected patterns carry an English and a French name', () => {
  const p = detectPattern([
    { o: 10, h: 10.2, l: 9.4, c: 9.5 },
    { o: 9.4, h: 10.4, l: 9.3, c: 10.3 },
  ]);
  assert.deepEqual(p, { id: 'bullish-engulfing', name: { en: 'Bullish engulfing', fr: 'Avalement haussier' } });
});

test('French typography only touches text, never tags or attributes', () => {
  assert.equal(
    frenchTypography('Voir <a href="https://x.org/?a=1 :b">ici</a> : 25% ? « oui »'),
    `Voir <a href="https://x.org/?a=1 :b">ici</a>${NBSP}: 25${NNBSP}%${NNBSP}? «${NBSP}oui${NBSP}»`,
  );
  assert.equal(frenchTypography('9:05 et 17:35'), '9:05 et 17:35');
  // a "<" in text is not a tag
  assert.equal(frenchTypography('corps < 10 % (mèche > 2)'), `corps < 10${NNBSP}% (mèche > 2)`);
});

test('French RSI wording: semicolons, no comma before "ni"', () => {
  const rsi = (rsiZone) => buildSummary({ ...metrics, cross: null, rsiZone }, 'fr')[1];
  assert.match(rsi('Oversold'), /forte\u202f; la pression/);
  assert.equal(rsi('Neutral'), `RSI à 72${NBSP}: aucun excès, ni à la hausse ni à la baisse.`);
});

test('English: a cross in the latest session, and no signed zero', () => {
  const en = buildSummary({ ...metrics, cross: { type: 'golden', sessionsAgo: 0 }, perf: { y1: -0.00001 } }, 'en');
  assert.match(en[1], /happened in the latest session\.$/);
  assert.match(en[4], /^Over one year: 0\.0%,/);
  const fr = buildSummary({ ...metrics, perf: { y1: 0.00001 } }, 'fr');
  assert.match(fr[4], new RegExp(`^Sur un an${NBSP}: 0,0${NNBSP}%,`));
});
