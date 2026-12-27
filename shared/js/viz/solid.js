/*!
 * viz/solid.js — "solid toy" drawing kit for every maths picture in the app.
 *
 * Why front-facing
 * ----------------
 * The pictures look like chunky wooden toys, but the face that carries the
 * maths is always drawn flat-on, at true scale. There is no perspective, so
 * equal lengths stay equal: 1/4 of a bar really is a quarter of its width, and
 * two bars that match in value match in pixels. Depth is only ever added
 * *behind* that face.
 *
 * Every function returns an SVG string (never a node) because the arcade
 * runner serialises pictures with outerHTML. Gradients live in one shared
 * <svg> in <body>, created on first use, and are looked up by colour.
 */
(function () {
  const INK = "#2f2450", SOFT = "#6b5b95";
  const COL = {
    blue: "#7dd3fc", mint: "#6ee7b7", sun: "#ffd93d", coral: "#ff7a93",
    berry: "#a78bfa", peach: "#ffb077", lilac: "#c4b5fd", cream: "#fff8ed",
    wood: "#e9b872", slate: "#d9cdfb",
  };
  const SERIES = [COL.berry, COL.coral, COL.mint, COL.sun, COL.blue, COL.peach];

  // ---- colour helpers ----
  function parse(hex) {
    let s = hex.replace("#", "");
    if (s.length === 3) s = s.replace(/./g, "$&$&");   // "#fff" → "ffffff"
    return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16));
  }
  function mix(a, b, t) {
    const p = parse(a), q = parse(b);
    return "#" + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, "0")).join("");
  }
  const light = (c, t) => mix(c, "#ffffff", t);
  const dark  = (c, t) => mix(c, "#2b1a55", t);

  // ---- shared gradient store ----
  let host = null;
  const made = new Set();
  const linear = (id, stops, attrs) =>
    `<linearGradient id="${id}" ${attrs || 'x1="0" y1="0" x2="0" y2="1"'}>${stops.map(([o, c, a]) =>
      `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ""}/>`).join("")}</linearGradient>`;
  const radial = (id, stops, attrs) =>
    `<radialGradient id="${id}" ${attrs}>${stops.map(([o, c, a]) =>
      `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ""}/>`).join("")}</radialGradient>`;

  const KINDS = {
    face: (id, c) => linear(id, [[0, light(c, .28)], [.45, c], [1, dark(c, .10)]]),
    top:  (id, c) => linear(id, [[0, light(c, .62)], [1, light(c, .42)]]),
    side: (id, c) => linear(id, [[0, dark(c, .20)], [1, dark(c, .36)]]),
    ball: (id, c) => radial(id, [[0, light(c, .78)], [.32, light(c, .2)], [.7, c], [1, dark(c, .34)]],
                            'cx=".42" cy=".36" r=".66" fx=".34" fy=".26"'),
    well: (id, c) => linear(id, [[0, dark(c, .16)], [.22, dark(c, .05)], [1, light(c, .35)]]),
    rod:  (id, c) => linear(id, [[0, dark(c, .10)], [.3, light(c, .45)], [.62, c], [1, dark(c, .30)]],
                            'x1="0" y1="0" x2="1" y2="0"'),
    metal:(id, c) => linear(id, [[0, light(c, .75)], [.38, c], [.56, light(c, .5)], [1, dark(c, .28)]],
                            'x1="0" y1="0" x2="1" y2="1"'),
    shadow: (id) => radial(id, [[0, "#3a2466", .34], [.6, "#3a2466", .14], [1, "#3a2466", 0]], 'cx=".5" cy=".5" r=".5"'),
    glass: (id) => linear(id, [[0, "#ffffff", .85], [.16, "#ffffff", .1], [.8, "#ffffff", .05], [1, "#ffffff", .55]],
                          'x1="0" y1="0" x2="1" y2="0"'),
  };
  function paint(kind, color) {
    const id = `ms-${kind}-${(color || "x").replace("#", "")}`;
    if (!host || !host.isConnected) {
      host = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      host.setAttribute("width", "0"); host.setAttribute("height", "0");
      host.setAttribute("aria-hidden", "true");
      // Not display:none — several browsers drop gradients from hidden SVGs.
      host.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
      host.innerHTML = "<defs></defs>";
      document.body.appendChild(host);
      made.clear();
    }
    if (!made.has(id)) {
      made.add(id);
      host.firstChild.insertAdjacentHTML("beforeend", KINDS[kind](id, color));
    }
    return `url(#${id})`;
  }

  /** All colours drawn so far, as HTML: for pictures that go to another window (worksheets). */
  const paints = () => (host ? host.outerHTML : "");

  const n = (v) => Math.round(v * 100) / 100;
  const anim = (o) => `${o.cls ? ` class="${o.cls}"` : ""}${o.delay != null ? ` style="animation-delay:${o.delay}ms"` : ""}`;

  // ---- primitives ----
  function shadow(cx, cy, rx, ry) {
    return `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${paint("shadow")}"/>`;
  }

  /** Solid bar. The front face is exactly x,y,w,h; depth goes up and to the right. */
  function block(o) {
    const { x, y, w, h, c, d = 9, r = 4, extra = "" } = o;
    const dx = d, dy = d * .55;
    const top = paint("top", c), side = paint("side", c);
    const P = (a) => a.map(([px, py]) => `${n(px)},${n(py)}`).join(" ");
    return `<g${anim(o)}>
      <polygon points="${P([[x + w - 1, y + 1], [x + w + dx - 1, y - dy + 1], [x + w + dx - 1, y + h - dy - 1], [x + w - 1, y + h - 1]])}"
        fill="${side}" stroke="${side}" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="${P([[x + 1, y + 2], [x + dx + 1, y - dy + 1], [x + w + dx - 1, y - dy + 1], [x + w - 1, y + 2]])}"
        fill="${top}" stroke="${top}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${Math.min(r, w / 2, h / 2)}" fill="${paint("face", c)}"/>
      ${w > 14 && h > 14 ? `<rect x="${n(x + 4)}" y="${n(y + 3)}" width="${n(w - 8)}" height="3" rx="1.5" fill="#fff" opacity=".5"/>` : ""}
      ${extra}</g>`;
  }

  /** Key-cap: a rounded tile standing on its own thickness (t). */
  function tile(o) {
    const { x, y, w, h, c, t = 6, r = 10, extra = "" } = o;
    return `<g${anim(o)}>
      <rect x="${n(x)}" y="${n(y + t)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${dark(c, .34)}"/>
      <rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${paint("face", c)}"/>
      <rect x="${n(x + r * .6)}" y="${n(y + 3)}" width="${n(Math.max(0, w - r * 1.2))}" height="3" rx="1.5" fill="#fff" opacity=".55"/>
      ${extra}</g>`;
  }

  /** Recessed slot — reads as "empty, waiting to be filled". */
  function well(o) {
    const { x, y, w, h, r = 6, c = "#e6dcfb", dash } = o;
    return `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${paint("well", c)}"
      stroke="${dash || "#cbbcf0"}" stroke-width="${dash ? 3 : 1.5}"${dash ? ' stroke-dasharray="7 5"' : ""}/>`;
  }

  /** Tray that holds blocks: raised rim, sunken bed. */
  function tray(o) {
    const { x, y, w, h, rim = 8, c = "#efe7ff", r = 14 } = o;
    return shadow(x + w / 2, y + h + rim + 8, w / 2 + rim + 12, 11) +
      tile({ x: x - rim, y: y - rim, w: w + rim * 2, h: h + rim * 2, c, t: 7, r }) +
      `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${Math.max(3, r - rim)}" fill="${paint("well", c)}"/>`;
  }

  /** num of den equal parts, laid into a tray x..x+w. Shared by every fraction
   *  bar (lessons and arcade), so "3 of 4 parts" always looks the same. */
  function fractionTray(x, y, w, hh, num, den, color, base = 200) {
    const seg = w / den, out = [tray({ x, y, w, h: hh })];
    for (let i = 0; i < den; i++) out.push(well({ x: x + i * seg + 1.5, y: y + 2, w: seg - 3, h: hh - 4, r: 6 }));
    for (let i = 0; i < Math.min(num, den); i++) {
      out.push(block({ x: x + i * seg + 1.5, y: y + 2, w: seg - 3, h: hh - 4, c: color, d: 7, r: 6, cls: "fb-shade", delay: base + i * 220 }));
    }
    return out.join("");
  }

  /** The hopper box of the function machine, 118 × 126, top-left at (x, y). */
  function machineBox(x, y, rule, color) {
    return `<path d="M${x + 40} ${y}h44l-9 20h-26z" fill="${paint("side", color)}"/><ellipse cx="${x + 62}" cy="${y}" rx="23" ry="6" fill="${paint("top", color)}"/>
      ${block({ x, y: y + 18, w: 118, h: 108, c: color, d: 14, r: 16 })}
      ${well({ x: x + 12, y: y + 38, w: 94, h: 56, r: 12, c: "#fffdf4" })}
      ${text(x + 59, y + 77, rule, { s: Math.min(32, Math.round(88 / (String(rule).length * .58))) })}${text(x + 59, y + 116, "RULE", { s: 18 })}`;
  }

  function ball(o) {
    const { cx, cy, r, c, ground = true } = o;
    return `<g${anim(o)}>${ground ? shadow(cx, cy + r * .92, r * .95, r * .3) : ""}
      <circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${paint("ball", c)}"/>
      <ellipse cx="${n(cx - r * .32)}" cy="${n(cy - r * .42)}" rx="${n(r * .26)}" ry="${n(r * .16)}" fill="#fff" opacity=".85" transform="rotate(-28 ${n(cx - r * .32)} ${n(cy - r * .42)})"/></g>`;
  }

  /** Round-ended tube along a path: dark under-stroke, colour, highlight. */
  function tube(d, c, w = 7, attrs = "") {
    return `<path d="${d}" fill="none" stroke="${dark(c, .32)}" stroke-width="${w + 2}" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 1.6)" ${attrs}/>
      <path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${attrs}/>
      <path d="${d}" fill="none" stroke="#fff" stroke-width="${n(w * .26)}" stroke-linecap="round" opacity=".6" transform="translate(${n(-w * .1)} ${n(-w * .22)})" ${attrs}/>`;
  }

  function text(x, y, str, o = {}) {
    return `<text x="${n(x)}" y="${n(y)}" text-anchor="${o.a || "middle"}" font-family="Fredoka, 'Baloo 2', system-ui, sans-serif"
      font-size="${o.s || 18}" font-weight="${o.w || 700}" fill="${o.c || INK}"${o.halo ? ' stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round"' : ""}>${str}</text>`;
  }

  /** A soft pill behind a word or number (always readable, whatever is behind). */
  function chip(x, y, str, o = {}) {
    const s = o.s || 17, w = Math.max(o.min || 30, String(str).length * s * .58 + (o.pad != null ? o.pad : 18)), h = s + 12;
    return `<g${anim(o)}><rect x="${n(x - w / 2)}" y="${n(y - h / 2 + 2.5)}" width="${n(w)}" height="${h}" rx="${h / 2}" fill="${dark(o.c || "#ffffff", .24)}"/>
      <rect x="${n(x - w / 2)}" y="${n(y - h / 2)}" width="${n(w)}" height="${h}" rx="${h / 2}" fill="${o.c || "#ffffff"}"/>
      ${text(x, y + s * .35, str, { s, c: o.ink || INK })}</g>`;
  }

  // ---- flat shapes (geometry) ----
  // Corner points in a 100×100 box, true to their definitions: the pentagon
  // and hexagon are regular, the rhombus has equal sides but unequal
  // diagonals (so it is not mistaken for a turned square).
  const ring = (k, r, turn) => Array.from({ length: k }, (_, i) => {
    const a = (turn + i * 360 / k) * Math.PI / 180;
    return [50 + r * Math.sin(a), 50 - r * Math.cos(a)];
  });
  const SHAPES = {
    triangle: [[50, 10], [94, 86], [6, 86]],
    square: [[14, 14], [86, 14], [86, 86], [14, 86]],
    rectangle: [[4, 25], [96, 25], [96, 75], [4, 75]],
    pentagon: ring(5, 46, 0).map(([x, y]) => [x, y + 4]),
    hexagon: ring(6, 46, 30),
    octagon: ring(8, 46, 22.5),
    rhombus: [[50, 8], [79, 50], [50, 92], [21, 50]],
    // The same rhombus lying on a side: 64 along the top, 64 along the slant.
    "rhombus-lean": [[33, 22], [97, 22], [67, 78.5], [3, 78.5]],
    parallelogram: [[24, 24], [97, 24], [76, 76], [3, 76]],
    trapezoid: [[27, 24], [73, 24], [96, 76], [4, 76]],
    "right-triangle": [[14, 8], [92, 88], [14, 88]],
    "triangle-down": [[6, 14], [94, 14], [50, 90]],
    // Triangles by their sides and angles. Sides that differ, differ clearly.
    equilateral: [[50, 8], [94, 84.2], [6, 84.2]],
    isosceles: [[50, 6], [78, 92], [22, 92]],
    scalene: [[62, 14], [84, 88], [14, 88]],
    "obtuse-scalene": [[30, 54], [96, 80], [4, 80]],
    "obtuse-isosceles": [[50, 52], [96, 80], [4, 80]],
    "right-scalene": [[12, 36], [96, 84], [12, 84]],
    "right-isosceles": [[14, 14], [86, 86], [14, 86]],
    "right-trapezoid": [[20, 20], [62, 20], [94, 80], [20, 80]],
    kite: [[50, 5], [82, 36], [50, 95], [18, 36]],
    quadrilateral: [[20, 18], [88, 30], [74, 86], [8, 72]],
  };
  SHAPES.quad = SHAPES.quadrilateral;

  /** Thick magnet tile. Thickness only drops straight down, in the same hue, so
   *  no extra line can be miscounted as a side. */
  function shape(kind, x, y, size, c, o = {}) {
    const k = size / 100, t = o.t != null ? o.t : 6, edge = o.edge || dark(c, .5), sw = o.sw || 4;
    if (kind === "circle") {
      return `<circle cx="${x + 50 * k}" cy="${y + 50 * k + t}" r="${42 * k}" fill="${dark(c, .34)}" stroke="${dark(c, .34)}" stroke-width="${sw}"/>
        <circle cx="${x + 50 * k}" cy="${y + 50 * k}" r="${42 * k}" fill="${paint("face", c)}" stroke="${edge}" stroke-width="${sw}"/>`;
    }
    const pts = (SHAPES[kind] || SHAPES.quadrilateral).map(([px, py]) => [x + px * k, y + py * k]);
    const str = pts.map((p) => p.map(n).join(",")).join(" ");
    return `<polygon points="${str}" transform="translate(0 ${t})" fill="${dark(c, .34)}" stroke="${dark(c, .34)}" stroke-width="${sw}" stroke-linejoin="round"/>
      <polygon points="${str}" fill="${paint("face", c)}" stroke="${edge}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  }
  function shapePoints(kind, x, y, size) {
    return (SHAPES[kind] || SHAPES.quadrilateral).map(([px, py]) => [x + px * size / 100, y + py * size / 100]);
  }

  /** Sides of the same length get the same number of short strokes: one for the first group, two for the next. */
  function equalMarks(p, size, scale = 1, c = "#c22a51") {
    const k = p.length, side = (i) => { const [a, b] = [p[i], p[(i + 1) % k]]; return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, len: Math.hypot(b[0] - a[0], b[1] - a[1]), turn: Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI }; };
    const groups = [];
    p.forEach((_, i) => { const s = side(i), g = groups.find((h) => Math.abs(h[0].len - s.len) < size * .012); if (g) g.push(s); else groups.push([s]); });
    return groups.filter((g) => g.length > 1).map((g, gi) => g.map((s) => Array.from({ length: gi + 1 }, (_, t) =>
      `<path d="M0 -10V10" transform="translate(${n(s.x)} ${n(s.y)}) rotate(${n(s.turn)}) scale(${scale}) translate(${t * 8 - gi * 4} 0)" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`).join("")).join("")).join("");
  }

  /** Wrap drawing in an <svg>. `max` is the largest width it should ever show at. */
  function svg(w, h, inner, aria, o = {}) {
    const attr = String(aria || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    return `<svg${o.cls ? ` class="${o.cls}"` : ""} viewBox="${o.x || 0} ${o.y || 0} ${n(w)} ${n(h)}" ${o.role || 'role="img"'}
      aria-label="${attr}" style="max-width:${Math.round(o.max || w)}px">${inner}</svg>`;
  }

  window.MR = window.MR || {};
  window.MR.Solid = {
    INK, SOFT, COL, SERIES, mix, light, dark, paint, paints, n,
    shadow, block, tile, well, tray, ball, tube, text, chip, shape, shapePoints, equalMarks, svg, fractionTray, machineBox,
    has: (kind) => kind === "circle" || !!SHAPES[kind],
  };
})();
