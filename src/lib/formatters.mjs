// Number and date formatters for one language. Plain JavaScript so that the
// site (src/lib/format.ts) and the data pipeline (scripts/) share one definition.
//   en: 1,234.56 · +12.3% · €588.91 · 2026-11-27 (ISO, short) · 27 November 2026 (long)
//   fr: 1 234,56 · +12,3 % · 588,91 € · 27 nov. 2026 (short) · 27 novembre 2026 (long)
// A value that rounds to zero is shown as "0,0 %", never "-0,0 %" or "+0,0 %".

import { LOCALES } from '../i18n/langs.mjs';
import { NBSP, NNBSP } from '../i18n/typography.mjs';

const missing = (v) => v === null || v === undefined;

/** Rounds to `digits` decimals; anything that rounds to zero (including -0) becomes 0. */
export const roundedValue = (v, digits) => {
  const r = Number(v.toFixed(digits));
  return r === 0 ? 0 : r;
};

/** @param {'en' | 'fr'} lang */
export function formatters(lang) {
  const locale = LOCALES[lang];
  const fr = lang === 'fr';
  const iso = (d) => new Date(`${d}T12:00:00Z`);

  /** @param {number | null | undefined} v */
  const num = (v, digits = 2) =>
    missing(v)
      ? '—'
      : roundedValue(v, digits).toLocaleString(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits });

  /** Ratio as a percentage, without sign: 0.123 -> "12.3%" / "12,3 %". */
  const percent = (v, digits = 1) => (missing(v) ? '—' : `${num(v * 100, digits)}${fr ? NNBSP : ''}%`);

  /** Signed percentage: 0.123 -> "+12.3%" / "+12,3 %"; zero has no sign. */
  const pct = (v, digits = 1) =>
    missing(v) ? '—' : `${roundedValue(v * 100, digits) > 0 ? '+' : ''}${percent(v, digits)}`;

  const eur = (v) => (missing(v) ? '—' : fr ? `${num(v)}${NBSP}€` : `€${num(v)}`);

  /** "27 November 2026" / "27 novembre 2026" ("1er décembre" in French). */
  const longDate = (d) => {
    if (!d) return '—';
    const s = iso(d).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    return fr ? s.replace(/^1 /, '1er ') : s;
  };

  /** Compact date: "2026-11-27" (ISO) in English, "27 oct. 2026" in French. */
  const shortDate = (d) =>
    !d ? '—' : fr ? iso(d).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : d;

  /** "Data as of" date: ISO in English, long form in French. */
  const dataDate = (d) => (fr ? longDate(d) : d || '—');

  /** Axis label: "Oct", "Jan 26" / "oct.", "janv. 26" */
  const monthLabel = (d, withYear = false) =>
    iso(d).toLocaleDateString(locale, { month: 'short', timeZone: 'UTC', ...(withYear ? { year: '2-digit' } : {}) });

  return { locale, num, percent, pct, eur, longDate, shortDate, dataDate, monthLabel };
}
