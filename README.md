# 📈 Trader Dashboard Pro — Stocks, MFs, Volume Profile / Footprint / Order-flow, Named Big-Player Zones & AI Precision Agent

An institutional-style research terminal for Indian equities (NSE), indices and mutual funds, built with **Streamlit + Plotly**.
Runs on a laptop, on your phone (same Wi-Fi) and 24x7 on **Streamlit Community Cloud**.

> ⚠️ Research tool, not investment advice. No software can guarantee a win-rate. See **"How to read the numbers"** below.

---

## ✨ What's in the app (nothing from v1 was removed)

| Page | What it does |
|---|---|
| 🏠 **Market & FII Radar** | FII/DII cash flows & streaks · **sector + stock radar for 1 Day / 1 Week / 1 Month / 3 Months / 6 Months+** with Buy %, Sell %, rank & conviction · sector drill-down · live forward matrix · today's inferred big-player footprint · NSDL sector flows · bulk/block deals · sector momentum |
| ⭐ **Watchlist & Pinned** | Add / remove stocks & funds, live signal, probability, status, entry/target/stop, full-analysis popup, **backup / restore** |
| 🔍 **Search & Multi-TF Engine** | Any stock, index or mutual fund (by NAV): 7 horizons, entry / target / stop / exit, candle pattern, strategy, news impact, **big-player zones + Up/Down price prediction**, 15m/1h/4h/1D/1W/1M candle engine |
| 🎯 **Stocks (High Conviction)** | Styles: **Short Swing (5 trading days)**, Swing, Intraday, F&O, Positional, Long Term · or any of 7 timeframes · up to 8 BUY + 8 SELL per section · **3 sections by expected move: 1–8 %, 8–16 %, >16 %** · click 🔍 for the full analysis |
| 💼 **Mutual Funds (Ranked)** | NAV-based ranking · Short Swing (5d), 2W, 1M, 3M, 6M+ · 9 categories · **3 sections: 1–5 %, 5–10 %, >10 %** · click 📊 for the full analysis |
| 🤖 **AI Quant Copilot** | Understands English/Hinglish, answers from the live scans (screener, analysis, compare, MFs, FII/DII, macro, watchlist commands) · optional Gemini |
| 🧪 **Validation & Reliability** | Out-of-sample test of the whole system on ~5 years of the universe: tier-wise hit-rate & **expectancy**, balanced vs high-win-rate vs trend-rider plans, stability by half-year, and whether the displayed probability is honest |
| 🧪 **Performance Lab** | Chronological out-of-sample test of one symbol: next-session Open entry, stop-first on ambiguous candles, costs, Wilson interval, trade ledger |
| 🏛️ **Institutional Holdings** | Named FII/FPI, MF houses, insurers, DIIs: net ₹ Cr, sectors / stocks, observed hold, typical phase length, AMC month-on-month changes, shareholding streaks |
| 🧠 **AI Precision Agent** | Multi-check gate (tier, signal, confluence, regime, footprint, order flow, stretch, liquidity, costs, deals) + universe-wide held-out verification and a goal tracker that shows ✅ only when proven |
| 📰 **News & Forex Factory** | Real Forex Factory calendar → impact likelihood, sectors / stocks / indices / mutual funds affected, suggested action · classified news stream · static macro playbook (RBI, FOMC, CPI, NFP, OPEC+) |

### 🏅 A+ tier, trade plans & validation (new)
* **Tier A+ / A / B / C** - every BUY/SELL signal is graded by 8 independent confirmations: trend, momentum, volume/flow, market regime, relative strength, "not stretched", candle context, score strength. **8/8 = A+, 7 = A, 5-6 = B.** A+ is deliberately rare (the **✦ A+ radar** on the Stocks and MF pages lists every one).
  The app measures each tier's hit-rate on history. A+ gets **"✓ edge verified"** only if it beat the market base-rate by 3+ pts **and** the average signal by 1+ pt; otherwise the card says *edge not verified*. A gate checklist (✅/❌) shows exactly which confirmations pass.
