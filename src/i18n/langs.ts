// Typed view of langs.mjs (the single definition, shared with the data pipeline).
import * as raw from './langs.mjs';

export type Lang = (typeof raw.LANGS)[number];
export const LANGS: readonly Lang[] = raw.LANGS;
export const DEFAULT_LANG: Lang = raw.DEFAULT_LANG;
export const LOCALES: Record<Lang, string> = raw.LOCALES;
export const OG_LOCALES: Record<Lang, string> = raw.OG_LOCALES;
export const LANG_NAMES: Record<Lang, string> = raw.LANG_NAMES;
