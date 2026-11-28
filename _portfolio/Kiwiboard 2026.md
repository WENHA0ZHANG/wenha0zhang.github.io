---
title: "kiwiboard 2026"
excerpt: "<img src='/images/kiwiboard-cover.png' alt='kiwiboard' width='500'>"
collection: portfolio
permalink: /portfolio/kiwiboard/
---

**A fresh cut of the market.** kiwiboard turns free, public market data into one transparent score for timing risk and opportunity in US equities, with the evidence behind every point of it. It runs in any browser and installs on your phone as an app. It is the next chapter of [Poor Trader Dashboard](/portfolio/Poor%20Trader%20Dashboard%202026/): the same Poor2Rich model, redesigned for one thumb, with regime alerts and a personal watchlist that follows you between phone and desktop. Try it live at [poortrader.com](https://poortrader.com/). Source on GitHub: [WENHA0ZHANG/kiwiboard](https://github.com/WENHA0ZHANG/kiwiboard).

### The 57-second tour

<figure style="display:block; margin:1em 0 2em;">
  <video controls playsinline preload="metadata" poster="/images/kiwiboard-promo-poster.jpg" width="1440" height="1080" style="display:block; width:100%; max-width:700px; height:auto; border-radius:8px; background:#151515;">
    <source src="/images/kiwiboard-promo.mp4" type="video/mp4">
    Your browser can't play this video here. <a href="/images/kiwiboard-promo.mp4">Download the MP4</a> instead.
  </video>
  <figcaption style="max-width:700px; margin-top:0.6em;">57 seconds, with music. 0:02 eleven indicators become one score · 0:10 the score replayed against the Nasdaq through 2026, with both bottom calls · 0:28 on your phone · 0:31 regime alerts · 0:38 a tour of the tabs · 0:46 Add to Home Screen.</figcaption>
</figure>

### On a desktop

<figure style="display:block; margin:1em 0 2em;">
  <img src="/images/kiwiboard-desktop.png" alt="kiwiboard on a desktop: the Market page with the key numbers, the Fear &amp; Greed trend and the market regime" style="max-width:700px; border:1px solid #e5e5e5; border-radius:8px; margin-bottom:0.4em;">
  <figcaption style="max-width:700px;">The Market page: the S&amp;P 500, Nasdaq, VIX and Fear &amp; Greed at a glance, an indicator trend charted against its top and bottom thresholds, and the Market Regime card with the live score and its band.</figcaption>
</figure>

### On your phone

kiwiboard is a progressive web app. Open [poortrader.com](https://poortrader.com/) on your phone, add it to your Home Screen, and it opens full screen like any other app.

<div style="display:flex; flex-wrap:wrap; gap:14px; max-width:700px; margin:1.5em 0 2em;">
  <figure style="display:block; flex:1 1 140px; margin:0; text-align:center;">
    <img src="/images/kiwiboard-phone-market.png" alt="Market tab on a phone: the regime card first, then the key numbers" style="border:1px solid #e5e5e5; border-radius:14px; margin-bottom:0.4em;">
    <figcaption><b>Market</b><br>Regime first, then the key numbers</figcaption>
  </figure>
  <figure style="display:block; flex:1 1 140px; margin:0; text-align:center;">
    <img src="/images/kiwiboard-phone-watchlist.png" alt="Watchlist tab on a phone: key metrics, trade plan and price chart for one stock" style="border:1px solid #e5e5e5; border-radius:14px; margin-bottom:0.4em;">
    <figcaption><b>Watchlist</b><br>Trade plan and chart per stock</figcaption>
  </figure>
  <figure style="display:block; flex:1 1 140px; margin:0; text-align:center;">
    <img src="/images/kiwiboard-phone-global.png" alt="Global tab on a phone: world map of major indices and an index chart" style="border:1px solid #e5e5e5; border-radius:14px; margin-bottom:0.4em;">
    <figcaption><b>Global</b><br>World indices at a glance</figcaption>
  </figure>
  <figure style="display:block; flex:1 1 140px; margin:0; text-align:center;">
    <img src="/images/kiwiboard-phone-signals.png" alt="Signals tab on a phone: which indicators are firing top or bottom signals" style="border:1px solid #e5e5e5; border-radius:14px; margin-bottom:0.4em;">
    <figcaption><b>Signals</b><br>Which indicators are firing</figcaption>
  </figure>
</div>

- **Made for one thumb.** The tabs sit in a bottom bar, the regime score rides in the header, and charts use sparse axes and a zoom bar wide enough to drag.
- **Details on demand.** Explanations, long lists and secondary columns fold behind a tap, so every screen starts with the numbers.
- **Regime alerts.** Turn on notifications and kiwiboard tells you when the market moves into a new band, for example "Regime: Buy (+4.7)". A band has to hold for two refreshes in a row before it is announced, and you choose which bands you hear about.
- **Your own watchlist.** Sign in with Google to keep a personal watchlist that follows you between phone and desktop. Add stocks by ticker or by company name ("apple" finds AAPL).
- **Light and dark**, following your system setting. Everything except a personal watchlist and alerts works without signing in.

### Signal track record

Every call is logged with its date and score, so the model can be checked against what the market did next rather than against after-the-fact screenshots. Newest first, as of November 2026 (the live log is in the [README](https://github.com/WENHA0ZHANG/kiwiboard#signal-track-record)):

**2026-11-20 · Bottom call · +8.60 (Buy).** VIX 35.89, Fear & Greed 9.67, RSI 24.69 and S&P 500 PE 23.55 fired together: fear at capitulation, VIX above 30, RSI under 25 and valuation back under 25× at the same time. The S&P 500 closed at 6,910.39 that day, 11.6% below its October 6 high. It rose 4.7% the next session and was 3.9% above the signal-day close on November 25. Too early to grade.

**2026-03-30 · Bottom call · +6.40 (Buy).** Volatility, fear, breadth and momentum all near capitulation at once (VIX 30.6, Fear & Greed 13.7, Nasdaq 100 breadth 18.8%, AAII −21.6%, RSI 27.7). The S&P 500 closed at 6,343.72, its lowest close of 2026 through November. It was 13.6% higher a month later, 19.5% higher two months later and 23.3% higher at its October 6 high.

### The five tabs

- **Market.** The S&P 500, Nasdaq, VIX and Fear & Greed at a glance; an indicator trend chart (tap any reading to chart it, from one week to all history) against its top and bottom thresholds; and the Market Regime card with the live score, its band and the contribution of each indicator.
- **Watchlist.** *Today's Special Focus* flags volume surges and setups such as bull flags, high tight flags and cup-and-handle bases. Each stock gets its day range, ADR, ATR, RSI and relative volume; a trade plan with a stop, +3R and +5R targets and a pivot; and a chart with EMA 8/21/50 from 30-minute to weekly bars. *Market Timing* checks SPY, QQQ and DIA against their 8/21/50-day EMAs.
- **Global.** A world map of 15 major indices colored by the day's move, and an index chart with the biggest moves pinned to that day's news.
- **News.** Market headlines plus *Futures & Crypto* and *Stocks* lists with 1W / 1M / 3M / 1Y changes, sortable by any period. Tap a row for its chart and recent news.
- **Signals.** How the regime score is built, the bull / bear rule for every indicator and whether it is firing now, and the readings at every major US equity top and bottom since 2000.

### The Poor2Rich score

Eleven indicators with strong historical links to major US equity tops and bottoms (VIX, the US High Yield spread, S&P 500 PE, CNN Fear & Greed, Put/Call, Nasdaq 100 breadth, the 10Y–2Y curve, AAII bull-bear, S&P 500 RSI, Nasdaq 100 PE and CBOE SKEW) are each scored by how extreme the current reading is against thresholds calibrated on every major top and bottom since 2000:

```
score = Σᵢ tier(xᵢ) × wᵢ
```

Here tier(xᵢ) is a signed extremeness tier from −3 to +3, and wᵢ is a quality weight for how reliably that indicator has marked tops and bottoms, from 1.5 for VIX and the HY spread down to 0.6 for CBOE SKEW. Positive points push toward a *buy / bottom* bias and negative points toward a *top / risk* bias. The sum lands in one of seven bands:

| Strong Risk | Risk | Caution | Neutral | Cautious Buy | Buy | Strong Buy |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| ≤ −9.0 | −9.0 to −4.5 | −4.5 to −1.5 | −1.5 to +1.5 | +1.5 to +4.5 | +4.5 to +9.0 | ≥ +9.0 |

Every point is itemised on screen, so a "Caution" reading always tells you exactly which indicators put it there.

### Under the hood

- **Cloudflare Worker (TypeScript) + D1.** A cron pulls every source (FRED, Yahoo Finance, CNN, multpl, Barron's, Barchart, Finnhub) every 30 minutes and writes a heartbeat, so *Updated* always shows the latest run.
- **Cloudflare Pages PWA.** A single `index.html` with Chart.js for indicator history and ECharts for the map and price charts. A small service worker makes it installable, shows the last page offline and delivers notifications; it never caches market data.
- **Web Push (VAPID)** for regime alerts, sent from the Worker. The same band is never announced twice within 12 hours.
- **Supabase** for Google sign-in, personal watchlists and alert settings, behind row-level security. Deleting your account deletes them too.
- **An open JSON API** (`/api/regime`, `/api/latest`, `/api/indicator-history`, …) behind the public screens, so you can build your own bots, alerts or dashboards on top.

Everything runs on free tiers, as befits a project that started life as *Poor Trader Dashboard*.

> *Disclaimer:* this is a research / hobby project. The Poor2Rich score and regime alerts are *early-warning gauges* of sentiment and credit temperature, **not** trading orders. Always combine them with position sizing and risk controls. kiwiboard is source-available under the [PolyForm Noncommercial License 1.0.0](https://github.com/WENHA0ZHANG/kiwiboard/blob/main/LICENSE); versions published earlier as Poor Trader Dashboard remain under GPL-3.0.