* **Trade plan selector (header)** - *Balanced (R:R 2:1)*, *High win-rate (R:R 1:2)*, *Trend rider (R:R 3:1)*. Every card, table and chat answer re-prices target / stop. Each card shows the **break-even win-rate** (33 % / 67 % / 25 %): the high win-rate plan wins more often but every loss is twice a win, so it needs 67 % wins just to break even.
* **Expectancy** - the full analysis simulates the chosen plan on the asset's own history (next-open entry, costs, non-overlapping trades) and shows win %, stop-first %, expectancy in R and profit factor. A plan is only worth trading if **expectancy is positive**.
* **Probability basis (header)** - *Blend (model + history)* or *Measured only (history)*. The blend gives higher numbers; "measured only" shows just how often similar signals really worked.
* **🧪 Validation page** - run it once (1-3 min). It splits ~5 years into in-sample (first 60 %) and **out-of-sample** (last 40 %) and tells you, per horizon and direction, whether A+ really beats plain signals, which plan has positive expectancy, whether the edge is stable over time, and the gap between the displayed probability and what actually happened.

### Status badge on every result
Each card / analysis shows a live clock (`LIVE` / `OFFLINE`) and a lifecycle status:
**WAIT → READY FOR ENTRY → ENTER NOW → READY FOR EXIT → EXIT**.
When the market is offline the levels are based on the last close and apply to the next session.

### 🏦 Volume profile · Footprint · Order flow · Named big-player zones (new)
Available in **three places**: on every card of **Stocks** and **Mutual Funds** (compact lines + a "Big-player map for the picks" table under each Buy / Sell list) and in the full panel of **Search & Multi-TF Engine / 🔍 Full Analysis**.

For each stock, on the **Buy side** and the **Sell side**, for each of your strategies / time frames (Intraday = 1 Day, Short Swing = 5 Trading Days, F&O = 2 Weeks, Swing = 2-5 Weeks / 1 Month, Positional = 3 Months, Long Term = 6 Months+):
* **Who** (named FII / FPI / DII / MF fund house / other big player), **price range** (low · VWAP · high), **since which date**, **₹ amount**, and whether price is now above (in profit, support), inside, or below (under water, overhead supply) their cost;
* **How far price can go**: 50% and 25% touch levels up (buy side) and down (sell side) within the horizon, plus a ladder of structural levels (POC, value area, high-volume nodes, low-volume pockets, 52-week high, SMA50/200, named supply / support zones) each with its measured touch probability and sample size;
* **Volume profile** (buy vs sell volume at each price, delta ladder, POC / value area / HVN / LVN), **footprint-style imbalances**, **cumulative delta + divergence**, **absorption bars**, and **intraday footprint** of the last 5 sessions from 15-minute bars;
* a **Strategy × time-frame matrix** with the nearest named support / supply and the reach levels of all 7 horizons.

Every row carries an **evidence grade** - the app never presents an estimate as a disclosure:

| Grade | Source | What is exact |
|---|---|---|
| 3 · Disclosed deal | NSE bulk / block deals (live, or the CSV you upload) | participant, side, quantity, price, date (large trades only) |
| 2 · Monthly AMC disclosure | AMC portfolio files you upload on the Institutional page | fund house, month and ₹ added / cut; cost band = that month's volume-weighted price band |
| 1 · Quarterly / reported | Shareholding-pattern file you upload; Yahoo holder tables (best effort) | category or holder, quarter and change; cost band = that quarter's volume-weighted price band |
| 0 · Inferred | price × volume footprint | anonymous clusters of high-volume one-sided bars (all participants), ₹ is a directional proxy |

**Order flow is estimated.** Free sources do not publish bid / ask prints, so each bar's buy / sell split is estimated with Bulk Volume Classification (Easley, López de Prado & O'Hara) blended with the close-location value. Delta, CVD, imbalances and absorption are derived from that estimate - a research proxy, not tick-level order flow.

**Probabilities are measured, not promised.** A touch probability is how often *this asset's own history* reached that distance (unit = √n × ATR) within the next n bars, either under the same signal bucket or when price sat on a rolling big-player support / supply zone, shrunk toward its unconditional frequency (no look-ahead; the sample size is shown).

**Mutual funds** have no traded volume and the unit-holder register is not published, so there is no "big player price zone" for the NAV itself. The MF views show NAV acceptance zones (where NAV spent its time, and since when), NAV reach levels for each horizon, and - if you upload the AMC portfolio - which stocks the scheme's fund house added or cut.

