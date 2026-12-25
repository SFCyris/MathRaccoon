/*!
 * engines/placeValue.js — read, expanded form, rounding.
 * Ported from v1 placeValueEngine.js.
 */
(function () {
  const { randInt, shuffle, buildOptions } = window.MR.Engines.Util;
  const PLACE_NAMES = ["ones", "tens", "hundreds", "thousands", "ten-thousands"];

  // planRound: draw from a pool. Pool question shape:
  //   { mode: "read"|"expanded"|"round", n: 4372,
  //     placeIdx?: 2 (for read),
  //     toPlace?: 100 (for round), hint? }
  function planRound(cfg = {}, total = 0) {
    if (!cfg.poolId || !window.MR.Pools || !window.MR.Pools.has(cfg.poolId)) return null;
    const drawn = window.MR.Pools.sample(cfg.poolId, total);
    return drawn.map((q) => buildPVFromPool(q));
  }

  // Four different digits. The number's own other digits come first: picking the
  // wrong column is the mistake this question is looking for.
  function digitOptions(digit, n) {
    const set = new Set([digit]);
    const near = [1, -1, 2, -2, 3, -3, 4, -4].map((d) => digit + d).filter((v) => v >= 0 && v <= 9);
    [...shuffle(String(n).split("").map(Number)), ...near].forEach((v) => { if (set.size < 4) set.add(v); });
    return shuffle([...set]);
  }

  function buildPVFromPool(q) {
    const mode = q.mode || "read";
    const n = Number(q.n);

    if (mode === "read") {
      const placeIdx = q.placeIdx != null ? Number(q.placeIdx) : 0;
      const placeName = PLACE_NAMES[placeIdx];
      const digit = Math.floor(n / Math.pow(10, placeIdx)) % 10;
      const opts = digitOptions(digit, n);
      return { mode, n, placeIdx, placeName, answer: digit, options: opts, _hint: q.hint || "" };
    }

    if (mode === "expanded") {
      return {
        mode, n, answer: n,
        options: buildOptions(n, [1, -1, 10, -10, 100, -100, 1000, -1000]),
        _hint: q.hint || "",
      };
    }

    // round
    const toPlace = q.toPlace != null ? Number(q.toPlace) : 100;
    const answer = Math.round(n / toPlace) * toPlace;
    return {
      mode, n, toPlace, answer,
      options: roundOptions(n, toPlace, answer),
      fact: q.fact || "", _hint: q.hint || "",
    };
  }

  function generate(cfg = {}, qIndex = 0) {
    const digits = cfg.digits || 4;
    const modes = cfg.modes || ["read", "expanded", "round"];
    const mode = modes[qIndex % modes.length];

    const lo = Math.pow(10, digits - 1);
    const hi = Math.pow(10, digits) - 1;
    const n = randInt(lo, hi);

    if (mode === "read") {
      const placeIdx = randInt(0, digits - 1);
      const placeName = PLACE_NAMES[placeIdx];
      const digit = Math.floor(n / Math.pow(10, placeIdx)) % 10;
      const opts = digitOptions(digit, n);
      return { mode, n, placeIdx, placeName, answer: digit, options: opts };
    }

    if (mode === "expanded") {
      return {
        mode, n, answer: n,
        options: buildOptions(n, [1, -1, 10, -10, 100, -100, 1000, -1000]),
      };
    }

    const toPlace = cfg.roundTo || (digits >= 3 ? 100 : 10);
    const answer = Math.round(n / toPlace) * toPlace;
    return {
      mode, n, toPlace, answer,
      options: roundOptions(n, toPlace, answer),
    };
  }

  // The other neighbour is always there: 47 lies between 40 and 50.
  function roundOptions(n, toPlace, answer) {
    const low = Math.floor(n / toPlace) * toPlace;
    return buildOptions(answer, [toPlace, -toPlace, toPlace * 2, -toPlace * 2, toPlace / 10, -toPlace / 10],
      [answer === low ? low + toPlace : low]);
  }

  function renderPrompt(p) {
    if (p.mode === "read")     return `What digit is in the ${p.placeName} place of ${p.n}?`;
    if (p.mode === "expanded") return `Which number matches this expanded form?`;
    return `Round ${p.n} to the nearest ${p.toPlace}.`;
  }

  // Ones coral, tens purple, hundreds yellow: the same colours as the blocks.
  const PLACE_COLORS = ["#ff9db0", "#c4b5fd", "#ffd93d", "#7dd3fc", "#6ee7b7"];

  function renderVisual(p) {
    const digits = String(p.n).split(""), last = digits.length - 1;
    if (p.mode === "expanded") {
      const parts = digits.map((d, i) => Number(d) * Math.pow(10, last - i)).filter((v) => v > 0);
      // Up to 999 the blocks show how big each part is. Thousands would not fit.
      const blocks = p.n < 1000 ? window.MR.Viz.render({ type: "placeValue", params: { value: p.n } }, { practice: true }).outerHTML : "";
      return `<div class="pvc-sum">${parts.join(" + ") || "0"}</div>${blocks}`;
    }
    // Rounding asks "which end is closer?", so show both ends, as the lesson does.
    if (p.mode === "round") {
      const min = Math.floor(p.n / p.toPlace) * p.toPlace;
      return window.MR.Viz.render({ type: "numberLine", params: { min, max: min + p.toPlace, at: p.n, print: p.toPlace > 10 ? [min, min + p.toPlace / 2, min + p.toPlace] : null } }, { practice: true }).outerHTML;
    }
    return `<div class="pvc-row">${digits.map((d, i) => `
      <div class="pvc-tile" style="--c:${PLACE_COLORS[last - i] || "#c4b5fd"}"><b>${d}</b><span>${PLACE_NAMES[last - i]}</span></div>`).join("")}</div>`;
  }

  function hintFor(p) {
    if (p && p._hint) return p._hint;
    if (p.mode === "read")     return `Find the ${p.placeName} column. The digit sitting there is your answer.`;
    if (p.mode === "expanded") return `Add each part together to get the full number.`;
    return `Look at the digit just right of the ${p.toPlace}s place. 5 or more? Round up!`;
  }

  window.MR = window.MR || {};
  window.MR.Engines = window.MR.Engines || {};
  window.MR.Engines.placeValue = { generate, planRound, renderPrompt, renderVisual, hintFor };
})();
