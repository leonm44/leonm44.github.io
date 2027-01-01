// Wider universe for the "My watchlist" page: 18 extra ETFs, all Amundi,
// listed on Euronext Paris in EUR. Lighter treatment than the six tracked ETFs:
// price, performance, trend and a 3-month sparkline, no detail page.
// Fetched by the same pipeline (Euronext, Yahoo fallback, stored history), but a
// failure here never blocks the site: the ETF is simply shown as unavailable.
// ISINs and tickers checked against justETF and Amundi factsheets (Jan 2027).

const E = (id, group, ticker, isin, en, fr = en) => ({ id, group, ticker, isin, mic: 'XPAR', yahoo: `${ticker}.PA`, short: { en, fr } });

export const UNIVERSE = [
  E('cac40', 'region', 'CAC', 'FR0007052782', 'CAC 40'),
  E('eurostoxx50', 'region', 'C50', 'LU1681047236', 'Euro Stoxx 50'),
  E('nasdaq100', 'region', 'PUST', 'FR0011871110', 'Nasdaq-100'),
  E('russell2000', 'region', 'RS2K', 'LU1681038672', 'US small caps (Russell 2000)', 'Petites entreprises US (Russell 2000)'),
  E('japan', 'region', 'PTPXE', 'FR0013411980', 'Japan (TOPIX)', 'Japon (TOPIX)'),
  E('emerging', 'region', 'PAEEM', 'FR0013412020', 'Emerging markets', 'Marchés émergents'),
  E('india', 'region', 'INR', 'FR0010361683', 'India', 'Inde'),
  E('china', 'region', 'PASI', 'FR0011871078', 'China', 'Chine'),
  E('semis', 'theme', 'CHIP', 'LU1900066033', 'Semiconductors', 'Semi-conducteurs'),
  E('health', 'theme', 'HLTW', 'LU0533033238', 'World health care', 'Santé mondiale'),
  E('banks', 'theme', 'BNK', 'LU1834983477', 'European banks', 'Banques européennes'),
  E('defense', 'theme', 'DEFS', 'LU3038520774', 'European defence', 'Défense européenne'),
  E('newenergy', 'theme', 'NRJ', 'FR0010524777', 'New energy', 'Énergies nouvelles'),
  E('water', 'theme', 'WAT', 'FR0010527275', 'Water', 'Eau'),
  E('govbonds', 'asset', 'EGOV', 'LU1437018598', 'Euro government bonds', "Obligations d'État zone euro"),
  {
    ...E('cash', 'asset', 'CSH2', 'LU1190417599', 'Money market (€STR)', 'Monétaire (€STR)'),
    // Trend and RSI are meaningless for a fund that rises a little every day.
    note: {
      en: 'Money-market fund: it rises a little every day, so trend and RSI tell nothing useful here.',
      fr: "Placement monétaire : il monte un peu chaque jour, donc la tendance et le RSI ne disent rien d'utile ici.",
    },
  },
  E('realestate', 'asset', 'EPRE', 'LU1681039480', 'European listed real estate', 'Immobilier coté européen'),
  E('commodities', 'asset', 'CRB', 'LU1829218749', 'Commodities ex-agriculture', 'Matières premières hors agriculture'),
];
