---
title: "kiwiboard 2026"
excerpt: "<img src='/images/kiwiboard-cover.png' alt='kiwiboard' width='500'>"
collection: portfolio
permalink: /portfolio/kiwiboard/
---

**A fresh cut of the market.** kiwiboard turns free, public market data into one transparent score for timing risk and opportunity in US equities, with the evidence behind every point of it. It runs in any browser and installs on your phone as an app. It is the next chapter of [Poor Trader Dashboard](/portfolio/Poor%20Trader%20Dashboard%202026/): the Poor2Rich score rebuilt to read the stress that builds before a top, redesigned for one thumb, with regime and buy-point alerts, a daily scan of 518 stocks, and a personal watchlist that follows you between phone and desktop. Try it live at [poortrader.com](https://poortrader.com/). Source on GitHub: [WENHA0ZHANG/kiwiboard](https://github.com/WENHA0ZHANG/kiwiboard).

### The one-minute tour

<figure style="display:block; margin:1em 0 2em;">
  <video controls playsinline preload="metadata" poster="/images/kiwiboard-promo-poster.jpg" width="1440" height="1080" style="display:block; width:100%; max-width:700px; height:auto; border-radius:8px; background:#151515;">
    <source src="/images/kiwiboard-promo.mp4" type="video/mp4">
    Your browser can't play this video here. <a href="/images/kiwiboard-promo.mp4">Download the MP4</a> instead.
  </video>
  <figcaption style="max-width:700px; margin-top:0.6em;">58 seconds, with music. 0:02 ten indicators and six stress checks · 0:04 the November 20 bottom call adds up to Buy +7.85 · 0:11 the score replayed against the Nasdaq through 2026, with all three calls · 0:29 on your phone · 0:32 regime and buy-point alerts · 0:39 a tour of the tabs · 0:48 Add to Home Screen. The replay uses real Nasdaq Composite daily candles and the site's own regime history.</figcaption>
</figure>

### On a desktop

<figure style="display:block; margin:1em 0 2em;">
  <img src="/images/kiwiboard-desktop.png" alt="kiwiboard on a desktop: the Market page with the key numbers, the Market Regime history chart and card, Key Indicators with the stress series, and Regime Drivers" width="2000" height="2652" style="max-width:700px; height:auto; border:1px solid #e5e5e5; border-radius:8px; margin-bottom:0.4em;">
  <figcaption style="max-width:700px;">The Market page: the key numbers; the Market Regime chart, which opens on the score's daily history, next to the regime card with its band and the buy and risk points; Key Indicators, with the ten scored indicators and the six stress series; and Regime Drivers, the points each input adds right now.</figcaption>
</figure>

### On your phone

kiwiboard is a progressive web app. Open [poortrader.com](https://poortrader.com/) on your phone, add it to your Home Screen, and it opens full screen like any other app.

<div style="display:flex; flex-wrap:wrap; gap:14px; max-width:700px; margin:1.5em 0 2em;">
  <figure style="display:block; flex:1 1 140px; margin:0; text-align:center;">
    <img src="/images/kiwiboard-phone-market.png" alt="Market tab on a phone: the regime card first, then the key numbers" width="780" height="1688" style="height:auto; border:1px solid #e5e5e5; border-radius:14px; margin-bottom:0.4em;">
    <figcaption><b>Market</b><br>Regime first, then the key numbers</figcaption>
  </figure>
  <figure style="display:block; flex:1 1 140px; margin:0; text-align:center;">
    <img src="/images/kiwiboard-phone-watchlist.png" alt="Watchlist tab on a phone: Today's Special Focus, the Market Scan, and a stock's key metrics and trade plan" width="780" height="1688" style="height:auto; border:1px solid #e5e5e5; border-radius:14px; margin-bottom:0.4em;">
    <figcaption><b>Watchlist</b><br>Setups, scan and trade plans</figcaption>
  </figure>
  <figure style="display:block; flex:1 1 140px; margin:0; text-align:center;">
    <img src="/images/kiwiboard-phone-global.png" alt="Global tab on a phone: world map of major indices and an index chart" width="780" height="1688" style="height:auto; border:1px solid #e5e5e5; border-radius:14px; margin-bottom:0.4em;">
    <figcaption><b>Global</b><br>World indices at a glance</figcaption>
  </figure>
  <figure style="display:block; flex:1 1 140px; margin:0; text-align:center;">
    <img src="/images/kiwiboard-phone-signals.png" alt="Signals tab on a phone: which indicators are firing top or bottom signals" width="780" height="1688" style="height:auto; border:1px solid #e5e5e5; border-radius:14px; margin-bottom:0.4em;">
    <figcaption><b>Signals</b><br>Which indicators are firing</figcaption>
  </figure>
</div>

- **Made for one thumb.** The tabs sit in a bottom bar, the regime score rides in the header, and charts use sparse axes and a zoom bar wide enough to drag.
- **Details on demand.** Explanations, long lists and secondary columns fold behind a tap, so every screen starts with the numbers.
- **Regime and buy-point alerts.** Turn on notifications and kiwiboard tells you when the market moves into a new band, for example "Regime: Buy (+4.7)"; a band has to hold for two refreshes in a row before it is announced. You can also opt in to buy-point alerts, such as "NVDA: buy point hit", when a setup on the default watchlist triggers during the session.
- **Your own watchlist.** Signed out, the Watchlist tab shows the default watchlist, the author's own list. Sign in with Google to keep yours, following you between phone and desktop. Add stocks by ticker or by company name ("apple" finds AAPL).
- **Light and dark**, following your system setting. Everything except a personal watchlist and alerts works without signing in.

### Signal track record

Every call is logged with its date and score, so the model can be checked against what the market did next rather than against after-the-fact screenshots. The scores are the current model (v2, live since November 28, 2026); earlier dates are v2 replayed on the stored end-of-day readings, the same numbers the Market Regime chart shows. Newest first, as of November 2026 (the live log is in the [README](https://github.com/WENHA0ZHANG/kiwiboard#signal-track-record)):

**2026-11-20 · Bottom call · +7.85 (Buy).** VIX 35.9, Fear & Greed 19, RSI 24.7, S&P 500 PE 23.6× and Nasdaq 100 breadth at 14% were all at buy levels (+8.60). HY spreads widening by 92 bp took off 0.75, counted at half because the buy side was above +4.5. The S&P 500 closed at 6,910.39 that day, 11.6% below its October 6 high; on November 27 it was 5.6% above the signal-day close. Too early to grade.

**2026-09-30 · Top call · −6.20 (Risk).** Rates, credit and bond volatility were all under stress while the index rose on a narrowing handful of stocks: the real 10-year yield up 0.47 pp in 20 days, HY spreads up 43 bp, MOVE at 110, only 21% of S&P 500 members above their 50-day average with the index near its high, and a Nasdaq 100 PE of 30.1×. The score stayed in Risk through October 6. The S&P 500 closed at 7,651.54 that day, rose another 2.2% to its 2026 high of 7,818.93 on October 6, then fell 11.6% to 6,910.39 by November 20.

**2026-03-27 · Bottom call · +4.50 (Buy).** Fear at capitulation (Fear & Greed 8), VIX at 31.1, Nasdaq 100 breadth at 10% and RSI 28.7 put the buy side at +7.70 in a broad selloff; valuation, the yield curve and stress, counted at half, took off 3.20. The S&P 500 closed at 6,368.85, and the next session was its lowest close of 2026, 0.4% lower. It was 12.1% higher a month later, 18.8% higher two months later and 22.8% higher at its October 6 high.

The old score (v1) read +8.60 on November 20 and +6.40 on March 30, but only Neutral before the October top.

### The five tabs

- **Market.** The S&P 500, Nasdaq, VIX and Fear & Greed at a glance; the Market Regime card with the live score, its band and the buy and risk points; *Key Indicators*, which lists the regime score first, then the ten scored indicators and the six stress series with their status; a trend chart that opens on the regime's daily history since May 2025 (tap any row to chart it against the lines the score uses); and *Regime Drivers*, the points each input adds right now.
- **Watchlist.**
  - *Today's Special Focus* ranks stocks with a daily setup or base that held an edge in a 2018–2026 backtest of about 600 liquid US stocks: an EP gap, a tight pullback after a fast run, a quiet pullback to the rising 21-day EMA, and high tight flag, cup and cup-and-handle bases near their pivot.
  - *Market Scan* runs the same rules on all 518 S&P 500 and Nasdaq 100 stocks after each US close, and lists the ones with a buy point, or a base within reach of its pivot, with the buy price, stop, risk and score.
  - *Trade Plan* lists the next session's setups with a share count for the risk you set. When two or more stress inputs fire, pullback setups are paused, because they lost money in stressed markets.
  - *Signal Record* grades every logged setup after the close with the backtest's two exits, a +3R target or a 21 EMA trail: a live record with no survivorship bias.
  - Each stock gets its key metrics, a trade plan with a structural stop and +2R / +3R / +5R levels, and a chart with EMA 8/21/50 from 30-minute to weekly bars. *Market Timing* checks SPY, QQQ and DIA against their 8/21/50-day EMAs.
- **Global.** A world map of 15 major indices colored by the day's move, and an index chart with the biggest moves pinned to that day's news.
- **News.** Market headlines plus *Futures & Crypto* and *Stocks* lists with 1W / 1M / 3M / 1Y changes, sortable by any period. Tap a row for its chart and recent news.
- **Signals.** How the regime score is built, the bull / bear rule for every indicator and stress input and whether it is firing now, and the readings at every major US equity top and bottom since 2000.

### The Poor2Rich score

Version 2, live since November 28, 2026, scores the risk side on stress building instead of greed levels:

```
score = Σᵢ tier(xᵢ) × wᵢ  −  Σⱼ sⱼ × wⱼ
```

The first sum covers ten indicators: VIX, the US High Yield spread, S&P 500 PE, CNN Fear & Greed, Put/Call, Nasdaq 100 breadth, the 10Y–2Y curve, S&P 500 RSI, Nasdaq 100 PE and CBOE SKEW. Each gets a signed extremeness tier from −3 to +3 against thresholds calibrated on every major US equity top and bottom since 2000, times a quality weight from 1.5 (VIX, HY spread) down to 0.6 (SKEW). The second sum covers six stress inputs, each firing at its first or second tier:

<div markdown="1" style="overflow-x:auto;">

| Stress input | Weight | 1st / 2nd tier |
|---|:---:|---|
| Rate shock | 1.0 | Real 10Y +0.25 / +0.40 pp, or 10Y +0.40 / +0.60 pp, in 20 days |
| MOVE (bond volatility) | 1.0 | ≥ 110 / ≥ 130 |
| HY widening | 1.5 | +40 / +75 bp in 20 days, or +60 / +100 bp over the 60-day low |
| NFCI (financial conditions) | 1.0 | +0.05 / +0.10 in 4 weeks |
| CBOE SKEW | 0.8 | ≥ 150 / ≥ 160 |
| Narrow market | 1.0 | S&P 500 within 2% of its high, under 55% of members above the 50-day MA |

</div>

Stress counts half once the buy side reaches +4.5, so a panic low still reads as a buy. The redesign came from tests back to 1990: low VIX, high RSI, strong breadth and tight credit spreads came *before* calmer markets, not drawdowns, so they no longer count as tops; what did lead drawdowns was stress building. Replayed on 2026, v2 was already in **Risk** from September 30 until the October 6 top, where the old score read Neutral, and still read **Buy** at the November low.

The sum lands in one of seven bands:

<div markdown="1" style="overflow-x:auto;">

| Strong Risk | Risk | Caution | Neutral | Cautious Buy | Buy | Strong Buy |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| ≤ −9.0 | −9.0 to −4.5 | −4.5 to −1.5 | −1.5 to +1.5 | +1.5 to +4.5 | +4.5 to +9.0 | ≥ +9.0 |

</div>

Every point is itemised on screen, so a "Caution" reading always tells you exactly which inputs put it there.

### Under the hood

- **Cloudflare Worker (TypeScript) + D1.** A cron pulls every source (FRED, Yahoo Finance, CNN, multpl, WorldPERatio; news from Finnhub) every 30 minutes and writes a heartbeat, so *Updated* always shows the latest run. Nasdaq 100 and S&P 500 breadth are computed from the members' daily closes after each US close, and a reading that stops updating is marked stale and left out of the score.
- **Market scan on GitHub Actions.** After each US close, a job bundles the Worker's own rules with esbuild, fetches two years of daily bars for 518 stocks and writes the candidates to D1. A scan that reaches less than 90% of the list is not saved.
- **Cloudflare Pages PWA.** A single `index.html` with Chart.js for indicator history and ECharts for the map and price charts. A small service worker makes it installable, shows the last page offline and delivers notifications; it never caches market data.
- **Web Push (VAPID)** for regime and buy-point alerts, sent from the Worker. The same band is never announced twice within 12 hours, and while the market is open each 30-minute refresh checks today's forming bar against the logged buy points, alerting each one once.
- **Supabase** for Google sign-in, personal watchlists and alert settings, behind row-level security. Deleting your account deletes them too.
- **An open JSON API** (`/api/regime`, `/api/market-scan`, `/api/signal-log`, `/api/indicator-history`, …) behind the public screens, so you can build your own bots, alerts or dashboards on top.

Everything runs on free tiers, as befits a project that started life as *Poor Trader Dashboard*.

> *Disclaimer:* this is a research / hobby project. The Poor2Rich score and its alerts are *early-warning gauges* of sentiment, credit and market stress, **not** trading orders. Always combine them with position sizing and risk controls. kiwiboard is source-available under the [PolyForm Noncommercial License 1.0.0](https://github.com/WENHA0ZHANG/kiwiboard/blob/main/LICENSE); versions published earlier as Poor Trader Dashboard remain under GPL-3.0.
