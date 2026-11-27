// Single source of truth for the tracked universe.
// All products: Amundi, listed on Euronext Paris, quoted in EUR, accumulating.
// The pipeline fetches `isin`-`mic` from Euronext, with `yahoo` as fallback symbol.
// Display fields are translated as { en, fr }: use etfsIn(lang) / etfIn(id, lang)
// to get flat, localized records.

import { localize } from '../i18n/localize.mjs';

export const ETFS = [
  {
    id: 'msci-world',
    sleeve: 'core',
    ticker: 'CW8',
    yahoo: 'CW8.PA',
    isin: 'LU1681043599',
    mic: 'XPAR', // Euronext Paris
    name: 'Amundi MSCI World Swap UCITS ETF EUR Acc',
    short: 'MSCI World',
    index: 'MSCI World',
    region: { en: 'Developed markets, 23 countries', fr: 'Pays développés, 23 pays' },
    kind: 'ETF',
    replication: { en: 'Synthetic (swap)', fr: 'Synthétique (swap)' },
    blurb: {
      en: 'About 1,250 large and mid-cap companies across 23 developed countries. The default "one-fund" building block: about two-thirds United States, then Japan, the UK and Canada.',
      fr: "Environ 1 250 grandes et moyennes entreprises de 23 pays développés. La brique de base « tout-en-un » : environ deux tiers d'États-Unis, puis le Japon, le Royaume-Uni et le Canada.",
    },
  },
  {
    id: 'sp500',
    sleeve: 'core',
    ticker: '500',
    yahoo: '500.PA',
    isin: 'LU1681048804',
    mic: 'XPAR', // Euronext Paris
    name: 'Amundi S&P 500 Swap UCITS ETF EUR Acc',
    short: 'S&P 500',
    index: 'S&P 500',
    region: { en: 'United States, 500 large caps', fr: 'États-Unis, 500 grandes entreprises' },
    kind: 'ETF',
    replication: { en: 'Synthetic (swap)', fr: 'Synthétique (swap)' },
    blurb: {
      en: 'The 500 largest US companies, weighted by market value. Heavily tilted towards technology; for a euro investor, returns also move with the EUR/USD exchange rate.',
      fr: 'Les 500 plus grandes entreprises américaines, pondérées par leur valeur en bourse. Indice très orienté vers la technologie ; pour un investisseur en euros, le rendement dépend aussi du taux de change euro/dollar.',
    },
  },
  {
    id: 'stoxx-600',
    sleeve: 'core',
    ticker: 'MEUD',
    yahoo: 'MEUD.PA',
    isin: 'LU0908500753',
    mic: 'XPAR', // Euronext Paris
    name: 'Amundi Core STOXX Europe 600 UCITS ETF Acc',
    short: 'STOXX Europe 600',
    index: 'STOXX Europe 600',
    region: { en: 'Europe, 17 countries incl. UK and Switzerland', fr: 'Europe, 17 pays dont le Royaume-Uni et la Suisse' },
    kind: 'ETF',
    replication: { en: 'Physical', fr: 'Physique' },
    blurb: {
      en: '600 companies from 17 European countries, eurozone or not. More financials, industrials and healthcare than the US market, and no currency risk for a euro investor on the eurozone part.',
      fr: "600 entreprises de 17 pays européens, membres de la zone euro ou non. Plus de banques, d'industrie et de santé que le marché américain, et pas de risque de change pour un investisseur en euros sur la partie zone euro.",
    },
  },
  {
    id: 'em-asia',
    sleeve: 'satellite',
    ticker: 'AASI',
    yahoo: 'AASI.PA',
    isin: 'LU1681044480',
    mic: 'XPAR', // Euronext Paris
    name: 'Amundi MSCI EM Asia UCITS ETF EUR Acc',
    short: { en: 'Emerging Asia', fr: 'Asie émergente' },
    index: 'MSCI Emerging Markets Asia',
    region: { en: 'China, Taiwan, India, Korea and 4 others', fr: 'Chine, Taïwan, Inde, Corée et 4 autres pays' },
    kind: 'ETF',
    replication: { en: 'Synthetic (swap)', fr: 'Synthétique (swap)' },
    blurb: {
      en: 'Large and mid caps from eight emerging Asian economies. Dominated by China, Taiwan (semiconductors), India and South Korea: higher growth potential, higher volatility.',
      fr: "Grandes et moyennes entreprises de huit économies émergentes d'Asie. Indice dominé par la Chine, Taïwan (semi-conducteurs), l'Inde et la Corée du Sud : un potentiel de croissance plus élevé, mais aussi une volatilité plus forte.",
    },
  },
  {
    id: 'em-latam',
    sleeve: 'satellite',
    ticker: 'ALAT',
    yahoo: 'ALAT.PA',
    isin: 'LU1681045024',
    mic: 'XPAR', // Euronext Paris
    name: 'Amundi MSCI EM Latin America UCITS ETF EUR Acc',
    short: { en: 'Emerging Latin America', fr: 'Amérique latine émergente' },
    index: 'MSCI Emerging Markets Latin America',
    region: { en: 'Brazil, Mexico, Chile, Colombia, Peru', fr: 'Brésil, Mexique, Chili, Colombie, Pérou' },
    kind: 'ETF',
    replication: { en: 'Synthetic (swap)', fr: 'Synthétique (swap)' },
    blurb: {
      en: 'Five Latin American markets, led by Brazil and Mexico. Strongly linked to commodities, banks and local currencies: a classic high-beta satellite.',
      fr: "Cinq marchés d'Amérique latine, menés par le Brésil et le Mexique. Très liés aux matières premières, aux banques et aux devises locales : un satellite classique, plus sensible que le marché aux hausses comme aux baisses.",
    },
  },
  {
    id: 'gold',
    sleeve: 'satellite',
    ticker: 'GOLD',
    yahoo: 'GOLD.PA',
    isin: 'FR0013416716',
    mic: 'XPAR', // Euronext Paris
    name: 'Amundi Physical Gold ETC',
    short: { en: 'Gold', fr: 'Or' },
    index: 'LBMA Gold Price',
    region: { en: 'Physical gold held in a vault', fr: 'Or physique conservé dans un coffre' },
    kind: 'ETC',
    replication: { en: 'Physical (allocated bars)', fr: 'Physique (lingots alloués)' },
    blurb: {
      en: 'Not a fund but an ETC: a debt security backed by physical gold bars. No earnings, no dividends; holds value when confidence in currencies or equities falls.',
      fr: "Pas un fonds mais un ETC : un titre de créance adossé à des lingots d'or physique. Ni bénéfices, ni dividendes ; l'or garde souvent sa valeur quand la confiance dans les monnaies ou les actions recule.",
    },
  },
];

