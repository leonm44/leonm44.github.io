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
- Price history kept in the repository (data/history), merged and committed after each scheduled run; used as a fallback if both sources fail
- "Download the data": raw daily prices as CSV (per ETF and all closes), linked from the Methodology page
- "Report a bug" link in the footer, opening a bilingual GitHub issue form with the page pre-filled
- Keep-alive: every scheduled run re-enables the workflow, so GitHub's 60-day inactivity pause never triggers
- About page (first name only), linked from the footer next to the legal notice
- Full French version under /fr/ (EN | FR switch in the header, hreflang alternates, French automatic commentary)

## Next — in implementation order, quickest first

1. [ ] **Complete the About page** — fill in `src/data/about.mjs`: "What I'm looking for" (e.g. the seconde
       internship), personal skills, LinkedIn link (LinkedIn requires age 16+) and CV in PDF. No photo, surname or email. *~5 min once the details are provided*
2. [ ] **"Buy me a coffee" option** — a simple, voluntary support link in the footer and/or About section. Plain link
       only, no third-party widget or script, so the site keeps "no cookies, no tracking". Before going live: the
       account and payouts must be in an adult's name, donations are taxable income to declare, and the Legal notice
       must be updated (the site would no longer be strictly "non-commercial"). *~5 min once the account exists*
3. [ ] **Logo** — design a proper logo (SVG) for the header and favicon; reused by the social preview image. *~15–30 min, mostly choosing*
4. [ ] **Make the site findable** — Open Graph social preview image (built from the logo), Google Search Console
       registration with a sitemap, and a LinkedIn post presenting the project with a screenshot. *~30 min*
5. [ ] **"Case study" page** — the project told like a job interview: the problem, the technical choices, how the
       figures were verified, what went wrong and what was learned. The page a recruiter reads first. *~30 min including review*
6. [ ] **News section** — market analysis written by the author, published as Markdown files (one file per note,
        Astro content collection), newest first, each note dated and signed; the automatic data stays separate from
        the author's opinion. Every note carries the "not investment advice" disclaimer and stays educational (no
        buy/sell calls). *~20 min to set up, then writing the notes*
7. [ ] **Personal watchlist page** — the visitor picks 3 ETFs and gets a unique code (no account, no sign-up).
        Static-site design: the code itself encodes the choice (e.g. `leonm44.github.io/my#k7f2`), so nothing is
        stored on a server and no personal data is collected. Entering the code or opening the link restores the
        page. Open question: limit the choice to the 6 tracked ETFs, or extend the data pipeline to a wider list. *~30–45 min*
8. [ ] **Core/satellite portfolio simulator with backtest** — the visitor sets weights across the six ETFs and the
        site computes past performance, volatility and worst drawdown of the mix, with rebalancing options. Shows real
        analyst reasoning, not just charts. *~1 h, mostly checking the maths*

Durations are realistic estimates for working with Claude (writing, review and push), not commitments.

## Ideas
- Period selector on charts (3M / 6M / 1Y)
- Benchmark comparison chart (all six rebased to 100)
- "Index vs ETF price" explainer (why the S&P 500 is ~7,000 points but the ETF share is ~€137)
