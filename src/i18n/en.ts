// English dictionary: the reference. fr.ts must provide exactly the same keys
// (enforced by the `Dict` type). Keys ending in `.html` contain HTML and are
// rendered with set:html; functions take the values to interpolate.

const en = {
  // Layout
  'banner.sample.html':
    'Preview build with <strong>simulated</strong> prices. The live site is rebuilt every trading day with real market data.',
  'nav.label': 'Main',
  'nav.home': 'Dashboard',
  'nav.core': 'Core',
  'nav.satellite': 'Satellite',
  'nav.candlesticks': 'Candlesticks 101',
  'nav.methodology': 'Methodology',
  'nav.watchlist': 'My watchlist',
  'lang.label': 'Language',
  'og.imageAlt': 'Leon Market Compass: understand the markets one candle at a time. Six ETFs, updated every trading day.',
  'theme.toLight': 'Switch to light mode',
  'theme.toDark': 'Switch to dark mode',
  'brand.label': 'Leon Market Compass, home',
  'footer.disclaimer.html':
    '<strong>Not investment advice.</strong> Leon Market Compass is a personal, non-commercial educational project. It shows past prices and mechanical indicators only. Nothing on this site is a recommendation, an offer or a solicitation to buy or sell any financial instrument. Investing involves a risk of capital loss; past performance does not predict future returns.',
  'footer.data': (source: string, lastSession: string | null) =>
    `Data: ${source}${lastSession ? ` · last session ${lastSession}` : ''}. Index and product names are trademarks of their owners; this site is not affiliated with or endorsed by them.`,
  'footer.legal': 'Legal notice & disclaimer',
  'footer.about': (firstName: string) => (firstName ? `About ${firstName}` : 'About'),
  'footer.bug': 'Report a bug',
  'footer.noTracking': 'No cookies, no tracking',

  // Shared market vocabulary
  trend: {
    Uptrend: 'Uptrend',
    Downtrend: 'Downtrend',
    Mixed: 'Mixed',
    'n/a': 'n/a',
  },
  rsiZone: {
    Overbought: 'Overbought',
    Oversold: 'Oversold',
    Neutral: 'Neutral',
    'n/a': 'n/a',
  },
  'perf.d1': '1D',
  'perf.m1': '1M',
  'perf.ytd': 'YTD',
  'perf.y1': '1Y',

  // Watchlist
  'watch.title': 'My watchlist',
  'watch.description': 'Pick up to three ETFs among 24 and follow only those. No account: your selection is a short code in the page address.',
  'watch.eyebrow': 'Your own selection',
  'watch.lead': (n: number, max: number) =>
    `Choose up to ${max} ETFs among ${n}: the 6 followed in detail on this site, plus 18 others (regions, sectors, bonds, real estate, commodities). No account and nothing stored: your selection is a short code in the page address, so you can bookmark it or share it.`,
  'watch.codeLabel': 'Your code',
  'watch.copyLink': 'Copy the link',
  'watch.copied': 'Link copied',
  'watch.enterLabel': 'Open a code',
  'watch.enterPlaceholder': 'CW8-PUST-GOLD',
  'watch.open': 'Open',
  'watch.empty': (max: number) => `No ETF selected yet: tick up to ${max} in the list below.`,
  'watch.chooseTitle': (max: number) => `Choose up to ${max} ETFs`,
  'watch.chooseHint': (max: number) => `Tick a box to add an ETF, untick it to remove it. ${max} at most, to keep the page readable.`,
  'watch.groupTitle': {
    core: 'Core',
    satellite: 'Satellite',
    region: 'Countries and regions',
    theme: 'Sectors and themes',
    asset: 'Other asset classes',
  },
  'watch.group': { core: 'core', satellite: 'satellite', region: 'region', theme: 'theme', asset: 'asset class' },
  'watch.sparkLabel': 'Three-month price trend',
  'watch.asOf': (date: string) => `Close of ${date}`,
  'watch.details': 'Full analysis →',
  'watch.unavailable': 'Not available today: the price could not be downloaded.',
  'watch.note': (ok: number, total: number) =>
    `All Amundi ETFs listed on Euronext Paris, in euros. Same data as the rest of the site (Euronext, Yahoo Finance as a fallback), updated every trading evening; ${ok} of the ${total} extra ETFs available today. Not investment advice: this list shows examples, not recommendations.`,

  // Home
  'home.description':
    'A daily dashboard of six euro-listed ETFs, with candlestick charts, technical indicators and plain-English explanations.',
  'home.eyebrow': 'Six ETFs · one compass · updated every trading day',
  'home.title.html': 'Understand the markets<br /><span class="gradient-text">one candle at a time.</span>',
  'home.lead':
    "Leon Market Compass follows three core ETFs and three satellites listed in euros on Euronext Paris. Each evening a small data pipeline downloads the day's prices, computes the classic indicators and rebuilds this site.",
  'home.cta.core': 'Explore the core',
  'home.cta.candles': 'How to read a candle',
  'home.kpi.lastSession': 'Last session',
  'home.kpi.uptrends': 'In an uptrend',
  'home.kpi.best': 'Best over 1 year',
  'home.fullCharts': 'Full charts →',
  'home.table.eyebrow': 'Side by side',
  'home.table.title': 'The whole universe at a glance',
  'home.table.head': ['ETF', 'Last', '1M', 'YTD', '1Y', 'Volatility', 'Max DD 1Y', 'RSI', 'Trend'],
  'home.table.note.html': (methodology: string) =>
    `Volatility: annualised standard deviation of daily returns over the last 3 months. Max DD: largest peak-to-trough fall over the last 12 months. Definitions in <a href="${methodology}">Methodology</a>.`,
  'home.why.eyebrow': 'Why core & satellite?',
  'home.why.title': 'A simple way to build a portfolio',
  'home.why.body':
    'Most of the money sits in a few broad, cheap index funds (the core). Smaller positions (the satellites) add exposure to regions or assets that behave differently: emerging economies, or gold. The point is not to beat the market every year, but to know exactly what you own and why.',
  'home.etf.eyebrow': 'ETF in one sentence',
  'home.etf.title': 'A basket you can buy like a single share',
  'home.etf.body':
    'An Exchange-Traded Fund holds (or replicates) a whole index, so one purchase gives you hundreds of companies. It trades on a stock exchange all day, at low cost. Gold here is an ETC, a cousin backed by physical bars.',

  'home.brief.eyebrow': 'Market brief',
  'home.brief.title': (date: string) => `What moved on ${date}`,
  'home.brief.up': (name: string, v: string) => `Best performer of the session: ${name}, ${v}.`,
  'home.brief.down': (name: string, v: string) => `Weakest of the session: ${name}, ${v}.`,
  'home.brief.flat': 'A quiet session: none of the six moved by more than 0.5%.',
  'home.brief.week': (best: string, bv: string, worst: string, wv: string) =>
    `Over the last five sessions, ${best} leads (${bv}) and ${worst} lags (${wv}).`,
  'home.brief.high': (name: string) => `${name} is within 1% of its 52-week high.`,
  'home.brief.low': (name: string) => `${name} is within 1% of its 52-week low.`,
  'home.brief.golden': (name: string, n: number) =>
    `${name}: golden cross ${n === 0 ? 'today' : `${n} session${n > 1 ? 's' : ''} ago`}, its 50-day average moved above the 200-day.`,
  'home.brief.death': (name: string, n: number) =>
    `${name}: death cross ${n === 0 ? 'today' : `${n} session${n > 1 ? 's' : ''} ago`}, its 50-day average moved below the 200-day.`,
  'home.brief.overbought': (name: string, r: string) => `${name}: RSI at ${r}, in the overbought zone (fast rise).`,
  'home.brief.oversold': (name: string, r: string) => `${name}: RSI at ${r}, in the oversold zone (steep fall).`,
  'home.brief.note': 'Written automatically from the data on this site, with fixed rules. Not investment advice.',
  'home.analysis.eyebrow': 'Our analysis',
  'home.analysis.title': 'What the numbers say',
  'home.analysis.sleeves': (core: string, sat: string) =>
    `Over one year, the core sleeve returned ${core} on average, the satellites ${sat}.`,
  'home.analysis.breadth': (n: number, total: number) =>
    n === total ? `Over one month, all ${total} are up.` : n === 0 ? `Over one month, all ${total} are down.` : `Over one month, ${n} of the ${total} are up.`,
  'home.analysis.calm': (calm: string, cv: string, wild: string, wv: string, x: string) =>
    `Calmest: ${calm} (volatility ${cv}). Most agitated: ${wild} (${wv}), ${x} times more.`,
  'home.analysis.ratio': (name: string, perf: string, vol: string) =>
    `Best return for the risk taken: ${name}, ${perf} over one year for ${vol} volatility.`,
  'home.analysis.drawdown': (name: string, dd: string, gap: string) =>
    `Deepest fall over one year: ${name}, ${dd} from peak to trough; it is still ${gap} below its 52-week high.`,
  'home.analysis.divergeDown': (name: string, y1: string) =>
    `${name} is up ${y1} over one year, but its price is now below its 50- and 200-day averages: the recent trend has turned down.`,
  'home.analysis.divergeUp': (name: string, y1: string) =>
    `${name} is down ${y1} over one year, but its price is back above its 50- and 200-day averages: the recent trend has turned up.`,
  'home.analysis.note': 'Computed from the figures on this site (volatility over 3 months, other figures over 1 year). Not investment advice.',

  // World map (home)
  'map.label': 'World map of the countries covered by each core ETF',
  'map.eyebrow': 'Where does the money go?',
  'map.choices': 'Core ETF',
  'map.countries': (n: number) => `${n} ${n > 1 ? 'countries' : 'country'}`,
  'map.open': (name: string) => `Open the ${name} chart →`,
  'map.hint': 'Click a region on the map or a name above.',

  // ETF card and detail
  'spark.label': 'One-year price trend',
  'detail.lastClose': 'Last close',
  'detail.m1': '1 month',
  'detail.m3': '3 months',
  'detail.ytd': 'Year to date',
  'detail.y1': '1 year',
  'detail.vol': 'Volatility (3M, ann.)',
  'detail.mdd': 'Max drawdown (1Y)',
  'detail.range': '52-week range',
  'detail.index': (index: string) => `Index: ${index}`,
  'detail.keyNumbers': 'Key numbers',
  'detail.perfBase': (m1: string, m3: string, y1: string) =>
    `Performance from the closes of ${m1} (1M), ${m3} (3M) and ${y1} (1Y).`,
  'detail.reading': 'What the indicators say',
  'detail.lastCandle': 'Last candle:',
  'detail.auto.html': (methodology: string, asOf: string) =>
    `Generated automatically from the rules described in <a href="${methodology}">Methodology</a>. Data as of ${asOf}.`,

  // Candlestick chart
  'chart.label': (name: string, n: number) => `Daily candlestick chart of ${name}, last ${n} sessions`,
  'chart.sma': (n: number) => `SMA ${n}`,
  'chart.rsi': 'RSI (14)',
  'chart.macd': 'MACD (12, 26, 9)',
  'chart.readout': { o: 'O', h: 'H', l: 'L', c: 'C', rsi: 'RSI', hist: 'MACD hist' },
  'chart.caption':
    'Top: daily candles with 20, 50 and 200-session simple moving averages. Middle: RSI, shaded zone between 30 and 70. Bottom: MACD line (blue), signal line (orange), histogram = their difference.',

  // Sleeve pages
  'sleeve.jump': 'On this page',
  'core.description': 'MSCI World, S&P 500 and STOXX Europe 600: daily candlestick charts, moving averages, RSI and MACD.',
  'core.lead':
    "Three broad equity indices that, between them, cover most of the world's listed companies by value. They are the kind of funds a long-term investor holds for decades.",
  'core.note.html':
    '<strong>Watch the overlap.</strong> The United States weighs about two-thirds of the MSCI World (68% at the end of September 2026, source: MSCI), so holding both the MSCI World and the S&amp;P 500 doubles down on American large caps. The STOXX Europe 600 rebalances towards Europe. Knowing what overlaps is the first step in understanding real diversification.',
  'satellite.description':
    'Emerging Asia, emerging Latin America and physical gold: charts, indicators and how they diversify a core portfolio.',
  'satellite.lead':
    'Satellites are smaller positions around the core. Emerging markets add growth potential (and volatility); gold adds an asset that often moves on its own when equities are under stress.',
  'satellite.corr.eyebrow': 'Diversification, measured',
  'satellite.corr.title': 'How much do these six move together?',
  'satellite.corr.lead': (sessions: number) =>
    `Correlation of daily returns over the last ${sessions} sessions. 1 means two assets move in lockstep, 0 means no linear relationship, negative values mean they tend to move in opposite directions.`,
  'satellite.corr.gold.html': (value: string) => `Here, gold vs MSCI World: <b class="mono">${value}</b>.`,
  'satellite.corr.note.html': (methodology: string) =>
    `Correlation is not stable: it tends to rise during crises, exactly when diversification is needed most. Formula in <a href="${methodology}">Methodology</a>.`,

  // Candlesticks 101
  'candles.title': 'Candlesticks 101',
  'candles.description': 'How to read a Japanese candlestick: open, high, low, close, and six classic patterns explained simply.',
  'candles.eyebrow': 'Candlesticks 101',
  'candles.h1.html': 'One candle = one day of <span class="gradient-text">trading, in four prices.</span>',
  'candles.lead':
    'Candlestick charts come from 18th-century Japanese rice traders. They pack four numbers into a single shape, so you can see at a glance who won the day: buyers or sellers.',
  'candles.anatomy.label': 'Anatomy of a bullish and a bearish candle',
  'candles.anatomy': {
    high: 'High',
    low: 'Low',
    open: 'Open',
    close: 'Close',
    body: 'Body',
    upperWick: 'upper wick',
    lowerWick: 'lower wick',
  },
  'candles.bullish': 'Bullish: close above open',
  'candles.bearish': 'Bearish: close below open',
  'candles.fourPrices': 'The four prices',
  'candles.defs': [
    ['Open', 'The first traded price of the day.'],
    ['Close', 'The last price of the day, the one most people quote.'],
    ['High / Low', 'The extremes reached during the day, drawn as thin lines called wicks or shadows.'],
    ['Body', 'The box between open and close. Green (or hollow) when the price rose during the day, red when it fell.'],
  ],
  'candles.reading':
    'A long body means a decisive day. Long wicks mean the price travelled far but was pushed back: a sign of a fight between buyers and sellers. On this site, one candle is one trading day on Euronext Paris (about 9:05 to 17:35 for these ETFs).',
  'candles.patterns.eyebrow': 'Six classic patterns',
  'candles.patterns.title': 'Shapes worth recognising',
  'candles.patterns.lead': 'Faded candles show the context; the bright one is the pattern itself.',
  'candles.glyph': (name: string) => `Illustration of a ${name}`,
  'candles.what': 'What it looks like.',
  'candles.means': 'What it may mean.',
  'candles.real.eyebrow': 'Real data',
  'candles.real.title': (name: string) => `The last 40 sessions of the ${name}`,
  'candles.real.lead':
    "Move your cursor over the chart to read each candle's open, high, low and close. Try spotting the long wicks and the strong bodies.",
  'candles.context.title': 'Context beats shape',
  'candles.context.body':
    'A hammer in the middle of nowhere means little. Patterns matter more at the end of a clear trend, near a previous high or low, and when volume confirms them. On their own, they are weak predictors.',
  'candles.further.title': 'Go further',
  'candles.further.html': (methodology: string, core: string) =>
    `Candles show what happened; indicators like moving averages, RSI and MACD summarise the trend and momentum behind them. See how they are computed in <a href="${methodology}">Methodology</a>, or look at them live on the <a href="${core}">Core</a> page.`,

  // Methodology
  'method.title': 'Methodology',
  'method.description':
    'Where the data comes from, how the pipeline works and the exact formulas behind every indicator on the site.',
  'method.eyebrow': 'Methodology',
  'method.h1.html': 'No black box: <span class="gradient-text">every number is explained.</span>',
  'method.lead':
    'Everything on this site is computed by code written for it: no charting library, no indicator package. This page documents the data, the pipeline and each formula, so any figure can be checked by hand.',
  'method.universe.title': '1. The universe',
  'method.universe.body':
    'Six products, all issued by Amundi, listed on Euronext Paris and quoted in euros: what a French retail investor can actually buy. All are accumulating (dividends are reinvested), so price performance is close to total return.',
  'method.universe.head': ['Product', 'Ticker', 'ISIN', 'Index', 'Replication', 'Sleeve'],
  'method.universe.note':
    "Product data (ISIN, index, listing) should always be checked against the issuer's official documents (KID, factsheet) on amundietf.fr before any decision.",
  'method.pipeline.title': '2. The data pipeline',
  'method.pipeline.steps': [
    ['Schedule', 'A GitHub Actions job runs every weekday evening, after the Euronext close.'],
    [
      'Fetch',
      "Two years of daily open, high, low, close and volume per product, from Euronext's official historical prices (Yahoo Finance as fallback).",
    ],
    ['Validate', 'Currency must be EUR, missing days dropped, duplicates removed, any daily move above 25% rejected as bad data.'],
    ['Compute', 'Indicators, performance, risk, correlations and the text summaries (in English and French), written to one JSON file.'],
    ['Build & deploy', 'Astro renders static pages and charts; GitHub Pages serves them.'],
  ],
  'method.failsafe.html': (generated: string) =>
    `<strong>Fail-safe by design.</strong> If a series cannot be fetched from either source or fails validation, the job stops and the previous version of the site stays online: stale data is shown with its date, wrong data is never published. Last data file generated on ${generated}.`,
  'method.download.title': 'Download the data',
  'method.download.body':
    'The raw daily prices behind every figure on this site, as CSV files that open in Excel, LibreOffice or Google Sheets. Check any number yourself.',
  'method.download.all': 'All closing prices (one file)',
  'method.download.note': (rows: number, from: string, to: string) =>
    `Per-product files: date, open, high, low, close, volume; about ${rows} sessions from ${from} to ${to}. Source: Euronext. Updated every trading day, for checking and non-commercial educational use only.`,
  'method.formulas.title': '3. Indicators and formulas',
  'method.notation.html':
    'Notation: <code>C<sub>t</sub></code> is the close of session <code>t</code>, <code>n</code> the period.',
  'method.sma.title': 'Simple moving average (SMA 20, 50, 200)',
  'method.sma.formula.html': 'SMA<sub>n</sub>(t) = (C<sub>t</sub> + C<sub>t-1</sub> + … + C<sub>t-n+1</sub>) / n',
  'method.sma.body':
    'The average close of the last n sessions. It smooths out daily noise; the 200-session average is the classic long-term trend line.',
  'method.ema.title': 'Exponential moving average (EMA)',
  'method.ema.formula.html': 'EMA(t) = α·C<sub>t</sub> + (1 − α)·EMA(t−1), &nbsp;α = 2 / (n + 1)',
  'method.ema.body': 'Weights recent prices more. Seeded with the SMA of the first n values. Used inside the MACD.',
  'method.rsi.title': 'RSI (14), Wilder 1978',
  'method.rsi.formula.html':
    'G = avg gain, L = avg loss over 14 sessions<br />G(t) = (13·G(t−1) + gain<sub>t</sub>) / 14 &nbsp;(same for L)<br />RSI = 100 − 100 / (1 + G / L)',
  'method.rsi.body':
    "Between 0 and 100. Above 70: overbought (a fast rise). Below 30: oversold (a fast fall). Tested against Wilder's published worked example.",
  'method.macd.title': 'MACD (12, 26, 9), Appel',
  'method.macd.formula.html':
    'MACD = EMA<sub>12</sub>(C) − EMA<sub>26</sub>(C)<br />Signal = EMA<sub>9</sub>(MACD)<br />Histogram = MACD − Signal',
  'method.macd.body': 'Measures momentum. A positive histogram means short-term momentum is improving relative to its recent average.',
  'method.vol.title': 'Volatility (annualised, 3 months)',
  'method.vol.formula.html':
    'r<sub>t</sub> = ln(C<sub>t</sub> / C<sub>t−1</sub>), &nbsp;σ<sub>ann</sub> = stdev(r over 63 sessions) × √252',
  'method.vol.body': 'How much the price typically moves. 15% means a one-standard-deviation year is roughly ±15%.',
  'method.mdd.title': 'Max drawdown and correlation',
  'method.mdd.formula.html':
    'DD(t) = C<sub>t</sub> / max(C<sub>0..t</sub>) − 1, &nbsp;MDD = min DD<br />ρ(A,B) = cov(r<sub>A</sub>, r<sub>B</sub>) / (σ<sub>A</sub>·σ<sub>B</sub>)',
  'method.mdd.body':
    'Drawdown: the worst peak-to-trough loss over 12 months. Correlation: Pearson, on daily log returns aligned by date over 252 sessions.',
  'method.windows.title': 'Performance windows',
  'method.windows.body':
    "1M, 3M and 1Y compare the last close with the close of the same calendar day one, three and twelve months earlier (or the last session before it if that day was not a trading day). YTD compares it with the last close of the previous calendar year. The reference dates are shown under each ETF's key numbers. These are price returns of accumulating funds, before any brokerage fees or taxes.",
  'method.rules.title': '4. How the automatic summaries are written',
  'method.rules.lead':
    'Each ETF\'s "What the indicators say" box is generated by fixed rules, not by a human and not by AI, in English and in French:',
  'method.rules.head': ['Signal', 'Rule'],
  'method.rules.rows': [
    ['Uptrend', 'Close > SMA 50 > SMA 200'],
    ['Downtrend', 'Close < SMA 50 < SMA 200'],
    ['Mixed', 'Any other ordering'],
    ['Golden / death cross', 'SMA 50 crossed above / below SMA 200 within the last 20 sessions'],
    ['Overbought / oversold', 'RSI ≥ 70 / RSI ≤ 30'],
    ['Momentum improving / fading', 'MACD histogram > 0 / < 0'],
    [
      'Candle pattern',
      'Engulfing, doji (body < 10% of range), hammer / shooting star (wick ≥ 2× body), strong candle (body > 80% of range), checked on the last session',
    ],
  ],
  'method.limits.title': '5. Limits',
  'method.limits': [
    'Technical indicators describe the past. They have no proven ability, on their own, to predict future prices.',
    'Market prices of an ETF can differ slightly from its net asset value (premium or discount), especially at the open.',
    'Daily data from a free source can contain errors or gaps; the validation step reduces but does not eliminate this risk.',
    "Nothing here takes into account fees, taxes, or anyone's personal situation.",
  ],

  // About
  'about.title': (firstName: string) => (firstName ? `About ${firstName}` : 'About'),
  'about.description': 'Who is behind Leon Market Compass, why this site exists and what it demonstrates.',
  'about.eyebrow': 'About',
  'about.hi.html': (firstName: string) => `Hi, I'm <span class="gradient-text">${firstName}</span>.`,
  'about.me': 'About me',
  'about.soonTitle': 'About',
  'about.soon': 'This page is coming soon.',
  'about.whyMarkets': 'Why markets',
  'about.whySite': 'Why this site',
  'about.whySite.html': (methodology: string) =>
    `I built Leon Market Compass to follow a simple core and satellite ETF allocation every day and to learn by doing. Nothing comes from a black box: prices are downloaded from Euronext each evening, and every indicator is computed by code written for the site and documented on the <a href="${methodology}">Methodology</a> page.`,
  'about.lookingFor': "What I'm looking for",
  'about.shows': 'What this project shows',
  'about.otherSkills': 'Other skills',
  'about.contact': 'Get in touch',
  'about.cv': 'Download my CV (PDF)',

  // Legal
  'legal.title': 'Legal notice',
  'legal.description': 'Legal notice, financial disclaimer, data sources, trademarks and privacy of Leon Market Compass.',
};

export type Dict = typeof en;
export default en;
