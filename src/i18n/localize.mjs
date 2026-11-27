// Content attached to data (ETF descriptions, patterns, About page...) stores
// translatable fields as { en, fr } objects. `localize` flattens one record
// for a given language: { short: { en: 'Gold', fr: 'Or' } } -> { short: 'Or' }.
// A missing or empty translation falls back to English. French text gets
// French typography (no-break spaces), like the dictionaries.

import { withFrenchTypography } from './typography.mjs';

const isTranslation = (v) => v !== null && typeof v === 'object' && !Array.isArray(v) && 'en' in v;

export const pick = (v, lang) => {
  if (!isTranslation(v)) return v;
  const value = v[lang];
  const empty = value === undefined || value === '' || (Array.isArray(value) && value.length === 0);
  if (empty) return v.en;
  return lang === 'fr' ? withFrenchTypography(value) : value;
};

export const localize = (record, lang) =>
  Object.fromEntries(Object.entries(record).map(([k, v]) => [k, pick(v, lang)]));
