/*!
 * viz/grade4Viz.js — the pictures of the California Trail (grade 4).
 *
 * Same rules as teachViz.js: solid, flat-on drawing from MR.Solid, true to
 * scale, blue / mint = the parts, yellow = the whole or the thing to look at,
 * coral "?" = the thing to find. In a question a picture shows the question,
 * never the answer. Fractions are stacked here, as in the texts of these books.
 *
 *   place value    placeChart, columnSum
 *   × and ÷        timesBars, areaModel, leftOver, multipleStrip, factorRects, factorRainbow
 *   stories        amounts
 *   number lines   trailLine (whole numbers, fractions, decimals)
 *   fractions      fractionTape, fractionPairs, mixedBars, decimalGrid
 *   geometry       angle, oneDegree, lineFigs, figures, mirror, plan
 *   measures       unitTable
 *   reading        mainIdea, textFlow, wordTrain
 *   California     caMap
 */
(function () {
  const { register } = window.MR.Viz;
  const K = window.MR.Solid, { wrap, unknown, lineW } = window.MR.VizKit;
  const { INK, SOFT, COL, SERIES, n } = K, U = window.MR.Engines.Util;
  const narrow = () => lineW() < 500;
  const RED = "#b3204a", PINK = "#ffd5de", LIT = "#fff0b3";
  const textW = (s, size) => String(s).length * size * .58;

  // ---- Stacked fractions in a drawing --------------------------------------
  // "1 3/8", "5/8", "?/8" or any other text, centred on (x, y).
  const FR = /^(?:(\d+) )?(\d+|\?)\/(\d+|\?)$/;
  function frac(x, y, str, { s = 20, c = INK } = {}) {
    const m = FR.exec(String(str));
    if (!m) return K.text(x, y + s * .35, str, { s, c });
    const w = Math.max(textW(m[2], s), textW(m[3], s)) + 6, lead = m[1] ? textW(m[1], s * 1.15) + 5 : 0, fx = x + lead / 2;
    return (m[1] ? K.text(fx - w / 2 - 5, y + s * .4, m[1], { s: s * 1.15, c, a: "end" }) : "")
      + K.text(fx, y - s * .24, m[2], { s, c }) + K.text(fx, y + s * .98, m[3], { s, c })
      + `<line x1="${n(fx - w / 2)}" y1="${n(y)}" x2="${n(fx + w / 2)}" y2="${n(y)}" stroke="${c}" stroke-width="${n(Math.max(2, s * .12))}" stroke-linecap="round"/>`;
  }
  const isFrac = (t) => FR.test(String(t));
  function fracW(str, s) {
    const m = FR.exec(String(str));
    return m ? Math.max(textW(m[2], s), textW(m[3], s)) + 6 + (m[1] ? textW(m[1], s * 1.15) + 5 : 0) : textW(str, s);
  }
  // The same on a pill, so it can be read on any background.
  function fracChip(x, y, str, { s = 20, c = "#ffffff", ink = INK } = {}) {
    if (!isFrac(str)) return K.chip(x, y, str, { s, c, ink });
    const w = fracW(str, s) + 18, h = s * 2.1 + 10;
    return `<rect x="${n(x - w / 2)}" y="${n(y - h / 2 + 2.5)}" width="${n(w)}" height="${n(h)}" rx="12" fill="${K.dark(c, .24)}"/>
      <rect x="${n(x - w / 2)}" y="${n(y - h / 2)}" width="${n(w)}" height="${n(h)}" rx="12" fill="${c}"/>${frac(x, y, str, { s, c: ink })}`;
  }
  const chipH = (str, s) => isFrac(str) ? s * 2.1 + 10 : s + 12;
  const askChip = (x, y, s = 22) => K.chip(x, y, "?", { s, c: PINK, ink: RED, min: 44 });
  const labelChip = (x, y, t, o = {}) => String(t) === "?" ? askChip(x, y, o.s) : fracChip(x, y, t, o);
  // The rail of every number line (see teachViz.js).
  const rail = (x1, x2, y) => K.shadow((x1 + x2) / 2, y + 20, (x2 - x1) / 2 + 20, 8) + K.tile({ x: x1 - 18, y: y - 8, w: x2 - x1 + 36, h: 16, c: COL.slate, t: 5, r: 8 });
  const arrowHead = (x, y, deg, c = INK, s = 1) => `<path d="M-13 -9L4 0L-13 9Z" transform="translate(${n(x)} ${n(y)}) rotate(${n(deg)}) scale(${s})" fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;

  // ==========================================================================
  // Place value to 1,000,000
  // ==========================================================================
  // ---- placeChart: digits in their places, grouped the way they are read ----
  //   { numbers: [345210, "4?2,000"], mark: 10000, times: true }
  //   mark:  the place to look at, lit up (10000 = ten thousands)
  //   times: arrows from each number to the next, "× 10", one place to the left
  //   places: at least so many columns; { numbers: [""], places: 6 } is an empty chart
  register("placeChart", function ({ numbers = [], mark = null, times = false, places = 4, label = null }) {
    const rows = numbers.map((v) => String(v).replace(/,/g, "")), k = Math.max(places, ...rows.map((r) => r.length));
    const W = narrow() ? 420 : 620, cw = Math.min(88, (W - 16) / k), x0 = (W - cw * k) / 2, top = 84, rowH = times ? 98 : 74, H = top + rows.length * rowH;
    const X = (i) => x0 + i * cw + cw / 2, place = (i) => k - 1 - i, out = [];   // place: 0 = ones
    const PERIOD = [["ones", COL.mint], ["thousands", COL.blue], ["millions", COL.lilac]];
    for (let g = Math.floor((k - 1) / 3); g >= 0; g--) {
      const from = Math.max(0, k - 3 * (g + 1)), to = k - 3 * g, w = (to - from) * cw - 6;
      out.push(`<rect x="${n(x0 + from * cw + 3)}" y="2" width="${n(w)}" height="${n(H - 8)}" rx="16" fill="${K.light(PERIOD[g][1], .62)}"/>`,
        `<rect x="${n(x0 + from * cw + 3)}" y="2" width="${n(w)}" height="36" rx="14" fill="${PERIOD[g][1]}"/>`,
        K.text(x0 + (from + to) / 2 * cw, 27, w < 90 && g ? (g === 1 ? "thous." : "mill.") : PERIOD[g][0], { s: 19 }));
    }
    const lit = mark ? k - 1 - Math.round(Math.log10(mark)) : -1;
    if (lit >= 0) out.push(`<rect x="${n(x0 + lit * cw + 5)}" y="42" width="${n(cw - 10)}" height="${n(H - 50)}" rx="14" fill="${LIT}" stroke="#d9a400" stroke-width="3.5"/>`);
    for (let i = 0; i < k; i++) out.push(K.text(X(i), 66, [1, 10, 100][place(i) % 3], { s: 19, c: SOFT }));
    rows.forEach((r, q) => {
      const y = top + q * rowH;
      [...r.padStart(k, " ")].forEach((dg, i) => {
        if (dg === " ") { if (!r) out.push(K.well({ x: X(i) - 28, y, w: 56, h: 54, r: 12, c: "#fff" })); return; }
        const w = Math.min(cw - 10, 62), ask = dg === "?";
        out.push(ask ? K.well({ x: X(i) - w / 2, y, w, h: 56, r: 12, c: "#ffe3ea", dash: COL.coral }) + unknown(X(i), y + 28, 34)
          : K.tile({ x: X(i) - w / 2, y, w, h: 54, c: "#ffffff", t: 6, r: 12, cls: "tv-pop", delay: 160 + (q * k + i) * 70, extra: K.text(X(i), y + 40, dg, { s: 36 }) }));
        if (place(i) > 0 && place(i) % 3 === 0) out.push(K.text(x0 + (i + 1) * cw, y + 54, ",", { s: 44, c: INK, halo: true }));
      });
      if (times && q) {
        const fx = X(k - rows[q - 1].length), tx = X(k - r.length), y1 = y - rowH + 64, y2 = y - 6;
        out.push(`<path d="M${n(fx)} ${y1}L${n(tx + 12)} ${y2 - 4}" stroke="${COL.coral}" stroke-width="5" stroke-linecap="round" fill="none"/>`,
          arrowHead(tx + 10, y2 - 3, Math.atan2(y2 - y1, tx - fx) * 180 / Math.PI, COL.coral, .8), K.chip((fx + tx) / 2 + 52, (y1 + y2) / 2 - 2, "× 10", { s: 18, c: COL.sun }));
      }
    });
    return wrap("teach-placechart", K.svg(W, H + 4, out.join(""), `Place value chart: ${numbers.map((v) => /\?/.test(v) ? `${v}` : U.comma(String(v).replace(/,/g, ""))).join(" and ")}`), label);
  });

  // ---- columnSum: + or − written in columns -------------------------------
  //   { top: 4582, bottom: 1739, op: "+", result: "?", carry: [1, 1, "", 1], lit: 0 }
  //   carry: small numbers above the columns, left to right, right-aligned
  //   cross: digits of the top number that have been traded: { 2: 7, 3: 14 } (0 = left)
  //   result: number, "?" (all open) or a text with "?" for the open digits: "??21"
  //   lit:   the place that is being worked on (0 = ones)
  register("columnSum", function ({ top, bottom, op = "+", result = "?", carry = null, cross = null, lit = null, label = null }) {
    const a = String(top), b = String(bottom), res = String(result), k = Math.max(a.length, b.length, res === "?" ? 0 : res.length);
    const cw = Math.min(62, 330 / k), x0 = 58, W = x0 + k * cw + 24, X = (i) => x0 + i * cw + cw / 2, out = [], Y = [68, 126, 206], s = 40;
    const right = (str, i) => str[i - (k - str.length)] || "";
    if (lit != null) out.push(`<rect x="${n(x0 + (k - 1 - lit) * cw + 1)}" y="4" width="${n(cw - 2)}" height="224" rx="12" fill="${LIT}" stroke="#d9a400" stroke-width="3"/>`);
    for (let i = 0; i < k; i++) {
      const old = right(a, i), now = cross && cross[i - (k - a.length)];
      if (now != null) out.push(K.text(X(i), Y[0], old, { s, c: "#a79bc4" }), `<line x1="${n(X(i) - 14)}" y1="${Y[0] - 4}" x2="${n(X(i) + 14)}" y2="${Y[0] - 26}" stroke="${COL.coral}" stroke-width="4" stroke-linecap="round"/>`, K.text(X(i), 27, now, { s: 24, c: "#c22a51" }));
      else out.push(K.text(X(i), Y[0], old, { s }));
      out.push(K.text(X(i), Y[1], right(b, i), { s }));
      const c = carry && carry[i - (k - carry.length)];
      if (c) out.push(K.text(X(i), 27, c, { s: 24, c: "#c22a51" }));
      const r = res === "?" ? "" : right(res, i);
      if (r === "?") out.push(K.well({ x: X(i) - cw / 2 + 5, y: Y[2] - 38, w: cw - 10, h: 48, r: 10, c: "#ffe3ea", dash: COL.coral }) + unknown(X(i), Y[2] - 14, 28));
      else if (r) out.push(K.text(X(i), Y[2], r, { s, c: "#0b5c3f" }));
      if (k - 1 - i > 0 && (k - 1 - i) % 3 === 0) [[a, 0], [b, 1], [res === "?" ? "" : res, 2]].forEach(([str, q]) => { if (str.length > k - 1 - i) out.push(K.text(x0 + (i + 1) * cw, Y[q] + 3, ",", { s: 32, c: SOFT })); });
    }
    out.push(K.text(30, Y[1], op === "-" ? "−" : op, { s: 40, c: "#7c5ce0" }), `<rect x="14" y="146" width="${n(W - 28)}" height="6" rx="3" fill="${INK}"/>`);
    if (res === "?") out.push(K.well({ x: x0, y: 164, w: k * cw, h: 54, r: 14, c: "#ffe3ea", dash: COL.coral }) + unknown(x0 + k * cw / 2, 191, 34));
    return wrap("teach-columnsum", K.svg(W, 234, `<rect x="2" y="2" width="${n(W - 4)}" height="230" rx="20" fill="#fff" stroke="#e6defa" stroke-width="3"/>${out.join("")}`,
      `${U.comma(a)} ${op} ${U.comma(b)} in columns${res.includes("?") ? "" : `, result ${U.comma(res)}`}`, { max: W * 1.15 }), label);
  });

  // ==========================================================================
  // Times as many, multiplying and dividing
  // ==========================================================================
  // ---- timesBars: one bar, and the same bar laid down `times` times --------
  //   { small: { name: "Fox", value: 6 }, times: 4, big: { name: "Bear", value: "?" } }
  //   solid: the long bar in one piece, when the question is how many times it is
  //   first: only the short bar yet, for the step that says what is known
  register("timesBars", function ({ small = {}, times = 2, big = {}, solid = false, first = false, label = null }) {
    const W = lineW() - 40, H = 50, x0 = Math.max(92, ...[small, big].map((r) => textW(r.name || "", 20) + 26)), u = (W - x0 - 14) / times, out = [];
    const show = (v) => typeof v === "number" ? U.comma(v) : String(v);
    const unit = (x, y, c, v, d) => (String(v) === "?" ? K.well({ x: x + 1.5, y: y + 2, w: u - 3, h: H - 4, c: "#ffe3ea", dash: COL.coral }) + unknown(x + u / 2, y + H / 2, 28)
      : K.block({ x: x + 1.5, y: y + 2, w: u - 3, h: H - 4, c, d: 7, r: 7, cls: "fb-shade", delay: d, extra: textW(show(v), 20) < u - 8 ? K.text(x + u / 2, y + H / 2 + 7, show(v), { s: 20 }) : "" }));
    out.push(K.text(x0 - 12, 14 + H / 2 + 7, small.name || "", { a: "end", s: 20 }), unit(x0, 14, COL.berry, small.value, 200));
    if (first) return wrap("teach-timesbars", K.svg(W, 14 + H + 26, out.join(""), `${small.name}: ${small.value}`), label);
    const y2 = 14 + H + 26;
    out.push(K.text(x0 - 12, y2 + H / 2 + 7, big.name || "", { a: "end", s: 20 }));
    if (solid) out.push(K.block({ x: x0 + 1.5, y: y2 + 2, w: times * u - 3, h: H - 4, c: COL.blue, d: 7, r: 7, cls: "fb-shade", delay: 460 }));
    else for (let i = 0; i < times; i++) out.push(unit(x0 + i * u, y2, COL.blue, small.value, 460 + i * 160));
    const by = y2 + H + 24, end = x0 + times * u;
    out.push(`<path d="M${n(x0)} ${by - 9}v9H${n(end)}v-9" fill="none" stroke="${SOFT}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
      String(big.value) === "?" ? askChip((x0 + end) / 2, by + 4) : K.chip((x0 + end) / 2, by + 4, show(big.value), { s: 20, c: COL.sun, min: 48 }));
    return wrap("teach-timesbars", K.svg(W, by + 28, out.join(""), `${small.name}: ${small.value}. ${big.name}: ${solid ? "" : `${times} times as many, `}${big.value}`), label);
  });

  // ---- amounts: the numbers of a story, each with what it counts ----------
  //   { cards: [["🚐", 3, "vans"], ["🧒", 12, "children in each van"]], ask: "children stay" }
  //   For questions where the child has to find the plan: no signs, no order of steps.
  register("amounts", function ({ cards = [], ask = null, label = null }) {
    const pic = (i) => (i ? `<span class="g4-am-pic" aria-hidden="true">${/^[a-z-]+$/.test(i) ? window.MR.Viz.picture(i) : window.MR.Art.glyph(i)}</span>` : "");   // "bad-apple": a drawing of the app
    return wrap("teach-amounts", `<div class="g4-amounts">${cards.map(([i, v, t]) => `<div class="g4-am">${pic(i)}<b>${typeof v === "number" ? U.comma(v) : v}</b><span>${t}</span></div>`).join("")}${ask ? `<div class="g4-am is-ask"><b>?</b><span>${ask}</span></div>` : ""}</div>`, label);
  });

  // ---- areaModel: a rectangle split into easy boxes ------------------------
  //   { rows: [20, 4], cols: [30, 6] }                      24 × 36
  //   { rows: [6], cols: [100, "?"], cells: [[600, 120]] }  720 ÷ 6
  //   cells: numbers, "?" for the one that is asked, "" for an empty box
  register("areaModel", function ({ rows = [], cols = [], cells = null, lit = null, label = null }) {
    const W = narrow() ? 400 : 560, x0 = 76, y0 = 52, room = W - x0 - 14, cs = cols.length, rs = rows.length, num = (v, all) => Number(v) || Math.min(...all.map(Number).filter(Boolean), 10);
    // Bigger numbers get bigger boxes, but every box keeps room for its number.
    const share = (list, total, least) => { const q = list.map((v) => Math.sqrt(num(v, list))), sum = q.reduce((a, b) => a + b, 0); const w = q.map((v) => Math.max(least, total * v / sum)), over = w.reduce((a, b) => a + b, 0); return w.map((v) => v * total / over); };
    const cw = share(cols, room, room / cs * (cs > 2 ? .86 : .6)), rh = share(rows, rs === 1 ? 92 : 172, 70), out = [K.tray({ x: x0, y: y0, w: room, h: rh.reduce((a, b) => a + b, 0) })];
    const fmt = (v) => typeof v === "number" ? U.comma(v) : String(v), tone = [[COL.blue, COL.mint, COL.lilac, COL.peach], [COL.sun, COL.coral, COL.berry, COL.blue]];
    let y = y0;
    rows.forEach((r, q) => {
      let x = x0;
      cols.forEach((c, i) => {
        const v = cells ? cells[q][i] : num(r, rows) * num(c, cols), w = cw[i], h = rh[q], t = fmt(v), s = [30, 26, 22, 19].find((z) => textW(t, z) < w - 12) || 17, on = lit && lit[0] === q && lit[1] === i;
        out.push(t === "?" ? K.well({ x: x + 2, y: y + 2, w: w - 4, h: h - 4, c: "#ffe3ea", dash: COL.coral }) + unknown(x + w / 2, y + h / 2, 36)
          : t === "" ? K.well({ x: x + 2, y: y + 2, w: w - 4, h: h - 4, c: "#f3edff" })
          : K.tile({ x: x + 2, y: y + 2, w: w - 4, h: h - 9, c: K.light(tone[q % 2][i % 4], on ? 0 : .35), t: 5, r: 7, cls: "fb-shade", delay: 200 + (q * cs + i) * 220, extra: K.text(x + w / 2, y + h / 2 + s * .28, t, { s }) }));
        if (!q) out.push(String(c) === "?" ? askChip(x + w / 2, 26) : K.chip(x + w / 2, 26, fmt(c), { s: 22, c: "#fff" }));
        x += w;
      });
      out.push(String(r) === "?" ? askChip(38, y + rh[q] / 2) : K.chip(38, y + rh[q] / 2, fmt(r), { s: 22, c: "#fff" }));
      y += rh[q];
    });
    return wrap("teach-areamodel", K.svg(W, y + 24, out.join(""), `Box model: ${rows.join(" and ")} down the side, ${cols.join(" and ")} across the top`), label);
  });

  // ---- leftOver: fair trays, and what does not fill one more ---------------
  //   { total: 14, per: 4 }   → 3 full trays and 2 left over
  register("leftOver", function ({ total = 14, per = 4, label = null }) {
    const full = Math.floor(total / per), rest = total % per, trays = full + (rest ? 1 : 0), wide = { 1: 1, 2: 2, 4: 2, 7: 4, 8: 4, 10: 5 }[per] || (per > 9 ? 4 : 3), tall = Math.ceil(per / wide);
    const tw = wide * 30 + 26, th = tall * 30 + 26, gap = 20, perRow = Math.max(1, Math.min(trays, Math.floor(((narrow() ? 400 : 620) + gap) / (tw + gap)))), lines = Math.ceil(trays / perRow), out = [];
    for (let t = 0; t < trays; t++) {
      const x = 12 + (t % perRow) * (tw + gap), y = 14 + Math.floor(t / perRow) * (th + 46), last = t === full, k = last ? rest : per;
      out.push(last ? K.well({ x, y, w: tw, h: th, r: 14, c: "#ffe3ea", dash: COL.coral }) : K.tray({ x, y, w: tw, h: th }));
      for (let i = 0; i < k; i++) out.push(K.ball({ cx: x + 28 + (i % wide) * 30, cy: y + 26 + Math.floor(i / wide) * 30, r: 11, c: last ? COL.coral : COL.sun, cls: "tv-pop", delay: 160 + (t * per + i) * 40 }));
      out.push(K.text(x + tw / 2, y + th + 30, last ? "left over" : t + 1, { s: 18, c: last ? RED : SOFT }));
    }
    const W = 24 + perRow * (tw + gap) - gap;
    return wrap("teach-leftover", K.svg(W, 14 + lines * (th + 46), out.join(""), `${total} things in trays of ${per}: ${full} full trays, ${rest} left over`, { max: W * 1.15 }), label);
  });

  // ---- multipleStrip: the "count by" row of a number ----------------------
  //   { of: 6, upto: 10, target: 45, count: true }
  //   target: a flag at its true place: on a tile, or between two of them
  //   count:  1st, 2nd … under the tiles, so the strip can be used to divide
  //   more:   "…" after the last tile: the row goes on
  //   also:   a second row on top that counts by this number, as far as the first one
  //           (no target, count or "?" in the two rows)
  register("multipleStrip", function ({ of = 6, upto = 10, from = 1, target = null, count = false, more = false, lit = [], also = 0, label = null }) {
    if (also) return wrap("teach-strip is-two", [also, of].map((o) => window.MR.Viz.render({ type: "multipleStrip", params: { of: o, upto: Math.floor(of * upto / o), lit } }).innerHTML).join(""), label);
    const list = Array.from({ length: upto - from + 1 }, (_, i) => (from + i) * of), perRow = narrow() ? Math.min(6, list.length) : list.length, cw = Math.min(62, (lineW() - 24) / perRow), rowH = 60 + (count ? 26 : 0) + (target != null ? 44 : 0), out = [];
    list.forEach((v, i) => {
      const x = 10 + (i % perRow) * cw, y = (target != null ? 46 : 6) + Math.floor(i / perRow) * rowH, on = lit.includes(v) || v === target;
      out.push(K.tile({ x: x + 3, y, w: cw - 6, h: 46, c: on ? COL.sun : "#ffffff", t: 6, r: 11, cls: "tv-pop", delay: 160 + i * 70, extra: K.text(x + cw / 2, y + 32, v, { s: v > 99 ? 21 : 25 }) }));
      if (count) out.push(K.text(x + cw / 2, y + 72, `${from + i} ×`, { s: 16, c: SOFT }));
      if (target != null && target >= v && target < v + of) {
        // Between two tiles, or on one: exactly where the number belongs.
        const tx = target === v ? x + cw / 2 : x + cw + ((i + 1) % perRow ? 0 : -4);
        out.push(K.chip(Math.max(24, tx), y - 28, target, { s: 20, c: COL.coral }), `<path d="M${n(tx)} ${y - 12}V${y + (target === v ? -2 : 46)}" stroke="${COL.coral}" stroke-width="5" stroke-linecap="round"/>`);
      }
    });
    if (more) out.push(K.text(26 + perRow * cw, 38, "…", { s: 30, c: SOFT }));
    return wrap("teach-strip", K.svg((more ? 48 : 20) + perRow * cw, (target != null ? 46 : 6) + Math.ceil(list.length / perRow) * rowH - (target != null ? 40 : 0), out.join(""), `Count by ${of}: ${list.join(", ")}${target != null ? `. ${target} is marked` : ""}`, { max: 24 + perRow * 66 }), label);
  });

  // ---- factorRects: every rectangle that can be built with n tiles --------
  //   { pairs: [[1, 12], [2, 6], [3, 4]], names: true }     names: also a list of words
  register("factorRects", function ({ pairs = [], names = true, label = null }) {
    const long = Math.max(...pairs.map((p) => p[1])), u = Math.min(26, Math.max(9, (narrow() ? 330 : 460) / long));
    const one = ([r, c], q) => {
      const out = [];
      for (let i = 0; i < r * c; i++) out.push(`<rect x="${n(4 + (i % c) * u)}" y="${n(4 + Math.floor(i / c) * u)}" width="${n(u - 1.6)}" height="${n(u - 1.6)}" rx="${n(u * .16)}" fill="${K.paint("face", SERIES[q % SERIES.length])}" stroke="${K.dark(SERIES[q % SERIES.length], .3)}" stroke-width="1.2"/>`);
      return `<div class="g4-rect">${K.svg(c * u + 8, r * u + 8, out.join(""), `${r} rows of ${c}`).replace("<svg ", `<svg style="width:${n(c * u + 8)}px" `)}${names && (names[q] !== "") ? `<b>${names === true ? `${r} × ${c}` : names[q]}</b>` : ""}</div>`;
    };
    return wrap("teach-factorrects", `<div class="g4-rects">${pairs.map(one).join("")}</div>`, label);
  });

  // ---- factorRainbow: factors in a row, partners joined by an arc ---------
  //   { factors: [1, 2, 3, 4, 6, 12], ask: [6] }
  register("factorRainbow", function ({ factors = [], ask = [], label = null }) {
    const k = factors.length, cw = Math.min(82, (lineW() - 30) / k), W = k * cw + 24, X = (i) => 12 + i * cw + cw / 2, top = 20 + Math.floor(k / 2) * 26, out = [];
    for (let i = 0; i < k / 2; i++) {
      const a = X(i), b = X(k - 1 - i), h = (Math.floor(k / 2) - i) * 26, c = SERIES[i % SERIES.length];
      if (a === b) { out.push(`<path d="M${n(a - 12)} ${top + 4}C${n(a - 26)} ${top - 34} ${n(a + 26)} ${top - 34} ${n(a + 12)} ${top + 4}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`); continue; }
      out.push(`<path d="M${n(a)} ${top + 4}C${n(a)} ${n(top - h * 1.34)} ${n(b)} ${n(top - h * 1.34)} ${n(b)} ${top + 4}" fill="none" stroke="${K.dark(c, .25)}" stroke-width="9" stroke-linecap="round"/>
        <path d="M${n(a)} ${top + 4}C${n(a)} ${n(top - h * 1.34)} ${n(b)} ${n(top - h * 1.34)} ${n(b)} ${top + 4}" fill="none" stroke="${c}" stroke-width="6.5" stroke-linecap="round"/>`);
    }
    factors.forEach((f, i) => out.push(ask.includes(f) ? K.well({ x: X(i) - 27, y: top + 4, w: 54, h: 50, r: 12, c: "#ffe3ea", dash: COL.coral }) + unknown(X(i), top + 29, 30)
      : K.tile({ x: X(i) - 27, y: top + 4, w: 54, h: 50, c: "#fff", t: 6, r: 12, cls: "tv-pop", delay: 200 + i * 90, extra: K.text(X(i), top + 39, f, { s: 28 }) })));
    return wrap("teach-rainbow", K.svg(W, top + 66, out.join(""), `Factor pairs: ${factors.filter((f) => !ask.includes(f)).join(", ")}${ask.length ? " and one that is missing" : ""}`, { max: W * 1.1 }), label);
  });

  // ==========================================================================
  // One number line for whole numbers, fractions and decimals
  // ==========================================================================
  //   { min: 0, max: 2, step: .25, scale: { frac: true }, big: 1,
  //     points: [{ at: .75, text: "?" }], hops: [{ from: 0, to: .5, text: "2/4" }], print: [0, .5, 1], lit: [.3, .4] }
  //   print: only these numbers get a label. big: longer ticks at every multiple.
  //   Default: every tick whose label has room.
  register("trailLine", function ({ min = 0, max = 1, step = .1, scale = {}, big = null, points = [], hops = [], print = null, lit = null, unit = "", label = null }) {
    const W = lineW(), pad = 44, len = W - pad * 2, X = (v) => pad + (v - min) / (max - min) * len, ticks = U.steps(min, max, step), px = len / (ticks.length - 1);
    const show = (v) => U.onScale(scale, v), s = narrow() ? 21 : 20, rows = {};
    // Two pins that would touch: the second goes one row up.
    const pins = points.slice().sort((a, b) => a.at - b.at); let lastX = -99, lift = 0;
    pins.forEach((p) => { const w = fracW(p.text != null ? p.text : show(p.at), 22) + 26; lift = X(p.at) - lastX < w ? (lift + 1) % 3 : 0; rows[p.at] = lift; lastX = X(p.at); });
    const under = hops.length > 0, pinH = pins.length && !under ? Math.max(...pins.map((p) => 30 + chipH(p.text != null ? p.text : show(p.at), 22) + rows[p.at] * 40)) : 0;
    const arc = hops.length ? Math.min(62, 20 + (X(Math.max(...hops.map((h) => Math.abs(h.to - h.from))) + min) - pad) * .34) : 0, hopTop = hops.length ? arc + (hops.some((h) => isFrac(h.text)) ? 56 : 32) : 0;
    const y = 16 + Math.max(pinH, hopTop), out = [], isBig = (v) => big && Math.abs(v / big - Math.round(v / big)) < 1e-6;
    if (lit) out.push(`<rect x="${n(X(lit[0]))}" y="${y - 26}" width="${n(X(lit[1]) - X(lit[0]))}" height="52" rx="10" fill="${LIT}" stroke="#d9a400" stroke-width="3"/>`);
    out.push(rail(pad, pad + len, y));
    // Labels that do not all fit thin out evenly: every 2nd, every 5th …, never a gap here and there.
    const widest = Math.max(...ticks.map((v) => fracW(show(v), s))) + 9, every = print ? 1 : [1, 2, 4, 5, 10, 20, 25, 50, 100].find((k) => px * k >= widest) || ticks.length;
    let low = 0;
    ticks.forEach((v, i) => {
      const x = X(v), t = show(v), major = big ? isBig(v) : /^\d+$/.test(t) || !!scale.comma;
      out.push(`<line x1="${n(x)}" y1="${y - (major ? 13 : 8)}" x2="${n(x)}" y2="${y + (major ? 13 : 8)}" stroke="${major ? INK : SOFT}" stroke-width="${major ? 4.5 : px < 9 ? 1.6 : 3}" stroke-linecap="round"/>`);
      const wanted = print ? print.some((q) => Math.abs(q - v) < 1e-6) : i % every === 0;
      // The number under a pin with "?" would be the answer.
      if (!wanted || pins.some((p) => (p.text === "?" || under) && Math.abs(p.at - v) < 1e-6)) return;
      out.push(frac(x, y + (isFrac(t) ? 44 : 38), t, { s, c: major ? INK : SOFT })); low = Math.max(low, isFrac(t) ? 30 : 6);
    });
    hops.forEach((h, i) => {
      const a = X(h.from), b = X(h.to), m = (a + b) / 2, dir = b >= a ? 1 : -1;
      out.push(`<g class="nl-hop" style="animation-delay:${200 + i * 300}ms">${K.tube(`M${n(a)} ${y - 10}Q${n(m)} ${n(y - 10 - arc * 2)} ${n(b - dir)} ${y - 19}`, h.c || COL.coral, 5)}
        <polygon points="${n(b - 8)},${y - 21} ${n(b + 8)},${y - 21} ${n(b)},${y - 8}" fill="${K.dark(h.c || COL.coral, .22)}"/>${h.text ? frac(m, y - arc - (isFrac(h.text) ? 34 : 24), h.text, { s: 18, c: "#c22a51" }) : ""}</g>`);
    });
    pins.forEach((p, i) => {
      const x = X(p.at), t = p.text != null ? p.text : show(p.at), ch = chipH(t, 22), cy = under ? y + 28 + ch / 2 : y - 30 - ch / 2 - rows[p.at] * 40, w = fracW(t, 22) / 2 + 12, c = p.c || COL.sun;
      if (under) low = Math.max(low, ch - 18);
      out.push(`<path d="M${n(x)} ${n(under ? cy - ch / 2 : cy + ch / 2)}V${under ? y + 12 : y - 12}" stroke="${t === "?" ? COL.coral : K.dark(c, .3)}" stroke-width="4" stroke-linecap="round"/>`, `<circle cx="${n(x)}" cy="${y}" r="8" fill="${t === "?" ? COL.coral : c}" stroke="${INK}" stroke-width="2.5"/>`,
        labelChip(Math.max(w, Math.min(W - w, x)), cy, t, { s: 22, c }));
    });
    const H = y + 56 + low + (unit ? 26 : 0);
    if (unit) out.push(K.text(W / 2, H - 6, unit, { s: 19, c: SOFT }));
    return wrap("teach-trailline", K.svg(W, H, out.join(""), `Number line from ${show(min)} to ${show(max)}${pins.filter((p) => p.text !== "?").map((p) => `, a mark at ${p.text || show(p.at)}`).join("")}${pins.some((p) => p.text === "?") ? ", one mark without a number" : ""}`), label);
  });

  // ==========================================================================
  // Fractions
  // ==========================================================================
  // ---- fractionTape: wholes cut into equal pieces, filled part by part ----
  //   { denom: 8, parts: [3, 2] }                   3/8 and 2/8 in one whole
  //   { denom: 4, parts: [11], take: 6, wholes: 3 } 11/4, six pieces taken away
  //   units: true  writes "1/8" on every piece that has room; units: "?" when that name is the question
  register("fractionTape", function ({ denom = 4, parts = [], take = 0, wholes = null, units = false, label = null }) {
    const total = parts.reduce((a, b) => a + b, 0), rows = Math.max(1, wholes || Math.ceil(total / denom)), w = Math.min(560, lineW() - 40), x0 = 14, H = rows > 2 ? 46 : 58, gap = 20, pw = w / denom, out = [];
    let i = 0;
    const colorOf = []; parts.forEach((p, q) => { for (let j = 0; j < p; j++) colorOf.push(SERIES[[4, 2, 3, 5, 1][q % 5]]); });
    for (let r = 0; r < rows; r++) {
      const y = 10 + r * (H + gap);
      out.push(K.tray({ x: x0, y, w, h: H }));
      for (let k = 0; k < denom; k++, i++) {
        const x = x0 + k * pw, gone = i >= total - take && i < total, name = units && pw > 34 && i < total;
        out.push(i < total && !gone ? K.block({ x: x + 1.5, y: y + 3, w: pw - 3, h: H - 6, c: colorOf[i], d: 6, r: 6, cls: "fb-shade", delay: 160 + i * 70, extra: name ? (units === "?" ? unknown(x + pw / 2, y + H / 2, 26) : frac(x + pw / 2, y + H / 2, `1/${denom}`, { s: H > 50 ? 17 : 15 })) : "" })
          : K.well({ x: x + 1.5, y: y + 2, w: pw - 3, h: H - 4, r: 6, ...(gone ? { c: "#ffe3ea", dash: COL.coral } : {}) }));
        if (gone) out.push(K.tube(`M${n(x + pw / 2 - 7)} ${y + H / 2 - 7}l14 14m0 -14l-14 14`, COL.coral, 4));
      }
      if (rows > 1) out.push(K.text(x0 + w + 20, y + H / 2 + 7, r + 1, { s: 19, c: SOFT }));
    }
    return wrap("teach-fraction", K.svg(w + (rows > 1 ? 42 : 28), 10 + rows * (H + gap) + 2, out.join(""), `${rows} whole${rows > 1 ? "s" : ""}, each cut into ${denom} equal parts. Shaded: ${parts.join(" and ")} parts${take ? `, ${take} of them taken away` : ""}`), label);
  });

  // ---- fractionPairs: same-size wholes under each other --------------------
  //   { bars: ["2/3", "8/12"], names: ["2/3", "?"], half: true, guide: true }
  //   "0/12" is an empty bar cut into 12: only for the fraction that is asked (name "?/12"). sizes: [.5, 1] = wholes that are NOT the same size
  register("fractionPairs", function ({ bars = [], names = null, half = false, guide = true, sizes = null, label = null }) {
    const W = lineW() - 20, x0 = 84, full = W - x0 - 22, H = 56, top = half ? 46 : 14, out = [], end = [];
    const yEnd = top + bars.length * (H + 26) - 26;
    bars.forEach((f, q) => {
      const [k, d] = f.split("/").map(Number), y = top + q * (H + 26), t = names ? names[q] : f, c = SERIES[[1, 4, 2][q % 3]], w = full * (sizes ? sizes[q] : 1);
      out.push(t === "?" || t === "?/?" ? askChip(40, y + H / 2) : frac(40, y + H / 2, t, { s: isFrac(t) || textW(t, 25) < 74 ? 25 : 19 }), K.fractionTray(x0, y, w, H, k, d, c, 200 + q * 500));
      if (k) end.push([x0 + w * k / d, c]); // an empty bar is the one that is asked: its cuts must be seen
      else for (let i = 1; i < d; i++) out.push(`<line x1="${n(x0 + w * i / d)}" y1="${y + 1}" x2="${n(x0 + w * i / d)}" y2="${y + H - 1}" stroke="${SOFT}" stroke-width="5"/>`);
    });
    if (half) out.push(`<line x1="${x0 + full / 2}" y1="${top - 10}" x2="${x0 + full / 2}" y2="${yEnd + 14}" stroke="#fff" stroke-width="10" stroke-linecap="round"/><line x1="${x0 + full / 2}" y1="${top - 10}" x2="${x0 + full / 2}" y2="${yEnd + 14}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`, K.chip(x0 + full / 2, 18, "half", { s: 19, c: COL.sun }));
    else if (guide) end.forEach(([x, c]) => out.push(`<line x1="${n(x)}" y1="${top - 8}" x2="${n(x)}" y2="${yEnd + 14}" stroke="${K.dark(c, .4)}" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round"/>`));
    return wrap("teach-fraction teach-fraction-pair", K.svg(W, yEnd + 24, out.join(""), `${sizes ? "Two whole bars, one longer than the other" : "Bars cut into equal pieces"}: ${(names || bars).join(" and ")}${half ? ", with a line at one half" : ""}`), label);
  });

  // ---- mixedBars: mixed numbers, wholes in one piece and the rest cut ------
  //   { denom: 5, rows: [{ whole: 2, parts: 1, name: "2 1/5" }, { whole: 1, parts: 3, name: "1 3/5" }] }
  //   cut:  so many of the wholes (from the right) are cut into pieces: 3 1/4 → 2 5/4
  //   gone: [wholes, pieces] taken away, crossed out
  register("mixedBars", function ({ denom = 4, rows = [], label = null }) {
    const W = lineW() - 20, x0 = 86, most = Math.max(...rows.map((r) => r.whole + (r.parts ? Math.ceil(r.parts / denom) : 0))), gap = 12, w = Math.min(150, (W - x0 - 16 - gap * (most - 1)) / most), H = 54, out = [];
    let d = 200;
    rows.forEach((r, q) => {
      const y = 12 + q * (H + 30), c = SERIES[[1, 4, 2][q % 3]], cut = r.cut || 0, [gw, gp] = r.gone || [0, 0], solid = r.whole - cut, pieces = cut * denom + (r.parts || 0);
      out.push(r.name === "?" ? askChip(42, y + H / 2) : frac(42, y + H / 2, r.name, { s: 24 }));
      const cross = (x, m) => K.tube(`M${n(x - m)} ${n(y + H / 2 - m)}l${2 * m} ${2 * m}m0 ${-2 * m}l${-2 * m} ${2 * m}`, COL.coral, 5);
      for (let i = 0; i < solid; i++) {
        const x = x0 + i * (w + gap), off = i >= solid - gw;
        out.push(off ? K.well({ x: x + 1.5, y: y + 2, w: w - 3, h: H - 4, r: 7, c: "#ffe3ea", dash: COL.coral }) + cross(x + w / 2, 11) : K.block({ x: x + 1.5, y: y + 3, w: w - 3, h: H - 6, c, d: 7, r: 7, cls: "fb-shade", delay: (d += 120), extra: K.text(x + w / 2, y + H / 2 + 8, 1, { s: 24 }) }));
      }
      for (let i = 0; i < pieces; i++) {
        const bar = Math.floor(i / denom), pw = w / denom, bx = x0 + (solid + bar) * (w + gap), x = bx + (i % denom) * pw, off = i >= pieces - gp;
        if (i % denom === 0) out.push(K.tray({ x: bx, y, w, h: H }), Array.from({ length: denom }, (_, k) => K.well({ x: bx + k * pw + 1, y: y + 2, w: pw - 2, h: H - 4, r: 5 })).join(""));
        out.push(off ? K.well({ x: x + 1, y: y + 2, w: pw - 2, h: H - 4, r: 5, c: "#ffe3ea", dash: COL.coral }) + cross(x + pw / 2, Math.max(2, Math.min(7, pw / 2 - 4))) : K.block({ x: x + 1, y: y + 3, w: pw - 2, h: H - 6, c: bar < cut ? K.light(c, .3) : c, d: 6, r: 5, cls: "fb-shade", delay: (d += 60) }));
      }
    });
    return wrap("teach-fraction teach-mixedbars", K.svg(W, 12 + rows.length * (H + 30) - 14, out.join(""), `Bars: ${rows.map((r) => (r.name === "?" ? "one without a number" : r.name)).join(" and ")}`), label);
  });

  // ---- decimalGrid: one whole as 10 columns or 100 small squares ----------
  //   { grids: [{ parts: [30, 4], name: "0.34" }, { tenths: 3, name: "0.3" }] }
  //   parts: hundredths, filled column by column, each part in its own colour
  register("decimalGrid", function ({ grids = [], label = null }) {
    const S = grids.length > 1 ? 196 : 236, one = (g) => {
      const out = [K.tray({ x: 10, y: 10, w: S, h: S })], u = S / 10;
      if (g.tenths != null) {
        for (let i = 0; i < 10; i++) out.push(i < g.tenths ? K.block({ x: 10 + i * u + 1, y: 12, w: u - 2, h: S - 4, c: COL.blue, d: 4, r: 4, cls: "fb-shade", delay: 160 + i * 80 }) : K.well({ x: 10 + i * u + 1, y: 12, w: u - 2, h: S - 4, r: 4 }));
      } else {
        const color = []; (g.parts || []).forEach((p, q) => { for (let i = 0; i < p; i++) color.push([COL.blue, COL.coral, COL.sun][q % 3]); });
        for (let i = 0; i < 100; i++) {
          const x = 10 + Math.floor(i / 10) * u, y = 10 + S - (i % 10 + 1) * u, c = color[i];
          out.push(`<rect x="${n(x + .8)}" y="${n(y + .8)}" width="${n(u - 1.6)}" height="${n(u - 1.6)}" rx="3" fill="${c ? K.paint("face", c) : "#ffffff"}" stroke="${c ? K.dark(c, .28) : "#d5caef"}" stroke-width="1.3"/>`);
        }
        for (let i = 1; i < 10; i++) out.push(`<path d="M${n(10 + i * u)} 11v${S - 2}" stroke="#8d7dbd" stroke-width="1.6"/>`);
      }
      return `<div class="g4-grid">${K.svg(S + 20, S + 26, out.join(""), g.tenths != null ? `${g.tenths} of 10 columns shaded` : `${(g.parts || []).reduce((a, b) => a + b, 0)} of 100 squares shaded`)}${g.name ? `<b class="${g.name === "?" ? "is-ask" : ""}">${g.name === "?" ? "<span>?</span>" : stack(g.name)}</b>` : ""}</div>`;
    };
    return wrap("teach-decimalgrid", `<div class="g4-grids">${grids.map(one).join("")}</div>`, label);
  });
  // A fraction in the HTML of a picture.
  const stack = (t) => String(t).replace(/(\d+)\/(\d+)/g, '<span class="fr"><b>$1</b><i>/</i><b>$2</b></span>');

  // ==========================================================================
  // Angles and lines
  // ==========================================================================
  const D = Math.PI / 180, at = (cx, cy, r, deg) => [cx + r * Math.cos(deg * D), cy - r * Math.sin(deg * D)];
  function sector(cx, cy, r, from, to, fill, o = "") {
    if (to - from >= 359.9) return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${o}/>`;
    const [ax, ay] = at(cx, cy, r, from), [bx, by] = at(cx, cy, r, to);
    return `<path d="M${cx} ${cy}L${n(ax)} ${n(ay)}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 0 ${n(bx)} ${n(by)}Z" fill="${fill}" ${o}/>`;
  }
  /** A protractor lying on (cx, cy): 0 on the right, counting up to 180 on the left. */
  function protractor(cx, cy, R, { both = false } = {}) {
    const out = [`<path d="M${cx - R} ${cy + 16}V${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}V${cy + 16}Z" fill="#dff3ff" fill-opacity=".82" stroke="#4a9cc6" stroke-width="3.5"/>`, `<path d="M${cx - R} ${cy}H${cx + R}" stroke="#4a9cc6" stroke-width="2.5"/>`];
    for (let a = 0; a <= 180; a += 5) {
      const len = a % 10 ? 10 : 17, [x1, y1] = at(cx, cy, R - 2, a), [x2, y2] = at(cx, cy, R - 2 - len, a);
      out.push(`<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="#1f5f82" stroke-width="${a % 10 ? 1.8 : 2.8}" stroke-linecap="round"/>`);
      if (a % 10) continue;
      // Three digits stand close: a little narrower, so that they can stay tall.
      const [ox, oy] = at(cx, cy, R - 31, a);
      out.push(`<g transform="translate(${n(ox)} ${n(oy)}) rotate(${90 - a}) scale(${a > 99 ? .86 : 1} 1)">${K.text(0, 5.8, a, { s: 16.5, c: INK })}</g>`);
      if (both) { const t = 180 - a, [x, y] = at(cx, cy, R - 51, a); out.push(`<g transform="translate(${n(x)} ${n(y)}) rotate(${90 - a}) scale(${t > 99 ? .8 : .96} 1)">${K.text(0, 5.6, t, { s: 16, c: "#8f2f58" })}</g>`); }
    }
    return out.join("");
  }
  // A ray: solid tube, dot at its start, arrow at its end.
  function ray(cx, cy, r, deg, c, head = true) {
    const [x, y] = at(cx, cy, r, deg);
    return K.tube(`M${cx} ${cy}L${n(x)} ${n(y)}`, c, 8) + (head ? arrowHead(x, y, -deg, K.dark(c, .32), 1.15) : "");
  }
  const cornerMark = (cx, cy, from, r = 26) => { const a = at(cx, cy, r, from), b = at(cx, cy, r * Math.SQRT2, from + 45), c = at(cx, cy, r, from + 90); return `<path d="M${cx} ${cy}L${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}L${n(c[0])} ${n(c[1])}Z" fill="${COL.sun}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`; };

  // ---- angle ---------------------------------------------------------------
  //   { deg: 60, from: 0, text: "60°" | "?", protractor: true, both: true }
  //   { parts: [{ deg: 35, text: "35°" }, { deg: 55, text: "?" }], whole: "90°" }
  //   { deg: 90, circle: true }     the part of a full turn
  //   square: true marks a right angle with the small square
  register("angle", function ({ deg = 60, from = 0, text = "", protractor: tool = false, both = false, circle = false, cuts = 0, parts = null, whole = null, square = false, label = null }) {
    const list = parts || [{ deg, text }], sum = list.reduce((a, p) => a + p.deg, 0), end = from + sum, R = tool ? (both ? 126 : 146) : circle ? 118 : parts ? 146 : 168, W = 420, cx = 210;
    const low = circle ? 1 : Math.max(0, -Math.min(0, ...[from, end].map((a) => Math.sin(a * D)))), cy = circle ? 142 : tool ? 214 : parts ? 206 : 186, H = circle ? 284 : tool ? 244 : cy + 24 + low * R, out = [];
    if (circle) out.push(K.ball({ cx, cy, r: 124, c: "#f3edff", ground: false }), `<circle cx="${cx}" cy="${cy}" r="124" fill="#f6f1ff" stroke="${SOFT}" stroke-width="4"/>`, [0, 90, 180, 270].map((a) => { const [x1, y1] = at(cx, cy, 112, a), [x2, y2] = at(cx, cy, 124, a); return `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`; }).join(""));
    // cuts: 6   all 6 slices of the pizza are drawn, one of them is colored
    for (let i = 0; i < cuts; i++) { const [x2, y2] = at(cx, cy, 122, from + i * 360 / cuts); out.push(`<line x1="${cx}" y1="${cy}" x2="${n(x2)}" y2="${n(y2)}" stroke="${SOFT}" stroke-width="3.5"/>`); }
    if (tool) out.push(protractor(cx, cy, 200, { both }), [from, end].map((a) => { const [x1, y1] = at(cx, cy, 180, a), [x2, y2] = at(cx, cy, 208, a); return `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${COL.berry}" stroke-width="6" stroke-linecap="round"/>`; }).join(""));
    let a = from; const tones = [COL.sun, COL.mint, COL.coral, COL.blue], rays = [];
    list.forEach((p, i) => {
      const r = tool ? 56 : circle ? 112 : parts ? 58 : 78, mid = a + p.deg / 2;
      if (square && p.deg === 90) out.push(cornerMark(cx, cy, a, 34));
      else out.push(sector(cx, cy, r, a, a + p.deg, K.light(tones[i % 4], .25), `fill-opacity=".9" stroke="${K.dark(tones[i % 4], .3)}" stroke-width="3" stroke-linejoin="round"`));
      if (p.text) { const wide = p.deg >= 40, [tx, ty] = at(cx, cy, circle ? 66 : wide ? (tool ? 88 : parts ? 92 : 112) : (tool ? 100 : parts ? 106 : 128), mid); rays.push(p.text === "?" ? K.chip(tx, ty, "?", { s: 21, c: PINK, ink: RED, min: 38 }) : K.chip(tx, ty, p.text, { s: 19, c: "#fff" })); }
      a += p.deg;
    });
    a = from; out.push(ray(cx, cy, R, a, COL.berry, !circle));
    list.forEach((p) => { a += p.deg; if (a - from < 359.9) out.push(ray(cx, cy, R, a, COL.berry, !circle)); });
    out.push(`<circle cx="${cx}" cy="${cy}" r="9" fill="${INK}"/>`, ...rays);
    if (whole) { const r = 172, [ax, ay] = at(cx, cy, r, from + 4), [bx, by] = at(cx, cy, r, end - 4), inner = list.slice(0, -1).map((p, i) => from + list.slice(0, i + 1).reduce((q, z) => q + z.deg, 0)),
      free = [0, 9, -9, 16, -16, 23, -23, 30, -30].map((v) => from + sum / 2 + v).find((v) => v > from + 8 && v < end - 8 && inner.every((z) => Math.abs(z - v) >= 15)), [mx, my] = at(cx, cy, r, free != null ? free : from + sum / 2);
      out.push(`<path d="M${n(ax)} ${n(ay)}A${r} ${r} 0 ${sum > 188 ? 1 : 0} 0 ${n(bx)} ${n(by)}" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>`, whole === "?" ? askChip(mx, my, 21) : K.chip(mx, my, whole, { s: 20, c: COL.lilac })); }
    // A narrow angle needs only the right half of the sheet.
    const left = !circle && !tool && from >= 0 && end <= 100 ? 140 : 0;
    // What stands far from the middle is cut off the sheet, not the drawing.
    return wrap("teach-angle", K.svg(W - left, H, out.join(""), `${parts ? `Angle made of ${parts.length} parts` : circle ? cuts ? `Circle cut into ${cuts} equal slices, one of them colored` : "Part of a full turn" : tool ? "Angle on a protractor" : "Angle"}${whole && whole !== "?" ? `, together ${whole}` : ""}`, { x: left, max: tool ? 520 : left ? 330 : 400 }), label);
  });
  // ---- oneDegree: 1 of 360 equal slices, and the same slice under a lens ---
  register("oneDegree", function ({ label = null }) {
    const cx = 128, cy = 142, R = 112, lx = 326, ly = 142, LR = 88, Z = 9, out = [K.ball({ cx, cy, r: 124, c: "#f3edff", ground: false }), `<circle cx="${cx}" cy="${cy}" r="124" fill="#f6f1ff" stroke="${SOFT}" stroke-width="4"/>`];
    for (let a = 0; a < 360; a += 10) { const [x1, y1] = at(cx, cy, 113, a), [x2, y2] = at(cx, cy, 124, a); out.push(`<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${SOFT}" stroke-width="2"/>`); }
    out.push(sector(cx, cy, R, 0, 1, COL.coral, `stroke="#a01c44" stroke-width="1.6" stroke-linejoin="round"`), `<circle cx="${cx}" cy="${cy}" r="6" fill="${INK}"/>`);
    // The lens shows the outer end of the slice, nine times as big.
    const fx = cx + R - 4, ox = lx - (fx - cx) * Z, id = `g4d${++foldId}`;
    out.push(`<circle cx="${n(fx)}" cy="${cy}" r="14" fill="none" stroke="#7c5ce0" stroke-width="4"/><path d="M${n(fx + 10)} ${cy - 10}L${lx - 60} ${ly - 66}M${n(fx + 10)} ${cy + 10}L${lx - 60} ${ly + 66}" stroke="#7c5ce0" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/>`,
      `<clipPath id="${id}"><circle cx="${lx}" cy="${ly}" r="${LR}"/></clipPath><circle cx="${lx}" cy="${ly}" r="${LR}" fill="#fff"/><g clip-path="url(#${id})">${Array.from({ length: 13 }, (_, i) => { const a = i - 6, [x2, y2] = at(ox, ly, R * Z, a); return `<path d="M${n(ox)} ${ly}L${n(x2)} ${n(y2)}" stroke="#cdbff0" stroke-width="2.5"/>`; }).join("")}${sector(ox, ly, R * Z, 0, 1, COL.coral, `stroke="#a01c44" stroke-width="4"`)}</g><circle cx="${lx}" cy="${ly}" r="${LR}" fill="none" stroke="#7c5ce0" stroke-width="7"/>`,
      K.chip(lx, ly - 34, "1°", { s: 24, c: COL.sun }));
    return wrap("teach-angle", K.svg(420, 284, out.join(""), "A circle cut into 360 equal slices, one of them enlarged", { max: 420 }), label);
  });
  window.MR.Protractor = { draw: protractor, at };   // the "make this angle" board uses the same one

  // ---- lineFigs: point, line, ray, segment, two lines, angles -------------
  //   { figs: [{ kind: "ray", name: "Ray AB" }, { kind: "parallel", name: "A" }] }
  const L = (x1, y1, x2, y2, c, ends = "") => {
    const deg = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    return K.tube(`M${x1} ${y1}L${x2} ${y2}`, c, 7) + (ends[0] === ">" ? arrowHead(x1, y1, deg + 180, K.dark(c, .32)) : "") + (ends[1] === ">" ? arrowHead(x2, y2, deg, K.dark(c, .32)) : "");
  };
  const dot = (x, y, name) => `<circle cx="${x}" cy="${y}" r="8.5" fill="${INK}"/>${name ? K.text(x, y - 18, name, { s: 21 }) : ""}`;
  const FIG = {
    point: () => dot(90, 74, "A"),
    line: () => L(18, 92, 162, 60, COL.berry, ">>") + dot(58, 83, "A") + dot(122, 69, "B"),
    segment: () => L(34, 92, 146, 58, COL.berry) + dot(34, 92, "A") + dot(146, 58, "B"),
    ray: () => L(34, 94, 160, 54, COL.berry, " >") + dot(34, 94, "A") + dot(104, 72, "B"),
    parallel: () => L(20, 66, 160, 34, COL.blue, ">>") + L(20, 116, 160, 84, COL.coral, ">>"),
    parallelUp: () => L(56, 122, 78, 20, COL.blue, ">>") + L(104, 126, 126, 24, COL.coral, ">>"),
    perpendicular: () => cornerMark(90, 78, 0, 22) + L(18, 78, 162, 78, COL.blue, ">>") + L(90, 132, 90, 16, COL.coral, ">>"),
    perpendicularTilted: () => cornerMark(90, 74, 25, 22) + L(24, 105, 156, 43, COL.blue, ">>") + L(114, 126, 66, 22, COL.coral, ">>"),
    crossing: () => L(20, 100, 160, 48, COL.blue, ">>") + L(28, 40, 152, 112, COL.coral, ">>"),
    // They do not meet in the picture, but they would if they went on.
    leaning: () => L(20, 40, 160, 62, COL.blue, ">>") + L(20, 122, 160, 86, COL.coral, ">>"),
    right: () => cornerMark(46, 112, 0, 24) + ray(46, 112, 104, 0, COL.berry) + ray(46, 112, 92, 90, COL.berry) + dot(46, 112),
    acuteShort: () => sector(34, 112, 40, 0, 40, COL.mint) + ray(34, 112, 62, 0, COL.berry) + ray(34, 112, 62, 40, COL.berry) + dot(34, 112),
    acute: () => sector(34, 112, 40, 0, 40, COL.mint) + ray(34, 112, 116, 0, COL.berry) + ray(34, 112, 112, 40, COL.berry) + dot(34, 112),
    acuteNarrow: () => sector(28, 108, 48, 0, 22, COL.mint) + ray(28, 108, 126, 0, COL.berry) + ray(28, 108, 122, 22, COL.berry) + dot(28, 108),
    obtuse: () => sector(88, 112, 34, 0, 125, COL.peach) + ray(88, 112, 74, 0, COL.berry) + ray(88, 112, 100, 125, COL.berry) + dot(88, 112),
    obtuseWide: () => sector(96, 108, 30, 0, 155, COL.peach) + ray(96, 108, 66, 0, COL.berry) + ray(96, 108, 84, 155, COL.berry) + dot(96, 108),
    straight: () => sector(90, 92, 30, 0, 180, COL.lilac) + ray(90, 92, 70, 0, COL.berry) + ray(90, 92, 70, 180, COL.berry) + dot(90, 92),
  };
  register("lineFigs", function ({ figs = [], label = null }) {
    return wrap("teach-linefigs", `<div class="g4-figs${figs.length === 1 ? " is-solo" : ""}">${figs.map((f) => `<div class="g4-fig">${K.svg(180, 140, (FIG[f.kind] || FIG.line)(), f.name ? `Picture ${f.name}` : "Lines", { max: figs.length === 1 ? 300 : 180 })}${f.name ? `<b>${f.name}</b>` : ""}</div>`).join("")}</div>`, label);
  });

  // ---- figures: flat shapes with marks worked out from their corners ------
  //   { figs: [{ shape: "scalene", name: "A" }], marks: ["right", "equal", "parallel"] }
  register("figures", function ({ figs = [], marks = [], label = null }) {
    const S = figs.length === 1 ? 230 : 150, one = (f, q) => {
      const x = 14, y = 8, p = K.shapePoints(f.shape, x, y, S), k = p.length, out = [K.shape(f.shape, x, y, S, SERIES[(q + (f.tone || 0)) % SERIES.length], { t: 7, sw: 4.5 })];
      const edge = (i) => [p[i], p[(i + 1) % k]], dir = (i) => { const [a, b] = edge(i); return Math.atan2(b[1] - a[1], b[0] - a[0]); };
      if (marks.includes("right")) p.forEach((c, i) => {
        const u = (o) => { const d = Math.hypot(o[0] - c[0], o[1] - c[1]); return [(o[0] - c[0]) / d, (o[1] - c[1]) / d]; }, a = u(p[(i + k - 1) % k]), b = u(p[(i + 1) % k]), r = S * .1;
        if (Math.abs(a[0] * b[0] + a[1] * b[1]) < .02) out.push(`<path d="M${n(c[0])} ${n(c[1])}l${n(a[0] * r)} ${n(a[1] * r)}l${n(b[0] * r)} ${n(b[1] * r)}l${n(-a[0] * r)} ${n(-a[1] * r)}Z" fill="${COL.sun}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`);
      });
      if (marks.includes("equal")) {
        out.push(K.equalMarks(p, S));
      }
      if (marks.includes("parallel")) {
        let pairs = 0; const used = new Set();
        for (let i = 0; i < k; i++) for (let j = i + 1; j < k; j++) if (!used.has(i) && !used.has(j) && Math.abs(Math.sin(dir(i) - dir(j))) < .02) {
          used.add(i).add(j); pairs++; const c = [COL.blue, COL.coral, COL.mint][(pairs - 1) % 3];
          [i, j].forEach((e) => { const [a, b] = edge(e); let d = dir(e) * 180 / Math.PI; if (d > 90.1 || d <= -90) d += 180; out.push(K.tube(`M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}`, c, 7));
            for (let t = 0; t < pairs; t++) out.push(`<path d="M-7 -9L5 0L-7 9" transform="translate(${n((a[0] + b[0]) / 2)} ${n((a[1] + b[1]) / 2)}) rotate(${n(d)}) translate(${t * 11 - (pairs - 1) * 5.5} 0)" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`); });
        }
      }
      return `<div class="g4-fig">${K.svg(S + 28, S + 24, out.join(""), f.name || "shape")}${f.name ? `<b>${f.name}</b>` : ""}</div>`;
    };
    return wrap("teach-figures", `<div class="g4-figs${figs.length === 1 ? " is-solo" : ""}">${figs.map(one).join("")}</div>`, label);
  });

  // ---- mirror: a shape and a fold line ------------------------------------
  //   { shape: "butterfly", lines: [90], fold: true }
  //   lines: angles of the lines through the middle (90 = up and down, 0 = across)
  //   fold:  one half folded over the first line, as a see-through layer: does it match?
  const PATH = {
    heart: "M100 172C40 128 22 96 26 66C30 36 74 26 100 62C126 26 170 36 174 66C178 96 160 128 100 172Z",
    butterfly: "M100 60C80 14 20 14 22 62C24 92 60 98 84 98C48 102 40 150 66 164C88 174 98 140 100 118C102 140 112 174 134 164C160 150 152 102 116 98C140 98 176 92 178 62C180 14 120 14 100 60Z",
    leaf: "M100 22C146 58 154 118 100 170C46 118 54 58 100 22Z",
    fish: "M26 100C48 62 104 58 138 92L172 66C166 88 166 112 172 134L138 108C104 142 48 138 26 100Z",
    boot: "M56 28H110V110C136 112 164 122 166 158H56Z",
    flag: "M52 24L160 56L64 92V176H52Z",
    arrow: "M100 20L166 92H126V178H74V92H34Z",
    house: "M100 24L172 90V172H28V90Z",
    moon: "M126 24A78 78 0 1 0 126 176A90 90 0 0 1 126 24Z",
    star: Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 36 : 82, a = (i * 36 - 90) * D; return `${i ? "L" : "M"}${n(100 + r * Math.cos(a))} ${n(100 + r * Math.sin(a))}`; }).join("") + "Z",
  };
  // Letters as thick strokes, so that both halves really match (or do not).
  const LETTER = { A: "M44 168L100 32L156 168M66 118H134", H: "M54 32V168M146 32V168M54 100H146", T: "M46 36H154M100 36V168", E: "M140 36H62V164H140M62 100H128", F: "M142 36H62V168M62 100H126", L: "M66 32V164H142", N: "M54 168V32L146 168V32", Z: "M52 38H148L52 162H148", X: "M52 36L148 164M148 36L52 164", M: "M46 168V36L100 112L154 36V168", V: "M48 36L100 164L152 36", S: "M144 60C132 24 60 26 60 66C60 106 144 94 144 134C144 174 68 176 56 138" };
  const POLY = { square: 1, rectangle: 1, rhombus: 1, equilateral: 1, isosceles: 1, scalene: 1, "right-scalene": 1, trapezoid: 1, parallelogram: 1, kite: 1, pentagon: 1, hexagon: 1, octagon: 1 };
  let foldId = 0;
  register("mirror", function ({ shape = "heart", lines = [], fold = false, figs = null, name = "", label = null }) {
    const draw = (f, solo) => {
      const S = 200, c = f.fold ? COL.sun : f.c || COL.mint;
      // The fold lines meet in the middle of the sheet; for a triangle with 3 of them, in the middle of the triangle.
      const axis = f.shape === "equilateral" ? K.shapePoints(f.shape, 14, 14, 172).reduce(([a, b], [x, y]) => [a + x / 3, b + y / 3], [0, 0]) : [100, 100];
      const body = (fill, edge, o = 1) => LETTER[f.shape] ? `<path d="${LETTER[f.shape]}" fill="none" stroke="${edge}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/><path d="${LETTER[f.shape]}" fill="none" stroke="${fill}" stroke-width="23" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`
        : f.shape === "circle" ? `<circle cx="100" cy="100" r="78" fill="${fill}" stroke="${edge}" stroke-width="5" opacity="${o}"/>`
        : `<path d="${POLY[f.shape] ? "M" + K.shapePoints(f.shape, 14, 14, 172).map((q) => q.map(n).join(" ")).join("L") + "Z" : PATH[f.shape]}" fill="${fill}" stroke="${edge}" stroke-width="5" stroke-linejoin="round" opacity="${o}"/>`;
      const out = [`<g transform="translate(0 6)">${body(K.dark(c, .34), K.dark(c, .34))}</g>`, body(K.paint("face", c), K.dark(c, .5))], id = `g4f${++foldId}`;
      if (f.fold && f.lines.length) {
        const a = f.lines[0], [ux, uy] = [Math.cos(a * D), -Math.sin(a * D)], [vx, vy] = [-uy, ux], far = 300;   // v: across the line
        const pts = [[-far, 0], [far, 0], [far, far], [-far, far]].map(([s, t]) => [axis[0] + ux * s + vx * t, axis[1] + uy * s + vy * t].map(n).join(",")).join(" ");
        const cos2 = Math.cos(-2 * a * D), sin2 = Math.sin(-2 * a * D), [x, y] = axis;
        out.push(`<clipPath id="${id}"><polygon points="${pts}"/></clipPath><g transform="matrix(${n(cos2)} ${n(sin2)} ${n(sin2)} ${n(-cos2)} ${n(x - cos2 * x - sin2 * y)} ${n(y - sin2 * x + cos2 * y)})"><g clip-path="url(#${id})">${body(COL.coral, "#a01c44", .62)}</g></g>`);
      }
      (f.lines || []).forEach((a) => { const [x1, y1] = [axis[0] + 112 * Math.cos(a * D), axis[1] - 112 * Math.sin(a * D)], [x2, y2] = [2 * axis[0] - x1, 2 * axis[1] - y1]; out.push(`<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="#fff" stroke-width="10" stroke-linecap="round"/><line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="#c22a51" stroke-width="5" stroke-dasharray="13 10" stroke-linecap="round"/>`); });
      return `<div class="g4-fig">${K.svg(S + 40, S + 40, out.join(""), `${LETTER[f.shape] ? `Letter ${f.shape}` : f.shape}${(f.lines || []).length ? " with a dashed line" : ""}`, { x: -20, y: -20, max: solo ? 290 : 170 })}${f.name ? `<b>${f.name}</b>` : ""}</div>`;
    };
    const list = figs || [{ shape, lines, fold, name }];
    return wrap("teach-mirror", `<div class="g4-figs${list.length === 1 ? " is-solo" : ""}">${list.map((f, i) => draw({ lines: [], c: SERIES[(i + 2) % SERIES.length], ...f }, list.length === 1)).join("")}</div>`, label);
  });

  // ---- plan: a rectangle seen from above, side lengths written on it ------
  //   { w: 12, h: 8, unit: "ft", inside: "area ?", hide: "h", edge: true }
  register("plan", function ({ w = 12, h = 8, unit = "ft", inside = "", hide = null, edge = false, what = "", label = null }) {
    const ratio = Math.min(2.6, Math.max(.7, w / h)), ph = ratio > 1.6 ? 330 / ratio : 176, pw = ph * ratio, x = 88, y = 46, side = (v, off) => off ? "?" : `${v} ${unit}`, c = edge ? COL.coral : COL.berry;
    const out = [K.shadow(x + pw / 2, y + ph + 12, pw / 2 + 20, 11), `<rect x="${x}" y="${y}" width="${n(pw)}" height="${n(ph)}" rx="5" fill="${K.paint("face", edge ? "#f3edff" : COL.mint)}"/>`, K.tube(`M${x} ${y}H${n(x + pw)}V${n(y + ph)}H${x}Z`, c, edge ? 11 : 7)];
    const put = (px, py, t) => out.push(t === "?" ? askChip(px, py) : K.chip(px, py, t, { s: 20, c: "#fff" }));
    put(x + pw / 2, y - 24, side(w, hide === "w")); put(42, y + ph / 2, side(h, hide === "h"));
    if (inside) { const ask = /\?/.test(inside), fits = (s) => s.length * 11.5 <= pw - 40;
      // Too long for one line: "area", "56 square feet", or even "area", "56", "square feet".
      const t = fits(inside) || !inside.includes(": ") ? [inside] : inside.split(": ").flatMap((s) => (fits(s) ? [s] : s.split(/ (?=square )/)));
      t.forEach((q, i) => out.push(K.chip(x + pw / 2, y + ph / 2 + (i - (t.length - 1) / 2) * 36, q, { s: 20, c: ask && i === t.length - 1 ? PINK : LIT, ink: ask && i === t.length - 1 ? RED : INK }))); }
    return wrap("teach-plan", K.svg(x + pw + 18, y + ph + 28, out.join(""), `${what || "Rectangle"}: ${side(w, hide === "w")} long, ${side(h, hide === "h")} wide${inside ? `, ${inside}` : ""}`, { max: (x + pw + 18) * 1.1 }), label);
  });

  // ==========================================================================
  // Measures: the two-column table
  // ==========================================================================
  //   { from: "feet", to: "inches", rows: [[1, 12], [2, 24], [3, "?"]], rule: "× 12" }
  // sum: ["4 pounds", "+", "8 ounces", "ounces"]  what else the story says; only the end is asked
  register("unitTable", function ({ from = "", to = "", rows = [], rule = "", sum = null, label = null }) {
    const cell = (v, c) => `<td class="${String(v) === "?" ? "is-ask" : c}">${String(v) === "?" ? "<span>?</span>" : typeof v === "number" ? U.comma(v) : stack(v)}</td>`;
    return wrap("teach-unittable", `<table class="g4-table"><tbody><tr><th>${from}</th>${rule ? `<td class="g4-rule" rowspan="${rows.length + 1}"><span>${rule}</span><i aria-hidden="true">➜</i></td>` : ""}<th>${to}</th></tr>
      ${rows.map(([a, b]) => `<tr>${cell(a, "is-in")}${cell(b, "is-out")}</tr>`).join("")}</tbody></table>${sum ? `<div class="g4-sum"><b>${sum[0]}</b><i>${sum[1]}</i><b>${sum[2]}</b><span><i>=</i><b class="is-ask"><span>?</span> ${sum[3]}</b></span></div>` : ""}`, label);
  });

  // ==========================================================================
  // Reading
  // ==========================================================================
  // ---- mainIdea: one roof, and the posts that hold it up -------------------
  // What the voice reads: one line for every box, "cause: …". A question mark is a "what?".
  const spoken = (boxes) => `data-say="${boxes.map(([name, text]) => `${name ? `${name}: ` : ""}${text === "?" ? "what?" : text}`).join("\n").replace(/<[^>]+>/g, "").replace(/"/g, "&quot;")}"`;
  register("mainIdea", function ({ main = "?", details = [], label = null }) {
    return wrap("teach-mainidea", `<div class="g4-idea" ${spoken([["main idea", main], ...details.map((d) => ["detail", d])])}><div class="g4-roof${main === "?" ? " is-ask" : ""}"><small>main idea</small><b>${main}</b></div><div class="g4-posts">${details.map((d) => `<div class="g4-post${d === "?" ? " is-ask" : ""}"><small>detail</small><span>${d}</span></div>`).join("")}</div></div>`, label);
  });
  // ---- textFlow: how a text is built ---------------------------------------
  //   { kind: "cause" | "order" | "problem" | "compare", boxes: ["…", "…"], heads?: [...] }
  const HEADS = { cause: ["cause", "effect"], problem: ["problem", "solution"], compare: ["alike", "different"], order: ["first", "next", "then", "last"] };
  register("textFlow", function ({ kind = "cause", boxes = [], heads = null, label = null }) {
    const names = heads || (kind === "order" && boxes.length === 3 ? ["first", "next", "last"] : HEADS[kind] || []);
    return wrap("teach-textflow", `<div class="g4-flow is-${kind}" ${spoken(boxes.map((b, i) => [names[i], b]))}>${boxes.map((b, i) => `${i && kind !== "compare" ? '<i class="g4-arrow" aria-hidden="true">➜</i>' : ""}<div class="g4-box is-${i % 4}${b === "?" ? " is-ask" : ""}">${names[i] ? `<small>${names[i]}</small>` : ""}<span>${b}</span></div>`).join("")}</div>`, label);
  });
  // ---- wordTrain: words in a fixed order, one kind of word per car --------
  //   { cars: [["size", "small"], ["color", "?"], ["thing", "bag"]] }
  register("wordTrain", function ({ cars = [], label = null }) {
    return wrap("teach-wordtrain", `<div class="g4-train">${cars.map(([kind, word], i) => `<div class="g4-car is-${i % 6}"><small>${kind}</small><b class="${word === "?" ? "is-ask" : ""}">${word}</b><i aria-hidden="true"></i><i aria-hidden="true"></i></div>`).join("")}</div>`, label);
  });

  // ==========================================================================
  // California
  // ==========================================================================
  // Outline from longitude and latitude; the four parts are simplified.
  const CA = [[-124.21, 42], [-120, 42], [-120, 39], [-114.63, 35], [-114.57, 34.8], [-114.14, 34.3], [-114.43, 34.05], [-114.72, 33.4], [-114.72, 32.72], [-117.12, 32.53], [-117.28, 32.85], [-117.5, 33.32], [-118.0, 33.65], [-118.41, 33.75], [-118.5, 34.03], [-119.2, 34.15], [-119.6, 34.41], [-120.47, 34.45], [-120.64, 34.6], [-120.64, 35.14], [-121.28, 35.67], [-121.9, 36.3], [-121.95, 36.6], [-121.8, 36.85], [-122.4, 37.2], [-122.51, 37.78], [-123.0, 38], [-123.7, 38.9], [-123.82, 39.35], [-124.36, 40.4], [-124.1, 41], [-124.2, 41.75]];
  const PART = {
    mountains: [[-122.9, 42], [-120, 42], [-120, 39], [-117.9, 37.4], [-117.9, 35.6], [-118.9, 35.3], [-119.4, 36.6], [-121.2, 38.9], [-122.2, 40.6], [-123.2, 40.6]],
    valley: [[-122.4, 40.6], [-121.6, 40.1], [-120.9, 38.6], [-119.2, 36.6], [-118.8, 35.4], [-119.1, 35], [-119.7, 35.2], [-120.7, 36.9], [-121.7, 38.1], [-122.4, 39.6]],
    desert: [[-117.9, 37.4], [-114.63, 35], [-114.14, 34.3], [-114.72, 33.4], [-114.72, 32.72], [-116.3, 32.62], [-116.5, 33.8], [-117.6, 34.5], [-118.6, 34.9], [-117.9, 35.6]],
  };
  const TOWN = {
    "Redwood forest": [-124.0, 41.3], "Lassen Peak": [-121.5, 40.49], "Coloma": [-120.89, 38.8], "Sacramento": [-121.49, 38.58], "Lake Tahoe": [-120.04, 39.1], "Angels Camp": [-120.55, 38.07], "San Francisco": [-122.45, 37.77], "Santa Cruz": [-122.02, 36.97],
    "Monterey Bay": [-121.9, 36.75], "Pinnacles": [-121.18, 36.49], "Fresno": [-119.79, 36.74], "Yosemite": [-119.57, 37.75], "Death Valley": [-116.85, 36.4], "Los Angeles": [-118.25, 34.05], "Channel Islands": [-119.75, 34.0], "Joshua Tree": [-115.9, 33.9], "San Diego": [-117.16, 32.72], "Pacific Grove": [-121.92, 36.62],
  };
  register("caMap", function ({ at: place = null, places = null, label = null }) {
    const s = 34, X = (q) => 14 + (q[0] + 124.6) * s * .8, Y = (q) => 12 + (42 - q[1]) * s, path = (l) => l.map((q, i) => `${i ? "L" : "M"}${n(X(q))} ${n(Y(q))}`).join("") + "Z", W = 14 + 10.6 * s * .8 + 14, H = 12 + 9.5 * s + 16, id = `g4m${++foldId}`;
    const out = [`<g transform="translate(0 7)"><path d="${path(CA)}" fill="#c99a3f" stroke="#c99a3f" stroke-width="6" stroke-linejoin="round"/></g>`, `<path d="${path(CA)}" fill="#cfeec0" stroke="#6b5b95" stroke-width="4" stroke-linejoin="round"/>`, `<clipPath id="${id}"><path d="${path(CA)}"/></clipPath><g clip-path="url(#${id})"><path d="${path(PART.mountains)}" fill="#cfc3ee"/><path d="${path(PART.valley)}" fill="#ffe58a"/><path d="${path(PART.desert)}" fill="#ffc79a"/></g>`, `<path d="${path(CA)}" fill="none" stroke="#6b5b95" stroke-width="4" stroke-linejoin="round"/>`];
    // The Channel Islands lie off the coast.
    [[-120.4, 34.04, 5], [-120.08, 33.98, 7], [-119.72, 34.01, 8], [-118.42, 33.38, 6]].forEach(([a, b, r]) => out.push(`<ellipse cx="${n(X([a, b]))}" cy="${n(Y([a, b]))}" rx="${r}" ry="${r * .5}" fill="#cfeec0" stroke="#6b5b95" stroke-width="2.5"/>`));
    (places || [place]).filter((p) => TOWN[p]).forEach((p) => {
      const x = X(TOWN[p]), y = Y(TOWN[p]), w = textW(p, 18) / 2 + 12, side = x < W / 2 ? 1 : -1, lx = Math.max(w, Math.min(W + 60 - w, x + side * (w + 16)));
      out.push(`<path d="M${n(x)} ${n(y)}c-15 -17 -15 -34 0 -36c15 2 15 19 0 36Z" fill="#ff5c7c" stroke="#8f1b40" stroke-width="3" stroke-linejoin="round"/><circle cx="${n(x)}" cy="${n(y - 22)}" r="5.5" fill="#fff"/>`, K.chip(lx, y - 20, p, { s: 18, c: "#fff" }));
    });
    const key = [["#cfeec0", "coast"], ["#cfc3ee", "mountains"], ["#ffe58a", "valley"], ["#ffc79a", "desert"]];
    return wrap("teach-camap", `${K.svg(W + 60, H, out.join(""), `Map of California${place ? ` with a pin at ${place}` : ""}`, { max: 330 })}<div class="g4-key" aria-hidden="true">${key.map(([c, t]) => `<span><i style="background:${c}"></i>${t}</span>`).join("")}</div>`, label);
  });

  window.MR.Grade4 = { frac, fracW, isFrac, stack, places: Object.keys(TOWN) };
})();