### Classic big-player money zones + Up / Down price prediction (signal-conditioned)
For every stock the full analysis shows:
* **Probable BUY cost zone** and **SELL / distribution zone** of big players (anchored VWAP of volume-surge days),
* **Point of control / value area** (volume profile) and a support/resistance map,
* **Up/Buy-side and Down/Sell-side price targets with the measured probability of being touched** within 5 days / 1 month / 3 months,
* disclosed **bulk & block deals** (real client names and prices) when the NSE feed is reachable.

For mutual funds the same panel shows **NAV zones** and Up/Down NAV reach probabilities.

---

## 🎯 How to read the numbers (please read)

* **Nobody can promise an 80-90 % win-rate.** Professional systems typically live at 52-60 % hit-rate and make money through risk:reward and sizing. Treat any 80 %+ claim - including a number on a card - with suspicion until the Validation page confirms it out-of-sample on your own data.
* **Probability** = model confluence (trend, momentum, volume, candle, relative strength, market regime) **blended with the hit-rate that similar past signals actually produced** (across the whole universe and on that asset).
* **Backtest hit-rate** (shown next to it) is the *measured* number: how often similar signals were right after the horizon. **Trust this one most.** It is typically in the 50s–60s %, not 90 %. v1 showed 70–95 % "accuracy"; those figures were score-derived, not measured.
* **Target hit before stop** is stricter: price reached Target 1 without touching the stop. With a 2:1 reward-to-risk plan this is naturally below the hit-rate.
* Every score uses only past data at each point (verified by a look-ahead test). Backtests are still in-sample, ignore costs/slippage and use today's constituents (survivorship bias).
* Cards below your minimum probability are drawn **dashed** and labelled *lower conviction*; they only appear so a list is never empty.
* The probability slider (50–90 %) lets you raise the bar. At 80 %+ expect few or no setups — that is the honest answer. If the Validation page shows the *Blend* probability is optimistic, switch **Probability basis** to *Measured only*.

### What is real data and what is inferred
| Item | Source | Nature |
|---|---|---|
| Prices, volume, candles | Yahoo Finance (NSE) | real (may be ~15 min delayed) |
| Mutual fund NAV | AMFI via mfapi.in | real |
| FII / DII daily cash flows | Groww / Tapetide pages | real, provisional |
| Sector-wise FPI flow | NSDL fortnightly report | real, fortnightly |
| Bulk / block deals | NSE | real when reachable |
| **Stock-level FII/DII buying & their entry price** | *not published daily* | **inferred** from price × volume (CMF, OBV, surge-day VWAP) |
| Forex Factory events | `nfs.faireconomy.media` weekly feed | real (forecast/previous only) |
| Impact likelihood for events/news | rules × importance | heuristic, not statistical |

If a live source is unreachable the app says so and labels any placeholder as **ILLUSTRATIVE** — it never silently shows invented data as real.

---

## 🗂️ Project structure
```
app.py          pages & navigation          ui.py        cards, charts, full-analysis views
engine.py       indicators, scoring, calibration, status, zones, backtests
data.py         all network access, caches, universe / MF scans, FII-DII matrix
copilot.py      AI copilot (NLP engine + optional Gemini)
macro.py        news & Forex Factory impact engine
knowledge.py    universes, sector maps, names     store.py     watchlist persistence
flow_engine.py   volume profile, order-flow estimation, named big-player anchors, reach probabilities (pure, tested)
flow_ui.py       cards lines, picks map, Search / Full-analysis panel, MF panel
inst_engine.py / inst_data.py / inst_ui.py   named participants, FIFO hold, AMC & shareholding uploads, Institutional page
validation.py / precision_lab.py   Performance Lab + universe walk-forward verification
agent.py / agent_ui.py             AI Precision Agent gate, brief and verification page
tests/          unit tests, fake-streamlit UI execution tests, AppTest smoke test (synthetic data)
.streamlit/config.toml   dark theme
```

---

## 🚀 Run locally (Windows)
1. Install **Python 3.10 – 3.13** from python.org (tick *Add Python to PATH*).
2. In this folder: `pip install -r requirements.txt`
3. Double-click **`run_app.bat`** (or `streamlit run app.py`). Opens at `http://localhost:8501`.

