// Tiny i18n layer: two dictionaries, a typed `t()` and URL helpers.
// English lives at the site root (/core), French under /fr/ (/fr/core).
import { url } from '../lib/format';
import en, { type Dict } from './en';
import fr from './fr';
import { DEFAULT_LANG, LANGS, type Lang } from './langs';

export * from './langs';

const DICTS: Record<Lang, Dict> = { en, fr };
export type Key = keyof Dict;

/** Translation of `key` in `lang`. Keys ending in `.html` hold HTML, render them with set:html. */
export const t = <K extends Key>(lang: Lang, key: K): Dict[K] => DICTS[lang][key];

/** `const tr = useTranslations(lang); tr('nav.core')` */
export const useTranslations =
  (lang: Lang) =>
  <K extends Key>(key: K): Dict[K] =>
    t(lang, key);

/**
 * Localized, BASE_PATH-aware URL of a site path.
 * localizedUrl('fr', '/core#sp500') -> '<base>/fr/core#sp500'; localizedUrl('en', '/') -> '<base>/'.
 */
export function localizedUrl(lang: Lang, path = '/'): string {
  const p = `/${path.replace(/^\//, '')}`;
  return url(lang === DEFAULT_LANG ? p : `/${lang}${p}`);
}

/** Splits a request pathname into its language and its language-neutral path ('/fr/core/' -> fr, '/core'). */
export function routeOf(pathname: string): { lang: Lang; path: string } {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const p = (pathname.startsWith(base) ? pathname.slice(base.length) : pathname).replace(/\/$/, '') || '/';
  for (const lang of LANGS) {
    if (lang !== DEFAULT_LANG && (p === `/${lang}` || p.startsWith(`/${lang}/`))) {
      return { lang, path: p.slice(lang.length + 1) || '/' };
    }
  }
  return { lang: DEFAULT_LANG, path: p };
}
