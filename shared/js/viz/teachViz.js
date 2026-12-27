/*!
 * viz/teachViz.js — the maths pictures used by Learn lessons and arcade items.
 *
 * Each picture is registered on MR.Viz and referenced from content by `type`.
 * Solid, front-facing drawing primitives come from MR.Solid (viz/solid.js).
 *
 * Every renderer gets (params, ctx). `ctx.practice` is true when the picture
 * belongs to a question the child is answering, and `ctx.ask` is the expected
 * answer. Pictures that print a value under themselves use it to show "?"
 * instead of giving the answer away.
 *
 * Shared rules
 *   - A picture's caption is real text (.tv-label), so it never shrinks with
 *     the drawing.
 *   - Colour is language: blue / mint = the two parts (or IN / OUT),
 *     yellow = the rule or the whole, coral "?" = the thing to find.
 *   - `animation-delay` is set inline; the keyframes live in animations.css.
 *     Without animation (Calm mode, reduced motion) every picture is already
 *     in its finished state.
 */
(function () {
  const { h, register } = window.MR.Viz;
  const K = window.MR.Solid;
  const { INK, SOFT, COL, SERIES, n } = K;

  // ==========================================================================
  // Small shared helpers
  // ==========================================================================
  function wrap(cls, html, label) {
    const node = h("div", { class: `teach-viz ${cls}` });
    node.innerHTML = html + (label ? `<div class="tv-label">${label}</div>` : "");
    return node;
  }

  /** True when `text` is exactly the answer the child is being asked for. */
  function asked(ctx, text) {
    return !!ctx && ctx.ask != null && String(ctx.ask).trim() === String(text).trim();
  }

  // Plain "dot" emoji are drawn as beads in the app's own palette.
  // The word "ten" stands for one ten-rod.
  const DOTS = { "🟡": COL.sun, "🟢": COL.mint, "🟣": COL.berry, "🔵": COL.blue, "🔴": COL.coral, "🟠": COL.peach };
  const thing = (e) => e === "ten" ? `<i class="tv-rod"></i>` : DOTS[e] ? `<i class="tv-dot" style="--dot:${DOTS[e]};--dot-dark:${K.dark(DOTS[e], .34)}"></i>` : e;

  // Wide pictures (lines, bars) are drawn on a narrower sheet on a phone, so
  // their numbers stay readable instead of shrinking with the drawing.
  // On a worksheet two questions share the width of the paper: V.onPaper.
  const narrow = () => !!window.MR.Viz.onPaper || matchMedia("(max-width: 560px), (max-height: 480px)").matches;
  const lineW = () => narrow() ? 420 : 660;

  const isEmoji = (s) => /\p{Extended_Pictographic}/u.test(String(s || ""));
  const textW = (s, size) => String(s).length * size * .56;

  function unknown(x, y, size) {
    return K.text(x, y + size * .35, "?", { s: size, c: "#b3204a", w: 700 });
  }

  // Raccoon marker used on both number lines: a head on a short pointer.
  function marker(x, tipY, y, r = 24) {
    const src = window.MR.Art ? window.MR.Art.url("raccoon-head") : "";
    return `<g class="tv-marker">
      <line x1="${n(x)}" y1="${n(y)}" x2="${n(x)}" y2="${n(tipY - 7)}" stroke="${K.dark(COL.berry, .2)}" stroke-width="4" stroke-linecap="round"/>
      <polygon points="${n(x - 8)},${n(tipY - 11)} ${n(x + 8)},${n(tipY - 11)} ${n(x)},${n(tipY)}" fill="${K.dark(COL.berry, .2)}"/>
      <circle cx="${n(x)}" cy="${n(y + 2)}" r="${r + 3}" fill="${K.dark(COL.berry, .28)}"/>
      <circle cx="${n(x)}" cy="${n(y)}" r="${r + 3}" fill="${COL.berry}"/>
      <circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="#fff"/>
      <image href="${src}" x="${n(x - r + 2)}" y="${n(y - r + 3)}" width="${r * 2 - 4}" height="${r * 2 - 4}"/>
    </g>`;
  }

  /** The solid rail under every number line / timeline. */
  function rail(x1, x2, y, c = COL.slate) {
    return K.shadow((x1 + x2) / 2, y + 20, (x2 - x1) / 2 + 20, 8) +
      K.tile({ x: x1 - 18, y: y - 8, w: x2 - x1 + 36, h: 16, c, t: 5, r: 8 });
  }

  // One hop: a solid arc that lands with an arrowhead.
  function hop(fx, tx, y, height, label, delay, c = COL.coral) {
    const dir = tx >= fx ? 1 : -1, mx = (fx + tx) / 2;
    const d = `M${n(fx)} ${n(y)} Q ${n(mx)} ${n(y - height * 2)} ${n(tx - dir * 1.5)} ${n(y - 9)}`;
    return `<g class="nl-hop" style="animation-delay:${delay}ms">
      ${K.tube(d, c, 5)}
      <polygon points="${n(tx - 8)},${n(y - 11)} ${n(tx + 8)},${n(y - 11)} ${n(tx)},${n(y + 2)}" fill="${K.dark(c, .22)}"/>
      ${label ? K.text(mx, y - height - 9, label, { s: 17, c: c === COL.coral ? "#c22a51" : K.dark(c, .45), halo: true }) : ""}
    </g>`;
  }

  // ==========================================================================
  // Counting & number
  // ==========================================================================

  // ---- beads: rows of ten with a gap after five, so 12 is seen as "10 and 2" ----
  register("beads", function ({ count = 5, split = null, highlightIdx = -1, emoji = "🌰" }) {
    const bead = (i) => `<span class="tv-item${highlightIdx === i ? " is-hot" : ""}" style="animation-delay:${200 + i * 50}ms">${thing(emoji)}</span>`;
    const run = (from, to, cls) => {
      const rows = [];
      for (let i = from; i < to; i += 10) {
        const cells = [];
        for (let k = i; k < Math.min(i + 10, to); k++) cells.push(bead(k));
        rows.push(`<div class="tv-bead-row">${cells.join("")}</div>`);
      }
      return `<div class="tv-tray ${cls}">${rows.join("")}</div>`;
    };
    const s = split != null ? Math.max(0, Math.min(count, split)) : null;
    return wrap("teach-beads", s != null
      ? run(0, s, "is-a") + run(s, count, "is-b")
      : run(0, count, ""));
  });

  // ---- numberLine ----
  //   hops:  each value gets an arc drawn from (value − step) → value.
  //   marks: each value gets its own pin ("these numbers all round to 50") —
  //          no arc, because nothing is moving from one to the next.
  //   jumps: [{ from, to, text }] hops of different sizes, each with its own label.
  //          lift: 1.4 draws it higher, back: true is a hop back (blue).
  //   zones: what rounds down is blue, what rounds up is mint.
  //   print: only these numbers get a label, e.g. both ends and the halfway point.
  //   at:    the raccoon's number. If it stands so close to a printed number that
  //          one would hide the other, it moves to its own row underneath.
  //   In a question, a number that is the answer to "where do the hops go
  //   next?" is printed as "?", like every other unknown.
  register("numberLine", function (params = {}, ctx) {
    const { min = 0, max = 10, at = null, hops = [], jumps = [], marks = [], visited = [], label = null, dir = "up", print = null, zones = false } = params;
    // Hop size: given, or read from the spacing of the hops, else 1.
    let step = params.step;
    if (step == null) {
      const gap = hops.length >= 2 ? Math.abs(hops[1] - hops[0]) : 1;
      step = gap > 0 && hops.every((v, i) => i === 0 || Math.abs(v - hops[i - 1]) === gap) ? gap : 1;
    }
    const W = lineW(), pad = 40, span = Math.max(1, max - min), px = (W - pad * 2) / span;
    const X = (v) => pad + (v - min) * px, high = (size) => Math.min(58, 22 + size * px * .42), moving = hops.length || jumps.length;
    const hopH = hops.length ? high(step) : jumps.length ? Math.max(...jumps.map((j) => high(Math.abs(j.to - j.from)) * (j.lift || 1))) : 0;
    const top = moving ? hopH + 34 : (marks.length ? 34 : 8);
    const markerRoom = at != null ? 64 : 0;
    const y = top + markerRoom + 14;

    // Which numbers get printed. Skip-counting prints the numbers you land on;
    // other long lines print every 5th / 10th … number. Anything the lesson is
    // talking about is always printed.
    const digits = String(max).length, size = digits > 2 ? 17 : px < 34 ? 17 : 18, need = digits * size * .58 + 8;
    const landing = hops.length && step > 1 && min % step === 0 && step * px >= need;
    const every = landing ? step : [1, 5, 10, 50, 100, 500].find((s) => s * px >= need) || 1000;
    const wanted = ctx && ctx.practice && hops.length ? String(ctx.ask).split(",").map((v) => Number(v.trim())) : [];
    const last = hops.length ? hops[hops.length - 1] : null;
    const secret = (v) => wanted.includes(v) && (v === at || (dir === "up" ? v >= last : v <= last));
    const isMain = (v) => print ? print.includes(v) : v % every === 0 || v === min || v === max;
    const below = at != null && !moving && [...Array(span + 1).keys()].some((k) => min + k !== at && isMain(min + k) && Math.abs(min + k - at) * px < need + 10);
    // Every pin has its number. If they stand too close for that, the first and
    // the last pin keep theirs, and the others only where there is room.
    const named = [];
    [at, marks[0], marks[marks.length - 1], ...marks].forEach((v) => {
      if (v != null && !named.includes(v) && named.every((q) => Math.abs(q - v) * px >= need - 2)) named.push(v);
    });
    const vip = new Set([below ? null : at, ...hops, ...jumps.flatMap((j) => [j.from, j.to]), ...named.filter((v) => marks.includes(v)), ...wanted.filter(secret)].filter((v) => v != null && v >= min && v <= max));
    const near = (v) => [...vip].some((q) => q !== v && Math.abs(q - v) * px < need - (q === at ? -10 : 4));
    const small = [1, 5, 10, 50, 100].find((s) => s * px >= 5) || 500;
    const ticks = [];
    for (let v = min; v <= max; v++) {
      const main = isMain(v), hot = vip.has(v);
      if (!main && !hot && v % small !== 0) continue;
      const tall = main || hot;
      ticks.push(`<line x1="${n(X(v))}" y1="${y - (tall ? 8 : 4)}" x2="${n(X(v))}" y2="${y + (tall ? 8 : 4)}" stroke="${SOFT}" stroke-width="${tall ? 3 : 1.6}" stroke-linecap="round"/>`);
      if (visited.includes(v)) ticks.push(`<circle cx="${n(X(v))}" cy="${y}" r="5" fill="${COL.berry}"/>`);
      const crowded = !print && (v === min || v === max) && v % every !== 0 && [...Array(span + 1).keys()].some((k) => (min + k) !== v && (min + k) % every === 0 && Math.abs(min + k - v) * px < need);
      if (below && v === at) {
        ticks.push(`<path d="M${n(X(v))} ${y + 10}V${y + 56}" stroke="${K.dark(COL.sun, .3)}" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>` + K.chip(X(v), y + 68, v, { s: size, c: COL.sun, min: 30 }));
        continue;
      }
      if (!(hot || (main && !near(v) && !crowded))) continue;
      if (secret(v)) ticks.push(K.chip(X(v), y + 34, "?", { s: size, c: "#ffd5de", ink: "#b3204a", min: 28 }));
      else if (v === at) ticks.push(K.chip(X(v), y + 34, v, { s: size, c: COL.sun, min: 26, pad: px < 34 ? 8 : 18 }));
      else ticks.push(K.text(X(v), y + 40, v, { s: size, c: hot || visited.includes(v) ? INK : SOFT }));
    }
    const sign = dir === "up" ? "+" : "−";
    const arcs = hops.map((to, i) =>
      hop(X(dir === "up" ? to - step : to + step), X(to), y - 9, hopH, step * px >= 30 ? `${sign}${step}` : "", 200 + i * 280));
    const pins = marks.map((v, i) => `<g class="nl-hop" style="animation-delay:${200 + i * 120}ms">
      <line x1="${n(X(v))}" y1="${y - 30}" x2="${n(X(v))}" y2="${y - 6}" stroke="${K.dark(COL.coral, .3)}" stroke-width="3" stroke-linecap="round"/>
      ${K.ball({ cx: X(v), cy: y - 32, r: Math.min(9, px * .42), c: COL.coral, ground: false })}</g>`);
    const leaps = jumps.map((j, i) => hop(X(j.from), X(j.to) + (j.back && j.to === at ? 11 : 0), y - 9, high(Math.abs(j.to - j.from)) * (j.lift || 1), j.text || "", 200 + i * 320, j.back ? COL.blue : COL.coral));
    const H = y + (below ? 92 : 60);
    const mid = (min + max) / 2 - .5;   // the halfway number rounds up
    const floor = zones ? K.tile({ x: X(min) - 24, y: 4, w: X(mid) - X(min) + 23, h: y + 48, c: "#c9ecfe", t: 5, r: 16 }) + K.tile({ x: X(mid) + 1, y: 4, w: X(max) + 23 - X(mid), h: y + 48, c: "#c4f5df", t: 5, r: 16 }) : "";
    return wrap("teach-numline", K.svg(W, H, `${floor}${rail(X(min), X(max), y)}${ticks.join("")}${arcs.join("")}${leaps.join("")}${pins.join("")}
      ${at != null ? marker(X(at), y - 9, moving ? 32 : y - 48) : ""}`,
      `Number line from ${min} to ${max}${at != null ? `, marker at ${secret(at) ? "the unknown number" : at}` : ""}${hops.length ? `, hops to ${hops.map((v) => secret(v) ? "?" : v).join(", ")}` : ""}${jumps.map((j) => `, jump ${j.text || ""} from ${j.from} to ${j.to}`).join("")}${marks.length ? `, marked: ${marks.join(", ")}` : ""}`), label);
  });

  // ---- ten frames: a tray with ten wells ----
  function tenFrameSvg({ filled = 0, color = COL.berry, overflow = 0 }) {
    const c = 46, g = 5, pad = 14, W = 5 * (c + g) - g, H = 2 * (c + g) - g, out = [];
    out.push(K.tile({ x: pad - 9, y: pad - 9, w: W + 18, h: H + 18, c: "#efe7ff", t: 7, r: 14 }));
    for (let i = 0; i < 10; i++) {
      const x = pad + (i % 5) * (c + g), y = pad + Math.floor(i / 5) * (c + g);
      out.push(K.well({ x, y, w: c, h: c, r: 9 }));
      if (i < filled) out.push(K.ball({ cx: x + c / 2, cy: y + c / 2, r: 17, c: color, cls: "tv-pop", delay: 200 + i * 70 }));
    }
    for (let i = 0; i < overflow; i++) {
      out.push(K.ball({ cx: pad + W + 40 + i * 38, cy: pad + H / 2, r: 16, c: COL.coral, cls: "tv-pop", delay: 200 + (filled + i) * 70 }));
    }
    const vw = W + pad * 2 + (overflow ? 24 + overflow * 38 : 0);
    return K.svg(vw, H + pad * 2 + 10, out.join(""), `Ten frame with ${filled} filled${overflow ? ` and ${overflow} more` : ""}`, { max: vw * 1.15 });
  }
  register("tenFrame", (p) => wrap("teach-tenframe", tenFrameSvg(p), p.label));
  register("twoTenFrames", function ({ a = 0, b = 0, aLabel = "", bLabel = "" }) {
    const side = (k, color, lbl) => `<div class="teach-tf-slot">${tenFrameSvg({ filled: k, color })}${lbl ? `<div class="tv-label">${lbl}</div>` : ""}</div>`;
    return wrap("teach-tenframes-pair", `${side(a, COL.berry, aLabel)}<span class="teach-plus">+</span>${side(b, COL.coral, bLabel)}`);
  });

  // ---- placeValue: true-scale base-ten blocks (one flat = 10 rods = 100 cubes) ----
  register("placeValue", function (params = {}) {
    let { hundreds = 0, tens = 0, ones = 0, label = null } = params;
    if (params.value != null) {
      const v = Math.max(0, Math.floor(params.value));
      hundreds = Math.floor(v / 100); tens = Math.floor((v % 100) / 10); ones = v % 10;
    }
    const u = 13, big = u * 10, d = 9, out = [];
    let k = 0;
    const pause = Math.min(80, 1200 / (hundreds + tens + ones || 1));   // many blocks land faster: counting can start soon
    const lines = (x, y, w, hh, c) => {
      let s = "";
      for (let i = u; i < w - 1; i += u) s += `M${x + i} ${y}v${hh}`;
      for (let i = u; i < hh - 1; i += u) s += `M${x} ${y + i}h${w}`;
      return s ? `<path d="${s}" stroke="${K.dark(c, .32)}" stroke-width="1.1" opacity=".55" fill="none"/>` : "";
    };
    const piece = (x, y, w, hh, c) => out.push(K.block({ x, y, w, h: hh, c, d, r: 3, extra: lines(x, y, w, hh, c), cls: "tv-drop", delay: Math.round(240 + (k++) * pause) }));
    const perRow = hundreds > 4 ? Math.ceil(hundreds / 2) : Math.max(1, hundreds);
    const rows = hundreds > 4 ? 2 : 1;
    const base = 12 + rows * big + (rows - 1) * 22;
    for (let i = 0; i < hundreds; i++) {
      const r = Math.floor(i / perRow);
      piece(8 + (i % perRow) * (big + 22), 12 + r * (big + 22), big, big, COL.sun);
    }
    let x = 8 + (hundreds ? perRow * (big + 22) + 8 : 0);
    for (let i = 0; i < tens; i++) { piece(x, base - big, u, big, COL.berry); x += u + 15 + (i % 5 === 4 ? 8 : 0); }
    if (tens) x += 14;
    for (let i = 0; i < ones; i++) piece(x + Math.floor(i / 5) * (u + 16), base - u - (i % 5) * (u + 12), u, u, COL.coral);
    if (ones) x += Math.ceil(ones / 5) * (u + 16);
    const W = Math.max(x + 14, 120);
    return wrap("teach-pv", K.svg(W, base + 18, K.shadow(W / 2, base + 5, W / 2, 9) + out.join(""),
      `Place value blocks: ${hundreds} hundreds, ${tens} tens, ${ones} ones`, { max: Math.min(640, W * 1.5) }), label);
  });

  // ---- tradeBlocks: ten-sticks and ones, for adding and subtracting with trading ----
  //   { rows: [{ tens, ones, label?, ring?: 10, fresh?: 1, goneTens?, goneOnes? }], label? }
  //   ring:  the last n ones stand in a dashed ring (ten ones that are one ten)
  //   fresh: the last n ten-sticks are the new ones (yellow)
  //   across: the rows stand side by side with an arrow between: this becomes that
  register("tradeBlocks", function ({ rows = [], label = null, across = false }) {
    const u = 10, big = u * 10, d = 7, rowH = big + 34, x0 = !across && rows.some((r) => r.label) ? 78 : 10, out = [];
    let k = 0, W = 0;
    const lines = (x, y, w, hh, c) => {
      let s = "";
      for (let i = u; i < hh - 1; i += u) s += `M${x} ${y + i}h${w}`;
      return s ? `<path d="${s}" stroke="${K.dark(c, .32)}" stroke-width="1" opacity=".55" fill="none"/>` : "";
    };
    rows.forEach((r, ri) => {
      const { tens = 0, ones = 0, ring = 0, fresh = 0, goneTens = 0, goneOnes = 0 } = r, base = 14 + (across ? 0 : ri * rowH) + big;
      const piece = (x, y, w, hh, c, gone) => {
        out.push(`<g${gone ? ' opacity=".5"' : ""}>${K.block({ x, y, w, h: hh, c: gone ? "#cfc8dc" : c, d, r: 2.5, extra: lines(x, y, w, hh, c), cls: "tv-drop", delay: 200 + (k++) * 45 })}</g>`);
        if (gone) out.push(`<path class="tv-pop" style="animation-delay:900ms" d="M${x - 3} ${y + hh + 3}L${x + w + 5} ${y - 5}" stroke="#b3204a" stroke-width="3.4" stroke-linecap="round"/>`);
      };
      if (r.label && !across) out.push(K.chip(38, base - big / 2 + 4, r.label, { s: 20, min: 56 }));
      const from = across && ri ? W + 44 : x0;
      if (from > x0) out.push(`<path d="M${W} ${base - big / 2}h26m-10 -9l10 9l-10 9" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`);
      let x = from;
      for (let i = 0; i < tens; i++) { piece(x, base - big, u, big, i >= tens - fresh ? COL.sun : COL.berry, i >= tens - goneTens); x += u + 13 + (i % 5 === 4 ? 6 : 0); }
      if (tens) x += 16;
      const at = (i) => [x + Math.floor(i / 5) * (u + 14) + (ring && i >= ring ? 16 : 0), base - u - (i % 5) * (u + 10)];
      if (ring) {
        const [a] = at(0), [b] = at(ring - 1);
        out.push(`<rect class="tv-pop" style="animation-delay:700ms" x="${a - 7}" y="${base - big - 3}" width="${b - a + u + 21}" height="${big + 10}" rx="12" fill="#fff0b3" stroke="#a86f00" stroke-width="2.6" stroke-dasharray="7 5"/>`);
      }
      const isGone = (i) => i >= ones - goneOnes;
      for (let i = 0; i < ones; i++) { const [px, py] = at(i); piece(px, py, u, u, COL.coral, isGone(i)); }
      if (ones) x += Math.ceil(ones / 5) * (u + 14) + (ring && ones > ring ? 16 : 0);
      if (r.label && across) out.push(K.chip((from + x - (ones ? 7 : 24)) / 2, base + 28, r.label, { s: 18, min: 50 }));
      W = Math.max(W, x + 14);
    });
    const shift = Math.max(0, 200 - W) / 2, H = across ? big + 62 : 14 + rows.length * rowH - 12;
    W += 2 * shift;
    const said = rows.map((r) => `${r.tens || 0} tens and ${r.ones || 0} ones${r.goneTens || r.goneOnes ? `, ${r.goneTens || 0} tens and ${r.goneOnes || 0} ones crossed out` : ""}`).join("; ");
    return wrap("teach-pv teach-trade", K.svg(W, H, `<g transform="translate(${shift} 0)">${out.join("")}</g>`, said, { max: Math.min(560, W * 1.7) }), label);
  });

  // ---- digitChart: numbers written under Hundreds | Tens | Ones ----
  //   { numbers: [247, 274], highlight?: "tens" }   compare place by place
  //   { numbers: [25, 250], shift: true }           × 10: each digit moves one
  //                                                 place, a 0 fills the ones
  register("digitChart", function ({ numbers = [], shift = false, highlight = null, label = null }) {
    const places = [["Hundreds", COL.sun], ["Tens", COL.lilac], ["Ones", COL.coral]].slice(Math.max(...numbers) >= 100 ? 0 : 1), k = places.length;
    const cw = 116, x0 = 14, top = 52, rowH = shift ? 122 : 88, W = x0 * 2 + k * cw, X = (i) => x0 + i * cw + cw / 2, out = [];
    places.forEach(([name, c], i) => {
      const lit = highlight && name.toLowerCase() === highlight;
      if (lit) out.push(`<rect x="${x0 + i * cw + 3}" y="2" width="${cw - 6}" height="${top + numbers.length * rowH - (shift ? 26 : 2)}" rx="18" fill="#fff0b3" stroke="${COL.sun}" stroke-width="4"/>`);
      out.push(K.chip(X(i), 24, name, { s: 18, c, min: 96 }));
    });
    numbers.forEach((num, r) => {
      const y = top + r * rowH, digits = String(num).padStart(k, " ").split("");
      digits.forEach((dg, i) => {
        const fresh = shift && r > 0 && i === k - 1;
        out.push(dg === " " ? K.well({ x: X(i) - 40, y, w: 80, h: 72, r: 14, c: "#f3edff" })
          : K.tile({ x: X(i) - 40, y, w: 80, h: 70, c: fresh ? COL.sun : "#ffffff", t: 6, r: 14, cls: "tv-pop", delay: 200 + (r * k + i) * 120, extra: K.text(X(i), y + 50, dg, { s: 42 }) }));
        if (shift && r > 0 && i > 0 && String(numbers[r - 1]).padStart(k, " ")[i] !== " ") {
          const fx = X(i), tx = X(i - 1), y1 = y - rowH + 82, y2 = y - 8;
          out.push(`<g class="tv-pop" style="animation-delay:${500 + i * 160}ms">${K.tube(`M${fx} ${y1}C${fx} ${y1 + 22} ${tx} ${y2 - 26} ${tx} ${y2 - 9}`, COL.coral, 5)}<polygon points="${tx - 9},${y2 - 12} ${tx + 9},${y2 - 12} ${tx},${y2 + 2}" fill="${K.dark(COL.coral, .22)}"/></g>`);
        }
      });
    });
    const H = top + numbers.length * rowH - (shift ? 40 : 4);
    return wrap("teach-digitchart", K.svg(W, H, out.join(""), `Place value chart: ${numbers.join(shift ? " becomes " : " and ")}`, { max: W * 1.15 }), label);
  });

  // ---- sideBySide: two pictures to compare, each with its own words ----
  //   { a: { type, params, cap }, b: { type, params, cap } }
  register("sideBySide", function ({ a, b, label = null }, ctx) {
    const node = h("div", { class: "teach-viz teach-sidebyside" }), row = h("div", { class: "sbs-row" });
    // Two purses are compared by their coins: a dime must not look bigger than a nickel.
    const purse = a.type === "coinSet" && b.type === "coinSet" ? Math.max(a.params.coins.length, b.params.coins.length) : 0;
    const drawn = (s) => window.MR.Viz.render(purse ? { ...s, params: { ...s.params, sizeFor: purse } } : s, ctx);
    const cells = [a, b].map((s) => row.appendChild(h("div", { class: "sbs-cell" }, [drawn(s), s.cap ? h("div", { class: "tv-label" }, s.cap) : null])));
    // Two grids are compared by their tiles, so a tile has to be the same size in both.
    if (a.type === "areaGrid" && b.type === "areaGrid") {
      const wide = cells.map((c) => c.querySelector("svg").viewBox.baseVal.width), most = Math.max(...wide);
      row.classList.add("is-to-scale");
      cells.forEach((c, i) => { c.style.setProperty("--wide", wide[i]); c.style.setProperty("--part", `${Math.round(wide[i] / most * 1000) / 10}%`); });
    }
    node.appendChild(row);
    if (label) node.appendChild(h("div", { class: "tv-label" }, label));
    return node;
  });

  // ---- array ----
  // Each row sits on its own shelf so "3 rows of 5" is visible as three things.
  // emoji: the things that are counted. Left out, they are balls of one color.
  // rowNumbers: counts the rows down the left side. Left out of a question,
  // where the number of rows may be the answer.
  register("array", function ({ rows = 3, cols = 4, color = COL.berry, emoji = "", label = null, rowNumbers = false }, ctx) {
    const c = 42, r = 15, out = [], g = rowNumbers && !(ctx && ctx.practice) ? 38 : 0;
    for (let i = 0; i < rows; i++) {
      if (g) out.push(K.chip(-20, 6 + i * (c + 6) + (c - 4) / 2, i + 1, { s: 18, c: COL.sun, min: 30, pad: 12 }));
      out.push(K.tile({ x: 6, y: 6 + i * (c + 6), w: cols * c + 10, h: c - 4, c: "#f1eaff", t: 4, r: 14 }));
      for (let j = 0; j < cols; j++) {
        const cx = 11 + j * c + c / 2, cy = 6 + i * (c + 6) + (c - 4) / 2;
        out.push(emoji ? `<text x="${cx}" y="${cy + 10}" text-anchor="middle" font-size="29">${emoji}</text>` : K.ball({ cx, cy, r, c: color, cls: "tv-pop", delay: 200 + (i * cols + j) * 55 }));
      }
    }
    const W = cols * c + 22 + g, H = rows * (c + 6) + 12;
    return wrap("teach-array", K.svg(W, H, out.join(""), `${rows} rows of ${cols}`, { x: -g, max: Math.min(640, W * 1.25) }), label);
  });

  // ---- breakApartArray: the array physically comes apart where the child cuts it ----
  // startWhole: the array begins in one piece and the child makes the first cut.
  register("breakApartArray", function ({
    rows = 6, cols = 8, splitTarget = null, splitAxis = "row", showSum = true, label = null,
    colorTop = COL.blue, colorBottom = COL.mint, startWhole = false,
  }, ctx) {
    const isRow = splitAxis !== "col", count = isRow ? rows : cols;
    const target = Number.isInteger(splitTarget) && splitTarget >= 1 && splitTarget < count ? splitTarget : Math.floor(count / 2);
    const c = 36, r = 13, gap = 26, pad = 16;
    const node = h("div", { class: "teach-viz teach-break-apart" });
    node.dataset.target = String(target);

    function draw(split) {
      const cut = split > 0, pos = (i) => pad + i * c + (cut && i >= split ? gap : 0);
      const W = (isRow ? cols * c : cols * c + gap) + pad * 2, H = (isRow ? rows * c + gap : rows * c) + pad * 2;
      const plate = (from, to, col) => isRow
        ? K.tile({ x: pad - 7, y: pos(from) - 5, w: cols * c + 14, h: (to - from) * c + 8, c: K.light(col, .66), t: 5, r: 14 })
        : K.tile({ x: pos(from) - 5, y: pad - 7, w: (to - from) * c + 10, h: rows * c + 12, c: K.light(col, .66), t: 5, r: 14 });
      const out = cut ? [plate(0, split, colorTop), plate(split, count, colorBottom)] : [plate(0, count, COL.berry)];
      for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
        const first = (isRow ? i : j) < split;
        out.push(K.ball({ cx: (isRow ? pad + j * c : pos(j)) + c / 2, cy: (isRow ? pos(i) : pad + i * c) + c / 2 - 1, r, c: !cut ? COL.berry : first ? colorTop : colorBottom }));
      }
      const mid = pad + split * c + gap / 2;
      if (cut) out.push(isRow
        ? `<line class="ba-split-line" x1="4" y1="${mid}" x2="${W - 4}" y2="${mid}" stroke="${INK}" stroke-width="3.5" stroke-dasharray="9 7" stroke-linecap="round"/>`
        : `<line class="ba-split-line" x1="${mid}" y1="4" x2="${mid}" y2="${H - 4}" stroke="${INK}" stroke-width="3.5" stroke-dasharray="9 7" stroke-linecap="round"/>`);
      for (let g = 1; g < count; g++) {
        const at = pad + g * c + (cut && g > split ? gap : 0) + (g === split ? gap / 2 : 0) - c / 2;
        const words = `Cut after ${isRow ? "row" : "column"} ${g}`;
        out.push(`<rect class="ba-gap-band" data-split="${g}" role="button" tabindex="0" aria-label="${words}" aria-pressed="${g === split}"
          ${isRow ? `x="0" y="${at}" width="${W}" height="${c}"` : `x="${at}" y="0" width="${c}" height="${H}"`} rx="8"/>`);
      }
      const p1 = isRow ? split * cols : rows * split, p2 = rows * cols - p1;
      const eq1 = isRow ? `${split} × ${cols}` : `${rows} × ${split}`, eq2 = isRow ? `${rows - split} × ${cols}` : `${rows} × ${cols - split}`;
      node.dataset.split = String(split);
      node.innerHTML = `
        <div class="ba-grid">${K.svg(W, H, out.join(""), `${rows} by ${cols} array${cut ? ` cut after ${isRow ? "row" : "column"} ${split}` : ", not cut yet"}`, { max: W * 1.15, role: 'role="group"' })}</div>
        <div class="ba-readout" aria-live="polite">${!cut ? `<div class="ba-start">Tap between two ${isRow ? "rows" : "columns"} to cut.</div>` : `
          <div class="ba-piece ba-piece-top"><span class="ba-piece-label">${isRow ? "Top" : "Left"}: blue</span><span class="ba-piece-eq">${eq1} = ${p1}</span></div>
          <div class="ba-piece ba-piece-bottom"><span class="ba-piece-label">${isRow ? "Bottom" : "Right"}: mint</span><span class="ba-piece-eq">${eq2} = ${p2}</span></div>
          ${showSum ? `<div class="ba-sum">${p1} + ${p2} = ${asked(ctx, rows * cols) ? '<span class="eq-unknown">?</span>' : rows * cols}</div>` : ""}`}
        </div>
        ${label ? `<div class="tv-label">${label}</div>` : ""}`;
      node.querySelectorAll(".ba-gap-band").forEach((band) => {
        const go = () => {
          const s = parseInt(band.getAttribute("data-split"), 10);
          draw(s);
          const again = node.querySelector(`.ba-gap-band[data-split="${s}"]`);
          if (again) again.focus({ preventScroll: true });
        };
        band.addEventListener("click", go);
        band.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
      });
    }
    draw(startWhole ? 0 : target);
    return node;
  });

  // ---- equalGroups: one plate per group ----
  //   emoji2, split: the first `split` things use `emoji`, all others `emoji2`
  //   dealt:         only this many are given out so far, one to each plate in
  //                  turn; the places still to fill are empty dents
  register("equalGroups", function (params = {}) {
    const { groups = 3, emoji = "🍓", emoji2 = null, split = 0, dealt = null, label = null } = params;
    const size = params.size != null ? params.size : params.per != null ? params.per : 4;
    const cols = size <= 3 ? size : size === 4 ? 2 : size <= 6 ? 3 : size === 9 ? 3 : size <= 8 ? 4 : 5;
    const pick = (k) => thing(emoji2 && k >= split ? emoji2 : emoji);
    // pie: true → every group is one round pie, cut into `size` slices.
    if (params.pie) {
      const at = (i, r) => { const a = 2 * Math.PI * i / size - Math.PI / 2; return `${n(50 + r * Math.cos(a))} ${n(48 + r * Math.sin(a))}`; };
      const one = K.svg(100, 108, `<circle cx="50" cy="56" r="46" fill="#a8743f"/><circle cx="50" cy="48" r="46" fill="#e9b872" stroke="${INK}" stroke-width="1.5"/>
        <circle cx="50" cy="48" r="36" fill="${COL.coral}"/>${Array.from({ length: size }, (_, i) => `<path d="M50 48L${at(i, 46)}" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`).join("")}`, `A pie cut into ${size} slices`, { max: 118 });
      return wrap("teach-pies", `<div class="teach-pie-row">${one.repeat(groups)}</div>`, label);
    }
    const plates = Array.from({ length: groups }, (_, g) => `<div class="tv-tray teach-eg-group" style="--cols:${cols}">
      ${Array.from({ length: size }, (_, i) => dealt != null && i * groups + g >= dealt ? `<span class="teach-eg-item teach-eg-hole"></span>`
        : `<span class="tv-item teach-eg-item" style="animation-delay:${200 + (dealt != null ? i * groups + g : g * size + i) * 60}ms">${pick(g * size + i)}</span>`).join("")}</div>`);
    const left = params.leftover || 0;   // items that did not fit into a full group
    if (left) plates.push(`<div class="tv-tray teach-eg-group is-left" style="--cols:${left}">${Array.from({ length: left }, (_, i) => `<span class="tv-item teach-eg-item">${pick(groups * size + i)}</span>`).join("")}</div>`);
    const total = groups * size, dense = total > 30;
    // Too many plates for one line: split them into even lines (4 → 2 + 2, not 3 + 1).
    const plateW = dense ? cols * 27 + 29 : cols * 39 + 40, fit = Math.max(1, Math.floor(580 / (plateW + 20)));
    const per = Math.ceil(plates.length / Math.ceil(plates.length / fit)), lines = [];
    for (let i = 0; i < plates.length; i += per) lines.push(`<div class="teach-eg-line">${plates.slice(i, i + per).join("")}</div>`);
    return wrap(`teach-equalgroups${dense ? " is-dense" : ""}`, `<div class="teach-eg-row" role="img" aria-label="${dealt != null ? `${dealt} shared so far into ${groups} groups` : `${groups} groups of ${size}`}${left ? ` and ${left} left over` : ""}">${lines.join("")}</div>`, label);
  });

  // ---- barModel: parts laid into a tray that is exactly as long as the whole ----
  register("barModel", function ({ whole = null, parts = [], label = null, unit = "" }, ctx) {
    const W = lineW() - 40, x0 = 14, x1 = W - 22, H = 66, y = 40;
    const sum = parts.reduce((s, p) => s + (p.value || 0), 0) || 1;
    const named = typeof whole === "string" && whole !== "?";   // a letter for the number to find: "n"
    const open = whole === "?" || whole == null || named; // whole: number, "?", a letter or left out
    const total = Math.max(sum, open ? 0 : whole), px = (x1 - x0) / total;
    const amount = (v) => unit === "$" ? `$${v}` : `${v}${unit}`;
    const out = [K.tray({ x: x0, y, w: x1 - x0, h: H })];
    let x = x0;
    parts.forEach((p, i) => {
      const w = (p.value || 0) * px, c = p.color || SERIES[i % SERIES.length], txt = String(p.label || amount(p.value));
      if (txt.trim() === "?") {
        out.push(K.well({ x: x + 2, y: y + 2, w: w - 4, h: H - 4, c: "#ffe3ea", dash: COL.coral }) + unknown(x + w / 2, y + H / 2, 34));
      } else {
        const s = [20, 17, 16].find((q) => textW(txt, q) < w - 10);
        out.push(K.block({ x: x + 1.5, y: y + 3, w: w - 3, h: H - 6, c, d: 7, r: 7, cls: "fb-shade", delay: 200 + i * 220,
          extra: s ? K.text(x + w / 2, y + H / 2 + s * .35, txt, { s }) : "" }));
        // Too narrow to hold its own label: the label goes above, on a leader.
        if (!s) {
          const lx = Math.max(x0 + textW(txt, 16) / 2, Math.min(x1 - textW(txt, 16) / 2, x + w / 2));
          out.push(`<line x1="${n(x + w / 2)}" y1="${y - 12}" x2="${n(x + w / 2)}" y2="${y + 4}" stroke="${SOFT}" stroke-width="2"/>` + K.text(lx, 16, txt, { s: 16 }));
        }
      }
      x += w;
    });
    // What the parts don't cover is left visibly empty: that gap IS the answer.
    if (total - sum > 0) out.push(K.well({ x: x + 3, y: y + 2, w: x1 - x - 5, h: H - 4, c: "#ffe3ea", dash: COL.coral }) + unknown((x + x1) / 2, y + H / 2, 34));
    const showWhole = whole != null || (ctx && ctx.practice);
    if (showWhole) {
      const by = y + H + 26;
      out.push(`<path d="M${x0} ${by - 9}v9H${x1}v-9" fill="none" stroke="${SOFT}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`);
      const found = parts.some((p) => String(p.label).trim() === "?");
      out.push(whole != null || !found
        ? K.chip((x0 + x1) / 2, by + 2, named ? whole : open ? "?" : amount(whole), { s: 20, c: open ? "#ffd5de" : COL.sun, ink: open ? "#b3204a" : INK, min: 48 }) : "");
    }
    return wrap("teach-barmodel teach-fraction", K.svg(W, y + H + (showWhole ? 52 : 26), out.join(""),
      `Bar model: ${parts.map((p) => p.label || p.value).join(", ")}${whole != null ? `; whole bar is ${amount(whole)}` : ""}`), label);
  });

  // ==========================================================================
  // Function machine
  // ==========================================================================
  register("functionTable", function (params = {}) {
    const { rule = null, rows = [], activeRowIdx = null, machine = null, autoPlay = false, caption = null } = params;
    const known = (v) => v !== null && v !== undefined && v !== "?";

    function stage(active, mach) {
      const slot = (x, on, val, col, word) => {
        const ok = known(val), c = !on ? "#ffffff" : ok ? col : COL.coral;
        return K.text(x + 39, 56, word, { s: 19, c: SOFT }) + (on
          ? K.tile({ x, y: 68, w: 78, h: 70, c, t: 7, r: 14, extra: K.text(x + 39, 116, ok ? val : "?", { s: [36, 36, 36, 28, 25][Math.min(4, String(val).length)] }) })
          : K.well({ x, y: 68, w: 78, h: 70, r: 14, c: "#f3edff" }));
      };
      const arrow = (x) => `<path d="M${x} 104h20" stroke="${SOFT}" stroke-width="7" stroke-linecap="round"/><polygon points="${x + 18},92 ${x + 36},104 ${x + 18},116" fill="${SOFT}"/>`;
      const rc = rule ? COL.sun : COL.coral, txt = rule ? `${rule.op} ${rule.n}` : "?";
      const rollers = Array.from({ length: 11 }, (_, i) => `<circle cx="${32 + i * 36}" cy="166" r="7" fill="${K.paint("ball", "#9a8bbf")}"/>`).join("");
      const svgM = K.svg(424, 200, `${K.shadow(212, 184, 206, 12)}
        ${K.tile({ x: 8, y: 146, w: 408, h: 13, c: COL.slate, t: 5, r: 7 })}${rollers}
        <g class="ft-in-tile">${slot(18, !!mach, mach ? mach.in : null, COL.blue, "IN")}</g>${arrow(102)}
        <g class="ft-rule-box${rule ? "" : " ft-rule-unknown"}">
          ${K.machineBox(150, 20, txt, rc)}
        </g>${arrow(288)}
        <g class="ft-out-tile">${slot(330, !!(mach && mach.showOut), mach ? mach.out : null, COL.mint, "OUT")}</g>`,
        `Function machine. Rule: ${txt}.${mach ? ` In: ${known(mach.in) ? mach.in : "unknown"}.` : ""}${mach && mach.showOut ? ` Out: ${known(mach.out) ? mach.out : "unknown"}.` : ""}`, { max: 440, cls: "ft-machine-svg" });
      const cell = (v, cls) => `<span class="ft-cell ${known(v) ? cls : "is-unknown"}">${known(v) ? v : "?"}</span>`;
      const table = `<div class="ft-grid" role="table" aria-label="In and out table">
        <div class="ft-row ft-head" role="row"><span role="columnheader">IN</span><span role="columnheader">OUT</span></div>
        ${rows.map((r, i) => `<div class="ft-row${active === i ? " is-active" : active != null ? " is-quiet" : ""}" role="row">${cell(r.in, "is-in")}<i aria-hidden="true">→</i>${cell(r.out, "is-out")}</div>`).join("")}</div>`;
      return `<div class="ft-stage"><div class="ft-machine">${svgM}</div>${rows.length ? `<div class="ft-table">${table}</div>` : ""}</div>`;
    }

    const node = wrap("teach-functiontable", stage(activeRowIdx, machine) + (caption ? `<div class="tv-label">${caption}</div>` : ""));
    if (!autoPlay || !rows.length) return node;

    // Plays the rows through ONCE at a steady beat, then rests on the whole
    // table. An endless loop would keep pulling the eye away from the numbers.
    const again = h("button", { class: "btn tv-replay" }, "▶ Run the machine");
    let timer = null;
    const put = (html) => { const old = node.querySelector(".ft-stage"); if (old) old.outerHTML = html; };
    const play = () => {
      clearInterval(timer);
      let i = 0;
      again.disabled = true;
      const tick = () => {
        if (!node.isConnected) { clearInterval(timer); return; }
        if (i >= rows.length) {
          clearInterval(timer); put(stage(null, machine));
          again.disabled = false; again.textContent = "↻ Run it again"; return;
        }
        put(stage(i, { in: rows[i].in, out: rows[i].out, showOut: true })); i++;
      };
      tick(); timer = setInterval(tick, 1700);
    };
    again.addEventListener("click", play);
    node.appendChild(again);
    const quiet = document.body.classList.contains("calm-mode") || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (!quiet) setTimeout(() => { if (node.isConnected) play(); }, 700);
    return node;
  });

  // ==========================================================================
  // Fractions
  // ==========================================================================
  // `num`/`numer` are both accepted. `wholes: N` shows N uncut wholes (5 = 5/1),
  // all the same size, one under the other: a whole that shrinks when there are
  // more of them would look like one bar being cut up.
  register("fractionBar", function (params = {}) {
    const { color = COL.coral, label = null, wholes = null, cuts = null } = params;
    const denom = Math.max(1, params.denom != null ? params.denom : 4);
    const num = params.num != null ? params.num : params.numer != null ? params.numer : 1;
    const W = 600, x0 = 16, y = 20, H = 74, room = W - 40;
    if (Number.isInteger(wholes) && wholes >= 1) {
      const pitch = 66, bh = 38, w = 440;
      const bars = Array.from({ length: wholes }, (_, i) => K.text(22, y + i * pitch + 28, i + 1, { s: 24, c: SOFT }) + K.fractionTray(56, y + i * pitch, w, bh, 1, 1, color, 200 + i * 220));
      return wrap("teach-fraction", K.svg(w + 80, y + wholes * pitch, bars.join(""), `${wholes} whole bar${wholes > 1 ? "s" : ""}, all the same size`), label);
    }
    // `cuts`: relative sizes of UNEQUAL pieces — what a fair cut is not.
    if (cuts) {
      const sum = cuts.reduce((a, b) => a + b, 0);
      let at = x0;
      const pieces = cuts.map((c) => { const pw = room * c / sum, art = K.well({ x: at + 1.5, y: y + 2, w: pw - 3, h: H - 4, r: 6 }); at += pw; return art; });
      return wrap("teach-fraction", K.svg(W, y + H + 30, K.tray({ x: x0, y, w: room, h: H }) + pieces.join(""), `A bar cut into ${cuts.length} pieces of different sizes`), label);
    }
    // More than one whole: draw as many whole trays as the fraction needs.
    const trays = Math.max(1, Math.ceil(num / denom)), gap = 28, w = (room - gap * (trays - 1)) / trays;
    const bars = Array.from({ length: trays }, (_, t) => K.fractionTray(x0 + t * (w + gap), y, w, H, Math.max(0, num - t * denom), denom, color, 200 + t * denom * 220));
    return wrap("teach-fraction", K.svg(W, y + H + 30, bars.join(""), `Fraction bar: ${num} of ${denom} equal parts shaded`), label);
  });

  // Same-length trays, one above the other, with a guide dropped from the end
  // of each shaded part so the two lengths can be compared by eye. `third` adds
  // one more bar for "which of these three …?". `half` draws one bold line at 1/2
  // through all bars instead: is each bar longer or shorter than a half?
  register("fractionBarPair", function ({
    top = { numer: 1, denom: 2 }, bottom = { numer: 1, denom: 3 }, third = null, topLabel = null, bottomLabel = null, label = null,
    topColor = COL.coral, bottomColor = COL.blue, thirdColor = COL.mint, half = false,
  }) {
    const W = lineW() - 20, x0 = 98, w = W - x0 - 24, H = 60, y1 = half ? 52 : 20, y2 = y1 + 102, yEnd = third ? y2 + 102 : y2;
    const row = (f, c, y, lbl, base) => {
      const d = Math.max(1, f.denom | 0), k = Math.max(0, Math.min(d, f.numer | 0)), end = x0 + w * k / d;
      return { end, art: K.text(42, y + H / 2 + 9, lbl != null ? lbl : `${k}/${d}`, { s: lbl != null && String(lbl).length > 5 ? 17 : 27 }) + K.fractionTray(x0, y, w, H, k, d, c, base) };
    };
    const a = row(top, topColor, y1, topLabel, 200), b = row(bottom, bottomColor, y2, bottomLabel, 700);
    const c = third ? row(third, thirdColor, yEnd, null, 1200) : null;
    const guide = (x, col) => `<line x1="${n(x)}" y1="${y1 - 12}" x2="${n(x)}" y2="${yEnd + H + 14}" stroke="${K.dark(col, .4)}" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round"/>`;
    const mid = x0 + w / 2, ends = (q, f, col) => f.numer > 0 ? guide(q.end, col) : "";
    const lines = half ? `<line x1="${mid}" y1="${y1 - 16}" x2="${mid}" y2="${yEnd + H + 16}" stroke="#fff" stroke-width="10" stroke-linecap="round"/><line x1="${mid}" y1="${y1 - 16}" x2="${mid}" y2="${yEnd + H + 16}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` + K.chip(mid, 20, "1/2", { s: 20, c: COL.sun })
      : (c ? ends(c, third, thirdColor) : "") + ends(a, top, topColor) + ends(b, bottom, bottomColor);
    return wrap("teach-fraction teach-fraction-pair", K.svg(W, yEnd + H + 30, a.art + b.art + (c ? c.art : "") + lines,
      `Compare ${top.numer}/${top.denom} and ${bottom.numer}/${bottom.denom}${third ? ` and ${third.numer}/${third.denom}` : ""}${half ? ", with a line at one half" : ""}`), label);
  });

  //   jumps: n   n arcs of one part each, from 0: "3/4 is three jumps of 1/4"
  //   above: d   a second line on top, cut into d parts, joined to this one at the
  //              marked place: two names for one point
  register("fractionNumline", function ({ denom = 4, markAt = null, labelEvery = true, label = null, max = 1, jumps = 0, above = null }, ctx) {
    const wholes = Math.max(1, max | 0), total = denom * wholes, W = lineW(), pad = 40, len = W - pad * 2, px = len / total;
    const arc = jumps ? Math.min(46, 18 + px * .36) : 0, y = above ? 150 : (jumps ? arc + 26 : 8) + (markAt != null ? 64 : 0) + 14;
    const X = (i) => pad + i * px, out = [];
    // One line cut into `parts` per whole, with part `hot` lit up.
    const line = (at, parts, hot) => {
      const all = parts * wholes, gap = len / all, wide = (t, s) => textW(t, s) + 6 > gap;
      out.push(rail(pad, pad + len, at));
      for (let i = 0; i <= all; i++) {
        const x = pad + i * gap, isWhole = i % parts === 0, name = isWhole ? String(i / parts) : `${i}/${parts}`;
        out.push(`<line x1="${n(x)}" y1="${at - (isWhole ? 11 : 7)}" x2="${n(x)}" y2="${at + (isWhole ? 11 : 7)}" stroke="${isWhole ? INK : SOFT}" stroke-width="${isWhole ? 4.5 : 3}" stroke-linecap="round"/>`);
        if (!isWhole && !labelEvery && i !== hot) continue;
        const s = isWhole ? 22 : gap < 42 ? 15 : 18, low = !isWhole && i % 2 === 1 && wide(name, s) ? 22 : 0;
        if (i === hot) {
          const hide = asked(ctx, name) || (isWhole && asked(ctx, `${i}/${parts}`));
          out.push(K.chip(x, at + 36 + low, hide ? "?" : name, { s, c: hide ? "#ffd5de" : COL.sun, ink: hide ? "#b3204a" : INK }));
        } else out.push(K.text(x, at + 42 + low, name, { s, c: isWhole ? INK : SOFT }));
      }
    };
    if (above) {
      const x = X(markAt || 0);
      line(26, above, (markAt || 0) * above / denom);
      out.push(`<path d="M${n(x)} 82V${y - 14}m-8 -9l8 10l8 -10" fill="none" stroke="${K.dark(COL.sun, .34)}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`);
    }
    line(y, denom, markAt);
    for (let i = 0; i < jumps; i++) out.push(hop(X(i), X(i + 1), y - 9, arc, px >= 44 ? String(i + 1) : "", 200 + i * 280));
    if (markAt != null && !above) out.push(marker(X(markAt), y - 10, 32));
    const two = !labelEvery ? 0 : [...Array(total).keys()].some((i) => i % denom && textW(`${i}/${denom}`, px < 42 ? 15 : 18) + 6 > px) ? 22 : 0;
    return wrap("teach-numline", K.svg(W, y + 62 + two, out.join(""), `Number line from 0 to ${wholes}, each whole cut into ${denom} equal parts${markAt != null ? `, marker on part ${markAt}` : ""}${jumps ? `, ${jumps} jumps from 0` : ""}${above ? `, with the same line cut into ${above} parts above it` : ""}`), label);
  });

  // ==========================================================================
  // Geometry
  // ==========================================================================
  register("shapeGrid", function ({ shapes = [], label = null }) {
    const size = [0, 230, 170, 140][shapes.length] || 112;
    const tiles = shapes.map((s) => `<div class="teach-shape-tile" style="width:${size + 16}px">${K.svg(size + 16, size + 16, K.shape(s.kind, 8, 4, size, s.fill || COL.berry), s.kind)}
      <div class="tv-label">${s.name || s.kind || "?"}</div></div>`);
    return wrap("teach-shapegrid", `<div class="teach-shape-row">${tiles.join("")}</div>`, label);
  });

  // highlight: "sides" | "angles" (square corners get a square mark, others an
  // arc) | "parallel" (each parallel pair shares a colour and an arrow count)
  // lean: a rhombus standing on a side (a square that leans), not on a corner
  register("quadShape", function ({ kind = "square", label = null, highlight = null, lean = false }) {
    const S = 280, x = 20, y = 8, k = lean && kind === "rhombus" ? "rhombus-lean" : K.has(kind) ? kind : "quadrilateral", pts = K.shapePoints(k, x, y, S);
    const out = [K.shape(k, x, y, S, COL.lilac, { t: 9, sw: 5 })];
    const edge = (i) => [pts[i], pts[(i + 1) % 4]], lit = [].concat(highlight || []);   // "parallel", or ["parallel", "angles"]
    if (lit.includes("sides")) {
      [0, 1, 2, 3].forEach((i) => { const [p, q] = edge(i); out.push(K.tube(`M${n(p[0])} ${n(p[1])}L${n(q[0])} ${n(q[1])}`, COL.coral, 9)); });
      [0, 1, 2, 3].forEach((i) => { const [p, q] = edge(i); out.push(K.chip((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, i + 1, { s: 16, min: 28 })); });
    }
    if (lit.includes("parallel")) {
      const dirOf = (i) => { const [p, q] = edge(i); return Math.atan2(q[1] - p[1], q[0] - p[0]); };
      [[0, 2, COL.blue, 1], [1, 3, COL.coral, 2]].forEach(([i, j, c, arrows]) => {
        if (Math.abs(Math.sin(dirOf(i) - dirOf(j))) > .02) return;
        [i, j].forEach((e) => {
          const [p, q] = edge(e); let a = dirOf(e) * 180 / Math.PI;
          if (a > 90.1 || a <= -90) a += 180;           // both arrows of a pair point the same way
          out.push(K.tube(`M${n(p[0])} ${n(p[1])}L${n(q[0])} ${n(q[1])}`, c, 9));
          const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
          for (let t = 0; t < arrows; t++) out.push(`<path d="M-8 -12L6 0L-8 12" transform="translate(${n(mx)} ${n(my)}) rotate(${n(a)}) translate(${t * 14 - (arrows - 1) * 7} 0)" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`);
        });
      });
    }
    if (lit.includes("angles")) pts.forEach((p, i) => {
      const u = (q) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / L, (q[1] - p[1]) / L]; };
      const a = u(pts[(i + 3) % 4]), b = u(pts[(i + 1) % 4]), right = Math.abs(a[0] * b[0] + a[1] * b[1]) < .02, r = right ? 30 : 36;
      const A = [p[0] + a[0] * r, p[1] + a[1] * r], B = [p[0] + b[0] * r, p[1] + b[1] * r];
      out.push(right
        ? `<path d="M${n(p[0])} ${n(p[1])}L${n(A[0])} ${n(A[1])}L${n(A[0] + b[0] * r)} ${n(A[1] + b[1] * r)}L${n(B[0])} ${n(B[1])}Z" fill="${COL.sun}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`
        : `<path d="M${n(p[0])} ${n(p[1])}L${n(A[0])} ${n(A[1])}A${r} ${r} 0 0 ${a[0] * b[1] - a[1] * b[0] > 0 ? 1 : 0} ${n(B[0])} ${n(B[1])}Z" fill="${COL.sun}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`);
    });
    return wrap("teach-quadshape", K.svg(S + 40, S + 28, out.join(""), label || kind), label);
  });

  // sides: prints how long the top and the left side are
  register("areaGrid", function ({ rows = 3, cols = 4, filled = null, label = null, sides = false }) {
    const c = 50, pad = 18, g = sides ? 34 : 0, out = [K.tray({ x: pad, y: pad, w: cols * c, h: rows * c, rim: 9 })];
    const on = (i) => filled == null ? true : Array.isArray(filled) ? filled.includes(i) : i < filled;
    for (let i = 0; i < rows * cols; i++) {
      const x = pad + (i % cols) * c, y = pad + Math.floor(i / cols) * c;
      out.push(on(i)
        ? K.tile({ x: x + 1.5, y: y + 1, w: c - 3, h: c - 6, c: COL.sun, t: 4, r: 6, cls: "ag-tile", delay: 200 + i * 60 })
        : K.well({ x: x + 1.5, y: y + 1.5, w: c - 3, h: c - 3, r: 6 }));
    }
    const W = cols * c + pad * 2, H = rows * c + pad * 2 + 16;
    if (sides) out.push(K.chip(pad + cols * c / 2, -14, cols, { s: 20, c: "#fff" }), K.chip(-16, pad + rows * c / 2, rows, { s: 20, c: "#fff" }));
    return wrap("teach-areagrid", K.svg(W + g, H + g, out.join(""), `${rows} rows of ${cols} square tiles`, { x: -g, y: -g, max: (W + g) * 1.2 }), label);
  });

  // The edge is the subject, so the edge is the solid thing: a fence with one
  // post per unit. `hide: "w" | "h" | "both"` hides a length; `traceEdge` is the
  // edge being walked (0 top, 1 right, 2 bottom, 3 left), or a list of edges.
  register("perimeterShape", function ({ w = 5, h: hh = 3, traceEdge = null, label = null, hide = null, unit = "" }) {
    const u = Math.min(58, 440 / w, 230 / hh), pw = w * u, ph = hh * u, room = unit ? 24 : 0, x = 56 + room, y = 48;
    const secret = hide, traced = traceEdge == null ? [] : [].concat(traceEdge), more = narrow() && pw > 300 ? 6 : 0;   // a wide fence shrinks a lot on a phone, its numbers must not
    const c1 = [[x, y], [x + pw, y], [x + pw, y + ph], [x, y + ph]];
    const out = [K.shadow(x + pw / 2, y + ph + 12, pw / 2 + 24, 12),
      `<rect x="${n(x)}" y="${n(y)}" width="${n(pw)}" height="${n(ph)}" rx="4" fill="${K.paint("well", "#dff5e6")}"/>`];
    const edges = [0, 1, 2, 3].map((i) => ({ i, p: c1[i], q: c1[(i + 1) % 4], len: i % 2 ? hh : w, unknown: secret === "both" || secret === (i % 2 ? "h" : "w") }));
    // Lit edge last, so its glow is never cut by a neighbour.
    edges.sort((a, b) => traced.includes(a.i) - traced.includes(b.i)).forEach(({ i, p, q, len, unknown: unk }) => {
      const lit = traced.includes(i), c = lit ? COL.coral : COL.berry;
      out.push(K.tube(`M${n(p[0])} ${n(p[1])}L${n(q[0])} ${n(q[1])}`, c, lit ? 14 : 9));
      if (!unk) for (let t = 0; t <= len; t++) {
        const px = p[0] + (q[0] - p[0]) * t / len, py = p[1] + (q[1] - p[1]) * t / len;
        out.push(`<circle cx="${n(px)}" cy="${n(py)}" r="${u < 24 ? 3.4 : 5}" fill="#fff" stroke="${K.dark(c, .4)}" stroke-width="2"/>`);
      }
      const ox = [0, 34 + room / 2, 0, -34 - room / 2][i], oy = [-28, 0, 32, 0][i];
      out.push(K.chip((p[0] + q[0]) / 2 + ox, (p[1] + q[1]) / 2 + oy, unk ? "?" : len + unit,
        { s: (lit ? 22 : 18) + more, c: unk ? "#ffd5de" : lit ? COL.sun : "#fff", ink: unk ? "#b3204a" : INK }));
    });
    const W = pw + 112 + room * 2, H = ph + 106;
    return wrap("teach-perimeter", K.svg(W, H, out.join(""), secret ? `Rectangle fence, one side length is hidden` : `Rectangle ${w}${unit} by ${hh}${unit}`, { max: Math.max(320, W * 1.1) }), label);
  });

  // ==========================================================================
  // Time and money  (rulers, scales and jugs: measureViz.js)
  // ==========================================================================
  // The minute hand stops just short of the numbers: the number a hand points
  // to is exactly what the child has to read, so it must never be covered.
  // Minute hand is long and purple, hour hand is short and dark — on every
  // clock in the app. Start / end clocks differ by the colour of their rim.
  function clockFace(rim) {
    const c = 120, r = 96, out = [K.shadow(c, 236, 78, 11),
      `<circle cx="${c}" cy="${c + 6}" r="${r + 14}" fill="${K.dark(rim, .36)}"/><circle cx="${c}" cy="${c}" r="${r + 14}" fill="${K.paint("face", rim)}"/>
       <circle cx="${c}" cy="${c}" r="${r + 1}" fill="${K.dark(rim, .3)}"/><circle cx="${c}" cy="${c + 1.5}" r="${r}" fill="#fffdf8"/>`];
    for (let i = 0; i < 60; i++) {
      const a = i * 6 * Math.PI / 180, five = i % 5 === 0, r1 = five ? r - 8 : r - 6;
      out.push(`<line x1="${n(c + r1 * Math.sin(a))}" y1="${n(c - r1 * Math.cos(a))}" x2="${n(c + (r - 3) * Math.sin(a))}" y2="${n(c - (r - 3) * Math.cos(a))}" stroke="${five ? INK : "#b9aede"}" stroke-width="${five ? 4 : 2}" stroke-linecap="round"/>`);
      if (five) out.push(K.text(c + (r - 20) * Math.sin(a), c - (r - 20) * Math.cos(a) + 7, i === 0 ? 12 : i / 5, { s: 20 }));
    }
    return out.join("");
  }
  // The resting angle is an inline transform; the sweep animation only plays on
  // top. Without it, Calm mode (no animation) would leave both hands at 12.
  function clockHands(H, M, shortOnly) {
    const hd = (H % 12) * 30 + M / 2, md = M * 6;
    const hand = (cls, deg, len, w, c) => `<g class="${cls}" style="--hand-deg:${deg}deg;transform-origin:120px 120px;transform:rotate(${deg}deg)">
      <line x1="120" y1="126" x2="120" y2="${120 - len}" stroke="${K.dark(c, .3)}" stroke-width="${w + 3}" stroke-linecap="round"/>
      <line x1="120" y1="126" x2="120" y2="${120 - len}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/></g>`;
    return (shortOnly ? "" : hand("clock-min-hand", md, 61, 6.5, "#8f6df2")) + hand("clock-hour-hand", hd, 38, 10, "#4b3a78") +
      `<circle cx="120" cy="120" r="9" fill="${K.paint("ball", COL.sun)}" stroke="${INK}" stroke-width="2"/>`;
  }
  //   sweep:      shade the part of the hour the long hand travels, in minutes
  //   fromStart:  with sweep, leave the hands at the start time (hour:00), so the
  //               child reads where the shaded minutes end
  //   noLongHand: the short hand only, for "where does the long hand point?"
  function analogClock({ hour = 3, minute = 0, sweep = 0, fromStart = false, noLongHand = false }, rim = COL.berry, max = 270) {
    if (noLongHand) {
      return K.svg(240, 248, clockFace(rim) + clockHands(hour, minute, true), "Clock with only the short hand", { max });
    }
    if (sweep) {
      const a = sweep * 6 * Math.PI / 180, r = 63;
      const pie = sweep >= 60 ? `<circle cx="120" cy="120" r="${r}" fill="${COL.sun}" opacity=".75"/>`
        : `<path d="M120 120V${120 - r}A${r} ${r} 0 ${sweep > 30 ? 1 : 0} 1 ${n(120 + r * Math.sin(a))} ${n(120 - r * Math.cos(a))}Z" fill="${COL.sun}" opacity=".75"/>`;
      return K.svg(240, 248, clockFace(rim) + pie + (fromStart ? clockHands(hour, 0) : clockHands(12, sweep % 60)),
        fromStart ? `Clock at ${hour}:00 with the next ${sweep} minutes shaded` : "Clock with the long hand's path shaded", { max });
    }
    return K.svg(240, 248, clockFace(rim) + clockHands(hour, minute), `Clock showing ${hour}:${String(minute).padStart(2, "0")}`, { max });
  }
  function digitalClock({ hour = 3, minute = 0, ampm = null }, rim = COL.berry, max = 300) {
    const face = `${hour}:${String(minute).padStart(2, "0")}`;
    return K.svg(290, 168, `${K.shadow(145, 152, 128, 11)}
      <rect x="44" y="132" width="30" height="16" rx="7" fill="${K.dark(rim, .4)}"/><rect x="212" y="132" width="30" height="16" rx="7" fill="${K.dark(rim, .4)}"/>
      ${K.block({ x: 12, y: 24, w: 252, h: 114, c: rim, d: 16, r: 22 })}
      <rect x="28" y="42" width="220" height="78" rx="12" fill="#1d1440"/><rect x="28" y="42" width="220" height="34" rx="12" fill="#fff" opacity=".07"/>
      <text x="${ampm ? 118 : 138}" y="101" text-anchor="middle" font-family="Fredoka, system-ui, sans-serif" font-size="58" font-weight="600" letter-spacing="3" fill="#ffe27a">${face}</text>
      ${ampm ? K.text(218, 100, ampm, { s: 20, c: "#c4b5fd" }) : ""}`, `Digital clock showing ${face}${ampm ? " " + ampm : ""}`, { max });
  }
  register("clock", (p) => wrap("teach-clock", analogClock(p), p.label));
  register("digitalClock", (p) => wrap("teach-digital-clock", digitalClock(p), p.label));
  register("clockPair", function ({
    mode = "analog", start = { hour: 2, minute: 0 }, end = { hour: 5, minute: 0 },
    startLabel = "Start", endLabel = "End", arrowText = "", label = null,
  }) {
    const face = (t, digital, rim) => (digital ? digitalClock : analogClock)({ hour: t.hour, minute: t.minute || 0 }, rim, digital ? 230 : 220);
    return wrap("teach-clock-pair", `<div class="teach-clock-pair-row">
        <div class="teach-clock-pair-side is-start"><div class="teach-clock-pair-cap">${startLabel}</div>${face(start, mode === "digital", COL.mint)}</div>
        <div class="teach-clock-pair-arrow"><span aria-hidden="true">➜</span>${arrowText ? `<b>${arrowText}</b>` : ""}</div>
        <div class="teach-clock-pair-side is-end"><div class="teach-clock-pair-cap">${endLabel}</div>${face(end, mode !== "analog", COL.coral)}</div>
      </div>`, label);
  });

  //   ticks: extra times to print on the line, with no hop drawn
  //   hide:  times shown as "?" because the lesson has not found them yet
  register("timeline", function ({ start = "9:00", end = "11:30", hops = [], ticks = [], hide: unknownTimes = [], label = null }, ctx) {
    const min = (t) => { const [a, b] = String(t).split(":").map(Number); return a * 60 + (b || 0); };
    const s = min(start), at = (t) => { const v = min(t); return v < s ? v + 720 : v; };   // 11:00 → 1:00 wraps past 12
    const span = Math.max(1, at(end) - s), W = lineW(), pad = 46, y = hops.length ? 106 : 40;
    const X = (t) => pad + (at(t) - s) / span * (W - pad * 2), out = [rail(pad, W - pad, y, "#cfe9fb")];
    const times = [...new Set([start, ...ticks, ...hops.flatMap((q) => [q.from, q.to]), end])].sort((a, b) => at(a) - at(b));
    let lastX = -99, low = false;
    times.forEach((t) => {
      const x = X(t), hide = asked(ctx, t) || unknownTimes.includes(t);
      low = x - lastX < 62 ? !low : false; lastX = x;
      out.push(`<line x1="${n(x)}" y1="${y - 10}" x2="${n(x)}" y2="${y + (low ? 42 : 12)}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`);
      const ends = t === start || t === end;
      out.push(K.chip(x, y + (low ? 60 : 34), hide ? "?" : t, { s: 18, c: hide ? "#ffd5de" : t === start ? "#b9f3da" : t === end ? "#ffc9d5" : "#fff", ink: hide ? "#b3204a" : INK, min: ends ? 58 : 50 }));
    });
    hops.forEach((q, i) => {
      const fx = X(q.from), tx = X(q.to), txt = String(q.text || "").replace(/([a-z]+)$/i, " $1");
      out.push(hop(fx, tx, y - 9, Math.min(52, 26 + (tx - fx) * .16), txt, 200 + i * 320));
    });
    return wrap("teach-timeline teach-numline", K.svg(W, y + 84, out.join(""), `Timeline from ${[start, end].map((t) => asked(ctx, t) || unknownTimes.includes(t) ? "an unknown time" : t).join(" to ")}`), label);
  });

  // ---- coins: real relative sizes, real metal colours, value on the face ----
  const COINS = {
    quarter: { d: 84, v: 25, c: "#b9c0cf", name: "quarter" }, nickel: { d: 73, v: 5, c: "#aab2c2", name: "nickel" },
    penny: { d: 66, v: 1, c: "#d98a58", name: "penny" }, dime: { d: 62, v: 10, c: "#c6ccd9", name: "dime" },
  };
  function coinSvg(kind, zoom = 1) {
    const q = COINS[kind] || COINS.penny, r = q.d / 2 - 3, m = q.d / 2;
    const reeds = kind === "quarter" || kind === "dime" ? `stroke="${K.dark(q.c, .42)}" stroke-width="3" stroke-dasharray="1.6 2.4"` : `stroke="${K.dark(q.c, .3)}" stroke-width="2"`;
    return `<svg viewBox="0 0 ${q.d} ${q.d + 6}" width="${Math.round(q.d * zoom)}" height="${Math.round((q.d + 6) * zoom)}" role="img" aria-label="${q.name}, ${q.v} cents">
      <circle cx="${m}" cy="${m + 4}" r="${r}" fill="${K.dark(q.c, .45)}"/><circle cx="${m}" cy="${m}" r="${r}" fill="${K.paint("metal", q.c)}" ${reeds}/>
      <circle cx="${m}" cy="${m}" r="${r - 6}" fill="${K.paint("metal", K.light(q.c, .18))}" stroke="${K.dark(q.c, .2)}" stroke-width="1.4"/>
      ${K.text(m, m + r * .24, `${q.v}¢`, { s: Math.round(r * .72), c: kind === "penny" ? "#4a1f08" : "#29304a" })}</svg>`;
  }
  function billSvg(v) {
    return `<svg viewBox="0 0 132 70" width="132" height="70" role="img" aria-label="${v} dollar bill">
      <rect x="2" y="6" width="128" height="60" rx="6" fill="#2f7d59"/><rect x="2" y="2" width="128" height="60" rx="6" fill="${K.paint("face", "#a9e3bf")}"/>
      <rect x="9" y="9" width="114" height="46" rx="4" fill="none" stroke="#3f8f69" stroke-width="2.4"/><circle cx="66" cy="32" r="19" fill="#e6f8ec" stroke="#3f8f69" stroke-width="2"/>
      ${K.text(66, 39, `$${v}`, { s: String(v).length > 1 ? 18 : 22, c: "#14523a" })}</svg>`;
  }
  // Few coins are shown large: the coin itself is what the lesson is about.
  // sizeFor: draw them as large as that many coins would be drawn.
  register("coinSet", function ({ coins = [], label = null, sizeFor = coins.length }) {
    const zoom = sizeFor === 1 ? 2.4 : sizeFor <= 3 ? 1.7 : sizeFor <= 5 ? 1.3 : 1;
    const items = coins.map((k, i) => `<span class="teach-coin" style="animation-delay:${200 + i * 80}ms">${/^\d+$/.test(k) ? billSvg(k) : coinSvg(k, zoom)}</span>`);
    return wrap(`teach-coinset${coins.length > 9 ? " is-dense" : ""}`, `<div class="teach-coin-row">${items.join("")}</div>`, label);
  });

  // ---- unitScale: how big one unit is next to another ----
  // The label already says the amount ("1000 g"), so it is printed as written.
  // When one side is many tiny pieces of the other (1 kg / 1000 g), it is drawn
  // as the SAME block cut up small: same amount, more pieces.
  register("unitScale", function ({ unitA = {}, unitB = {}, caption = "", note = null }) {
    const H = 150, base = 142;
    const cutUp = (me, other) => me.size <= 6 && me.count >= 12 && other.count > 0;
    const pane = (me, other, c) => {
      const lbl = String(me.label || ""), head = lbl.trim().split(/\s+/)[0], blocks = [];
      if (/^\?/.test(lbl.trim())) blocks.push(K.well({ x: 62, y: 34, w: 136, h: 100, r: 16, c: "#ffe3ea", dash: COL.coral }) + unknown(130, 84, 52));
      else if (isEmoji(head)) {
        const s = Math.max(34, Math.min(112, me.size * 1.6));
        blocks.push(K.shadow(130, base - 2, s * .5, 9) + `<text x="130" y="${n(base - s * .1)}" text-anchor="middle" font-size="${n(s)}">${head}</text>`);
      } else {
        const cut = cutUp(me, other), count = cut ? other.count : Math.min(me.count, 24);
        const s = cut ? Math.min(64, other.size) * 1.25 : Math.max(9, me.size * 1.25), gap = cut || me.size > 24 ? 14 : 5;
        const per = Math.max(1, Math.min(count, Math.floor(236 / (s + gap)))), rowW = per * (s + gap) - gap;
        for (let i = 0; i < count; i++) {
          const x = 130 - rowW / 2 + (i % per) * (s + gap), y = base - 6 - s - Math.floor(i / per) * (s + gap);
          let grid = "";
          if (cut) {
            const cols = 10, rows = /min/.test(lbl) ? 6 : 10;
            for (let k = 1; k < cols; k++) grid += `M${n(x + k * s / cols)} ${n(y)}v${n(s)}`;
            for (let k = 1; k < rows; k++) grid += `M${n(x)} ${n(y + k * s / rows)}h${n(s)}`;
          }
          blocks.push(K.block({ x, y, w: s, h: s, c, d: Math.max(3, s * .16), r: Math.min(6, s * .2), cls: "tv-pop", delay: 200 + i * 60, extra: grid ? `<path d="${grid}" stroke="#fff" stroke-width="1.6" opacity=".9"/>` : "" }));
        }
        blocks.unshift(K.shadow(130, base - 2, Math.max(30, rowW / 2 + 16), 9));
      }
      const say = isEmoji(head) && lbl.trim() === head ? "" : lbl.replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, "");
      return `<div class="tv-plate">${K.svg(260, H, blocks.join(""), lbl)}${say ? `<b>${say}</b>` : ""}</div>`;
    };
    const has = (q) => q && (q.count > 0 || String(q.label || "").trim());
    return wrap("teach-unitscale", `<div class="tv-plates">${has(unitA) ? pane(unitA, unitB, COL.berry) : ""}${has(unitB) ? pane(unitB, unitA, COL.coral) : ""}</div>
      ${caption ? `<div class="tv-label">${caption}</div>` : ""}${note ? `<div class="tv-note">${note}</div>` : ""}`);
  });

  // ==========================================================================
  // Data
  // ==========================================================================
  // Bars are stacks of unit cubes seen straight on. There is deliberately no
  // visible top face: on a tilted bar a child cannot tell which edge to read.
  // highlight: label of the bar the lesson is talking about right now.
  register("barChart", function ({ bars = [], yMax = null, label = null, highlight = null }, ctx) {
    const W = narrow() ? 420 : 600, x0 = 52, y0 = 268, top = 26, peak = yMax || Math.max(...bars.map((b) => b.value || 0), 1);
    const step = peak > 200 ? 100 : peak > 50 ? 10 : peak > 20 ? 5 : peak > 10 ? 2 : 1, max = Math.ceil(peak / step) * step, py = (y0 - top) / max;
    const slot = (W - x0 - 14) / Math.max(1, bars.length), bw = Math.min(74, slot * .62), out = [K.shadow(x0 + (W - x0) / 2, y0 + 12, (W - x0) / 2, 10)];
    for (let v = 0; v <= max; v += step) {
      const y = y0 - v * py;
      out.push(`<line x1="${x0}" y1="${n(y)}" x2="${W - 10}" y2="${n(y)}" stroke="${v ? "#d9cdf3" : SOFT}" stroke-width="${v ? 2 : 0}"/>` + K.text(x0 - 12, y + 6, v, { a: "end", s: 17, c: SOFT }));
    }
    bars.forEach((b, i) => {
      const hh = (b.value || 0) * py, x = x0 + i * slot + (slot - bw) / 2, c = b.color || SERIES[i % SERIES.length];
      let cuts = "";
      if (step === 1) for (let k = 1; k < b.value; k++) cuts += `M${n(x + 1)} ${n(y0 - k * py)}h${n(bw - 2)}`;
      out.push(`<g class="tv-rise" style="animation-delay:${200 + i * 160}ms">
        <rect x="${n(x)}" y="${n(y0 - hh)}" width="${n(bw)}" height="${n(hh)}" rx="5" fill="${K.paint("rod", c)}" stroke="${K.dark(c, .42)}" stroke-width="2"/>
        ${cuts ? `<path d="${cuts}" stroke="${K.dark(c, .3)}" stroke-width="2" opacity=".7"/>` : ""}</g>`);
      // In a question the height is what the child reads off the scale.
      if (!(ctx && ctx.practice)) out.push(K.chip(x + bw / 2, y0 - hh - 16, b.value, { s: 17, min: 32, c: highlight === b.label ? COL.sun : "#ffffff" }));
      out.push(K.text(x + bw / 2, y0 + 42, b.label || "", { s: isEmoji(b.label) ? 30 : 19 }));
    });
    out.push(K.tile({ x: x0 - 6, y: y0, w: W - x0 - 2, h: 8, c: COL.slate, t: 4, r: 4 }));
    const say = bars.map((b) => `${b.label}: ${b.value}`).join(", ");
    return wrap("teach-barchart", K.svg(W, y0 + 58, out.join(""), `Bar chart. ${say}`), label);
  });

  // Bundles of five sticks; at a fixed scale, so rows can be compared by length.
  function tallySvg(count, scale) {
    const stick = (x) => K.tube(`M${x} 10V70`, "#d9965a", 8), out = [];
    let x = 14, i = 0;
    for (let left = count; left > 0; left -= 5) {
      const k = Math.min(5, left), inner = Array.from({ length: Math.min(4, k) }, (_, j) => stick(x + j * 20)).join("") + (k === 5 ? K.tube(`M${x - 9} 62L${x + 69} 18`, "#c0703a", 8) : "");
      out.push(`<g class="teach-tally-bundle" style="animation-delay:${200 + i++ * 180}ms">${inner}</g>`);
      x += (k === 5 ? 80 : (k - 1) * 20) + 34;
    }
    const W = Math.max(60, x - 10);
    return K.svg(W, 84, out.join(""), `Tally marks showing ${count}`, { max: W * scale });
  }
  register("tally", function ({ count = 5, label = null }) {
    return wrap("teach-tally", tallySvg(count, 1.4), label);
  });

  // tallyChart — { rows: [{ label: "Foxes", count: 12 }, …] }
  register("tallyChart", function ({ rows = [], label = null }) {
    return wrap("teach-tallychart", rows.map((r) =>
      `<div class="tv-tray tc-row"><b class="tc-label">${r.label}</b><div class="tc-marks">${tallySvg(r.count, 0.92)}</div></div>`).join(""), label);
  });

  //   list, used: the measurements still to be plotted, the first `used` crossed off
  //   scale: { frac: true } prints 1 1/4 as a stacked fraction (grade4Viz.js)
  register("linePlot", function ({ min = 1, max = 8, step = 1, marks = [], unit = "", label = null, highlight = null, list = null, used = 0, scale = null }) {
    const Util = window.MR.Engines.Util, ticks = Util.steps(min, max, step), counts = {}, deep = scale && scale.frac ? 24 : 0;
    marks.forEach((m) => { counts[m] = (counts[m] || 0) + 1; });
    const col = ticks.length > 8 && narrow() ? 46 : 66, pad = 34, rowH = 30, W = pad * 2 + ticks.length * col, y = Math.max(3, ...Object.values(counts)) * rowH + 24, out = [];
    // Many ticks on a small screen: every second label, so that they can be read.
    const thin = ticks.length > 11 && narrow() ? 2 : 1;
    let k = 0;
    ticks.forEach((v, i) => {
      const x = pad + i * col + col / 2, lit = highlight != null && [].concat(highlight).some((q) => Number(q) === Number(v));
      if (lit) out.push(`<rect x="${x - col / 2 + 4}" y="4" width="${col - 8}" height="${y + 44 + deep}" rx="14" fill="#fff0b3" stroke="${COL.sun}" stroke-width="3"/>`);
    });
    out.push(rail(pad + col / 2, W - pad - col / 2, y));
    ticks.forEach((v, i) => {
      const x = pad + i * col + col / 2;
      for (let q = 0; q < (counts[v] || 0); q++) {
        const cy = y - 28 - q * rowH;
        out.push(`<g class="lp-mark" style="animation-delay:${200 + k++ * 80}ms">${K.tube(`M${x - 8} ${cy - 8}L${x + 8} ${cy + 8}M${x + 8} ${cy - 8}L${x - 8} ${cy + 8}`, COL.coral, 6)}</g>`);
      }
      out.push(`<line x1="${x}" y1="${y - 8}" x2="${x}" y2="${y + 8}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>` + (i % thin ? "" : deep ? window.MR.Grade4.frac(x, y + 42, Util.onScale(scale, v), { s: 18 }) : K.text(x, y + 39, v, { s: 21 })));
    });
    if (unit) out.push(K.text(W / 2, y + 66 + deep, unit, { s: 20, c: SOFT }));
    const row = list ? `<div class="lp-list" aria-label="Numbers to plot: ${list.join(", ")}. ${used} done.">${list.map((v, i) => `<span class="${i < used ? "is-used" : ""}">${v}</span>`).join("")}</div>` : "";
    return wrap("teach-lineplot", row + K.svg(W, y + (unit ? 78 : 54) + deep, out.join(""), `Line plot. ${ticks.filter((v) => counts[v]).map((v) => `${counts[v]} at ${v}`).join(", ") || "No marks yet"}`, { max: Math.min(640, W * 1.15) }), label);
  });

  // `label` replaces the key line. showTally:false for questions where the
  // running count would be the answer.
  register("skipCountPicto", function ({ icon = "🐝", scale = 3, count = 6, label = null, showTally = true }, ctx) {
    const cells = Array.from({ length: count }, (_, i) => `<div class="scp-cell" style="animation-delay:${200 + i * 90}ms"><span class="scp-icon">${icon}</span>${showTally ? `<span class="scp-tally${asked(ctx, (i + 1) * scale) ? " is-ask" : ""}">${asked(ctx, (i + 1) * scale) ? "?" : (i + 1) * scale}</span>` : ""}</div>`);
    return wrap("teach-skipcountpicto", `<div class="scp-row">${cells.join("")}</div>`, label || `Each ${icon}: ${scale}  ·  count by ${scale}s`);
  });

  // highlight: label of the row being read (or a list of them).
  //   row.more:  the row goes on for an unknown number of icons ("?")
  //   row.total: what the whole row is worth, printed at its end
  //   scale "?": the value of one icon is what the child has to find
  //   key: the words of the key, when they are not "Key: each 🐞 means 2"
  register("pictograph", function ({ rows = [], icon = "🐞", scale = 1, label = null, highlight = null, key = null }) {
    const lit = highlight == null ? [] : [].concat(highlight);
    let k = 0;
    const out = rows.map((r) => `<div class="teach-pg-row${lit.includes(r.label) ? " is-lit" : ""}"><span class="teach-pg-row-label">${r.label}</span><span class="teach-pg-row-icons">
      ${Array.from({ length: r.count }, () => `<span class="tv-item teach-pg-icon" style="animation-delay:${200 + k++ * 70}ms">${r.icon || icon}</span>`).join("")}${r.more ? `<span class="tv-item">…</span><span class="teach-pg-unknown">?</span>` : ""}</span>${r.total ? `<b class="teach-pg-total">${r.total}</b>` : ""}</div>`);
    return wrap("teach-pictograph", `<div class="teach-pg-rows">${out.join("")}</div>${key || scale !== 1 ? `<div class="teach-pg-key">${key || `Key: each ${icon} means ${scale}`}</div>` : ""}`, label);
  });

  // ==========================================================================
  // Practice questions
  // ==========================================================================
  // steps — a two-step story in order: a start amount, then each change, with an
  // empty "?" after every one. Nothing is worked out for the child.
  //   { start: "48 carrots", steps: [{ do: "− 9", why: "lost" }, { do: "+ 12", why: "pulled up" }] }
  // A lesson fills a box once that step is worked out: { do: "− 9", why: "lost", now: 39 }.
  register("steps", function ({ start = "", steps = [], label = null }) {
    return wrap("teach-steps", `<div class="tv-steps"><span class="tv-step-box">${start}</span>${steps.map((s, i) =>
      `<span class="tv-step"><span class="tv-step-do"><b>${s.do}</b><small>${s.why || ""}</small><i aria-hidden="true">➜</i></span><span class="tv-step-box${s.now == null ? " is-unknown" : ""}${i === steps.length - 1 ? " is-goal" : ""}">${s.now == null ? "?" : s.now}</span></span>`).join("")}</div>`, label);
  });

  // twoSides — "true or false?" equations: work out each side, then compare.
  register("twoSides", function ({ left = "", right = "", label = null }) {
    const side = (t, c) => `<div class="tv-side is-${c}"><b>${t}</b><span class="tv-step-box is-unknown">?</span></div>`;
    return wrap("teach-twosides", `<div class="tv-sides">${side(left, "a")}<span class="tv-sides-ask">same?</span>${side(right, "b")}</div>`, label);
  });

  // compareBars — two amounts side by side from the same starting line. What the
  // longer one has extra is the empty gap: that gap is "how many more".
  //   { a: { name: "Raccoon", value: 12 }, b: { name: "Owl", value: 7 }, gap: "?" | 5, unit: "cm" }
  // Up to 20, every bar is cut into ones so the extra can be counted.
  register("compareBars", function ({ a = {}, b = {}, gap = "?", unit = "", label = null }) {
    const W = lineW() - 40, H = 52, x1 = W - 16, big = Math.max(a.value, b.value, 1), small = Math.min(a.value, b.value);
    const x0 = Math.max(90, ...[a, b].map((r) => textW(r.name || "", 20) + 30)), px = (x1 - x0) / big, out = [], u = unit ? ` ${unit}` : "";
    [a, b].forEach((r, i) => {
      const y = 14 + i * (H + 24), w = r.value * px, c = [COL.berry, COL.blue][i];
      let cuts = "";
      if (big <= 20) for (let k = 1; k < r.value; k++) cuts += `M${n(x0 + k * px)} ${y + 1}v${H - 2}`;
      out.push(K.text(x0 - 14, y + H / 2 + 7, r.name || "", { a: "end", s: 20 }));
      out.push(K.block({ x: x0, y, w, h: H, c, d: 7, r: 7, cls: "fb-shade", delay: 200 + i * 260,
        extra: (cuts ? `<path d="${cuts}" stroke="${K.dark(c, .3)}" stroke-width="2" opacity=".55"/>` : "") }));
      // Both numbers sit at the left end, clear of the line where the bars part.
      out.push(K.chip(x0 + Math.min(w / 2, 46), y + H / 2, `${r.value}${u}`, { s: 20, c: "#fff", min: 44 }));
      if (r.value === small && small < big) {
        const gx = x0 + w + 9, gw = x1 - gx;
        out.push(gap === "?" ? K.well({ x: gx, y: y + 1, w: gw, h: H - 2, c: "#ffe3ea", dash: COL.coral }) + unknown(gx + gw / 2, y + H / 2, 32)
          : K.well({ x: gx, y: y + 1, w: gw, h: H - 2, c: "#fff0b3", dash: "#d9a400" }) + (gap === null ? "" : K.chip(gx + gw / 2, y + H / 2, `${gap}${u}`, { s: 20, c: COL.sun, min: 40 })));
      }
    });
    const top = 6, bottom = 14 + 2 * H + 24 + 10, ex = x0 + small * px;
    out.push(`<path d="M${n(ex + 4)} ${top}V${bottom}" stroke="${COL.coral}" stroke-width="3" stroke-dasharray="7 7" stroke-linecap="round"/>`);
    return wrap("teach-comparebars", K.svg(W, bottom + 6, out.join(""),
      `${a.name}: ${a.value}${u}. ${b.name}: ${b.value}${u}. ${gap === "?" ? "How many more?" : gap === null ? "" : `Difference: ${gap}${u}`}`), label);
  });

  // clues — riddle clues as separate cards, each with a picture of what to check.
  //   { clues: [{ check: "sides"|"corners"|"equal"|"square"|"parallel"|"uneven", text: "4 equal sides" }] }
  const CLUE = {
    sides: K.tube("M8 36L44 14", COL.blue, 7),
    corners: K.tube("M10 12V38H42", COL.berry, 5) + `<circle cx="10" cy="38" r="8" fill="${COL.coral}" stroke="${INK}" stroke-width="2"/>`,
    equal: K.tube("M8 17H44", COL.mint, 7) + K.tube("M8 35H44", COL.mint, 7),
    uneven: K.tube("M8 17H44", COL.peach, 7) + K.tube("M8 35H26", COL.peach, 7),
    square: K.tube("M12 8V40H44", COL.berry, 5) + `<path d="M12 26H26V40" fill="none" stroke="#d6335a" stroke-width="3.5"/>`,
    parallel: K.tube("M10 14L44 14", COL.coral, 6) + K.tube("M8 36L42 36", COL.coral, 6),
  };
  register("clues", function ({ clues = [], label = null }) {
    return wrap("teach-clues", `<div class="tv-clues">${clues.map((c) =>
      `<div class="tv-clue">${K.svg(52, 52, CLUE[c.check] || CLUE.sides, "", { role: 'aria-hidden="true"' })}<b>${c.text}</b></div>`).join("")}</div>`, label);
  });

  // ==========================================================================
  // Story
  // ==========================================================================
  // picture: a second viz spec that draws the story's own amounts under the text.
  register("storyProblem", function ({ scene = "🐿️", story = "", chips = [], highlight = null, label = null, picture = null }, ctx) {
    const pic = picture ? window.MR.Viz.render(picture, ctx) : null;
    const id = window.MR.Art && window.MR.Art.picture(scene);
    const art = id ? window.MR.Art.img(id, { cls: "teach-story-art" }) : `<span class="teach-story-emoji">${scene}</span>`;
    // The numbers are what the child has to carry into the maths: make them pop
    // (but not the "1" in "Step 1"). The question itself is underlined.
    const text = String(story)
      .replace(/([^.!?]*\?)\s*$/, (m, q) => q.replace(/^(\s*)(.*)$/s, '$1<u class="tv-ask">$2</u>'))
      .replace(/(Step\s+)?(\d+(?:[.,]\d+)?)/g, (m, step, num) => step ? m : `<b class="tv-num">${num}</b>`);
    return wrap("teach-storyproblem", `<div class="teach-story-panel">${art}<div><p class="teach-story-text">${text}</p>
      ${chips.length ? `<div class="teach-story-chips">${chips.map((c) => `<span class="teach-op-chip${c === highlight ? " lit" : ""}">${c}</span>`).join("")}</div>` : ""}</div></div>${pic ? pic.outerHTML : ""}`, label);
  });

  // ==========================================================================
  // Hands-on pictures (the child does the action that builds the idea).
  // The drawing is built once and then updated in place, so keyboard focus and
  // an ongoing drag survive every change.
  // ==========================================================================
  function handsOn(cls, art, label, say, goal) {
    const node = h("div", { class: `teach-viz tv-hands ${cls}` });
    node.innerHTML = `${art}<div class="tv-readout"><span class="tv-now" aria-live="polite"></span>${goal ? `<span class="tv-goal"></span>` : ""}</div>${label ? `<div class="tv-label">${label}</div>` : ""}`;
    const now = node.querySelector(".tv-now"), g = node.querySelector(".tv-goal");
    return { node, set(html, hit) {
      now.innerHTML = html;
      if (g) { g.textContent = hit ? "✓ You did it!" : goal; g.classList.toggle("is-hit", !!hit); }
    } };
  }
  const onKey = (el, fn) => el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });

  // words: count the parts in words and never print a fraction, for the question
  // "which fraction is this?"
  register("interactiveFractionBar", function ({ denominator = 4, startNumer = 0, targetNumer = null, label = null, color = COL.coral, words = false }) {
    const d = Math.max(1, Math.min(20, denominator | 0));
    let k = Math.max(0, Math.min(d, startNumer | 0));
    const ui = handsOn("teach-ifb", `<div class="ifb-bar" style="--ifb-color:${color};--ifb-dark:${K.dark(color, .34)}">${Array.from({ length: d }, (_, i) => `<button type="button" class="ifb-seg" data-i="${i}"></button>`).join("")}</div>`,
      label, null, targetNumer == null ? "" : words ? `Shade ${targetNumer} of the ${d} parts` : `Make ${targetNumer}/${d}`);
    const segs = [...ui.node.querySelectorAll(".ifb-seg")];
    const paint = () => {
      segs.forEach((s, i) => { s.classList.toggle("ifb-shaded", i < k); s.setAttribute("aria-pressed", i < k); s.setAttribute("aria-label", `Part ${i + 1} of ${d}`); });
      ui.set(words ? `<strong>${k}</strong> of <strong>${d}</strong> parts shaded` : `Shaded: <strong>${k}/${d}</strong>`, targetNumer != null && k === targetNumer);
    };
    segs.forEach((s, i) => s.addEventListener("click", () => { k = i + 1 <= k ? i : i + 1; paint(); }));
    paint();
    return ui.node;
  });

  register("interactiveNumberLine", function ({ min = 0, max = 10, step = 1, startAt = null, targetValue = null, showZones = false, label = null }) {
    const W = lineW(), pad = 44, y = 96, px = (W - pad * 2) / (max - min), X = (v) => pad + (v - min) * px, out = [];
    // The halfway number rounds up, so the two zones meet just before it.
    const mid = (min + max) / 2 - step / 2;
    if (showZones) out.push(
      K.tile({ x: pad - 24, y: y - 74, w: X(mid) - pad + 23, h: 118, c: "#c9ecfe", t: 5, r: 16 }), K.tile({ x: X(mid) + 1, y: y - 74, w: W - pad + 23 - X(mid), h: 118, c: "#c4f5df", t: 5, r: 16 }));
    out.push(rail(X(min), X(max), y));
    for (let v = min; v <= max; v += step) {
      const end = v === min || v === max;
      out.push(`<line x1="${n(X(v))}" y1="${y - 9}" x2="${n(X(v))}" y2="${y + 9}" stroke="${INK}" stroke-width="${end ? 5 : 3}" stroke-linecap="round"/>` + K.text(X(v), y + 33, v, { s: end ? 22 : 17 }));
    }
    const ui = handsOn("teach-inl", K.svg(W, 158, `${out.join("")}<g class="inl-marker"></g><rect class="inl-area" x="0" y="0" width="${W}" height="158" rx="16"/>`,
      `Number line from ${min} to ${max}`, { cls: "inl-svg", role: `role="slider" tabindex="0" aria-valuemin="${min}" aria-valuemax="${max}"` }), label, null, targetValue != null ? `Find ${targetValue}` : "");
    const s = ui.node.querySelector("svg"), m = ui.node.querySelector(".inl-marker");
    let at = startAt;
    const paint = () => {
      m.innerHTML = at != null ? marker(X(at), y - 9, 50, 21) : "";
      s.setAttribute("aria-valuenow", at != null ? at : min);
      ui.set(at != null ? `You are on <strong>${at}</strong>` : "Tap the line.", targetValue != null && at === targetValue);
    };
    const to = (v) => { at = Math.max(min, Math.min(max, min + Math.round((v - min) / step) * step)); paint(); };
    const fromX = (e) => { const r = s.getBoundingClientRect(); to(min + ((e.clientX - r.left) / r.width * W - pad) / px); };
    let drag = false;
    s.addEventListener("pointerdown", (e) => { drag = true; s.setPointerCapture(e.pointerId); fromX(e); });
    s.addEventListener("pointermove", (e) => { if (drag) fromX(e); });
    ["pointerup", "pointercancel"].forEach((t) => s.addEventListener(t, () => { drag = false; }));
    s.addEventListener("keydown", (e) => {
      const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
      if (by) { e.preventDefault(); to((at != null ? at : min) + by * step); }
    });
    paint();
    return ui.node;
  });

  // The minute hand is dragged in 5-minute jumps; passing 12 moves the hour on
  // (or back), exactly as a real clock does.
  register("interactiveClock", function ({ startHour = 12, startMinute = 0, targetHour = null, targetMinute = null, label = null }) {
    let H = startHour, M = startMinute;
    const two = (v) => String(v).padStart(2, "0");
    const ui = handsOn("teach-iclock", K.svg(240, 248, `${clockFace(COL.berry)}<g class="iclk-hands">${clockHands(H, M)}</g>`, "Clock you can set", { max: 280, cls: "iclk-svg", role: 'role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="55"' }),
      label, null, targetHour != null ? `Make ${targetHour}:${two(targetMinute || 0)}` : "");
    const s = ui.node.querySelector("svg"), hh = s.querySelector(".clock-hour-hand"), mh = s.querySelector(".clock-min-hand");
    [hh, mh].forEach((g) => { g.style.animation = "none"; });
    const paint = () => {
      hh.style.transform = `rotate(${(H % 12) * 30 + M / 2}deg)`; mh.style.transform = `rotate(${M * 6}deg)`;
      s.setAttribute("aria-valuenow", M); s.setAttribute("aria-valuetext", `${H}:${two(M)}`);
      ui.set(`<strong class="iclk-digital">${H}:${two(M)}</strong>`, targetHour != null && H === targetHour && M === (targetMinute || 0));
    };
    const to = (m) => {
      const next = (m + 60) % 60;
      if (M >= 45 && next <= 15) H = H % 12 + 1; else if (M <= 15 && next >= 45) H = (H + 10) % 12 + 1;
      M = next; paint();
    };
    const fromXY = (e) => {
      const r = s.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 240 - 120, y = (e.clientY - r.top) / r.height * 248 - 120;
      const next = Math.round(((Math.atan2(x, -y) * 180 / Math.PI + 360) % 360) / 30) % 12 * 5;
      if (next !== M) to(next);
    };
    let drag = false;
    s.addEventListener("pointerdown", (e) => { drag = true; s.setPointerCapture(e.pointerId); fromXY(e); });
    s.addEventListener("pointermove", (e) => { if (drag) fromXY(e); });
    ["pointerup", "pointercancel"].forEach((t) => s.addEventListener(t, () => { drag = false; }));
    s.addEventListener("keydown", (e) => {
      const by = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[e.key];
      if (by) { e.preventDefault(); to(M + by); }
    });
    paint();
    return ui.node;
  });

  register("interactiveAreaGrid", function ({ rows = 3, cols = 4, targetCount = null, label = null }) {
    const total = rows * cols, on = new Set();
    const ui = handsOn("teach-iag", `<div class="iag-grid" style="--cols:${cols}">${Array.from({ length: total }, (_, i) => `<button type="button" class="iag-tile" aria-label="Tile ${i + 1}"></button>`).join("")}</div>`,
      label, null, targetCount != null ? `Fill ${targetCount} tiles` : "");
    const tiles = [...ui.node.querySelectorAll(".iag-tile")];
    const paint = () => {
      tiles.forEach((t, i) => { t.classList.toggle("iag-filled", on.has(i)); t.setAttribute("aria-pressed", on.has(i)); });
      ui.set(`Filled: <strong>${on.size}</strong>`, targetCount != null && on.size === targetCount);
    };
    tiles.forEach((t, i) => t.addEventListener("click", () => { if (on.has(i)) on.delete(i); else on.add(i); paint(); }));
    paint();
    return ui.node;
  });

  // interactiveGroups — division by making groups: each tap takes `size` things
  // out of the pile and puts them on their own plate. Nothing says beforehand how
  // many plates there will be; that is what the child finds out.
  //   { count: 18, size: 6, emoji: "🍓", into: "bowl" | "group" }
  register("interactiveGroups", function ({ count = 12, size = 3, emoji = "🔵", into = "group", label = null }) {
    const most = Math.floor(count / size), Word = into === "bowl" ? "Bowls" : "Groups", cols = size <= 4 ? 2 : size <= 9 ? 3 : 4;
    const ui = handsOn("teach-igr", `<div class="tv-tray igr-pile"></div><div class="igr-plates"></div>
      <div class="igr-buttons"><button type="button" class="btn btn-primary igr-go">${into === "bowl" ? `Put ${size} in a bowl` : `Make a group of ${size}`}</button><button type="button" class="btn btn-ghost igr-again">↻ Start again</button></div>`, label);
    const [pile, plates, go, again] = [".igr-pile", ".igr-plates", ".igr-go", ".igr-again"].map((q) => ui.node.querySelector(q));
    let made = 0;
    const items = (k) => `<span class="tv-item">${thing(emoji)}</span>`.repeat(k);
    const paint = () => {
      const left = count - made * size;
      pile.innerHTML = left ? items(left) : `<span class="icp-empty">None left</span>`;
      while (plates.children.length > made) plates.lastChild.remove();
      while (plates.children.length < made) plates.insertAdjacentHTML("beforeend", `<div class="tv-tray teach-eg-group" style="--cols:${cols}">${items(size)}</div>`);
      const on = document.activeElement;   // a button that is switched off loses the keyboard
      go.disabled = made >= most; again.disabled = made === 0;
      if (on === go && go.disabled) again.focus(); else if (on === again && again.disabled) go.focus();
      ui.set(`${Word}: <strong>${made}</strong> · Left: <strong>${left}</strong>`);
    };
    go.addEventListener("click", () => { if (made < most) { made++; paint(); } });
    again.addEventListener("click", () => { made = 0; paint(); });
    paint();
    return ui.node;
  });

  register("interactiveCoinPile", function ({ targetCents = null, bank = ["quarter", "dime", "nickel", "penny"], label = null }) {
    const pile = [];
    const ui = handsOn("teach-icp", `<div class="icp-bank" aria-label="Coin bank">${bank.map((k) => `<button type="button" class="icp-coin" data-coin="${k}" aria-label="Add a ${k}">${coinSvg(k)}</button>`).join("")}</div><div class="icp-pile" aria-label="Your pile"></div>`,
      label, null, targetCents != null ? `Make ${targetCents}¢` : "");
    const box = ui.node.querySelector(".icp-pile");
    const paint = () => {
      box.innerHTML = pile.length ? pile.map((k, i) => `<button type="button" class="icp-coin" data-i="${i}" aria-label="Take back a ${k}">${coinSvg(k)}</button>`).join("") : `<span class="icp-empty">Tap a coin to add it here.</span>`;
      const total = pile.reduce((s, k) => s + COINS[k].v, 0);
      ui.set(`Total: <strong>${total}¢</strong>`, targetCents != null && total === targetCents);
    };
    ui.node.querySelector(".icp-bank").addEventListener("click", (e) => { const b = e.target.closest("[data-coin]"); if (b) { pile.push(b.dataset.coin); paint(); } });
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) { pile.splice(Number(b.dataset.i), 1); paint(); } });
    paint();
    return ui.node;
  });

  // Shared with measureViz.js.
  window.MR.VizKit = { wrap, asked, unknown, lineW };
})();
