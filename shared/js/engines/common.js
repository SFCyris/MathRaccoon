/*!
 * engines/common.js — shared utilities for problem engines.
 */
(function () {
  function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  // likely: what comes out with a typical mistake (a forgotten zero, the other
  // ten). These are always among the choices; the rest are near numbers.
  function buildOptions(answer, deltas = [1, -1, 2, -2, 10, -10], likely = []) {
    const set = new Set([answer, ...likely.filter((v) => Number.isInteger(v) && v > 0)].slice(0, 4));
    const pool = deltas.map((d) => answer + d).filter((v) => v > 0 && v !== answer);
    for (const v of shuffle(pool)) { set.add(v); if (set.size >= 4) break; }
    let tries = 0;
    while (set.size < 4 && tries++ < 20) {
      const v = answer + randInt(-6, 6);
      if (v > 0 && v !== answer) set.add(v);
    }
    return shuffle(Array.from(set)).slice(0, 4);
  }
  // Fractions come as {n,d} objects; dedupe via JSON stringify.
  function buildFractionOptions(answer, pool) {
    const set = new Set([JSON.stringify(answer)]);
    for (const p of shuffle(pool)) {
      set.add(JSON.stringify(p));
      if (set.size >= 4) break;
    }
    return shuffle(Array.from(set)).slice(0, 4).map((s) => JSON.parse(s));
  }

  // 1.375 → "1 3/8": halves, fourths, eighths … in lowest terms.
  // `denom`: keep these pieces (8 → "4/8" and not "1/2").
  function frac(v, denom) {
    const whole = Math.floor(v + .002), rest = v - whole;
    if (rest < .002) return String(whole);
    const d = denom || [2, 3, 4, 5, 6, 8, 10, 12].find((k) => Math.abs(rest * k - Math.round(rest * k)) < .002) || 100;
    return `${whole ? `${whole} ` : ""}${Math.round(rest * d)}/${d}`;
  }
  // 45300 → "45,300". Numbers up to 9999 of the other books stay without a comma.
  const comma = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  // How a scale prints its numbers: { frac: true }, { frac: 8 } (always eighths), { places: 2 }, { comma: true } or plain.
  function onScale(scale, v) {
    if (scale && scale.frac) return frac(v, scale.frac === true ? 0 : scale.frac);
    if (scale && scale.places != null) return Number(v).toFixed(scale.places);
    return scale && scale.comma ? comma(v) : String(v);
  }
  // Every step of a scale. Counted, not added up: 0.1 + 0.2 is not 0.3 in a computer.
  function steps(min, max, step = 1) {
    return Array.from({ length: Math.round((max - min) / step) + 1 }, (_, i) => Number((min + i * step).toFixed(6)));
  }

  window.MR = window.MR || {};
  window.MR.Engines = window.MR.Engines || {};
  window.MR.Engines.Util = { randInt, pick, shuffle, buildOptions, buildFractionOptions, frac, comma, onScale, steps };
})();
