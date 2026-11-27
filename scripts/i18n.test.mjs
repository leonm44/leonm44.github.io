import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { frenchSpacing, frenchTypography, withFrenchTypography, NBSP, NNBSP } from '../src/i18n/typography.mjs';
import { formatters } from '../src/lib/formatters.mjs';
import { LANGS, LOCALES } from '../src/i18n/langs.mjs';

// The dictionaries are TypeScript: read their top-level keys (two-space indent) from the source.
const keysOf = (file) => {
  const src = readFileSync(new URL(`../src/i18n/${file}`, import.meta.url), 'utf8');
  const body = src.slice(src.indexOf('= {') + 3);
  return [...body.matchAll(/^ {2}(?:'([^']+)'|([A-Za-z_][\w]*)):/gm)].map((m) => m[1] ?? m[2]);
};

test('en and fr dictionaries have identical key sets', () => {
  const en = keysOf('en.ts');
  const fr = keysOf('fr.ts');
  assert.ok(en.length > 100, 'parsed a plausible number of keys');
  assert.equal(new Set(en).size, en.length, 'no duplicate key in en.ts');
  assert.equal(new Set(fr).size, fr.length, 'no duplicate key in fr.ts');
  assert.deepEqual(en.filter((k) => !fr.includes(k)), [], 'keys missing in fr.ts');
  assert.deepEqual(fr.filter((k) => !en.includes(k)), [], 'keys missing in en.ts');
});

test('every language has a locale', () => {
  for (const l of LANGS) assert.ok(LOCALES[l]);
});

test('frenchSpacing: punctuation, percent, times and units; idempotent', () => {
  assert.equal(frenchSpacing('Oui ; non ! quoi ? : « a »'), `Oui${NNBSP}; non${NNBSP}! quoi${NNBSP}?${NBSP}: «${NBSP}a${NBSP}»`);
  assert.equal(frenchSpacing('12 %'), `12${NNBSP}%`);
  assert.equal(frenchSpacing('de 9 h 05 à 17 h 35'), `de 9${NBSP}h${NBSP}05 à 17${NBSP}h${NBSP}35`);
  assert.equal(frenchSpacing('sur 1 an, 12 mois, 1 j'), `sur 1${NBSP}an, 12${NBSP}mois, 1${NBSP}j`);
  assert.equal(frenchSpacing('1 janvier'), '1 janvier');
  const once = frenchSpacing('à 9 h 05 : 12 % en 1 mois ?');
  assert.equal(frenchSpacing(once), once);
});

test('frenchTypography leaves tags alone; withFrenchTypography goes deep', () => {
  assert.equal(frenchTypography('<a title="a : b">x : y</a>'), `<a title="a : b">x${NBSP}: y</a>`);
  const out = withFrenchTypography({ a: ['1 an'], f: () => 'a : b' });
  assert.equal(out.a[0], `1${NBSP}an`);
  assert.equal(out.f(), `a${NBSP}: b`);
});

test('formatters: locale, dates and signed zero', () => {
  const en = formatters('en');
  const fr = formatters('fr');
  assert.equal(en.pct(0.123), '+12.3%');
  assert.equal(fr.pct(0.123), `+12,3${NNBSP}%`);
  assert.equal(en.pct(-0.00001), '0.0%');
  assert.equal(fr.pct(-0.00001), `0,0${NNBSP}%`);
  assert.equal(fr.pct(0.00001), `0,0${NNBSP}%`);
  assert.equal(en.eur(588.91), '€588.91');
  assert.equal(fr.eur(588.91), `588,91${NBSP}€`);
  assert.equal(en.shortDate('2026-11-27'), '2026-11-27');
  assert.equal(en.dataDate('2026-11-27'), '2026-11-27');
  assert.equal(en.longDate('2026-11-27'), '27 November 2026');
  assert.equal(fr.longDate('2026-11-27'), '27 novembre 2026');
  assert.equal(fr.longDate('2026-12-01'), '1er décembre 2026');
  assert.equal(fr.dataDate('2026-11-27'), '27 novembre 2026');
  assert.equal(en.num(null), '—');
});