export const SLEEVES = {
  core: {
    title: { en: 'Core', fr: 'Cœur' },
    label: { en: 'Core sleeve', fr: 'Poche cœur' },
    pageTitle: { en: 'Core ETFs', fr: 'ETF de la poche cœur' },
    tag: { en: 'core', fr: 'cœur' },
    tagline: { en: 'The foundation: broad, cheap, long-term.', fr: 'Les fondations : diversifiées, peu coûteuses, pour le long terme.' },
  },
  satellite: {
    title: { en: 'Satellite', fr: 'Satellites' },
    label: { en: 'Satellite sleeve', fr: 'Poche satellite' },
    pageTitle: { en: 'Satellite ETFs', fr: 'ETF de la poche satellite' },
    tag: { en: 'satellite', fr: 'satellite' },
    tagline: {
      en: 'Smaller positions for diversification or a specific view.',
      fr: 'Des positions plus petites, pour diversifier ou miser sur une idée précise.',
    },
  },
};

const byId = Object.fromEntries(ETFS.map((e) => [e.id, e]));

/** Localized, flat views of the data above. */
export const etfsIn = (lang) => ETFS.map((e) => localize(e, lang));
export const etfIn = (id, lang) => localize(byId[id], lang);
export const sleeveIn = (sleeve, lang) => localize(SLEEVES[sleeve], lang);
