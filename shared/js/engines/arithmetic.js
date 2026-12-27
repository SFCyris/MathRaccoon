/*!
 * engines/arithmetic.js — +, −, ×, ÷ problem generators.
 *
 * Exposes one engine object per op, plus a dispatcher:
 *   MR.Engines.arithmetic.generate({ op: "+", ... }, qIndex) → problem
 *   MR.Engines.arithmetic.renderVisual(problem) → HTML string
 *   MR.Engines.arithmetic.hintFor(problem) → string
 */
(function () {
  const { randInt, buildOptions } = window.MR.Engines.Util;

  // What comes out with a typical mistake. Always offered, so that a wrong
  // answer shows what the child has not understood yet.
  function likely(op, a, b, answer) {
    const x = a % 10, y = b % 10;
    if (op === "×" && b >= 10 && y === 0) return [answer / 10, answer * 10];    // one zero too few, one too many
    if (op === "+" && x + y >= 10) return [answer - 10];                          // the new ten forgotten
    if (op === "-" && x < y) return [answer + 10, answer + 2 * (y - x)];          // the opened ten still there; 7 − 2 instead of 2 − 7
    return [];
  }

  // ---- Addition ----
  function addGen(cfg, qIndex) {
    const digits = cfg.digits || 2;
    const ceiling = Math.pow(10, digits) - 1;
    const floor   = Math.pow(10, digits - 1);
    // Grade 3 adds within 1000, so two three-digit numbers must not pass it.
    const cap = digits === 3 ? 1000 : 2 * ceiling;
    const a = randInt(floor, Math.min(ceiling, cap - floor));
    let b;
    if (cfg.regroup === false) {
      const aDigits = String(a).split("").map(Number);
      const bDigits = aDigits.map((d) => randInt(0, 9 - d));
      b = Number(bDigits.join("")) || randInt(1, 9);
    } else {
      b = randInt(floor, Math.min(ceiling, cap - a));
    }
    const answer = a + b;
    return { op: "+", a, b, answer, options: buildOptions(answer, [1, -1, 10, -10, 9, -9, 11, -11], likely("+", a, b, answer)) };
  }
  function addHint(p) { return `Put ${p.a} and ${p.b} together. How many altogether?`; }

  // ---- Subtraction ----
  function subGen(cfg) {
    const digits = cfg.digits || 2;
    const ceiling = Math.pow(10, digits) - 1;
    const floor   = Math.pow(10, digits - 1);
    const a = randInt(floor, ceiling);
    const b = randInt(1, a);
    const answer = a - b;
    return { op: "-", a, b, answer, options: buildOptions(answer, [1, -1, 10, -10], likely("-", a, b, answer)) };
  }
  function subHint(p) { return `Take ${p.b} away from ${p.a}. How many are left?`; }

  // ---- Multiplication ----
  function mulGen(cfg) {
    const max = cfg.maxFactor || 10;
    const min = cfg.minFactor || 2;
    const a = randInt(min, max);
    const b = randInt(min, max);
    const answer = a * b;
    return { op: "×", a, b, answer, options: buildOptions(answer, [a, -a, b, -b, 1, -1], likely("×", a, b, answer)) };
  }
  function mulHint(p) { return `${p.a} groups of ${p.b}. How many in total?`; }

  // ---- Division ----
  function divGen(cfg) {
    const max = cfg.maxFactor || 10;
    const min = cfg.minFactor || 2;
    const b = randInt(min, max);
    const q = randInt(min, max);
    const a = b * q;
    return { op: "÷", a, b, answer: q, options: buildOptions(q, [1, -1, 2, -2]) };
  }
  function divHint(p) { return `Share ${p.a} equally into ${p.b} groups. How many per group?`; }

  const engines = {
    "+": { gen: addGen, hint: addHint },
    "-": { gen: subGen, hint: subHint },
    "×": { gen: mulGen, hint: mulHint },
    "÷": { gen: divGen, hint: divHint },
  };

  function generate(cfg = {}, qIndex = 0) {
    const op = cfg.op || "+";
    const e = engines[op];
    if (!e) throw new Error(`Unknown op: ${op}`);
    return e.gen(cfg, qIndex);
  }

  // planRound: if a pool is configured, pre-draw N unique questions so the
  // round has no duplicates and teachers can curate the exact a/b pairs
  // by editing pools/math-raccoon-*-arcade-*.js. Falls back to procedural.
  function planRound(cfg = {}, total = 0) {
    if (!cfg.poolId || !window.MR.Pools || !window.MR.Pools.has(cfg.poolId)) return null;
    const pool = window.MR.Pools.get(cfg.poolId);
    const poolOp = pool.op || cfg.op || "+";
    const drawn = window.MR.Pools.sample(cfg.poolId, total);
    return drawn.map((q) => buildArithFromPool(q, poolOp));
  }

  function buildArithFromPool(q, poolOp) {
    const op = q.op || poolOp;
    const a = Number(q.a);
    const b = Number(q.b);
    let answer;
    if (op === "+") answer = a + b;
    else if (op === "-") answer = a - b;
    else if (op === "×" || op === "*") answer = a * b;
    else if (op === "÷" || op === "/") answer = a / b;
    else throw new Error(`Unknown op in pool: ${op}`);
    const deltas = op === "×" ? [a, -a, b, -b, 1, -1]
                 : op === "÷" ? [1, -1, 2, -2]
                 : [1, -1, 10, -10, 9, -9, 11, -11];
    return {
      op: op === "*" ? "×" : op === "/" ? "÷" : op,
      a, b, answer,
      options: buildOptions(answer, deltas, likely(op, a, b, answer)),
      _hint: q.hint || "",
    };
  }

  function hintFor(p) {
    if (p && p._hint) return p._hint;
    const e = engines[p.op];
    return e ? e.hint(p) : "";
  }

  function renderPrompt(p) {
    return `${p.a} ${p.op} ${p.b} = ?`;
  }

  // ---- Visuals ----
  const placesOf = (n) => ({ hundreds: Math.floor(n / 100), tens: Math.floor((n % 100) / 10), ones: n % 10 });

  // `has` blocks per place, the last `gone` of them crossed out.
  function blockRow(has, gone = { hundreds: 0, tens: 0, ones: 0 }) {
    const group = (place, cls, show) => !show ? "" : `
        <div class="block-group">
          <span class="bg-label">${place}</span>
          <div class="bg-blocks is-${cls}">${Array.from({ length: has[place] }, (_, i) =>
            `<span class="pv-block ${cls}${i >= has[place] - gone[place] ? " is-gone" : ""}"></span>`).join("")
            || `<span class="bg-none">0</span>`}</div>
        </div>`;
    return `<div class="blocks-row${has.hundreds ? " has-hundreds" : ""}">
      ${group("hundreds", "hundred", has.hundreds > 0)}
      ${group("tens",     "ten",     has.tens > 0 || has.hundreds > 0)}
      ${group("ones",     "one",     true)}
    </div>`;
  }
  const blocksForNumber = (n) => blockRow(placesOf(n));

  function renderAddVisual(p) {
    return `
      <div style="display:grid;gap:10px;margin-top:18px">
        <div style="font-weight:700;color:var(--c-ink-soft)">Start with ${p.a}</div>
        ${blocksForNumber(p.a)}
        <div class="av-step">+ add ${p.b}</div>
        ${blocksForNumber(p.b)}
        <div style="color:var(--c-ink-soft);font-weight:600">Put them all together!</div>
      </div>`;
  }

  // One pile: the first number, with the second one crossed out of it. When a
  // place has too few blocks, a bigger one is opened first (52 − 27: one ten
  // becomes ten ones), and the picture says so.
  function renderSubVisual(p) {
    const has = placesOf(p.a), gone = placesOf(p.b), opened = [];
    if (has.ones < gone.ones) {
      if (!has.tens) { has.hundreds -= 1; has.tens += 10; opened.push("1 hundred → 10 tens"); }
      has.tens -= 1; has.ones += 10; opened.push("1 ten → 10 ones");
    }
    if (has.tens < gone.tens) { has.hundreds -= 1; has.tens += 10; opened.unshift("1 hundred → 10 tens"); }
    return `
      <div style="display:grid;gap:10px;margin-top:18px">
        <div style="font-weight:700;color:var(--c-ink-soft)">Start with ${p.a}</div>
        ${opened.length ? `<div class="bg-trade">Trade ${opened.join(", ")}</div>` : ""}
        ${blockRow(has, gone)}
        <div class="av-step">− take away ${p.b} <small>(crossed out)</small></div>
        <div style="color:var(--c-ink-soft);font-weight:600">How many are left?</div>
      </div>`;
  }

  // Multiples of ten are drawn as ten-rods: 7 × 60 is 7 plates of 6 rods, which
  // is the "7 × 6 tens" idea the lesson teaches. 420 loose dots would not be.
  function renderTensVisual(groups, tens) {
    const plate = `<div class="group-box is-tens">${`<span class="pv-block ten"></span>`.repeat(tens)}</div>`;
    return `<div class="group-row">${plate.repeat(groups)}</div>
      <div class="group-key"><span class="pv-block ten"></span> is one ten</div>`;
  }

  function renderGroupVisual(groups, per) {
    const boxes = Array.from({ length: groups }, () => {
      const dots = Array.from({ length: per }, () => `<span class="group-dot"></span>`).join("");
      return `<div class="group-box">${dots}</div>`;
    }).join("");
    return `<div class="group-row" style="margin-top:18px">${boxes}</div>`;
  }

  // Before the sharing: the whole pile, in rows of ten, and the empty plates.
  // Full plates would show the answer.
  function renderShareVisual(total, groups) {
    const dots = `<span class="group-dot"></span>`.repeat(total);
    const plate = `<div class="group-box is-empty"><b>?</b></div>`;
    return `<div class="share-pile" style="--n:${Math.min(total, 10)}">${dots}</div>
      <div class="share-arrow" aria-hidden="true">↓</div>
      <div class="group-row">${plate.repeat(groups)}</div>`;
  }

  function renderVisual(p) {
    if (p.op === "+") return renderAddVisual(p);
    if (p.op === "-") return renderSubVisual(p);
    if (p.op === "×") return `
      <div style="margin-top:18px">
        <div style="font-weight:700;color:var(--c-ink-soft);margin-bottom:8px">${p.a} groups of ${p.b}</div>
        ${p.b >= 10 && p.b % 10 === 0 ? renderTensVisual(p.a, p.b / 10) : renderGroupVisual(p.a, p.b)}
      </div>`;
    if (p.op === "÷") return `
      <div style="margin-top:18px">
        <div style="font-weight:700;color:var(--c-ink-soft);margin-bottom:8px">Share ${p.a} into ${p.b} equal groups</div>
        ${renderShareVisual(p.a, p.b)}
      </div>`;
    return "";
  }

  // Per-op sub-engine (so the shared runner can look up engine.op from the registered engine).
  // The dispatch engine below exposes the union that runner.js calls into.
  window.MR = window.MR || {};
  window.MR.Engines = window.MR.Engines || {};

  // Wrapper: when runner reads engine.op, we hand back the op from config via a getter
  // on the returned problem. Since the runner reads it from engine directly, we expose
  // a proxy that reflects the last-generated op.
  let lastOp = "+";
  function generateAndTrack(cfg = {}, qIndex = 0) {
    const p = generate(cfg, qIndex);
    lastOp = p.op;
    return p;
  }

  function planRoundAndTrack(cfg = {}, total = 0) {
    const planned = planRound(cfg, total);
    if (planned && planned.length) lastOp = planned[0].op;
    return planned;
  }

  window.MR.Engines.arithmetic = {
    generate: generateAndTrack,
    planRound: planRoundAndTrack,
    hintFor,
    renderPrompt,
    renderVisual,
    get op() { return lastOp; },
  };
})();
