/*!
 * engines/fraction.js — name / equivalent / compare fractions.
 * Ported from v1 fractionEngine.js.
 */
(function () {
  const { pick, shuffle, buildFractionOptions } = window.MR.Engines.Util;

  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function simplify(n, d) { const g = gcd(n, d); return { n: n / g, d: d / g }; }
  function eq(f1, f2) { const a = simplify(f1.n, f1.d), b = simplify(f2.n, f2.d); return a.n === b.n && a.d === b.d; }

  const COMMON = [
    { n: 1, d: 2 }, { n: 1, d: 3 }, { n: 2, d: 3 },
    { n: 1, d: 4 }, { n: 2, d: 4 }, { n: 3, d: 4 },
    { n: 1, d: 6 }, { n: 2, d: 6 }, { n: 3, d: 6 }, { n: 5, d: 6 },
    { n: 1, d: 8 }, { n: 2, d: 8 }, { n: 3, d: 8 }, { n: 5, d: 8 }, { n: 7, d: 8 },
  ];

  // planRound: draw from a pool when cfg.poolId is set.
  // Pool question shape:
  //   { mode: "name"|"equivalent"|"compare", f: {n,d},
  //     other?: {n,d} (for compare), equiv?: {n,d} (for equivalent), hint? }
  function planRound(cfg = {}, total = 0) {
    if (!cfg.poolId || !window.MR.Pools || !window.MR.Pools.has(cfg.poolId)) return null;
    const drawn = window.MR.Pools.sample(cfg.poolId, total);
    return drawn.map((q) => buildFracFromPool(q));
  }

  function buildFracFromPool(q) {
    const mode = q.mode || "name";
    const f = q.f;
    if (mode === "name") {
      const options = buildFractionOptions(f, [
        { n: (f.n % f.d) + 1, d: f.d },
        { n: f.n, d: f.d + 1 },
        pick(COMMON.filter((c) => !eq(c, f))),
      ]);
      return { mode, f, answer: f, options, visualKind: "pie", _hint: q.hint || "" };
    }
    if (mode === "equivalent") {
      const mult = q.mult || 2;
      const equiv = q.equiv || { n: f.n * mult, d: f.d * mult };
      const options = equalOptions(equiv);
      return { mode, f, answer: equiv, options, visualKind: "bar-compare", equiv, _hint: q.hint || "" };
    }
    // compare
    const other = q.other;
    return compareProblem(f, other, q.hint || "");
  }

  // The bigger one is on top, and first among the answers, only half the time.
  // Only the two fractions in the picture: any third one could be a repeat, or
  // bigger than both.
  function compareProblem(x, y, hint) {
    const [f, other] = shuffle([x, y]);
    return {
      mode: "compare", f, other, answer: f.n / f.d > other.n / other.d ? f : other,
      visualKind: "bar-compare", options: [f, other], _hint: hint,
    };
  }

  // The equal fraction and three that are not: first those with the same number
  // of parts, so counting the parts alone does not give it away.
  function equalOptions(answer) {
    const wrong = COMMON.filter((c) => !eq(c, answer));
    const near = shuffle(wrong.filter((c) => c.d === answer.d)).slice(0, 2);
    const rest = shuffle(wrong.filter((c) => !near.includes(c)));
    return shuffle([answer, ...near, ...rest].slice(0, 4));
  }

  function generate(cfg = {}, qIndex = 0) {
    const modes = cfg.modes || ["name", "equivalent", "compare"];
    const mode = modes[qIndex % modes.length];
    const f = pick(COMMON);

    // Grade 3 stays with halves, thirds, fourths, sixths and eighths.
    if (mode === "equivalent") {
      const [base, mult] = pick([[{ n: 1, d: 2 }, 2], [{ n: 1, d: 2 }, 3], [{ n: 1, d: 2 }, 4], [{ n: 1, d: 3 }, 2],
        [{ n: 2, d: 3 }, 2], [{ n: 1, d: 4 }, 2], [{ n: 3, d: 4 }, 2]]);
      const small = base, big = { n: base.n * mult, d: base.d * mult };
      const [shown, equiv] = shuffle([small, big]);
      return { mode, f: shown, answer: equiv, options: equalOptions(equiv), visualKind: "bar-compare", equiv,
        _hint: shown === small ? `Cut each part in ${mult}. Now how many parts are shaded? How many parts in all?`
          : `Join the parts in groups of ${mult}. How many groups are shaded? How many groups in all?` };
    }

    // … and compares fractions that share their top or their bottom number.
    if (mode === "compare") {
      const other = pick(COMMON.filter((c) => (c.n === f.n) !== (c.d === f.d)));
      return compareProblem(f, other, f.d === other.d ? "The parts are the same size. Which bar has more parts shaded?"
        : `Both have ${f.n} part${f.n === 1 ? "" : "s"} shaded. Which bar has bigger parts?`);
    }

    // "name", and anything unknown.
    {
      const options = buildFractionOptions(f, [
        { n: (f.n % f.d) + 1, d: f.d },
        { n: f.n, d: f.d + 1 },
        pick(COMMON.filter((c) => !eq(c, f))),
      ]);
      return { mode: "name", f, answer: f, options, visualKind: "pie" };
    }
  }

  // A thick round cake seen from above: the top is a true circle, so every
  // slice really is the same size. Thickness only shows below it.
  function renderPie(f, size = 230) {
    const K = window.MR.Solid, c = 100, r = 88, step = (2 * Math.PI) / f.d, slices = [];
    for (let i = 0; i < f.d; i++) {
      const a0 = -Math.PI / 2 + i * step, a1 = a0 + step;
      const p = (a) => `${K.n(c + r * Math.cos(a))} ${K.n(c + r * Math.sin(a))}`;
      const d = f.d === 1 ? `M${c} ${c - r}a${r} ${r} 0 1 1 -.01 0Z` : `M${c} ${c}L${p(a0)}A${r} ${r} 0 ${step > Math.PI ? 1 : 0} 1 ${p(a1)}Z`;
      slices.push(`<path d="${d}" fill="${i < f.n ? K.COL.coral : "#fff1cf"}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`);
    }
    return K.svg(200, 226, `${K.shadow(c, 208, 92, 14)}<circle cx="${c}" cy="${c + 13}" r="${r + 7}" fill="#b98a5b"/>
      <circle cx="${c}" cy="${c}" r="${r + 7}" fill="${K.paint("face", "#e9b872")}"/>${slices.join("")}`,
      `Circle cut into ${f.d} equal parts, ${f.n} shaded`, { max: size });
  }

  function renderBar(f, color = "#ff7a93") {
    const K = window.MR.Solid;
    return K.svg(440, 100, K.fractionTray(16, 20, 402, 50, f.n, f.d, color), `Bar cut into ${f.d} equal parts, ${f.n} shaded`, { max: 440 });
  }

  function fracLabel(f) {
    return `<span style="display:inline-flex;flex-direction:column;align-items:center;font-family:var(--font-display);font-weight:700;color:var(--c-ink);font-size:1.7rem;line-height:1.1">
      <span style="border-bottom:3px solid currentColor;padding:0 6px">${f.n}</span>
      <span style="padding:0 6px">${f.d}</span>
    </span>`;
  }

  function renderPrompt(p) {
    if (p.mode === "name")       return `What fraction is shaded?`;
    if (p.mode === "equivalent") return `Which fraction is equal to this one?`;
    return `Which fraction is bigger?`;
  }

  function renderVisual(p) {
    if (p.mode === "name") return `<div class="fx-solo teach-viz teach-fraction">${renderPie(p.f)}</div>`;
    const row = (f, color) => `<div class="fx-row">${fracLabel(f)}${renderBar(f, color)}</div>`;
    return `<div class="fx-rows teach-viz teach-fraction">${row(p.f, "#ff7a93")}${p.mode === "equivalent" ? "" : row(p.other, "#7dd3fc")}</div>`;
  }

  function hintFor(p) {
    if (p && p._hint) return p._hint;
    if (p.mode === "name")       return `Top is how many pieces are pink. Bottom is the total pieces.`;
    if (p.mode === "equivalent") return `Multiply top AND bottom by the same number to get an equal fraction.`;
    return `Compare the bars — the fuller one is the bigger fraction.`;
  }

  function formatOption(opt) {
    return `<span role="img" aria-label="${opt.n}/${opt.d}" style="display:inline-flex;flex-direction:column;align-items:center;line-height:1">
      <span style="border-bottom:3px solid currentColor;padding:0 6px">${opt.n}</span>
      <span style="padding:0 6px">${opt.d}</span>
    </span>`;
  }
  function optionsEqual(a, b) { return eq(a, b); }

  window.MR = window.MR || {};
  window.MR.Engines = window.MR.Engines || {};
  window.MR.Engines.fraction = {
    generate, planRound, renderPrompt, renderVisual, hintFor,
    formatOption, optionsEqual,
  };
})();
