// Rule-based text written into market.json: the "What the indicators say"
// bullet points and the names of detected candlestick patterns, in English
// and in French. Rules are documented on the Methodology page.

import { frenchSpacing } from '../../src/i18n/typography.mjs';
import { LANGS } from '../../src/i18n/langs.mjs';
import { formatters } from '../../src/lib/formatters.mjs';

export { LANGS };

export const PATTERN_NAMES = {
  'bullish-engulfing': { en: 'Bullish engulfing', fr: 'Avalement haussier' },
  'bearish-engulfing': { en: 'Bearish engulfing', fr: 'Avalement baissier' },
  doji: { en: 'Doji', fr: 'Doji' },
  hammer: { en: 'Hammer-shaped candle', fr: 'Bougie en forme de marteau' },
  'shooting-star': { en: 'Shooting-star-shaped candle', fr: "Bougie en forme d'étoile filante" },
  'marubozu-bull': { en: 'Strong bullish candle', fr: 'Grande bougie haussière' },
  'marubozu-bear': { en: 'Strong bearish candle', fr: 'Grande bougie baissière' },
};

const TEXT = {
  en: {
    Uptrend: 'The price trades above its 50-day average, which is itself above the 200-day average: the classic definition of an uptrend.',
    Downtrend: 'The price trades below its 50-day average, which is itself below the 200-day average: the classic definition of a downtrend.',
    Mixed: 'The price and its 50- and 200-day averages are not aligned: no clear trend, the market is hesitating or turning.',
    golden: (n) => `A "golden cross" (50-day average crossing above the 200-day) happened ${ago.en(n)}.`,
    death: (n) => `A "death cross" (50-day average crossing below the 200-day) happened ${ago.en(n)}.`,
    Overbought: (r) => `RSI at ${r}: the recent rise has been fast, often followed by a pause.`,
    Oversold: (r) => `RSI at ${r}: the recent fall has been steep, selling pressure may be running out.`,
    Neutral: (r) => `RSI at ${r}: momentum is neither stretched up nor down.`,
    macdUp: 'MACD is above its signal line: short-term momentum is improving.',
    macdDown: 'MACD is below its signal line: short-term momentum is fading.',
    year: (perf, vol) => `Over one year: ${perf}, with an annualised volatility of ${vol}.`,
  },
  fr: {
    Uptrend: "Le cours évolue au-dessus de sa moyenne mobile 50 jours, elle-même au-dessus de la moyenne 200 jours : c'est la définition classique d'une tendance haussière.",
    Downtrend: "Le cours évolue sous sa moyenne mobile 50 jours, elle-même sous la moyenne 200 jours : c'est la définition classique d'une tendance baissière.",
    Mixed: 'Le cours et ses moyennes mobiles 50 et 200 jours ne sont pas alignés : pas de tendance claire, le marché hésite ou se retourne.',
    golden: (n) => `Un « golden cross » (croisement haussier : la moyenne 50 jours passe au-dessus de la 200 jours) s'est produit ${ago.fr(n)}.`,
    death: (n) => `Un « death cross » (croisement baissier : la moyenne 50 jours passe sous la 200 jours) s'est produit ${ago.fr(n)}.`,
    Overbought: (r) => `RSI à ${r} : la hausse récente a été rapide ; elle est souvent suivie d'une pause.`,
    Oversold: (r) => `RSI à ${r} : la baisse récente a été forte ; la pression vendeuse pourrait s'essouffler.`,
    Neutral: (r) => `RSI à ${r} : aucun excès, ni à la hausse ni à la baisse.`,
    macdUp: "Le MACD est au-dessus de sa ligne de signal : la dynamique de court terme s'améliore.",
    macdDown: "Le MACD est sous sa ligne de signal : la dynamique de court terme s'essouffle.",
    year: (perf, vol) => `Sur un an : ${perf}, avec une volatilité annualisée de ${vol}.`,
  },
};

const ago = {
  en: (n) => (n === 0 ? 'in the latest session' : `${n} session(s) ago`),
  fr: (n) => (n === 0 ? 'lors de la dernière séance' : `il y a ${n} séance${n > 1 ? 's' : ''}`),
};

/** Bullet points describing the metrics computed by analyze(), in `lang`. */
export function buildSummary(m, lang = 'en') {
  const T = TEXT[lang];
  const f = formatters(lang);
  const s = [];
  if (T[m.trend]) s.push(T[m.trend]);
  if (m.cross) s.push(T[m.cross.type](m.cross.sessionsAgo));
  if (m.rsi !== null && T[m.rsiZone]) s.push(T[m.rsiZone](m.rsi.toFixed(0)));
  if (m.macdHist !== null) s.push(m.macdHist > 0 ? T.macdUp : T.macdDown);
  if (m.perf.y1 !== null && m.vol !== null) s.push(T.year(f.pct(m.perf.y1), f.percent(m.vol, 0)));
  return lang === 'fr' ? s.map(frenchSpacing) : s;
}

/** { en: [...], fr: [...] } */
export const buildSummaries = (m) => Object.fromEntries(LANGS.map((lang) => [lang, buildSummary(m, lang)]));
