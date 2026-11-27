// French typography: a no-break space before « : » and inside « guillemets »,
// a narrow no-break space before ; ! ? and %. Texts are written with ordinary
// spaces and fixed here, so the dictionaries stay readable.
// Plain JavaScript: used both by the site and by the data pipeline (scripts/).

export const NBSP = '\u00a0';
export const NNBSP = '\u202f';

/** Fixes spacing in plain text (no HTML). Idempotent. */
export function frenchSpacing(text) {
  return text
    .replace(/ ([:»])/g, `${NBSP}$1`)
    .replace(/« /g, `«${NBSP}`)
    .replace(/ ([;!?])/g, `${NNBSP}$1`)
    .replace(/(\d)[\u00a0\u202f ]?%/g, `$1${NNBSP}%`)
    // times: "9 h 05" stays on one line
    .replace(/(\d) h (\d{2})\b/g, `$1${NBSP}h${NBSP}$2`)
    // number + unit: "1 mois", "1 an", "12 mois"
    .replace(/(\d) (mois|ans?|sem\.|j)(?![\p{L}])/gu, `$1${NBSP}$2`);
}

/** Same, for an HTML fragment: only text between tags is touched, never attributes. */
export function frenchTypography(html) {
  return html
    .split(/(<\/?[a-zA-Z][^>]*>)/)
    .map((part, i) => (i % 2 ? part : frenchSpacing(part)))
    .join('');
}

/**
 * Applies frenchTypography to every string of a dictionary, deeply: plain
 * strings, arrays, nested objects, and the return value of functions.
 */
export function withFrenchTypography(value) {
  if (typeof value === 'string') return frenchTypography(value);
  if (typeof value === 'function') return (...args) => withFrenchTypography(value(...args));
  if (Array.isArray(value)) return value.map(withFrenchTypography);
  if (value && typeof value === 'object')
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withFrenchTypography(v)]));
  return value;
}
