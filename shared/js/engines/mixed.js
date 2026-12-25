/*!
 * engines/mixed.js — round-robin over other engines for a final mixed review.
 *
 * engineConfig:
 *   engines: ["arithmetic", "fraction", "placeValue"]
 *   engineConfigs: { arithmetic: {...}, fraction: {...}, ... }
 *   arithmeticOps: ["+","-","×","÷"]  (optional, rotates arithmetic.op if engine === "arithmetic")
 *
 * or, to mix question pools and generated topics in one round:
 *   sources: [{ engine: "wordProblem", poolId: "geo-arcade-fence-frenzy", learnOp: "geo-op-perimeter" },
 *             { engine: "wordProblem", topics: ["area"], learnOp: "geo-op-area" }]
 *   Questions take turns between the sources. learnOp is where "Learn more" leads.
 */
(function () {
  const { pick } = window.MR.Engines.Util;

  function pickEngine(cfg, qIndex) {
    const list = cfg.engines || ["arithmetic"];
    return list[qIndex % list.length];
  }

  function resolveInner(cfg, engineKey, qIndex) {
    const engine = window.MR.Engines[engineKey];
    if (!engine) return null;
    const subCfg = Object.assign({}, (cfg.engineConfigs || {})[engineKey] || {});
    if (engineKey === "arithmetic") {
      const ops = cfg.arithmeticOps || ["+", "-", "×", "÷"];
      subCfg.op = subCfg.op || ops[qIndex % ops.length];
    }
    return { engine, subCfg };
  }

  function generate(cfg = {}, qIndex = 0) {
    const engineKey = pickEngine(cfg, qIndex);
    const resolved = resolveInner(cfg, engineKey, qIndex);
    if (!resolved) return { error: `missing engine: ${engineKey}` };
    const p = resolved.engine.generate(resolved.subCfg, qIndex);
    p._engineKey = engineKey;
    return p;
  }

  function planRound(cfg = {}, total = 0) {
    const sources = cfg.sources || [];
    if (!sources.length) return null;
    const seen = new Set(), text = (p) => [p.prompt, p.story, p.a, p.op, p.b, p.n].join("|").replace(/<[^>]+>/g, "");
    const drawn = sources.map((src, i) => {
      const engine = window.MR.Engines[src.engine], n = Math.ceil((total - i) / sources.length);
      // A made-up question that this round already has is made again.
      const fresh = (k) => {
        let p = engine.generate(src, k);
        for (let tries = 0; tries < 20 && seen.has(text(p)); tries++) p = engine.generate(src, k);
        return p;
      };
      const list = (src.poolId && engine.planRound(src, n)) || Array.from({ length: n }, (_, k) => { const p = fresh(k); seen.add(text(p)); return p; });
      list.forEach((p) => seen.add(text(p)));
      return list.map((p) => Object.assign(p, { _engineKey: src.engine, _learnOp: src.learnOp || null }));
    });
    return Array.from({ length: total }, (_, i) => drawn[i % sources.length][Math.floor(i / sources.length)]).filter(Boolean);
  }

  function renderPrompt(p) {
    const e = window.MR.Engines[p._engineKey];
    return e && e.renderPrompt ? e.renderPrompt(p) : "?";
  }
  function renderVisual(p) {
    const e = window.MR.Engines[p._engineKey];
    return e && e.renderVisual ? e.renderVisual(p) : "";
  }
  function hintFor(p) {
    const e = window.MR.Engines[p._engineKey];
    return e && e.hintFor ? e.hintFor(p) : "";
  }
  function formatOption(opt, p) {
    const e = window.MR.Engines[p && p._engineKey];
    return e && e.formatOption ? e.formatOption(opt, p) : String(opt);
  }
  function optionsEqual(a, b, p) {
    const e = window.MR.Engines[p && p._engineKey];
    return e && e.optionsEqual ? e.optionsEqual(a, b, p) : a === b;
  }

  window.MR = window.MR || {};
  window.MR.Engines = window.MR.Engines || {};
  window.MR.Engines.mixed = { generate, planRound, renderPrompt, renderVisual, hintFor, formatOption, optionsEqual };
})();
