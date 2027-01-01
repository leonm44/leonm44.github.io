# Roadmap

## Done (v1)
- Five pages: Dashboard, Core, Satellite, Candlesticks 101, Methodology, plus a Legal notice page (footer)
- Daily data pipeline from Euronext (Yahoo Finance fallback) with validation; indicators computed and unit-tested in-house
- SVG candlestick charts with SMA 20/50/200, RSI 14, MACD 12/26/9
- Rule-based automatic summaries and last-candle pattern detection
- 1-year correlation matrix; clickable world map for the core ETFs
- Calendar-based performance windows, with reference dates shown
- Self-hosted fonts: no cookies, no tracking, no third-party requests
- GitHub Actions workflow: test, fetch, build, deploy to GitHub Pages
- Site live at https://leonm44.github.io
- Dashboard: rule-based daily market brief + analysis of the site's own figures (sleeves, risk, drawdown, trend divergences)
- Price history kept in the repository (data/history), merged and committed after each scheduled run; used as a fallback if both sources fail
- "Download the data": raw daily prices as CSV (per ETF and all closes), linked from the Methodology page
- "Report a bug" link in the footer, opening a bilingual GitHub issue form with the page pre-filled
- Keep-alive: every scheduled run re-enables the workflow, so GitHub's 60-day inactivity pause never triggers
- About page (first name only), linked from the footer next to the legal notice
- Light / dark mode: button in the header, follows the system setting on first visit, choice remembered in the browser only
- Social preview card: 1200x630 image per language (real MSCI World candles), Open Graph and Twitter tags
- "My watchlist" page: pick up to 3 ETFs among 24 (the 6 tracked + 18 Euronext Paris ETFs fetched by the same pipeline), code in the page address, nothing stored
- Google Search Console: site verified, sitemap.xml (all pages, both languages, hreflang) and robots.txt
- Full French version under /fr/ (EN | FR switch in the header, hreflang alternates, French automatic commentary)

## Next — in implementation order, quickest first

1. [ ] **Complete the About page** — fill in `src/data/about.mjs`: "What I'm looking for" (e.g. the seconde
       internship), personal skills, LinkedIn link (LinkedIn requires age 16+) and CV in PDF. No photo, surname or email. *~5 min once the details are provided*
2. [ ] **"Buy me a coffee" option** — a simple, voluntary support link in the footer and/or About section. Plain link
       only, no third-party widget or script, so the site keeps "no cookies, no tracking". Before going live: the
       account and payouts must be in an adult's name, donations are taxable income to declare, and the Legal notice
       must be updated (the site would no longer be strictly "non-commercial"). *~5 min once the account exists*
3. [ ] **"Case study" page** — the project told like a job interview: the problem, the technical choices, how the
       figures were verified, what went wrong and what was learned. The page a recruiter reads first. *~30 min including review*
4. [ ] **Core/satellite portfolio simulator with backtest** — the visitor sets weights across the six ETFs and the
        site computes past performance, volatility and worst drawdown of the mix, with rebalancing options. Shows real
        analyst reasoning, not just charts. *~1 h, mostly checking the maths*

Durations are realistic estimates for working with Claude (writing, review and push), not commitments.

## Ideas
- LinkedIn post presenting the project with a screenshot (LinkedIn requires age 16+)
- Author's own market notes (Markdown), shown next to the automatic brief
- Period selector on charts (3M / 6M / 1Y)
- Benchmark comparison chart (all six rebased to 100)
- "Index vs ETF price" explainer (why the S&P 500 is ~7,000 points but the ETF share is ~€137)
