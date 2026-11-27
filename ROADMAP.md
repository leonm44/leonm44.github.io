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
- About page (first name only), linked from the footer next to the legal notice
- Full French version under /fr/ (EN | FR switch in the header, hreflang alternates, French automatic commentary)

## Next — in implementation order, quickest first

1. [ ] **Bug report link** — "Report a bug" link in the footer pointing to the repository's GitHub Issues
       (https://github.com/leonm44/leonm44.github.io/issues/new), with an issue template (page, browser, what happened). *~30 min*
2. [ ] **Keep-alive for the scheduled workflow** — GitHub pauses scheduled jobs after 60 days without activity. *~30 min*
3. [ ] **Complete the About page** — fill in `src/data/about.mjs`: "What I'm looking for" (e.g. the seconde
       internship), personal skills, LinkedIn link (LinkedIn requires age 16+) and CV in PDF. No photo, surname or email. *~30 min*
4. [ ] **"Buy me a coffee" option** — a simple, voluntary support link in the footer and/or About section. Plain link
       only, no third-party widget or script, so the site keeps "no cookies, no tracking". Before going live: the
       account and payouts must be in an adult's name, donations are taxable income to declare, and the Legal notice
       must be updated (the site would no longer be strictly "non-commercial"). *~1 h*
5. [ ] **Logo** — design a proper logo (SVG) for the header and favicon; reused by the social preview image. *~1–2 h*
6. [ ] **New hero title** — replace "Understand the markets one candle at a time." with a stronger headline (shortlist to propose). *~1 h*
7. [ ] **Make the site findable** — Open Graph social preview image (built from the logo), Google Search Console
       registration with a sitemap, and a LinkedIn post presenting the project with a screenshot. *~2–3 h*
8. [ ] **"Download the data" button** — raw daily prices as CSV so anyone can check the figures. *~2 h*
9. [ ] **"Case study" page** — the project told like a job interview: the problem, the technical choices, how the
       figures were verified, what went wrong and what was learned. The page a recruiter reads first. *~half a day*
10. [ ] **Keep a history of daily data in the repository** — removes the dependency on a single fetch. *~half a day*
11. [ ] **News section** — market analysis written by the author, published as Markdown files (one file per note,
        Astro content collection), newest first, each note dated and signed; the automatic data stays separate from
        the author's opinion. Every note carries the "not investment advice" disclaimer and stays educational (no
        buy/sell calls). *~1 day*
12. [ ] **Personal watchlist page** — the visitor picks 3 ETFs and gets a unique code (no account, no sign-up).
        Static-site design: the code itself encodes the choice (e.g. `leonm44.github.io/my#k7f2`), so nothing is
        stored on a server and no personal data is collected. Entering the code or opening the link restores the
        page. Open question: limit the choice to the 6 tracked ETFs, or extend the data pipeline to a wider list. *~1–2 days*
13. [ ] **Core/satellite portfolio simulator with backtest** — the visitor sets weights across the six ETFs and the
        site computes past performance, volatility and worst drawdown of the mix, with rebalancing options. Shows real
        analyst reasoning, not just charts. *~2–3 days*

Durations are rough estimates for planning, not commitments.

## Ideas
- Period selector on charts (3M / 6M / 1Y)
- Benchmark comparison chart (all six rebased to 100)
- "Index vs ETF price" explainer (why the S&P 500 is ~7,000 points but the ETF share is ~€137)