First load downloads ~3 years of prices for ~180 stocks (20–60 s); afterwards everything is cached (20 min for prices, 1 h for NAV). The Validation page downloads ~5 years once and caches the result for 1 h.
Use **🔄 Refresh Terminal** to force fresh data.

## 📱 Use on your phone (same Wi-Fi)
Open the **Network URL** printed in the terminal (e.g. `http://192.168.1.5:8501`) in Chrome / Safari.

## 🌐 Deploy free on Streamlit Community Cloud (24x7, phone + laptop)
```bash
git init
git add .
git commit -m "Trader Dashboard Pro"
git branch -M main
git remote add origin https://github.com/<your-username>/trader-dashboard.git
git push -u origin main
```
Then at [share.streamlit.io](https://share.streamlit.io): **New app** → pick the repo → branch `main` → main file `app.py` → **Deploy**.

**Optional – Gemini for the copilot:** App settings → *Secrets* →
```toml
GEMINI_API_KEY = "your-key-from-aistudio.google.com"
```

### Good to know on Streamlit Cloud
* The server disk is **ephemeral**: the watchlist file resets on restart/redeploy and is shared by every visitor of your app. Use **Watchlist → Backup / restore** (download the JSON) or commit `user_watchlist.json` to GitHub.
* If Yahoo throttles the shared cloud IP you may see "data load nahi ho paya" — click **Refresh Terminal** after a minute (failed loads are never cached).
* NSE sites often block cloud IPs: bulk/block deals and NSDL may fall back to a labelled illustrative sample.
* Keep the repo private if you do not want others using your app URL.

## 🧪 Test without internet
```bash
python -m unittest discover -s tests -v     # unit + UI-execution tests (no internet)
python tests/smoke_test.py                    # every page through Streamlit's AppTest (needs the packages installed)
```
Runs every page (including the Validation simulation) against synthetic prices and fails on any exception. Note: synthetic prices contain almost no tradable edge, so this test checks that the app *works*, not that signals are profitable - use the Validation page on real data for that.

---

## ⚠️ Disclaimer
Signals are algorithmic research output (RSI, MACD, moving averages, ATR, volume, NAV momentum) calibrated on historical hit-rates, which do not guarantee future results.
Not SEBI-registered investment advice. Trading and investing involve market risk — use stop-losses and position sizing.


---

## 🔗 Merged: Quant Screener + Unified Confluence (new pages, nothing removed)
| Page | What it does |
|---|---|
| 📊 **Quant Screener** | Search any NSE / BSE stock, index or sector. Timeframe 1m-1wk. Layer panel on the right (signal box Bullish / Bearish, breakouts, VWAP, Smart Money Flow, order blocks, support / resistance, big-player zones, footprint profile, delta, ORB, PDH / PDL, volume divergence). Tabs: Strong Intraday engines, Stock Finder by horizon + timeframe, pattern scanner, stock vs sector vs index, sectors and indices, multi-timeframe confluence, ATR trade plan, Signal Lab (historical hit-rate). Code: `quant_screener.py` |
| 🧭 **Unified Confluence** | A Trader Dashboard BUY / SELL (tier, probability) counts as confluence only when the Quant Screener checks agree. Code: `confluence.py` |

Quant Screener caches live under `.cache/qs`. Tests: `python -m unittest discover -s tests`.

### 📊 TradingView-style live chart (Quant Screener page)
The chart is a custom Streamlit component built on TradingView **Lightweight Charts** (vendored in `tv_component/`, Apache-2.0, works offline). Timeframe buttons and the **ƒx Indicators** menu live inside the chart; every layer (signal box, breakouts, VWAP, Smart Money Flow cloud, order blocks, support / resistance, big-player zones, footprint profile, delta, ORB, PDH / PDL, volume divergence, engines, Titan Flow flips) is toggled client-side, so zoom and scroll never reset. *Live refresh* (3-60 s) updates the chart in place. Data comes from Yahoo Finance (near-real-time, not tick-by-tick); for true tick data plug a broker websocket (Dhan / Upstox / Angel / Kite) into `quant_screener.tv_view`.

### 📈 Confluence backtest
🧭 Unified Confluence → *Past win-rate & expectancy* replays ~3 years of Trader Dashboard signals and shows win-rate, expectancy (R) and profit factor for: TD only, TD + Quant Screener agree, TD with the Quant Screener not confirming, for all history and the out-of-sample last 40 %.
