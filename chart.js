(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const send = (type, o) => window.parent.postMessage(Object.assign({isStreamlitMessage: true, type: type}, o || {}), "*");
  const TFS = ["1m", "5m", "15m", "30m", "1h", "1d", "1wk"];
  const LAYERS = [["box", "Signal box (Bullish / Bearish)"], ["bo", "Breakouts"], ["vwap", "VWAP"], ["smf", "Smart Money Flow"], ["ob", "Order Blocks"], ["sr", "Support / Resistance"],
    ["zones", "Big players Buy / Sell zones"], ["vp", "Footprint profile (volume at price)"], ["delta", "Delta (footprint)"], ["orb", "ORB / Range levels"], ["pd", "PDH / PDL / Day H-L"],
    ["vd", "Volume divergence"], ["vol", "Volume"], ["eng", "Engines (Strong Intraday, Sonic Pulse, Titan Flow, Quant Elite)"], ["tfl", "Titan Flow flips"]];
  const DEF = {box: 1, bo: 1, vwap: 1, smf: 1, ob: 1, sr: 1, zones: 1, vp: 0, delta: 0, orb: 1, pd: 1, vd: 1, vol: 1, eng: 1, tfl: 0};
  let saved = {}; try { saved = JSON.parse(localStorage.getItem("qsLayers") || "{}"); } catch (e) {}
  const L = {}; LAYERS.forEach(a => { L[a[0]] = a[0] in saved ? !!saved[a[0]] : !!DEF[a[0]]; });
  const wrap = $("chart"), cv = $("ov"), ctx = cv.getContext("2d");
  const chart = LightweightCharts.createChart(wrap, {
    layout: {background: {type: "solid", color: "#0b0e14"}, textColor: "#9aa4b2"}, grid: {vertLines: {color: "#131a26"}, horzLines: {color: "#131a26"}},
    rightPriceScale: {borderColor: "#222b3a", scaleMargins: {top: .06, bottom: .24}}, timeScale: {borderColor: "#222b3a", timeVisible: true, secondsVisible: false, rightOffset: 8}});
  const candle = chart.addCandlestickSeries({upColor: "#22c55e", downColor: "#ef4444", borderVisible: false, wickUpColor: "#22c55e", wickDownColor: "#ef4444"});
  const vol = chart.addHistogramSeries({priceFormat: {type: "volume"}, priceScaleId: "vol", lastValueVisible: false, priceLineVisible: false});
  chart.priceScale("vol").applyOptions({scaleMargins: {top: .78, bottom: .12}});
  const dlt = chart.addHistogramSeries({priceScaleId: "dlt", lastValueVisible: false, priceLineVisible: false});
  chart.priceScale("dlt").applyOptions({scaleMargins: {top: .90, bottom: 0}});
  const lopt = c => ({color: c, lineWidth: 2, priceLineVisible: false, lastValueVisible: false, crosshairMarkerVisible: false});
  const vwapS = chart.addLineSeries(lopt("#38bdf8")), emaS = chart.addLineSeries(Object.assign(lopt("#f59e0b"), {lineWidth: 1}));
  let P = null, prevKey = "", PL = [], dirty = true;

  function buildMenu() {
    $("menu").innerHTML = LAYERS.map(a => '<label><input type="checkbox" data-k="' + a[0] + '" ' + (L[a[0]] ? "checked" : "") + "> " + a[1] + "</label>").join("");
  }
  function pills() {
    $("pills").innerHTML = LAYERS.filter(a => L[a[0]]).map(a => '<span class="pill" data-k="' + a[0] + '" title="Click to hide">' + a[1].split(" (")[0] + " 👁</span>").join("");
  }
  function changed() {
    try { localStorage.setItem("qsLayers", JSON.stringify(L)); } catch (e) {}
    if (P) { layers(); lines(); marks(); box(); engines(); } pills(); buildMenu(); dirty = true;
  }
  $("menu").addEventListener("change", e => { const k = e.target.dataset.k; if (k) { L[k] = e.target.checked; changed(); } });
  $("pills").addEventListener("click", e => { const k = e.target.dataset.k; if (k) { L[k] = false; changed(); } });
  $("fx").onclick = () => $("menu").classList.toggle("show");
  $("tfs").innerHTML = TFS.map(t => '<span class="tf" data-t="' + t + '">' + t + "</span>").join("");
  $("tfs").addEventListener("click", e => {
    const t = e.target.dataset.t; if (t && P && t !== P.tf) { send("streamlit:setComponentValue", {value: {tf: t, n: Date.now()}, dataType: "json"}); mark(t); }
  });
  const mark = t => document.querySelectorAll(".tf").forEach(x => x.classList.toggle("on", x.dataset.t === t));

  function layers() {
    vwapS.applyOptions({visible: !!L.vwap}); emaS.applyOptions({visible: !!L.smf}); vol.applyOptions({visible: !!L.vol}); dlt.applyOptions({visible: !!L.delta});
  }
  function lines() {
    PL.forEach(x => candle.removePriceLine(x)); PL = [];
    (P.lv || []).forEach(v => { if (L[v.g]) PL.push(candle.createPriceLine({price: v.p, color: v.c, lineWidth: 1, lineStyle: 2, axisLabelVisible: true, title: v.t})); });
  }
  function marks() {
    const m = (P.mk || []).filter(a => L[a[3]]).map(a => ({time: a[0], position: a[1] ? "belowBar" : "aboveBar", color: a[1] ? "#22c55e" : "#ef4444",
      shape: a[1] ? "arrowUp" : "arrowDown", text: a[2]})).sort((x, y) => x.time - y.time);
    candle.setMarkers(m);
  }
  function box() {
    const b = $("sbox"); if (!L.box || !P.bx) { b.style.display = "none"; return; }
    const one = (o, t, c) => '<div class="bx"><b style="color:' + c + '">' + t + " " + Object.values(o).filter(Boolean).length + "/5</b>" +
      Object.keys(o).map(k => "<div><span>" + k + '</span><i class="' + (o[k] ? "y" : "n") + '">' + (o[k] ? "YES" : "NO") + "</i></div>").join("") + "</div>";
    b.innerHTML = one(P.bx.b, "BULLISH", "#22c55e") + one(P.bx.s, "BEARISH", "#ef4444") + '<div class="foot">Not a Buy/Sell signal · ' + P.tf + "</div>"; b.style.display = "flex";
  }
  function engines() {
    $("eng").innerHTML = L.eng ? (P.eng || []).map(e => '<span class="ep ' + (e.k > 0 ? "g" : e.k < 0 ? "r" : "") + '">' + e.n + ": " + e.v + "</span>").join("") : "";
  }
  function status() {
    const m = P.meta || {}; $("ttl").textContent = m.sym || "";
    $("st").innerHTML = '<span style="color:' + (m.open ? "#22c55e" : "#f59e0b") + '">● ' + (m.open ? "LIVE" : "MARKET CLOSED") + "</span> · " + (m.src || "") + " · " + (m.upd || "") + ' IST<a href="https://www.tradingview.com/" target="_blank" rel="noopener">Charts by TradingView Lightweight Charts™</a>';
  }
  function legend(b) {
    if (!b) return; const up = b.close >= b.open, c = up ? "#4ade80" : "#f87171";
    $("ohlc").innerHTML = '<span style="color:' + c + '">O ' + b.open.toFixed(2) + "  H " + b.high.toFixed(2) + "  L " + b.low.toFixed(2) + "  C " + b.close.toFixed(2) + "  (" + ((b.close / b.open - 1) * 100).toFixed(2) + "%)</span>";
  }
  chart.subscribeCrosshairMove(p => { const b = p.seriesData && p.seriesData.get(candle); if (b) legend(b); else if (P) legend({open: P.o[P.o.length - 1], high: P.h[P.h.length - 1], low: P.l[P.l.length - 1], close: P.c[P.c.length - 1]}); });

  function onData(p) {
    const key = p.meta.sym + "|" + p.meta.tf, first = key !== prevKey, vr = chart.timeScale().getVisibleLogicalRange(), oldLen = P ? P.t.length : 0, t = p.t;
    P = p; P.tf = p.meta.tf; prevKey = key;
    candle.setData(t.map((x, i) => ({time: x, open: p.o[i], high: p.h[i], low: p.l[i], close: p.c[i]})));
    vol.setData(t.map((x, i) => ({time: x, value: p.v[i] || 0, color: p.c[i] >= p.o[i] ? "rgba(34,197,94,.45)" : "rgba(239,68,68,.45)"})));
    dlt.setData(t.map((x, i) => ({time: x, value: p.dl[i] || 0, color: (p.dl[i] || 0) >= 0 ? "#22c55e" : "#ef4444"})));
    const ln = a => t.map((x, i) => a[i] == null ? null : {time: x, value: a[i]}).filter(Boolean);
    vwapS.setData(ln(p.vw)); emaS.setData(ln(p.em));
    if (first || !vr) chart.timeScale().setVisibleLogicalRange({from: Math.max(0, t.length - 150), to: t.length + 6});
    else { const sh = t.length - oldLen, atEnd = vr.to >= oldLen - 1.5; chart.timeScale().setVisibleLogicalRange(atEnd ? {from: vr.from + sh, to: vr.to + sh} : vr); }
    layers(); lines(); marks(); box(); engines(); status(); pills(); buildMenu(); mark(P.tf); legend({open: p.o[t.length - 1], high: p.h[t.length - 1], low: p.l[t.length - 1], close: p.c[t.length - 1]}); dirty = true;
  }

  function draw() {
    const w = wrap.clientWidth, h = wrap.clientHeight, dpr = window.devicePixelRatio || 1;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.width = w + "px"; cv.style.height = h + "px"; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h); if (!P) return;
    const ts = chart.timeScale(), X = t => ts.timeToCoordinate(t), Y = p => candle.priceToCoordinate(p), rx = w - chart.priceScale("right").width();
    const rect = (x0, ya, x1, yb, c) => { ctx.fillStyle = c; ctx.fillRect(x0, Math.min(ya, yb), x1 - x0, Math.abs(yb - ya)); };
    ctx.font = "10px sans-serif";
    if (L.zones) (P.zn || []).forEach(z => { const a = Y(z.hi), b = Y(z.lo); if (a == null || b == null) return;
      rect(0, a, rx, b, z.s > 0 ? "rgba(34,197,94,.13)" : "rgba(239,68,68,.13)"); ctx.fillStyle = z.s > 0 ? "#22c55e" : "#ef4444"; ctx.fillText(z.s > 0 ? "Big players BUY zone" : "Big players SELL zone", rx - 125, Math.min(a, b) + 11); });
    if (L.smf) for (let i = 0; i < P.t.length - 1; i++) {
      const s = P.sm[i]; if (!s || s !== P.sm[i + 1]) continue; const a = P.vw[i], b = P.vw[i + 1], c = P.em[i], d = P.em[i + 1]; if (a == null || b == null || c == null || d == null) continue;
      const x0 = X(P.t[i]), x1 = X(P.t[i + 1]); if (x0 == null || x1 == null || x1 < 0 || x0 > rx) continue; const y = [Y(a), Y(b), Y(d), Y(c)]; if (y.some(v => v == null)) continue;
      ctx.fillStyle = s > 0 ? "rgba(34,197,94,.28)" : "rgba(244,63,94,.28)"; ctx.beginPath(); ctx.moveTo(x0, y[0]); ctx.lineTo(x1, y[1]); ctx.lineTo(x1, y[2]); ctx.lineTo(x0, y[3]); ctx.closePath(); ctx.fill(); }
    if (L.ob) (P.ob || []).forEach(o => { let x0 = X(o.t0), x1 = o.op ? rx : X(o.t1); const a = Y(o.hi), b = Y(o.lo); if (x0 == null) x0 = 0; if (x1 == null) x1 = rx; if (a == null || b == null) return;
      rect(x0, a, Math.max(x1, x0 + 2), b, o.s > 0 ? "rgba(34,197,94,.30)" : "rgba(239,68,68,.30)"); ctx.fillStyle = "#cbd5e1"; ctx.fillText(o.s > 0 ? "Bull OB" : "Bear OB", Math.max(x0, 0) + 3, Math.min(a, b) + 10); });
    if (L.vp && P.vp) { const v = P.vp, tot = v.b.map((x, i) => x + v.s[i]), mx = Math.max.apply(null, tot) || 1, pw = rx * .16; let k = 0;
      tot.forEach((t, i) => { if (t > tot[k]) k = i; const a = Y(v.e[i + 1]), b = Y(v.e[i]); if (a == null || b == null) return; rect(rx - pw * t / mx, a, rx, b - 1, v.b[i] >= v.s[i] ? "rgba(34,197,94,.45)" : "rgba(239,68,68,.45)"); });
      const py = Y((v.e[k] + v.e[k + 1]) / 2); if (py != null) { ctx.strokeStyle = "#facc15"; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(rx - pw, py); ctx.lineTo(rx, py); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = "#facc15"; ctx.fillText("POC", rx - pw - 26, py + 3); } }
    if (L.vd) (P.vd || []).forEach(v => { const x0 = X(v.t0), x1 = X(v.t1), y0 = Y(v.p0), y1 = Y(v.p1); if (x0 == null || x1 == null || y0 == null || y1 == null) return;
      ctx.strokeStyle = "#facc15"; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = "#facc15"; ctx.fillText(v.n, x1 + 4, y1 - 4); });
  }
  let sig = "";
  (function loop() {
    requestAnimationFrame(loop); if (!P) return; const n = P.t.length, ts = chart.timeScale();
    const s = [ts.timeToCoordinate(P.t[0]), ts.timeToCoordinate(P.t[n - 1]), candle.priceToCoordinate(P.c[n - 1]), candle.priceToCoordinate(P.c[0]), wrap.clientWidth, wrap.clientHeight].join();
    if (dirty || s !== sig) { sig = s; dirty = false; draw(); }
  })();
  new ResizeObserver(() => { chart.applyOptions({width: wrap.clientWidth, height: wrap.clientHeight}); dirty = true; }).observe(wrap);
  window.addEventListener("message", e => { if (e.data && e.data.type === "streamlit:render" && e.data.args && e.data.args.payload) onData(e.data.args.payload); });
  pills(); buildMenu();
  send("streamlit:componentReady", {apiVersion: 1}); send("streamlit:setFrameHeight", {height: 760});
})();
