/*!
 * viz/measureViz.js — pictures for length, mass and capacity.
 *
 *   ruler           — a real object lying on (or standing next to) a ruler
 *   balance         — a two-plate scale; the heavy side goes down
 *   capacityJug     — one jug with its litre marks
 *   capacityJugPair — two jugs drawn to one scale
 *   polygonSides    — a fence of any number of sides, every side labelled
 *
 * Loaded after teachViz.js, whose small helpers it shares through MR.VizKit.
 */
(function () {
  const { register } = window.MR.Viz;
  const K = window.MR.Solid;
  const { INK, SOFT, COL, n } = K;
  const { wrap, asked, unknown, lineW } = window.MR.VizKit;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  // ==========================================================================
  // Things to measure
  // ==========================================================================
  // Each thing fills the box (x, y, L, h) from edge to edge: its left end is
  // exactly at x and its right end exactly at x + L, because those two ends are
  // what the child reads on the ruler. `h` is a share of L, kept in a range.
  const SKIN = "#ffcf87";
  const THINGS = {
    "🖍️": { h: [.13, 34, 46], art(x, y, L, h) {
      const c = COL.coral, t = Math.min(36, L * .2), b = L - t;
      return `<polygon points="${n(x + b - 1)},${n(y + 5)} ${n(x + L)},${n(y + h * .34)} ${n(x + L)},${n(y + h * .66)} ${n(x + b - 1)},${n(y + h - 5)}" fill="${K.paint("face", K.dark(c, .16))}"/>
        <rect x="${n(x)}" y="${n(y)}" width="${n(b)}" height="${n(h)}" rx="6" fill="${K.paint("face", c)}"/>
        <rect x="${n(x + 16)}" y="${n(y)}" width="${n(b - 30)}" height="${n(h)}" fill="${K.paint("face", K.light(c, .34))}"/>
        ${[22, b - 26].map((q) => `<rect x="${n(x + q)}" y="${n(y)}" width="5" height="${n(h)}" fill="${K.dark(c, .4)}"/>`).join("")}
        <rect x="${n(x + 6)}" y="${n(y + 5)}" width="${n(b - 14)}" height="4" rx="2" fill="#fff" opacity=".55"/>`;
    } },
    "✏️": { h: [.1, 30, 40], art(x, y, L, h) {
      const e = L * .06, f = L * .05, t = Math.min(58, L * .17), b0 = x + e + f, b1 = x + L - t, m = y + h / 2;
      const body = (q, k, c) => `<rect x="${n(b0)}" y="${n(y + h * q)}" width="${n(b1 - b0)}" height="${n(h * k)}" fill="${c}"/>`;
      return `<rect x="${n(x)}" y="${n(y)}" width="${n(e + 6)}" height="${n(h)}" rx="7" fill="${K.paint("face", "#ff9db0")}"/>
        <rect x="${n(x + e)}" y="${n(y - 1)}" width="${n(f)}" height="${n(h + 2)}" fill="${K.paint("face", "#c6ccd9")}"/>
        ${body(0, .34, "#ffe27a")}${body(.33, .36, "#ffc93d")}${body(.68, .32, "#d99a14")}
        <polygon points="${n(b1 - .5)},${n(y)} ${n(x + L)},${n(m)} ${n(b1 - .5)},${n(y + h)}" fill="${K.paint("face", "#f1cf9d")}"/>
        <polygon points="${n(x + L - t * .36)},${n(m - h * .18)} ${n(x + L)},${n(m)} ${n(x + L - t * .36)},${n(m + h * .18)}" fill="#3b3550"/>`;
    } },
    "🍃": { h: [.36, 60, 96], art(x, y, L, h) {
      const m = y + h / 2, a = x + L * .15, w = L * .85, g = "#4fc58a";
      const blade = (dy) => `M${n(a)} ${n(m + dy)}C${n(a + w * .22)} ${n(m - h * .66 + dy)} ${n(a + w * .7)} ${n(m - h * .62 + dy)} ${n(x + L)} ${n(m + dy)}C${n(a + w * .7)} ${n(m + h * .62 + dy)} ${n(a + w * .22)} ${n(m + h * .66 + dy)} ${n(a)} ${n(m + dy)}Z`;
      const vein = [.24, .42, .6, .76].map((q) => `M${n(a + w * q)} ${n(m)}l${n(w * .11)} ${n(-h * .24 * (1.15 - q))}M${n(a + w * q)} ${n(m)}l${n(w * .11)} ${n(h * .24 * (1.15 - q))}`).join("");
      return `<path d="${blade(4)}" fill="${K.dark(g, .34)}"/>${K.tube(`M${n(x + 4)} ${n(m)}H${n(a + 8)}`, "#7bb661", 6)}
        <path d="${blade(0)}" fill="${K.paint("face", g)}"/>
        <path d="M${n(a)} ${n(m)}H${n(x + L - 6)}${vein}" fill="none" stroke="#d6f7e3" stroke-width="3" stroke-linecap="round"/>`;
    } },
    "🪵": { h: [.15, 52, 66], art(x, y, L, h) {
      const c = "#a87446", m = y + h * .62;
      return K.tube(`M${n(x + L * .34)} ${n(m)}L${n(x + L * .44)} ${n(y + 8)}`, c, 10) + K.tube(`M${n(x + L * .66)} ${n(m)}L${n(x + L * .74)} ${n(y + 15)}`, c, 9) +
        K.tube(`M${n(x + 10)} ${n(m)}Q${n(x + L * .3)} ${n(m - 7)} ${n(x + L * .5)} ${n(m)}T${n(x + L - 10)} ${n(m)}`, c, 18) +
        [.2, .5, .82].map((q) => `<ellipse cx="${n(x + L * q)}" cy="${n(m)}" rx="7" ry="3.6" fill="none" stroke="${K.dark(c, .4)}" stroke-width="2"/>`).join("") +
        `<ellipse cx="${n(x + L * .47)}" cy="${n(y + 9)}" rx="15" ry="8" fill="${K.paint("face", COL.mint)}" stroke="${K.dark(COL.mint, .34)}" stroke-width="2" transform="rotate(-28 ${n(x + L * .47)} ${n(y + 9)})"/>`;
    } },
    "🦋": { h: [.46, 80, 158], art(x, y, L, h) {
      const P = (u, v) => `${n(x + u * L)} ${n(y + v * h)}`;
      const wing = (s, c, d) => { const u = (q) => s > 0 ? q : 1 - q;
        const upper = `M${P(u(.52), .5)}C${P(u(.62), .06)} ${P(u(.86), 0)} ${P(u(1), .1)}C${P(u(1), .36)} ${P(u(.86), .6)} ${P(u(.52), .56)}Z`;
        const lower = `M${P(u(.52), .54)}C${P(u(.72), .54)} ${P(u(.9), .66)} ${P(u(.84), .86)}C${P(u(.76), 1.06)} ${P(u(.58), .94)} ${P(u(.52), .62)}Z`;
        return `<g transform="translate(0 5)"><path d="${upper}${lower}" fill="${K.dark(c, .36)}"/></g>
          <path d="${lower}" fill="${K.paint("face", d)}" stroke="${K.dark(d, .36)}" stroke-width="3" stroke-linejoin="round"/><path d="${upper}" fill="${K.paint("face", c)}" stroke="${K.dark(c, .36)}" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="${n(x + u(.86) * L)}" cy="${n(y + .24 * h)}" r="${n(h * .07)}" fill="${COL.sun}"/><circle cx="${n(x + u(.74) * L)}" cy="${n(y + .74 * h)}" r="${n(h * .06)}" fill="${COL.blue}"/>`; };
      const cx = x + L / 2;
      return wing(1, COL.berry, COL.coral) + wing(-1, COL.berry, COL.coral) +
        `<path d="M${n(cx)} ${n(y + h * .36)}Q${n(cx - 6)} ${n(y + h * .1)} ${n(cx - 20)} ${n(y + h * .05)}M${n(cx)} ${n(y + h * .36)}Q${n(cx + 6)} ${n(y + h * .1)} ${n(cx + 20)} ${n(y + h * .05)}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="${n(cx)}" cy="${n(y + h * .6)}" rx="8" ry="${n(h * .26)}" fill="${K.paint("ball", "#6d4fd0")}"/>${K.ball({ cx, cy: y + h * .34, r: 11, c: "#6d4fd0", ground: false })}`;
    } },
    "📎": { h: [.32, 36, 62], art(x, y, L, h) {
      const p = 5, y1 = y + p, y4 = y + h - p, y3 = y4 - (h - 2 * p) * .24, y2 = y1 + (h - 2 * p) * .24;
      const r1 = (y3 - y1) / 2, r2 = (y4 - y1) / 2, r3 = (y4 - y2) / 2, b = x + L - p - r1, c = x + p + r2, d = b - 14 + r1 - r3;
      return K.tube(`M${n(x + L * .3)} ${n(y3)}H${n(b)}A${n(r1)} ${n(r1)} 0 0 0 ${n(b)} ${n(y1)}H${n(c)}A${n(r2)} ${n(r2)} 0 0 0 ${n(c)} ${n(y4)}H${n(d)}A${n(r3)} ${n(r3)} 0 0 0 ${n(d)} ${n(y2)}H${n(x + L * .26)}`, "#8fa6c9", 8);
    } },
    "📌": { h: [.62, 34, 50], art(x, y, L, h) {
      const m = y + h / 2, c = COL.coral;
      return `<polygon points="${n(x + L * .48)},${n(m - 3.4)} ${n(x + L)},${n(m)} ${n(x + L * .48)},${n(m + 3.4)}" fill="#8a93a8"/>
        <rect x="${n(x + L * .1)}" y="${n(y + h * .24)}" width="${n(L * .34)}" height="${n(h * .52)}" rx="4" fill="${K.paint("face", c)}"/>
        <rect x="${n(x + L * .4)}" y="${n(y + h * .08)}" width="${n(L * .13)}" height="${n(h * .84)}" rx="5" fill="${K.paint("face", K.dark(c, .1))}"/>
        <rect x="${n(x)}" y="${n(y)}" width="${n(L * .17)}" height="${n(h)}" rx="6" fill="${K.paint("face", c)}"/>`;
    } },
    "🥤": { h: [.05, 22, 28], art(x, y, L, h) {
      const bands = [];
      for (let q = 14; q < L - 30; q += 44) bands.push(`<polygon points="${n(x + q + 8)},${n(y)} ${n(x + q + 26)},${n(y)} ${n(x + q + 18)},${n(y + h)} ${n(x + q)},${n(y + h)}" fill="${COL.coral}" opacity=".9"/>`);
      return `<rect x="${n(x)}" y="${n(y + 4)}" width="${n(L)}" height="${n(h)}" rx="7" fill="#c9bfe8"/><rect x="${n(x)}" y="${n(y)}" width="${n(L)}" height="${n(h)}" rx="7" fill="#fff"/>${bands.join("")}
        <rect x="${n(x)}" y="${n(y)}" width="${n(L)}" height="${n(h)}" rx="7" fill="none" stroke="#b9aede" stroke-width="2"/><rect x="${n(x + 6)}" y="${n(y + 4)}" width="${n(L - 12)}" height="4" rx="2" fill="#fff" opacity=".7"/>
        <ellipse cx="${n(x + L - 5)}" cy="${n(y + h / 2)}" rx="4" ry="${n(h / 2 - 3)}" fill="#8f86ad"/>`;
    } },
    "🐞": { h: [.7, 34, 56], art(x, y, L, h) {
      const m = y + h / 2, bx = x + L * .4, rx = L * .4, hr = L * .15, c = "#ff5d6c";
      const leg = [-.5, 0, .5].map((q) => `M${n(bx + rx * q)} ${n(m)}l${n(q * 8)} ${n(-h * .5)}M${n(bx + rx * q)} ${n(m)}l${n(q * 8)} ${n(h * .5)}`).join("");
      return `<path d="${leg}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="${n(x + L - hr)}" cy="${n(m)}" r="${n(hr)}" fill="${K.paint("ball", "#4b3a78")}"/>
        <ellipse cx="${n(bx)}" cy="${n(m)}" rx="${n(rx)}" ry="${n(h * .44)}" fill="${K.paint("ball", c)}"/><path d="M${n(x + 2)} ${n(m)}H${n(bx + rx)}" stroke="${INK}" stroke-width="2.5"/>
        ${[[-.4, -.5], [-.4, .5], [.15, -.55], [.15, .55]].map(([u, v]) => `<circle cx="${n(bx + rx * u)}" cy="${n(m + h * .44 * v)}" r="${n(Math.max(3, L * .055))}" fill="${INK}"/>`).join("")}`;
    } },
    "👍": { h: [.3, 48, 76], art(x, y, L, h) {
      const r = h / 2, shape = (dy, a) => `<path d="M${n(x)} ${n(y + 5 + dy)}Q${n(x + L * .3)} ${n(y - 3 + dy)} ${n(x + L - r)} ${n(y + dy)}A${n(r)} ${n(r)} 0 0 1 ${n(x + L - r)} ${n(y + h + dy)}Q${n(x + L * .3)} ${n(y + h + 3 + dy)} ${n(x)} ${n(y + h - 5 + dy)}Z" ${a}/>`;
      return shape(5, `fill="${K.dark(SKIN, .34)}"`) + shape(0, `fill="${K.paint("face", SKIN)}"`) +
        `<rect x="${n(x + L - r * 1.5)}" y="${n(y + h * .2)}" width="${n(r * 1.25)}" height="${n(h * .6)}" rx="${n(h * .26)}" fill="#ffe9d6" stroke="${K.dark(SKIN, .24)}" stroke-width="2.4"/>
        ${[.4, .45].map((q) => `<path d="M${n(x + L * q)} ${n(y + h * .2)}q7 ${n(h * .3)} 0 ${n(h * .6)}" fill="none" stroke="${K.dark(SKIN, .28)}" stroke-width="2.6" stroke-linecap="round"/>`).join("")}`;
    } },
    // An open hand, fingers spread: thumb tip on the left, little finger tip on
    // the right. That span is the length being measured.
    "🖐️": { h: [.56, 110, 190], art(x, y, L, h) {
      const s = L * .105, e = s / 2 + 3, P = (u, v) => `${n(x + e + u * (L - 2 * e))} ${n(y + e + v * (h - e))}`;
      const d = `M${P(.38, .86)}L${P(0, .5)}M${P(.38, .7)}L${P(.25, .13)}M${P(.47, .66)}L${P(.46, 0)}M${P(.56, .66)}L${P(.68, .08)}M${P(.62, .8)}L${P(1, .36)}`;
      const palm = (g) => `<ellipse cx="${n(x + L * .5)}" cy="${n(y + h * .8)}" rx="${n(L * .17 + g)}" ry="${n(h * .2 + g)}"/>`;
      const line = (w, c) => `<g fill="${c}" stroke="${c}"><path d="${d}" fill="none" stroke-width="${n(w)}" stroke-linecap="round"/></g>`;
      return line(s + 6, K.dark(SKIN, .34)) + `<g fill="${K.dark(SKIN, .34)}">${palm(3)}</g>` + line(s, SKIN) + `<g fill="${SKIN}">${palm(0)}</g>
        <path d="M${P(.4, .74)}Q${P(.52, .82)} ${P(.62, .72)}M${P(.38, .82)}Q${P(.48, .98)} ${P(.62, .88)}" fill="none" stroke="${K.dark(SKIN, .24)}" stroke-width="3" stroke-linecap="round"/>`;
    } },
    "👟": { h: [.36, 90, 160], art(x, y, L, h) {
      const P = (u, v) => `${n(x + u * L)} ${n(y + v * h)}`, c = COL.blue;
      return `<path d="M${P(.02, .82)}L${P(.02, .3)}C${P(.02, .12)} ${P(.08, .06)} ${P(.14, .1)}C${P(.22, .22)} ${P(.28, .2)} ${P(.34, .08)}L${P(.42, 0)}C${P(.5, .2)} ${P(.6, .38)} ${P(.74, .44)}C${P(.9, .5)} ${P(.98, .62)} ${P(.99, .82)}Z" fill="${K.paint("face", c)}" stroke="${K.dark(c, .36)}" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M${P(.8, .465)}C${P(.92, .54)} ${P(.98, .66)} ${P(.985, .8)}H${n(x + L * .76)}C${P(.74, .66)} ${P(.76, .54)} ${P(.8, .465)}Z" fill="#fff" opacity=".9"/>
        <path d="M${P(.06, .7)}Q${P(.2, .5)} ${P(.4, .74)}" fill="none" stroke="${COL.sun}" stroke-width="10" stroke-linecap="round"/>
        ${[[.4, .2], [.46, .3], [.53, .39]].map(([u, v]) => K.tube(`M${P(u, v)}L${P(u + .075, v - .05)}`, "#ffffff", 7)).join("")}
        <rect x="${n(x)}" y="${n(y + h * .82)}" width="${n(L)}" height="${n(h * .18)}" rx="${n(h * .08)}" fill="${K.paint("face", "#ffffff")}" stroke="#9b8cc4" stroke-width="3"/>
        <path d="M${P(.03, .91)}H${n(x + L * .97)}" stroke="${COL.coral}" stroke-width="4"/>`;
    } },
    // A room seen from the side: it is the wall-to-wall length that is measured.
    "🛏️": { h: [.3, 110, 150], art(x, y, L, h) {
      const fl = y + h - 14;
      return `<rect x="${n(x)}" y="${n(y)}" width="${n(L)}" height="${n(h)}" rx="4" fill="${K.paint("well", "#ffe9c9")}"/><rect x="${n(x)}" y="${n(fl)}" width="${n(L)}" height="14" fill="${K.paint("face", "#c98f55")}"/>
        <rect x="${n(x + L * .46)}" y="${n(y + 18)}" width="${n(L * .15)}" height="${n(h * .38)}" rx="5" fill="#bfe8fd" stroke="#fff" stroke-width="6"/><path d="M${n(x + L * .535)} ${n(y + 18)}v${n(h * .38)}" stroke="#fff" stroke-width="5"/>
        ${K.block({ x: x + L * .08, y: fl - h * .52, w: 12, h: h * .52, c: "#a87446", d: 6 })}${K.block({ x: x + L * .08 + 12, y: fl - h * .28, w: L * .27, h: h * .18, c: COL.berry, d: 8, r: 8 })}
        ${K.block({ x: x + L * .08 + 14, y: fl - h * .38, w: L * .07, h: h * .12, c: "#ffffff", d: 5, r: 7 })}<rect x="${n(x + L * .08 + L * .27 + 2)}" y="${n(fl - h * .1)}" width="10" height="${n(h * .1)}" fill="#7a4a24"/>
        ${K.block({ x: x + L * .78, y: fl - h * .7, w: L * .13, h: h * .7, c: COL.peach, d: 6, r: 4 })}${K.ball({ cx: x + L * .885, cy: fl - h * .34, r: 4.5, c: COL.sun, ground: false })}
        <path d="M${n(x + 2)} ${n(y)}V${n(y + h)}M${n(x + L - 2)} ${n(y)}V${n(y + h)}" stroke="#8a5a2c" stroke-width="5" stroke-linecap="round"/>`;
    } },
    // Two one-foot rulers laid end to end.
    "📏": { h: [.1, 40, 52], art(x, y, L, h) {
      return [COL.mint, COL.peach].map((c, i) => `<rect x="${n(x + i * L / 2 + .5)}" y="${n(y)}" width="${n(L / 2 - 1)}" height="${n(h)}" rx="7" fill="${K.paint("face", c)}" stroke="${K.dark(c, .34)}" stroke-width="2.5"/>${K.text(x + L / 4 + i * L / 2, y + h / 2 + 8, "1 foot", { s: 21 })}`).join("");
    } },
  };

  // ---- ruler ----
  //   item: one of THINGS, or "" for a plain bar (when naming the object would
  //   be the answer). upright: the ruler stands and measures a height.
  register("ruler", function ({ length = 6, unit = "cm", item = "🖍️", itemLen = 4, labelEvery = null, upright = false }, ctx) {
    const hide = asked(ctx, itemLen) || asked(ctx, `${itemLen} ${unit}`), chipOf = (x, y) => K.chip(x, y, hide ? `? ${unit}` : `${itemLen} ${unit}`, { s: 19, c: hide ? "#ffd5de" : COL.sun, ink: hide ? "#b3204a" : INK });
    const say = hide ? `Ruler in ${unit} with an object starting at 0` : `Ruler: the object is ${itemLen} ${unit} long`;
    const guide = (x1, y1, x2, y2) => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="#d6335a" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>`;
    if (upright) return wrap("teach-ruler", standing(length, unit, itemLen, chipOf, guide, say));

    const W = lineW(), px = Math.min(80, (W - 60) / length), x0 = 28, w = length * px, L = itemLen * px, thing = THINGS[item];
    const oh = thing ? clamp(L * thing.h[0], thing.h[1], thing.h[2]) : 40, oy = 42, y = oy + oh + 26, out = [];
    out.push(K.shadow(x0 + w / 2, y + 74, w / 2 + 22, 11), K.tile({ x: x0 - 16, y, w: w + 32, h: 62, c: "#ffd98a", t: 8, r: 10 }));
    const every = labelEvery || (px >= 26 ? 1 : 5);
    for (let i = 0; i <= length; i++) {
      const tall = i % every === 0;
      out.push(`<line x1="${n(x0 + i * px)}" y1="${n(y + 3)}" x2="${n(x0 + i * px)}" y2="${n(y + (tall ? 25 : 14))}" stroke="#7a4a12" stroke-width="${tall ? 3 : 2}" stroke-linecap="round"/>`);
      if (tall) out.push(K.text(x0 + i * px, y + 48, i, { s: 19, c: "#5b3608" }));
    }
    out.push(K.shadow(x0 + L / 2, oy + oh + 7, L / 2, 7), thing ? thing.art(x0, oy, L, oh) : K.tile({ x: x0, y: oy, w: L, h: oh - 5, c: COL.blue, t: 5, r: 6 }));
    [x0, x0 + L].forEach((gx) => out.push(guide(gx, oy - 6, gx, y + 3)));
    out.push(chipOf(x0 + Math.max(L / 2, 34), 18));
    return wrap("teach-ruler", K.svg(Math.max(x0 * 2 + w, 330), y + 90, out.join(""), say));
  });

  // A doorway next to a standing ruler: heights are read upwards from the floor.
  function standing(length, unit, itemLen, chipOf, guide, say) {
    const u = Math.min(84, 250 / length), base = 46 + length * u, rx = 214, out = [];
    out.push(K.shadow(170, base + 14, 160, 12), K.tile({ x: 24, y: base, w: 292, h: 12, c: COL.slate, t: 5, r: 6 }));
    out.push(K.tile({ x: rx, y: base - length * u - 16, w: 74, h: length * u + 14, c: "#ffd98a", t: 5, r: 10 }));
    for (let i = 0; i <= length * 2; i++) {
      const ty = base - i * u / 2, whole = i % 2 === 0;
      out.push(`<line x1="${rx + 3}" y1="${n(ty)}" x2="${rx + (whole ? 26 : 15)}" y2="${n(ty)}" stroke="#7a4a12" stroke-width="${whole ? 3.4 : 2}" stroke-linecap="round"/>`);
      if (whole) out.push(K.text(rx + 48, ty + (i ? 7 : -3), i / 2, { s: 21, c: "#5b3608" }));
    }
    const dh = itemLen * u, dw = dh * .48, dx = 66, dy = base - dh;
    out.push(K.block({ x: dx, y: dy, w: dw, h: dh, c: "#c98f55", d: 9, r: 5 }),
      [[.08, .36], [.54, .36]].map(([q, k]) => `<rect x="${n(dx + dw * .18)}" y="${n(dy + dh * q)}" width="${n(dw * .64)}" height="${n(dh * k)}" rx="5" fill="${K.dark("#c98f55", .16)}"/>`).join(""),
      K.ball({ cx: dx + dw * .88, cy: dy + dh * .52, r: 5.5, c: COL.sun, ground: false }));
    out.push(guide(dx, dy, rx + 3, dy), guide(dx + dw + 14, base, rx + 3, base), chipOf(dx + dw / 2, dy - 22));
    return K.svg(340, base + 34, out.join(""), say, { max: 400 });
  }

  // ==========================================================================
  // Mass
  // ==========================================================================
  // icon: an emoji, or "weight" | "bag" (sugar) | "rice" | "nuts" | "pillow" | "grape", which are drawn here.
  // Things stand on the plate at y (their lowest edge) around x.
  // What is printed on a bag: sugar cubes, rice or nuts.
  const PRINT = {
    bag: (x, y) => `<rect x="${x - 18}" y="${y - 44}" width="20" height="20" rx="4" fill="#fff" stroke="#c9b8a2" stroke-width="2"/><rect x="${x - 2}" y="${y - 30}" width="20" height="20" rx="4" fill="#fff" stroke="#c9b8a2" stroke-width="2"/>`,
    rice: (x, y) => [[-14, -44, 30], [2, -48, -20], [15, -38, 60], [-8, -30, -40], [8, -26, 15], [-16, -18, 70], [16, -16, -30], [0, -13, 40]].map(([a, b, t]) => `<ellipse cx="${x + a}" cy="${y + b}" rx="7" ry="3.2" transform="rotate(${t} ${x + a} ${y + b})" fill="#fff" stroke="#c9b8a2" stroke-width="1.6"/>`).join(""),
    nuts: (x, y) => [[-11, -40], [12, -36], [0, -18]].map(([a, b]) => `<ellipse cx="${x + a}" cy="${y + b}" rx="9.5" ry="8" fill="#c98a4b" stroke="#7a4a1e" stroke-width="2"/><path d="M${x + a - 9} ${y + b - 2}q9 -11 18 0" fill="#8a5526"/>`).join(""),
  };
  function onPlate(side, x, y) {
    if (side.icon === "weight") return `${K.tube(`M${x - 13} ${y - 60}a13 13 0 0 1 26 0`, "#8a93a8", 7)}
      <path d="M${x - 36} ${y - 56}H${x + 36}L${x + 47} ${y - 4}Q${x + 47} ${y} ${x + 42} ${y}H${x - 42}Q${x - 47} ${y} ${x - 47} ${y - 4}Z" fill="${K.paint("face", "#8a93a8")}" stroke="#4d556b" stroke-width="3" stroke-linejoin="round"/>
      <rect x="${x - 38}" y="${y - 46}" width="76" height="32" rx="8" fill="#fff"/>${K.text(x, y - 22, side.amount || "", { s: String(side.amount || "").length > 5 ? 20 : 24 })}`;
    if (/^(bag|rice|nuts)$/.test(side.icon)) return `<path d="M${x - 32} ${y - 70}H${x + 32}L${x + 36} ${y - 6}Q${x + 36} ${y} ${x + 30} ${y}H${x - 30}Q${x - 36} ${y} ${x - 36} ${y - 6}Z" fill="${K.paint("face", "#fff3dc")}" stroke="#b98a5b" stroke-width="3" stroke-linejoin="round"/>
      <path d="M${x - 34} ${y - 82}l8.5 7 8.5 -7 8.5 7 8.5 -7 8.5 7 8.5 -7 8.5 7 8.5 -7V${y - 64}H${x - 34}Z" fill="${COL.coral}" stroke="${K.dark(COL.coral, .3)}" stroke-width="2" stroke-linejoin="round"/>
      ${PRINT[side.icon](x, y)}`;
    if (side.icon === "pillow") return `<path d="M${x - 62} ${y - 48}Q${x} ${y - 66} ${x + 62} ${y - 48}Q${x + 52} ${y - 26} ${x + 62} ${y - 3}Q${x} ${y + 3} ${x - 62} ${y - 3}Q${x - 52} ${y - 26} ${x - 62} ${y - 48}Z" fill="${K.paint("face", "#cdeafe")}" stroke="#7fb4d6" stroke-width="3" stroke-linejoin="round"/>
      <path d="M${x - 34} ${y - 40}q12 12 4 26M${x + 34} ${y - 40}q-12 12 -4 26" fill="none" stroke="#7fb4d6" stroke-width="2.6" stroke-linecap="round"/>`;
    if (side.icon === "grape") return K.ball({ cx: x, cy: y - 17, r: 17, c: "#a04fd0", ground: false }) + K.tube(`M${x} ${y - 34}q2 -8 9 -11`, "#7bb661", 4);
    const s = 66 * (side.scale || 1);
    return `<text x="${x}" y="${n(y - s * .12)}" text-anchor="middle" font-size="${n(s)}">${side.icon || ""}</text>`;
  }
  // tilt: the side that is heavier ("left" | "right" | "even"). In a question,
  // and when `locked`, nothing is on the scale yet: the two things stand under
  // the empty plates. A level beam with both on it would say "equal".
  register("balance", function ({ left = {}, right = {}, tilt = "even", locked = false, label = null }, ctx) {
    const held = locked || !!(ctx && ctx.practice), dir = held || tilt === "even" ? 0 : tilt === "left" ? -1 : 1;
    const narrow = !!window.MR.Viz.onPaper || matchMedia("(max-width: 560px), (max-height: 480px)").matches;   // on a phone the words must not shrink with the drawing
    const cx = 280, py = held ? 60 : 176, floor = py + 108, arm = 162,   // empty plates need no room above them
      deg = dir * 10, drop = Math.sin(deg * Math.PI / 180) * arm, out = [];
    out.push(K.shadow(cx, py + 116, 120, 12),
      `<path d="M${cx - 13} ${py}H${cx + 13}L${cx + 40} ${py + 98}H${cx - 40}Z" fill="${K.paint("face", COL.berry)}" stroke="${K.dark(COL.berry, .34)}" stroke-width="3" stroke-linejoin="round"/>`,
      K.tile({ x: cx - 70, y: py + 94, w: 140, h: 15, c: COL.berry, t: 6, r: 8 }));
    out.push(`<g class="bal-beam" style="--deg:${deg}deg">${K.block({ x: cx - arm - 6, y: py - 8, w: arm * 2 + 12, h: 16, c: COL.sun, d: 6, r: 8 })}</g>`);
    [[left, -1], [right, 1]].forEach(([s, k]) => {
      const x = cx + k * arm, plate = py - 40, heavy = dir === k;
      const amount = s.icon === "weight" ? "" : s.amount, y0 = held ? floor + 34 : py + 34;
      out.push(`<g class="bal-side" style="--drop:${n(drop * k)}px">
        <rect x="${x - 6}" y="${plate}" width="12" height="42" rx="4" fill="${K.paint("rod", "#b9c0cf")}"/><circle cx="${x}" cy="${py}" r="8" fill="${K.paint("ball", "#8a93a8")}"/>
        ${K.shadow(x, plate + 2, 62, 7)}<path d="M${x - 84} ${plate - 7}H${x + 84}Q${x + 72} ${plate + 13} ${x + 46} ${plate + 13}H${x - 46}Q${x - 72} ${plate + 13} ${x - 84} ${plate - 7}Z" fill="${K.paint("face", COL.slate)}" stroke="${K.dark(COL.slate, .34)}" stroke-width="2.5" stroke-linejoin="round"/>
        ${held ? K.shadow(x, floor, 58, 8) : ""}${onPlate(s, x, held ? floor : plate - 7)}
        ${amount ? K.chip(x, y0, amount, { s: narrow ? 26 : 21, c: heavy ? COL.sun : "#ffffff" }) : ""}
        ${s.name ? K.text(x, y0 + (amount ? 38 : 4), s.name, { s: narrow ? 24 : 20 }) : ""}
        ${heavy ? `<path d="M${x + k * 104} ${plate - 40}v44m-13 -14l13 15l13 -15" fill="none" stroke="#d6335a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` : ""}</g>`);
    });
    out.push(held ? `<circle cx="${cx}" cy="${py}" r="25" fill="#ffd5de" stroke="${COL.coral}" stroke-width="4"/>` + unknown(cx, py, 32)
      : K.ball({ cx, cy: py, r: 13, c: COL.sun, ground: false }) + (dir ? "" : K.chip(cx, py - 40, "level", { s: narrow ? 24 : 18, c: COL.mint })));
    const nm = (s) => [s.name, s.amount].filter(Boolean).join(", ") || "one side";
    return wrap("teach-balance", K.svg(560, held && [left, right].some((q) => q.name || q.icon !== "weight") ? py + 192 : py + 128, out.join(""),
      `Balance scale. Left: ${nm(left)}. Right: ${nm(right)}. ${held ? "They are not on the scale yet." : dir ? `The ${tilt} side is lower, so it is heavier.` : "Both sides are level."}`, { max: 600 }), label);
  });

  // ==========================================================================
  // Capacity
  // ==========================================================================
  // A jug that holds a few whole litres is marked at every litre, so the amount
  // inside can be read at the water line; any other jug is marked in quarters.
  function jug(x, baseY, w, hh, spec) {
    const f = clamp(spec.fill || 0, 0, 1), top = baseY - hh, lvl = baseY - Math.max(f > 0 ? 5 : 0, hh * f), ry = 8, cx = x + w / 2, out = [K.shadow(cx + 6, baseY + 8, w * .66, 13)];
    const cap = spec.capacity, unit = spec.unit || "L", whole = Number.isInteger(cap) && cap > 1 && cap <= 6;
    const grip = `M${x + w - 3} ${n(top + hh * .2)}c${n(Math.min(66, w * .5))} 0 ${n(Math.min(66, w * .5))} ${n(hh * .5)} 0 ${n(hh * .5)}`, body = `M${x} ${n(top)}V${baseY - 8}q0 16 16 16H${x + w - 16}q16 0 16 -16V${n(top)}`;
    out.push(`<path d="${grip}" fill="none" stroke="#a9c9e6" stroke-width="14" stroke-linecap="round"/><path d="${grip}" fill="none" stroke="#e8f5ff" stroke-width="7" stroke-linecap="round"/>`);
    out.push(`<path d="${body}" fill="#eef8ff" opacity=".85"/><ellipse cx="${n(cx)}" cy="${n(top)}" rx="${n(w / 2)}" ry="${ry}" fill="#f8fcff" stroke="#8fb5d8" stroke-width="3.5"/>`);
    if (f > 0) out.push(`<path d="M${x + 5} ${n(lvl)}V${n(Math.max(lvl, baseY - 8))}q0 11 12 11H${x + w - 17}q12 0 12 -11V${n(lvl)}Z" fill="${K.paint("face", "#4db8f2")}"/>
      <ellipse cx="${n(cx)}" cy="${n(lvl)}" rx="${n(w / 2 - 5)}" ry="${ry - 1}" fill="#a9e2ff" stroke="#3aa0dc" stroke-width="2"/>`);
    const steps = whole ? cap * 2 : 4;
    for (let i = 1; i < steps; i++) {
      const long = whole ? i % 2 === 0 : i === 2, my = n(baseY - hh * i / steps);
      out.push(`<line x1="${x + 3}" y1="${my}" x2="${n(x + Math.min(w * .5, long ? 34 : 22))}" y2="${my}" stroke="#2f5f8d" stroke-width="3" stroke-linecap="round"/>`);
    }
    out.push(`<path d="${body}" fill="${K.paint("glass")}" stroke="#8fb5d8" stroke-width="3.5"/>`);
    const side = (t, str) => `<line x1="${x - 24}" y1="${n(baseY - hh * t)}" x2="${x - 6}" y2="${n(baseY - hh * t)}" stroke="${SOFT}" stroke-width="3" stroke-linecap="round"/>` + K.text(x - 30, baseY - hh * t + 6, str, { a: "end", s: 19 });
    out.push(side(1, `${cap} ${unit}`), side(0, "0"));
    if (whole) for (let k = 1; k < cap; k++) out.push(side(k / cap, `${k} ${unit}`));
    return out.join("");
  }
  // of: size of the biggest jug of the lesson, so that a smaller one is drawn smaller.
  register("capacityJug", function ({ capacity = 1, fill = .5, unit = "L", of = capacity, label = null }) {
    return wrap("teach-jug", K.svg(360, 268, jug(122, 236, 132, 206 * capacity / of, { capacity, fill, unit }), `Jug that holds ${capacity} ${unit}, ${Math.round(fill * 100)} percent full`), label);
  });
  // Both jugs share one scale: a 1 L jug is half as tall as a 2 L jug. When the
  // lesson is about jugs of different SHAPES, each brings its own size (w, h).
  register("capacityJugPair", function ({
    left = { capacity: 1, fill: .5, unit: "L" }, right = { capacity: 1, fill: .5, unit: "L" }, maxCapacity = null, label = null,
  }) {
    const max = maxCapacity || Math.max(left.capacity || 1, right.capacity || 1);
    const one = (s, cx) => { const w = s.w || 116; return jug(cx - w / 2, 226, w, s.h || 192 * (s.capacity || 1) / max, s) + (s.label ? K.text(cx, 266, s.label, { s: 19 }) : ""); };
    return wrap("teach-jug teach-jug-pair", K.svg(580, 280, one(left, 172) + one(right, 456), left.h || right.h ? "Two jugs of different shapes" : "Two jugs side by side, drawn to the same scale"), label);
  });

  // ==========================================================================
  // Perimeter of any polygon
  // ==========================================================================
  // sides: [5, 8, 9] — drawn at true relative length, or ["?", "?", …] for equal
  // sides that have to be found. The corners lie on one circle, which fixes the
  // shape: the radius is searched until the sides close up. A triangle with a
  // very long side (obtuse) cannot be drawn this way, so it is drawn regular.
  register("polygonSides", function ({ sides = [3, 3, 3], label = null, unit = "" }) {
    const len = sides.map((s) => typeof s === "number" ? s : 1), big = Math.max(...len);
    const angle = (R) => len.map((s) => 2 * Math.asin(Math.min(1, s / (2 * R)))), sum = (a) => a.reduce((p, q) => p + q, 0);
    let lo = big / 2, hi = sum(len), turn;
    if (sum(angle(lo)) < 2 * Math.PI - 1e-6) turn = len.map(() => 2 * Math.PI / len.length);
    else { for (let i = 0; i < 60; i++) { const R = (lo + hi) / 2; if (sum(angle(R)) > 2 * Math.PI) lo = R; else hi = R; } turn = angle(hi); }
    const r = 122, cx = 190, cy = 168, out = [], pts = [];
    // Start so that the longest side lies flat at the bottom, like a real plan.
    let a = Math.PI / 2 - turn[len.indexOf(big)] / 2 - sum(turn.slice(0, len.indexOf(big)));
    turn.forEach((t) => { pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a), a + t / 2]); a += t; });
    const str = pts.map((p) => `${n(p[0])},${n(p[1])}`).join(" ");
    out.push(K.shadow(cx, cy + r + 26, r, 11), `<polygon points="${str}" fill="${K.paint("well", "#dff5e6")}"/>`);
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; out.push(K.tube(`M${n(p[0])} ${n(p[1])}L${n(q[0])} ${n(q[1])}`, COL.berry, 9)); });
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % pts.length], unk = typeof sides[i] !== "number", nx = Math.cos(p[2]), ny = Math.sin(p[2]);
      out.push(K.ball({ cx: p[0], cy: p[1], r: 9, c: COL.sun, ground: false }));
      out.push(K.chip((p[0] + q[0]) / 2 + nx * (unit ? 42 : 30), (p[1] + q[1]) / 2 + ny * 27, unk ? "?" : sides[i] + unit, { s: 20, c: unk ? "#ffd5de" : "#fff", ink: unk ? "#b3204a" : INK }));
    });
    return wrap("teach-perimeter", K.svg(380, 336, out.join(""), `Shape with ${sides.length} sides: ${sides.map((s) => typeof s === "number" ? s + unit : "unknown").join(", ")}`, { max: 420 }), label);
  });
})();
