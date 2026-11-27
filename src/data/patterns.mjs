// The six classic candlestick patterns explained on the Candlesticks page.
// `id` matches the anchors linked from the "Last candle" line of each ETF
// (see detectPattern in scripts/lib/analyze.mjs). Candle values are on an
// arbitrary 0-100 scale; ghost candles show the context.

export const PATTERNS = [
  {
    id: 'doji',
    name: { en: 'Doji', fr: 'Doji' },
    candles: [{ o: 40, h: 62, l: 22, c: 50, ghost: true }, { o: 52, h: 70, l: 34, c: 52.5 }],
    what: {
      en: 'Open and close almost equal: a tiny body, wicks on both sides.',
      fr: "Ouverture et clôture presque égales : un corps minuscule, des mèches des deux côtés.",
    },
    means: {
      en: 'Buyers and sellers ended the day in a draw. After a long move, it signals hesitation, not a reversal on its own.',
      fr: "Acheteurs et vendeurs ont fini la journée à égalité. Après un long mouvement, elle signale une hésitation, pas un retournement à elle seule.",
    },
  },
  {
    id: 'hammer',
    name: { en: 'Hammer', fr: 'Marteau' },
    candles: [{ o: 70, h: 72, l: 55, c: 58, ghost: true }, { o: 56, h: 60, l: 46, c: 50, ghost: true }, { o: 40, h: 46, l: 10, c: 45 }],
    what: {
      en: 'Small body at the top, long lower wick at least twice the body, after a decline.',
      fr: "Petit corps en haut, longue mèche basse d'au moins deux fois le corps, après une baisse.",
    },
    means: {
      en: 'Sellers pushed the price down during the day, buyers brought it back up. A possible sign that the fall is running out of steam.',
      fr: "Les vendeurs ont fait baisser le cours pendant la séance, puis les acheteurs l'ont fait remonter. Un signe possible que la baisse s'essouffle.",
    },
  },
  {
    id: 'shooting-star',
    name: { en: 'Shooting star', fr: 'Étoile filante' },
    candles: [{ o: 30, h: 42, l: 28, c: 40, ghost: true }, { o: 42, h: 55, l: 40, c: 52, ghost: true }, { o: 56, h: 92, l: 54, c: 58 }],
    what: {
      en: 'The mirror image: small body at the bottom, long upper wick, after a rise.',
      fr: "L'image inverse : petit corps en bas, longue mèche haute, après une hausse.",
    },
    means: {
      en: 'Buyers tried to push higher but sellers took over before the close. A warning after an advance.',
      fr: 'Les acheteurs ont tenté de pousser le cours plus haut, mais les vendeurs ont repris la main avant la clôture. Un avertissement après une hausse.',
    },
  },
  {
    id: 'bullish-engulfing',
    name: { en: 'Bullish engulfing', fr: 'Avalement haussier' },
    candles: [{ o: 70, h: 72, l: 50, c: 55, ghost: true }, { o: 58, h: 60, l: 40, c: 44 }, { o: 40, h: 68, l: 38, c: 64 }],
    what: {
      en: 'A green body that completely covers the previous red body.',
      fr: 'Un corps vert qui recouvre entièrement le corps rouge de la veille.',
    },
    means: {
      en: 'Buyers took full control from one day to the next. More meaningful after a decline and with higher volume.',
      fr: "Les acheteurs ont pris le contrôle d'un jour à l'autre. Elle est plus significative après une baisse et avec des volumes en hausse.",
    },
  },
  {
    id: 'bearish-engulfing',
    name: { en: 'Bearish engulfing', fr: 'Avalement baissier' },
    candles: [{ o: 30, h: 50, l: 28, c: 45, ghost: true }, { o: 44, h: 62, l: 42, c: 58 }, { o: 62, h: 64, l: 34, c: 38 }],
    what: {
      en: 'A red body that completely covers the previous green body.',
      fr: 'Un corps rouge qui recouvre entièrement le corps vert de la veille.',
    },
    means: {
      en: 'Sellers took over in a single session. More meaningful after a rise.',
      fr: 'Les vendeurs ont pris le dessus en une seule séance. Elle est plus significative après une hausse.',
    },
  },
  {
    id: 'marubozu',
    name: { en: 'Marubozu (strong candle)', fr: 'Marubozu (grande bougie)' },
    candles: [{ o: 20, h: 82, l: 19, c: 81 }, { o: 80, h: 81, l: 18, c: 19 }],
    what: {
      en: 'A long body with almost no wicks, green or red.',
      fr: 'Un long corps presque sans mèches, vert ou rouge.',
    },
    means: {
      en: 'One side dominated from the open to the close. It shows conviction, often at the start or in the middle of a move.',
      fr: "Un camp a dominé de l'ouverture à la clôture. La bougie traduit une forte conviction, souvent au début ou au milieu d'un mouvement.",
    },
  },
];
