# Leon Market Compass

A small, fully static website that follows six euro-listed ETFs (three core, three satellite), draws their daily candlestick charts and explains the classic technical indicators in plain language, in English and in French.

Live site: https://leonm44.github.io

## What it shows

| Page | Content |
|---|---|
| Dashboard | Six cards with sparkline, 1M / YTD / 1Y performance, trend and RSI; comparison table |
| Core | MSCI World, S&P 500, STOXX Europe 600: candlestick charts with SMA 20/50/200, RSI and MACD, key numbers, automatic reading |
| Satellite | Emerging Asia, Emerging Latin America, Gold, plus a 1-year correlation matrix of the six |
| Candlesticks 101 | Anatomy of a candle, six classic patterns, interactive chart on real data |
| Methodology | Data source, pipeline, every formula, summary rules, limits |

## Two languages

English is served at the root (`/core`), French under `/fr/` (`/fr/core`). An **EN | FR** switch in the header links to the same page in the other language (plain links: no script, no cookie, no automatic redirect), and every page declares its `hreflang` alternates.

```
src/i18n/           en.ts / fr.ts dictionaries (same keys, enforced by the `Dict` type), t() and localizedUrl() helpers,
                    French typography (no-break spaces before : ; ! ? %)
src/views/          one component per page, taking a `lang` prop
src/pages/          thin wrappers: pages/core.astro → <Core lang="en" />, pages/fr/core.astro → <Core lang="fr" />
src/data/*.mjs      content attached to data (ETF descriptions, patterns, About) stored as { en, fr }
```

Numbers and dates follow the locale (`12.3%` / `12,3 %`, `27 November 2026` / `27 novembre 2026`). The legal page shows both versions, the page's own language first.

## How it works

```
GitHub Actions (weekdays, after Euronext close)
  └─ scripts/fetch-data.mjs   download 2 years of daily OHLCV (Euronext, Yahoo fallback), validate
       └─ scripts/lib/analyze.mjs      performance, risk, indicators, pattern
            ├─ scripts/lib/commentary.mjs   rule-based text summary, in English and French
            └─ src/data/market.json
                 └─ astro build → static HTML + SVG charts → GitHub Pages
```

- Indicators (SMA, EMA, RSI Wilder, MACD, volatility, drawdown, correlation) are implemented from scratch in `scripts/lib/indicators.mjs` and unit-tested (`npm test`), including against Wilder's published RSI example.
- Charts are server-rendered SVG: no charting library, almost no client-side JavaScript.
- If a data series fails validation the job stops, so the last good version of the site stays online.

## Run locally

```bash
npm install
npm run data:sample   # simulated data, offline (a banner flags it on every page)
# or: npm run data:fetch   # real data, needs internet access to Euronext
npm run dev           # http://localhost:4321
```

## Stack

Astro (static output), plain CSS, Node 22 scripts, GitHub Actions, GitHub Pages.

## Disclaimer

Educational project. Nothing on this site is investment advice.
