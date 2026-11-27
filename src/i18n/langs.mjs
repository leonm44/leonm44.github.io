// The languages of the site. English is the default and lives at the root.
// Plain JavaScript: also used by the data pipeline (scripts/).
export const LANGS = /** @type {const} */ (['en', 'fr']);
export const DEFAULT_LANG = 'en';

/** BCP 47 locale for numbers and dates. */
export const LOCALES = { en: 'en-GB', fr: 'fr-FR' };
/** Open Graph locale. */
export const OG_LOCALES = { en: 'en_GB', fr: 'fr_FR' };
/** Each language named in itself, for the language switch. */
export const LANG_NAMES = { en: 'English', fr: 'Français' };
