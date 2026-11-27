/** Site-relative URL that keeps working under a BASE_PATH (GitHub Pages project sites). */
export const url = (path = '') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
};

export const tone = (v: number | null | undefined) =>
  v === null || v === undefined ? 'flat' : v > 0 ? 'up' : v < 0 ? 'down' : 'flat';

export { formatters } from './formatters.mjs';
