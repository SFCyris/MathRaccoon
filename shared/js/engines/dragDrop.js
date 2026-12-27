/*!
 * engines/dragDrop.js — interactive drag-and-drop questions.
 *
 * Supports 12 interaction shapes (decided per-question via `kind`):
 *   "arrange"      — order tokens in ONE target row
 *   "categorize"   — drop tokens into N labeled buckets (or tap card, then bucket)
 *   "functionTable"— fill the missing INs and OUTs of a rule table (3.OA.9)
 *   "linePlot"     — stack X's over a numeric scale (3.MD.B.4)
 *   "numberLine"   — drop a marker at a target position (3.NBT.1, 3.NF.3, 4.NF)
 *   "partition"    — click cells to shade a pre-partitioned shape (3.G.2)
 *   "balance"      — drag number tiles to balance an equation (3.OA.5, 3.OA.4)
 *   "digitTiles"   — drag digits into place-value columns (3.NBT.1, 3.NBT.3)
 *   "ruler"        — drag a marker to the end of a segment (3.MD.A.2)
 *   "shapeCompose" — tile a row×col grid with unit squares (3.MD.C.7)
 *   "barGraph"     — click categories to build bar graph (3.MD.B.3)
 *   "angle"        — turn a ray on a protractor to make an angle (4.MD.6)
 *
 * Pool question shapes:
 *
 *   ARRANGE:
 *   {
 *     "kind":   "arrange",
 *     "prompt": "Drag the words into order to make a sentence.",
 *     "tokens": ["fox", "quick", "The", "jumps"],  // shuffled on render
 *     "answer": ["The", "quick", "fox", "jumps"],   // exact target order
 *     "hint":   "Start with the capital letter."
 *   }
 *
 *   CATEGORIZE:
 *   {
 *     "kind":   "categorize",
 *     "prompt": "Sort the words by part of speech.",
 *     "buckets": [
 *       { "id": "noun", "label": "Noun"  },
 *       { "id": "verb", "label": "Verb"  },
 *       { "id": "adj",  "label": "Adjective" }
 *     ],
 *     "tokens": [
 *       { "text": "raccoon", "bucket": "noun" },
 *       { "text": "runs",    "bucket": "verb" },
 *       { "text": "furry",   "bucket": "adj"  },
 *       { "text": "red",     "bucket": "noun,adj" }  // multiple valid homes
 *     ],
 *     "hint": "A noun names; a verb acts; an adjective describes."
 *   }
 *
 *   LINE PLOT:
 *   {
 *     "kind":   "linePlot",
 *     "prompt": "Place an X for each measurement.",
 *     "scale":  { "min": 1, "max": 8, "step": 1, "unit": "in" },
 *     "marks":  [3, 5, 5, 6, 3, 4, 5, 7],      // what the child must plot
 *     "hint":   "Tap a value on the line to add an X there."
 *   }
 *
 *   Scales (line plot, number line) can print their numbers in other ways:
 *     { frac: true }  0.25 → 1/4     { places: 2 }  0.3 → 0.30     { comma: true }  45000 → 45,000
 *
 * This engine uses the shared `interactive: true` flag so the runner
 * renders its own "Check my answer" button instead of options buttons.
 */
(function () {
  const { shuffle, onScale, steps } = window.MR.Engines.Util;

  // ------------------------------------------------------------------
  // planRound — draw from a pool, pass through as interactive problems.
  // ------------------------------------------------------------------
  function planRound(cfg = {}, total = 0) {
    if (!cfg.poolId || !window.MR.Pools || !window.MR.Pools.has(cfg.poolId)) return null;
    const drawn = window.MR.Pools.sample(cfg.poolId, total);
    return drawn.map((q) => buildFromPool(q));
  }

  function buildFromPool(q) {
    // Give every problem a unique node-id so validation can find its UI.
    const _dragId = "dd-" + Math.random().toString(36).slice(2, 9);
    // IMPORTANT: keep q.answer intact — renderArrange uses its .length to
    // build slots, and revealAnswer prints it back to the child. Our own
    // optionsEqual() ignores the `answer` argument and reads DOM state.
    return {
      ...q,
      _dragId,
      _learnOp: q.learn || null,   // the lesson "Learn more" opens, if not the game's own
      interactive: true,
      options: ["✓ Check my answer"],
    };
  }

  function generate(cfg, qIndex) {
    // Fallback — if no pool, produce a tiny sentence-arrange problem.
    const fallback = {
      kind:   "arrange",
      prompt: "Drag the words into order:",
      tokens: ["eats", "The", "bread", "raccoon"],
      answer: ["The", "raccoon", "eats", "bread"],
      hint:   "Start with the capital letter.",
    };
    return buildFromPool(fallback);
  }

  // ------------------------------------------------------------------
  // Render
  // ------------------------------------------------------------------
  // "Count by 2s. Fill in: 2, __, __, __, 10." → the numbers and gaps are drawn
  // as one row of tiles, so the child fills the gap exactly where it is.
  const SEQ = /(?:(?:Fill in|Fill):\s*|(:)\s+)((?:\d+|__)(?:,\s*(?:\d+|__))+)\.?\s*$/;
  function sequenceOf(p) {
    if (p.kind !== "arrange") return null;
    const m = SEQ.exec(p.prompt || ""), cells = m && m[2].split(/,\s*/);
    return cells && cells.filter((c) => c === "__").length === (p.answer || []).length ? { cells, at: m.index } : null;
  }

  function renderPrompt(p) {
    const seq = sequenceOf(p);
    const text = seq ? `${p.prompt.slice(0, seq.at).replace(/[:.\s]+$/, "")}. Fill in the missing numbers.` : p.prompt || "";
    return `<div class="dd-prompt">${text}</div>`;
  }

  function renderVisual(p) {
    if (!p || !p.kind) return "";
    if (p.kind === "arrange")       return renderArrange(p);
    if (p.kind === "functionTable") return renderFunctionTable(p);
    if (p.kind === "categorize")    return renderCategorize(p);
    if (p.kind === "linePlot")      return renderLinePlot(p);
    if (p.kind === "numberLine")    return renderNumberLine(p);
    if (p.kind === "partition")     return renderPartition(p);
    if (p.kind === "balance")       return renderBalance(p);
    if (p.kind === "digitTiles")    return renderDigitTiles(p);
    if (p.kind === "ruler")         return renderRuler(p);
    if (p.kind === "shapeCompose")  return renderShapeCompose(p);
    if (p.kind === "barGraph")      return renderBarGraph(p);
    if (p.kind === "angle")         return renderAngle(p);
    return "";
  }

  // `pics`: what the sentence or question is about, as a small row of pictures.
  // `sceneShape`: the shape it is about. `viz`: a picture of MR.Viz above a sorting board.
  function sceneOf(p) {
    if (p.viz) { const el = window.MR.Viz.render(p.viz); return el ? `<div class="dd-scene-viz">${el.outerHTML}</div>` : ""; }
    if (p.sceneShape) return `<div class="dd-scene">${cardPicture({ shape: p.sceneShape })}</div>`;
    return p.pics ? `<div class="dd-scene" aria-hidden="true">${p.pics.map((x) => `<span>${window.MR.Viz.picture(x)}</span>`).join("")}</div>` : "";
  }

  function renderArrange(p) {
    const shuffledTokens = shuffle((p.tokens || []).slice());
    const tokensHtml = shuffledTokens.map((t, i) =>
      `<button type="button" class="dd-token" draggable="true"
               data-token="${encodeAttr(t)}" data-home="bank">
         ${escapeHtml(t)}
       </button>`
    ).join("");
    const seq = sequenceOf(p);
    const cells = seq ? seq.cells : (p.answer || []).map(() => "__");
    let slot = 0;
    const spare = (p.tokens || []).length - (p.answer || []).length;
    const slotsHtml = cells.map((c) => c === "__"
      ? `<div class="dd-slot dd-slot-arrange" role="group" data-slot-index="${slot++}" aria-label="Box ${slot}"></div>`
      : `<div class="dd-given">${escapeHtml(c)}</div>`
    ).join("");
    return `
      <div class="dd-widget dd-arrange${seq ? " is-sequence" : ""}" id="${p._dragId}" data-kind="arrange">
        ${sceneOf(p)}
        <div class="dd-slots-row">${slotsHtml}</div>
        <div class="dd-bank-label">${dragHelp(spare)}</div>
        <div class="dd-bank" data-bank="true">${tokensHtml}</div>
      </div>`;
  }

  function dragHelp(spare) {
    if (spare <= 0) return "Drag each card into a box, or tap it.";
    return `Drag the right cards into the boxes, or tap them. ${spare === 1 ? "One card is" : `${spare} cards are`} left over.`;
  }

  // ---- functionTable -----------------------------------------------------
  // Drag the missing IN or OUT into each row of a function table. Mirrors the
  // visual language of the Teach lesson (machine + IN/OUT table, IN=blue,
  // OUT=green, RULE=yellow, UNKNOWN=coral) so a child who just learned the
  // concept recognises the picture in the Arcade.
  //
  // Question shape:
  //   {
  //     kind: "functionTable",
  //     prompt: "Function rule: +4. Drag the OUT for each row.",
  //     rule:   { op: "+", n: 4 },        // shown in the machine's rule box
  //     rows:   [{ in: 1, out: null }, ...],  // null cell ⇒ drop slot
  //     tokens: ["5", "6", "7", "4", "8"],    // answers + decoys
  //     answer: ["5", "6", "7"],              // values for slots in row order
  //   }
  function renderFunctionTable(p) {
    // Colour language — kept in sync with the teach `functionTable` viz.
    const C_IN   = "#7dd3fc";
    const C_OUT  = "#6ee7b7";
    const C_RULE = "#ffd93d";
    const C_INK  = "#6b5b95";

    const rule = p.rule || { op: "?", n: "?" };
    const ruleText = `${rule.op} ${rule.n}`;
    const rows = Array.isArray(p.rows) ? p.rows : [];
    // Empty rows → unanswerable question. Surface visibly rather than render
    // a malformed table with zero drop slots that the validator will still
    // accept as "complete" (placed.length === target.length === 0 → true).
    if (rows.length === 0) {
      console.error("functionTable: no rows provided", p);
      return `<div class="dd-widget dd-functiontable dd-functiontable-error"
                   id="${p._dragId}" role="alert"
                   style="background:#ff7a93;color:#fff;padding:14px;border-radius:10px;">
        ⚠ Function table question has no rows. Check the pool item.
      </div>`;
    }

    // The same machine as in the lesson. Each table row carries its own IN and
    // OUT, so here it only has to show the rule.
    const K = window.MR.Solid;
    const arrow = (x) => `<path d="M${x} 104h16" stroke="${C_INK}" stroke-width="7" stroke-linecap="round"/><polygon points="${x + 14},93 ${x + 31},104 ${x + 14},115" fill="${C_INK}"/>`;
    const machineSvg = K.svg(252, 196, `${K.shadow(124, 178, 120, 11)}
      ${K.tile({ x: 6, y: 146, w: 240, h: 13, c: K.COL.slate, t: 5, r: 7 })}
      ${arrow(14)}${K.machineBox(58, 20, escapeHtml(ruleText), C_RULE)}${arrow(204)}`,
      `Function machine showing rule ${ruleText}`, { max: 270, cls: "dd-ft-machine-svg" });

    // Table — HTML (not SVG) so the drop slots can be real DOM nodes that
    // accept tokens. Slot indices increase in DOM order so the existing
    // .dd-slot validator pattern Just Works.
    let slotIdx = 0;
    const rowsHtml = rows.map((r, rowI) => {
      const inIsSlot  = r.in  === null || r.in  === undefined;
      const outIsSlot = r.out === null || r.out === undefined;
      const inCell = inIsSlot
        ? `<div class="dd-slot dd-slot-ft dd-slot-ft-in" data-slot-index="${slotIdx++}" role="cell"
                aria-label="Drop IN for row ${rowI + 1}"></div>`
        : `<div class="dd-ft-cell dd-ft-cell-in" role="cell" style="--ft-cell:${C_IN};">${escapeHtml(String(r.in))}</div>`;
      const outCell = outIsSlot
        ? `<div class="dd-slot dd-slot-ft dd-slot-ft-out" data-slot-index="${slotIdx++}" role="cell"
                aria-label="Drop OUT for row ${rowI + 1}"></div>`
        : `<div class="dd-ft-cell dd-ft-cell-out" role="cell" style="--ft-cell:${C_OUT};">${escapeHtml(String(r.out))}</div>`;
      return `<div class="dd-ft-row" role="row">${inCell}${outCell}</div>`;
    }).join("");

    const shuffledTokens = shuffle((p.tokens || []).slice());
    const tokensHtml = shuffledTokens.map((t) =>
      `<button type="button" class="dd-token" draggable="true"
               data-token="${encodeAttr(t)}" data-home="bank">
         ${escapeHtml(t)}
       </button>`
    ).join("");

    return `
      <div class="dd-widget dd-functiontable" id="${p._dragId}" data-kind="functionTable">
        <div class="dd-ft-stage">
          <div class="dd-ft-machine">${machineSvg}</div>
          <div class="dd-ft-table" role="table" aria-label="Function table">
            <div class="dd-ft-row dd-ft-header" role="row">
              <div class="dd-ft-head" role="columnheader">IN</div>
              <div class="dd-ft-head" role="columnheader">OUT</div>
            </div>
            ${rowsHtml}
          </div>
        </div>
        <div class="dd-bank-label">${dragHelp((p.tokens || []).length - (p.answer || []).length)}</div>
        <div class="dd-bank" data-bank="true">${tokensHtml}</div>
      </div>`;
  }

  // Picture for a card or bucket, so sorting is done by looking, not by recalling
  // a word: `shape: "kite"` draws that shape; "3/4", "= 3/4" and "= 1" get their
  // bar ("Smaller than 3/4" does not: a bar there would show the wrong amount).
  const OPEN = { c: "M38 14A17 17 0 1 0 38 38", u: "M11 9V26A15 15 0 0 0 41 26V9", arc: "M7 40A19 19 0 0 1 45 40" };
  function cardPicture(o) {
    const K = window.MR.Solid;
    if (!K) return "";
    const draw = (w, h, inner) => K.svg(w, h, inner, "", { cls: "dd-pic", role: 'aria-hidden="true"' });
    if (o.icon) return `<span class="dd-pic dd-thing" aria-hidden="true">${window.MR.Viz.picture(o.icon)}</span>`;
    if (o.shape && OPEN[o.shape]) return draw(52, 54, K.tube(OPEN[o.shape], K.COL.berry, 6));
    // equal: sides of the same length get the same number of small marks.
    if (o.shape) return draw(52, 54, K.shape(o.shape, 3, 1, 46, K.COL.berry, { t: 4, sw: 2.5 }) + (o.equal ? K.equalMarks(K.shapePoints(o.shape, 3, 1, 46), 46, .5, K.INK) : ""));
    const m = /^(?:= |Same size as )?(\d+)(?:\/(\d+)|(?: \(whole\)| whole)?)$/.exec(String(o.text || o.label || ""));
    if (!m || (!m[2] && (m[1] !== "1" || !o.label))) return "";
    // More than one whole (5/4) fills a second bar of the same size. Hundredths
    // are too thin for lines of their own: ten columns, filled to the right place.
    const top = Number(m[1]), bottom = Number(m[2] || 1), rows = Math.max(1, Math.ceil(top / bottom)), cuts = Math.min(bottom, 12) === bottom ? bottom : 10, w = 88 / cuts;
    return draw(92, rows * 26 - 2, Array.from({ length: rows }, (_, r) => {
      const y = 2 + r * 26, full = Math.min(1, Math.max(0, top / bottom - r)) * 88;
      return `<rect x="2" y="${y}" width="88" height="20" fill="#fff"/><rect x="2" y="${y}" width="${K.n(full)}" height="20" fill="${K.COL.coral}"/>`
        + Array.from({ length: cuts }, (_, i) => `<rect x="${K.n(2 + i * w)}" y="${y}" width="${K.n(w)}" height="20" fill="none" stroke="${K.INK}" stroke-width="2"/>`).join("");
    }).join(""));
  }

  const SORT_HELP = "Drag a card to its box. Or tap the card, then tap the box.";
  function renderCategorize(p) {
    const buckets = p.buckets || [];
    const bucketsHtml = buckets.map((b) =>
      `<div class="dd-bucket" data-bucket-id="${encodeAttr(b.id)}">
         <button type="button" class="dd-bucket-label">${escapeHtml(b.label)}${cardPicture(b)}</button>
         <div class="dd-bucket-drop" data-bucket-drop="${encodeAttr(b.id)}" role="group"
              aria-label="Drop zone for ${escapeHtml(b.label)}"></div>
       </div>`
    ).join("");
    // "Bigger or smaller than 3/6?" with no "Same size as 3/6" box: its bar stands above
    // the boxes, drawn at the size of the cards' bars.
    const than = buckets.some((b) => /^Same size as/.test(b.label)) ? null
      : buckets.map((b) => /^(?:Smaller|Bigger) than (\d+\/\d+)$/.exec(b.label)).find(Boolean);
    const refHtml = than ? `<div class="dd-ref">${cardPicture({ text: than[1] })}<b>${than[1]}</b></div>` : "";
    const tokens = shuffle((p.tokens || []).slice());
    const tokensHtml = tokens.map((t) =>
      `<button type="button" class="dd-token${cardPicture(t) ? " has-pic" : ""}" draggable="true"
               data-token="${encodeAttr(t.text)}"
               data-bucket="${encodeAttr(t.bucket)}"
               data-home="bank">
         ${cardPicture(t)}${escapeHtml(t.text)}
       </button>`
    ).join("");
    return `
      <div class="dd-widget dd-categorize" id="${p._dragId}" data-kind="categorize">
        ${sceneOf(p)}${refHtml}
        <div class="dd-buckets">${bucketsHtml}</div>
        <div class="dd-bank-label" aria-live="polite">${SORT_HELP}</div>
        <div class="dd-bank" data-bank="true">${tokensHtml}</div>
      </div>`;
  }

  function renderLinePlot(p) {
    const scale = p.scale || { min: 1, max: 10, step: 1, unit: "" };
    const ticks = steps(scale.min, scale.max, scale.step || 1);
    const ticksHtml = ticks.map((v, i) => `
      <button type="button" class="dd-lp-col" data-value="${v}"
              aria-label="Plot X at ${onScale(scale, v)}"
              style="left:${(i + .5) / (ticks.length + 1) * 100}%; width:${100 / (ticks.length + 1)}%;">
        <span class="dd-lp-stack" data-stack="${v}"></span>
        <span class="dd-lp-tick"></span>
        <span class="dd-lp-num">${onScale(scale, v)}</span>
      </button>`).join("");
    const marksHint = (p.marks || []).length
      ? `<div class="dd-lp-count"><strong>${p.marks.length}</strong> X's in all.</div>`
      : "";
    return `
      <div class="dd-widget dd-lineplot${scale.frac ? " is-frac" : ""}${scale.frac && scale.max > 1 && ticks.length > 6 ? " is-tight" : ""}" id="${p._dragId}" data-kind="linePlot"
           data-unit="${encodeAttr(scale.unit || "")}">
        <div class="dd-bank-label">Tap a number to put an X above it.</div>
        ${marksHint}
        <div class="dd-lp-board" style="width:min(100%, ${(ticks.length + 1) * 58}px);">${ticksHtml}</div>
        <div class="dd-lp-axis">${escapeHtml(scale.unit || "")}</div>
        <div class="dd-lp-controls">
          <button type="button" class="dd-lp-undo">↶ Undo last</button>
          <button type="button" class="dd-lp-clear">🧹 Clear all</button>
        </div>
      </div>`;
  }

  // ------------------------------------------------------------------
  // New kinds: renderers
  // ------------------------------------------------------------------

  // NUMBER LINE — drop markers at target positions on a scale.
  //   { kind: "numberLine", prompt, scale: {min, max, step, majorEvery?},
  //     markers: [{ id, label, target }], hint }
  const NL_HELP = "Drag a card to its spot. Or tap the card, then tap the spot.";
  const ROUND_TO = { 10: "ten", 100: "hundred", 1000: "thousand", 10000: "ten thousand", 100000: "hundred thousand" };
  // On a rounding board the card goes to the nearest ten, not to its own place.
  function lineHelp(p) {
    const to = isRounding(p) && ROUND_TO[(p.scale || {}).step];
    return to ? `Drag each number to the ${to} it is nearest to. Or tap the card, then tap the ${to}.` : NL_HELP;
  }
  // The number a card names: "46,300" → 46300. A fraction ("3/4") → NaN.
  const valueOf = (label) => Number(String(label).replace(/,/g, ""));
  const isMoved = (m) => !isNaN(valueOf(m.label)) && valueOf(m.label) !== Number(m.target);
  const isRounding = (p) => (p.markers || []).some(isMoved);
  function renderNumberLine(p) {
    const s = p.scale || { min: 0, max: 100, step: 10 };
    const ticks = steps(s.min, s.max, s.step || 1);
    const pct = (v) => ((v - s.min) / (s.max - s.min)) * 100;
    const majorEvery = s.majorEvery || s.step || 1;
    const ticksHtml = ticks.map((v) => {
      const q = (v - s.min) / majorEvery, isMajor = Math.abs(q - Math.round(q)) < 1e-6;
      const label = isMajor ? `<span class="dd-nl-label">${onScale(s, v)}</span>` : "";
      return `<button type="button" class="dd-nl-tick ${isMajor ? "is-major" : ""}${ticks.length < 9 ? " is-roomy" : ""}"
                data-value="${v}" style="left:${pct(v)}%;"
                data-name="${onScale(s, v)}" aria-label="${onScale(s, v)}">
                <span class="dd-nl-mark"></span>${label}
              </button>`;
    }).join("");
    const markers = p.markers || [];
    // Rounding is a question of distance, so each number's own place on the line
    // is marked too. The halfway mark shows which end is nearer.
    const between = !isRounding(p) ? "" : ticks.slice(0, -1).map((v) => `<i class="dd-nl-half" style="left:${pct(v + (s.step || 1) / 2)}%"></i>`).join("");
    const homes = markers.filter(isMoved).map((m) =>
      `<i class="dd-nl-home" data-at="${valueOf(m.label)}" style="left:${pct(valueOf(m.label))}%"><b>${escapeHtml(m.label)}</b></i>`).join("");
    const chipsHtml = markers.map((m) =>
      `<button type="button" class="dd-nl-chip"
               data-marker-id="${encodeAttr(m.id)}"
               data-home="bank">
         ${escapeHtml(m.label != null ? m.label : m.id)}
       </button>`
    ).join("");
    const unit = s.unit ? `<div class="dd-nl-unit">${escapeHtml(s.unit)}</div>` : "";
    return `
      <div class="dd-widget dd-numberline${s.frac ? " is-frac" : s.comma ? " is-big" : ""}" id="${p._dragId}" data-kind="numberLine">
        <div class="dd-nl-rail">
          <div class="dd-nl-line"></div>
          ${between}${homes}${ticksHtml}
        </div>
        ${unit}
        ${markers.some((m) => isHalfway(m.label, s)) ? '<div class="dd-rule">A number that is exactly halfway goes up.</div>' : ""}
        <div class="dd-bank-label" aria-live="polite">${lineHelp(p)}</div>
        <div class="dd-bank" data-bank="true">${chipsHtml}</div>
      </div>`;
  }

  const isHalfway = (label, s) => (valueOf(label) - (s.min || 0)) % (s.step || 1) === (s.step || 1) / 2;

  // PARTITION — shade N equal parts of a pre-cut shape.
  //   { kind: "partition", prompt, shape: "rect"|"circle",
  //     cuts: 4, shade: 3, hint }
  function renderPartition(p) {
    const cuts = Math.max(2, p.cuts || 4);
    const shape = p.shape || "rect";
    let partsHtml = "";
    if (shape === "rect") {
      const parts = Array.from({ length: cuts }).map((_, i) => {
        const x = (i / cuts) * 100;
        const w = 100 / cuts;
        return `<button type="button" class="dd-pt-part"
                  data-index="${i}"
                  style="left:${x}%;width:${w}%;"
                  aria-pressed="false" aria-label="Part ${i + 1}"></button>`;
      }).join("");
      partsHtml = `<div class="dd-pt-shape dd-pt-rect">${parts}</div>`;
    } else if (shape === "circle") {
      const R = 80, cx = 90, cy = 90;
      const wedges = Array.from({ length: cuts }).map((_, i) => {
        const a0 = (i / cuts) * Math.PI * 2 - Math.PI / 2;
        const a1 = ((i + 1) / cuts) * Math.PI * 2 - Math.PI / 2;
        const x0 = cx + Math.cos(a0) * R, y0 = cy + Math.sin(a0) * R;
        const x1 = cx + Math.cos(a1) * R, y1 = cy + Math.sin(a1) * R;
        const large = (a1 - a0) > Math.PI ? 1 : 0;
        const d = `M${cx},${cy} L${x0.toFixed(2)},${y0.toFixed(2)} A${R},${R} 0 ${large} 1 ${x1.toFixed(2)},${y1.toFixed(2)} Z`;
        return `<path class="dd-pt-part dd-pt-wedge" data-index="${i}" d="${d}" tabindex="0"
                       role="button" aria-pressed="false" aria-label="Part ${i + 1}"></path>`;
      }).join("");
      partsHtml = `
        <svg class="dd-pt-shape dd-pt-circle" viewBox="0 0 180 194"
             preserveAspectRatio="xMidYMid meet">
          <circle cx="90" cy="101" r="86" fill="#b98a5b"/><circle cx="90" cy="90" r="86" fill="#e9b872"/>
          ${wedges}
          <path class="dd-pt-ring" d=""></path>
        </svg>`;
    }
    const counter = `<div class="dd-pt-counter"><span class="dd-pt-n">0</span> of ${cuts} parts shaded</div>`;
    const clear = `<button type="button" class="dd-pt-clear">🧹 Clear</button>`;
    return `
      <div class="dd-widget dd-partition" id="${p._dragId}"
           data-kind="partition" data-shade="${p.shade || 0}">
        <div class="dd-bank-label">Tap a part to shade it. Tap it again to clear it.</div>
        ${partsHtml}
        <div class="dd-pt-bar">${counter}${clear}</div>
      </div>`;
  }

  // BALANCE — drag number tiles into equation slots; both sides must equal.
  //   { kind: "balance", prompt, leftLabel: "7 × 6", leftValue: 42,
  //     rightTemplate: "(7 × __) + (7 × __)", slots: 2, answer: [3, 3],
  //     bank: [1,2,3,4,5,6], hint }
  //   rightTemplate uses __ as slot placeholders, filled in order.
  // "7 × 8" with "(7 × 5) + (7 × __)" → the 7-by-8 array this equation cuts, and
  // the columns in each part ("__" until the child fills it). Else null.
  function splitOf(p) {
    const whole = /^\s*(\d+)\s*×\s*(\d+)\s*$/.exec(p.leftLabel || "");
    const parts = [...String(p.rightTemplate || "").matchAll(/\((\d+)\s*×\s*(\d+|__)\)/g)];
    if (!whole || parts.length < 2 || !parts.every((m) => m[1] === whole[1])) return null;
    return { rows: Number(whole[1]), cols: Number(whole[2]), parts: parts.map((m) => m[2]) };
  }

  // Colour the array's columns with whatever the slots hold right now. Columns no
  // part covers stay grey; a split that needs more columns than there are says so.
  function paintSplit(host) {
    const key = host.querySelector(".dd-array-key");
    if (!key) return;
    const cols = Number(host.dataset.cols), slots = [...host.querySelectorAll(".dd-slot-bal")];
    const vals = host.dataset.parts.split(",").map((v) => {
      if (v !== "__") return Number(v);
      const tok = slots.shift().querySelector(".dd-token");
      return tok ? Number(tok.dataset.token) : 0;
    });
    const owner = vals.flatMap((v, i) => Array(v).fill(i)), used = owner.length;
    host.querySelectorAll(".dd-array i").forEach((d) => {
      const part = owner[Number(d.dataset.col)];
      d.className = part == null ? "" : `part-${part}`;
      d.classList.toggle("is-cut", part > 0 && owner[Number(d.dataset.col) - 1] !== part);
    });
    key.textContent = !used ? `Split these ${cols} columns.` : used === cols ? `All ${cols} columns are used.`
      : used < cols ? "Some columns are still grey. How many?" : `That needs ${used} columns. There are only ${cols}.`;
  }

  function renderBalance(p) {
    // A line may break before "+ (6 × __)", never inside it.
    let slots = 0;
    const rightHtml = (p.rightTemplate || "__").split(/\s(?=[+−–-]\s(?![^(]*\)))/).map((term) =>
      `<span class="dd-bal-part">${term.split(/(__)/).map((s) => s === "__"
        ? `<div class="dd-slot dd-slot-bal" data-slot-index="${slots++}" role="group" aria-label="Equation slot ${slots}"></div>`
        : s.trim() ? `<span class="dd-bal-txt">${escapeHtml(s.trim())}</span>` : "").join("")}</span>`).join("");
    const bank = (p.bank || []);
    // Bank tokens are REUSABLE templates — dragging one into a slot creates a
    // copy and leaves the original in the bank. That way equations like
    // "(6 × __) + (6 × __)" with answer (4, 4) are actually solvable.
    const tokensHtml = bank.map((v) =>
      `<button type="button" class="dd-token dd-bal-num dd-token-template" draggable="true"
               data-token="${encodeAttr(v)}" data-home="bank">${escapeHtml(v)}</button>`
    ).join("");
    const leftTxt = p.leftLabel != null ? p.leftLabel : (p.left || "");
    const split = splitOf(p);
    return `
      <div class="dd-widget dd-balance" id="${p._dragId}" data-kind="balance"
           ${split ? `data-cols="${split.cols}" data-parts="${split.parts.join(",")}"` : ""}>
        ${split ? `<div class="dd-array-side"><div class="dd-array" style="--cols:${split.cols}" role="img" aria-label="${split.rows} rows of ${split.cols}">${
          Array.from({ length: split.rows * split.cols }, (_, i) => `<i data-col="${i % split.cols}"></i>`).join("")}</div>
        <div class="dd-array-key" aria-live="polite"></div></div>` : ""}
        <div class="dd-bal-eq">
          <span class="dd-bal-side dd-bal-left">${escapeHtml(leftTxt)}</span>
          <span class="dd-bal-equals">=</span>
          <span class="dd-bal-side dd-bal-right">${rightHtml}</span>
        </div>
        <div class="dd-bank-label">Drag or tap a number for each box. You can use a number more than once.</div>
        <div class="dd-bank" data-bank="true" data-reusable="true">${tokensHtml}</div>
      </div>`;
  }

  // DIGIT TILES — drag single-digit tokens into place-value columns.
  //   { kind: "digitTiles", prompt, columns: ["thousands","hundreds","tens","ones"],
  //     answer: [3, 4, 2, 1], bank: [0..9], hint,
  //     reusable?: boolean  // default true — same digit can fill multiple columns
  //                         // (e.g. "333"); set false for inventory-mode puzzles
  //                         // like "use 2, 5, 7 to make the biggest 3-digit number"
  //   }
  function renderDigitTiles(p) {
    const cols = p.columns || ["hundreds", "tens", "ones"];
    const colsHtml = cols.map((label, i) =>
      `<div class="dd-dt-col">
         <div class="dd-dt-col-label">${escapeHtml(label)}</div>
         <div class="dd-slot dd-slot-digit" data-slot-index="${i}"
              aria-label="${escapeHtml(label)} digit"></div>
       </div>`
    ).join("");
    const bank = p.bank && p.bank.length ? p.bank : [0,1,2,3,4,5,6,7,8,9];
    const reusable = p.reusable !== false; // default: reusable
    const tokClass = "dd-token dd-dt-digit" + (reusable ? " dd-token-template" : "");
    const tokensHtml = bank.map((v) =>
      `<button type="button" class="${tokClass}" draggable="true"
               data-token="${encodeAttr(v)}" data-home="bank">${escapeHtml(v)}</button>`
    ).join("");
    const label = reusable
      ? "Drag or tap a digit for each box. You can use a digit more than once."
      : "Drag or tap a digit for each box.";
    return `
      <div class="dd-widget dd-digittiles" id="${p._dragId}" data-kind="digitTiles">
        <div class="dd-dt-row">${colsHtml}</div>
        <div class="dd-bank-label">${label}</div>
        <div class="dd-bank" data-bank="true"${reusable ? ' data-reusable="true"' : ""}>${tokensHtml}</div>
      </div>`;
  }

  // Second step of a board: after building it, the child says the number. All
  // choices are there from the start, so nothing jumps when the board is done.
  // nears: sets of two wrong numbers. Which set is used depends on the question,
  // so the right number is not always the one in the middle.
  function askRow(question, answer, nears, unit) {
    const near = nears[(answer * 7 + nears[0][0]) % nears.length], extra = [answer + 2, answer + 3];
    const list = Array.from(new Set([answer, ...near.filter((n) => n > 0), ...extra])).slice(0, 3).sort((a, b) => a - b);
    return `<div class="dd-ask"><div class="dd-ask-q">${question}</div><div class="dd-ask-row">${list.map((n) =>
      `<button type="button" class="dd-ask-btn" data-n="${n}" aria-pressed="false">${n}${unit ? ` ${escapeHtml(unit)}` : ""}</button>`).join("")}</div></div>`;
  }
  function wireAsk(host) {
    const btns = Array.from(host.querySelectorAll(".dd-ask-btn"));
    btns.forEach((b) => b.addEventListener("click", () => btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)))));
  }
  const asked = (host) => { const b = host.querySelector('.dd-ask-btn[aria-pressed="true"]'); return b ? Number(b.dataset.n) : null; };

  // RULER — drag the end marker to the end of a colored segment, then say how
  // long it is. The end and the length differ when it does not start at 0.
  //   { kind: "ruler", prompt, scale: { min:0, max:20, step:1, unit:"cm" },
  //     segment: { start: 3, end: 11 }, answer: 8, thing: "straw", hint }
  function renderRuler(p) {
    const s = p.scale || { min: 0, max: 20, step: 1, unit: "cm" };
    const seg = p.segment || { start: 0, end: 5 };
    const pct = (v) => ((v - s.min) / (s.max - s.min)) * 100;
    const ticks = [];
    for (let v = s.min; v <= s.max; v += (s.step || 1)) ticks.push(v);
    const long = s.max - s.min > 12;   // no room for every number on a phone
    const ticksHtml = ticks.map((v) =>
      `<div class="dd-ru-tick ${v % 5 === 0 ? "is-major" : ""}"
            style="left:${pct(v)}%;"
            data-value="${v}">
         <span class="dd-ru-num${long && v % 5 ? " is-minor" : ""}">${v}</span>
       </div>`
    ).join("");
    const segLeft = pct(seg.start);
    const segWidth = pct(seg.end) - pct(seg.start);
    return `
      <div class="dd-widget dd-ruler${s.max > 10 ? " is-tight" : ""}" id="${p._dragId}" data-kind="ruler"
           data-scale-min="${s.min}" data-scale-max="${s.max}" data-scale-step="${s.step || 1}">
        <div class="dd-ru-object">
          <div class="dd-ru-bar${p.color ? ` is-${encodeAttr(p.color)}` : ""}" style="left:${segLeft}%;width:${segWidth}%;"></div>
        </div>
        <div class="dd-ru-ruler">
          ${ticksHtml}
          <div class="dd-ru-marker-start" style="left:${pct(seg.start)}%;"
               role="img" aria-label="Start mark (fixed)">↑</div>
          <div class="dd-ru-marker dd-ru-marker-end"
               data-value="${seg.start}" style="left:${pct(seg.start)}%;"
               role="slider" aria-valuemin="${s.min}" aria-valuemax="${s.max}" aria-valuenow="${seg.start}"
               aria-label="End mark (drag me)"
               tabindex="0"><svg viewBox="0 0 30 30" aria-hidden="true"><path d="M11 8L4 15L11 22M19 8L26 15L19 22M5 15H25" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
        </div>
        <div class="dd-ru-unit">${escapeHtml(s.unit || "")}</div>
        <div class="dd-bank-label">Drag the pink handle to the end of the ${escapeHtml(p.thing || "ribbon")}. Or tap there.</div>
        <div class="dd-ru-readout">From
          <strong>${seg.start}</strong> to
          <strong class="dd-ru-readval">${seg.start}</strong>
        </div>
        ${askRow(`How long is the ${escapeHtml(p.thing || "ribbon")}?`, p.answer,
          seg.start ? [[seg.end, p.answer + 1], [seg.end, p.answer - 1]] : [[p.answer - 1, p.answer + 1], [p.answer + 1, p.answer + 2], [p.answer - 2, p.answer - 1]], s.unit)}
      </div>`;
  }

  // SHAPE COMPOSE — tile a rows×cols grid row by row, then say how many tiles.
  //   { kind: "shapeCompose", prompt, rows: 3, cols: 4, answer: 12, hint }
  function renderShapeCompose(p) {
    const rows = p.rows || 3;
    const cols = p.cols || 4;
    const cells = Array.from({ length: rows }, (_, r) =>
      `<button type="button" class="dd-sc-row" aria-pressed="false" aria-label="Row ${r + 1} of ${rows}: ${cols} squares">${
        `<i class="dd-sc-cell"></i>`.repeat(cols)}</button>`
    ).join("");
    return `
      <div class="dd-widget dd-shapecompose" id="${p._dragId}" data-kind="shapeCompose"
           data-rows="${rows}" data-cols="${cols}">
        <div class="dd-bank-label">Tap each row to fill it with tiles.</div>
        <div class="dd-sc-grid" style="--cols:${cols}">${cells}</div>
        ${askRow("How many tiles in all?", p.answer, [[p.answer - cols, p.answer + cols], [p.answer + cols, p.answer + 2 * cols], [rows + cols, p.answer - 1]], "")}
      </div>`;
  }

  // BAR GRAPH — click categories OR use +/- steppers to build bar heights.
  //   { kind: "barGraph", prompt, categories: ["apples","pears","grapes"],
  //     scale: { max: 10, step: 1 }, answer: {apples: 4, pears: 6, grapes: 3}, hint }
  //
  // UX design (PhD pedagogue + autism-spectrum friendly):
  //   • Explicit +/- buttons per bar — direct affordance, no "tap empty space"
  //     guessing. Each bar has its OWN undo via the - button.
  //   • Live numeric value next to +/- — kid reads the count without counting
  //     bricks or estimating height.
  //   • Bar itself is still clickable (= add 1) — keeps the shortcut for kids
  //     who discover it, but no longer the ONLY way to interact.
  //   • Grid lines + y-axis labels (existing) let kids verify height matches
  //     the target visually too.
  function renderBarGraph(p) {
    const cats = p.categories || [];
    const max = (p.scale && p.scale.max) || 10;
    const step = (p.scale && p.scale.step) || 1;
    const unit = (p.scale && p.scale.unit) || "";
    // Bars: each col is a div (not a button — we have child buttons now,
    // and nested buttons are invalid HTML). The .dd-bg-stack inside is the
    // clickable shortcut.
    const catsHtml = cats.map((c) =>
      `<div class="dd-bg-col" data-cat="${encodeAttr(c)}"
            role="slider" tabindex="0" aria-label="Set ${escapeHtml(c)} bar height — click at the height you want"
            aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="0">
         <div class="dd-bg-stack"></div>
         <div class="dd-bg-label">${escapeHtml(c)}</div>
       </div>`
    ).join("");
    const ticks = [];
    for (let v = 0; v <= max; v += step) ticks.push(v);
    const gridHtml = ticks.map((v) =>
      `<div class="dd-bg-gridline" style="bottom:${(v / max) * 100}%">
         <span>${v}</span>
       </div>`
    ).join("");
    // Per-bar stepper row: [−] [value] [+] for each category. The outer
    // `.dd-bg-stepper-col` is the flex-1 column that aligns horizontally
    // with the bar above (same `flex: 1` distribution + same padding as
    // `.dd-bg-col`). The inner `.dd-bg-stepper-box` is the visible rounded
    // widget, centered within its column. This two-level structure is what
    // guarantees the value badge sits directly under its bar label.
    const steppersHtml = cats.map((c) =>
      `<div class="dd-bg-stepper-col" data-cat="${encodeAttr(c)}">
         <div class="dd-bg-stepper" data-cat="${encodeAttr(c)}">
           <button type="button" class="dd-bg-minus" data-cat="${encodeAttr(c)}"
                   aria-label="Remove 1 from ${escapeHtml(c)}">−</button>
           <span class="dd-bg-value" data-cat="${encodeAttr(c)}">0</span>
           <button type="button" class="dd-bg-plus" data-cat="${encodeAttr(c)}"
                   aria-label="Add 1 to ${escapeHtml(c)}">+</button>
         </div>
       </div>`
    ).join("");
    const unitHtml = unit ? `<div class="dd-bg-unit">${escapeHtml(unit)}</div>` : "";
    return `
      <div class="dd-widget dd-bargraph" id="${p._dragId}" data-kind="barGraph"
           data-max="${max}">
        <div class="dd-bank-label">Tap a column at the height you want. Use + and − to change it by 1.</div>
        ${unitHtml}
        <div class="dd-bg-board">
          <div class="dd-bg-grid">${gridHtml}</div>
          <div class="dd-bg-cols">${catsHtml}</div>
        </div>
        <div class="dd-bg-steppers">${steppersHtml}</div>
        <div class="dd-bg-controls">
          <button type="button" class="dd-bg-clear">🧹 Clear all</button>
        </div>
      </div>`;
  }

  // ANGLE — turn the purple ray until the angle has the asked size.
  //   { kind: "angle", prompt, target: 65, both?: true, hint }
  // The board never prints the angle: reading the protractor is the task.
  const AN = { cx: 210, cy: 216, r: 146, step: 5 };
  function renderAngle(p) {
    const K = window.MR.Solid, { cx, cy } = AN, r = p.both ? 126 : AN.r, c = K.COL.berry, head = (x, turn) => `<path d="M-13 -10L6 0L-13 10Z" transform="translate(${x} ${cy}) rotate(${turn})" fill="${K.dark(c, .32)}"/>`;
    const tick = `<line x1="${cx + 180}" y1="${cy}" x2="${cx + 208}" y2="${cy}" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`;
    return `
      <div class="dd-widget dd-angle" id="${p._dragId}" data-kind="angle" data-deg="0">
        <div class="dd-bank-label" aria-live="polite">${AN_HELP}</div>
        <svg class="dd-an-svg" viewBox="0 0 420 250" role="group" aria-label="Protractor">
          ${window.MR.Protractor.draw(cx, cy, 200, { both: p.both })}
          <path class="dd-an-fill" d="" fill="${K.COL.sun}" fill-opacity=".75" stroke="#c99f0c" stroke-width="3"/>
          ${K.tube(`M${cx} ${cy}H${cx + r}`, K.COL.slate, 8)}<path d="M-13 -10L6 0L-13 10Z" transform="translate(${cx + r} ${cy})" fill="${K.dark(K.COL.slate, .4)}"/>
          <g class="dd-an-hand" tabindex="0" role="slider" aria-label="Purple ray" aria-valuemin="0" aria-valuemax="180" aria-valuenow="0" aria-valuetext="0 degrees">
            <path d="M${cx} ${cy}H${cx + 208}" stroke="transparent" stroke-width="56"/>
            ${K.tube(`M${cx} ${cy}H${cx + r}`, c, 9)}${head(cx + r, 0)}${tick}
            <circle class="dd-an-knob" cx="${cx + r * .62}" cy="${cy}" r="17" fill="#fff" stroke="${K.dark(c, .32)}" stroke-width="4"/>
            <path d="M${cx + r * .62 - 5} ${cy - 6}v12m10 0v-12" stroke="${K.dark(c, .32)}" stroke-width="3.5" stroke-linecap="round"/>
          </g>
          <circle cx="${cx}" cy="${cy}" r="9" fill="${K.INK}"/>
        </svg>
        <div class="dd-an-steps">
          <button type="button" data-by="${-AN.step}" aria-label="Close the angle a little">− smaller</button>
          <button type="button" data-by="${AN.step}" aria-label="Open the angle a little">+ bigger</button>
        </div>
      </div>`;
  }
  const AN_HELP = "Drag the purple ray, or tap + and −. Then read the numbers.";
  function turnTo(host, deg) {
    const a = Math.max(0, Math.min(180, deg)), hand = host.querySelector(".dd-an-hand"), { cx, cy } = AN, [x, y] = window.MR.Protractor.at(cx, cy, 56, a);
    host.dataset.deg = String(a);
    hand.setAttribute("transform", `rotate(${-a} ${cx} ${cy})`);
    hand.setAttribute("aria-valuenow", String(a));
    hand.setAttribute("aria-valuetext", `${a} degrees`);
    host.querySelector(".dd-an-fill").setAttribute("d", a ? `M${cx} ${cy}H${cx + 56}A56 56 0 0 0 ${x.toFixed(2)} ${y.toFixed(2)}Z` : "");
  }
  function wireAngle(host) {
    const svg = host.querySelector(".dd-an-svg"), hand = host.querySelector(".dd-an-hand"), now = () => Number(host.dataset.deg);
    let id = null;
    const follow = (e) => {
      const at = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
      let a = Math.atan2(AN.cy - at.y, at.x - AN.cx) * 180 / Math.PI;
      if (a < 0) a = at.x > AN.cx ? 0 : 180;   // below the line: the nearer end
      turnTo(host, Math.round(a / AN.step) * AN.step);
    };
    // On a touch screen only the purple ray holds the page still. Everywhere else
    // on the protractor a finger can scroll, and a tap still sends the ray there.
    const finger = (e) => e.pointerType === "touch" && !e.target.closest(".dd-an-hand");
    let tapped = false;
    hand.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });
    svg.addEventListener("click", (e) => { if (tapped) { tapped = false; follow(e); } });
    svg.addEventListener("pointerdown", (e) => {
      tapped = false;
      if (id != null) return;
      if (finger(e)) { tapped = true; return; }
      id = e.pointerId; svg.setPointerCapture(id); hand.focus({ preventScroll: true }); follow(e); e.preventDefault();
    });
    svg.addEventListener("pointermove", (e) => { if (e.pointerId === id) follow(e); });
    ["pointerup", "pointercancel"].forEach((t) => svg.addEventListener(t, (e) => { if (e.pointerId === id) id = null; }));
    // Left and right follow the picture: 0° points to the right, so "left" opens the angle.
    hand.addEventListener("keydown", (e) => {
      const to = { ArrowLeft: now() + AN.step, ArrowUp: now() + AN.step, ArrowRight: now() - AN.step, ArrowDown: now() - AN.step, PageUp: now() + 30, PageDown: now() - 30, Home: 0, End: 180 }[e.key];
      if (to == null) return;
      e.preventDefault(); turnTo(host, to);
    });
    host.querySelectorAll("[data-by]").forEach((b) => b.addEventListener("click", () => { turnTo(host, now() + Number(b.dataset.by)); say(host, `${now()} degrees`); }));
  }

  // ------------------------------------------------------------------
  // Wire interactivity — called by runner AFTER DOM mount.
  // ------------------------------------------------------------------
  function wireInteractive(p, rootEl) {
    const host = rootEl.querySelector(`#${p._dragId}`);
    if (!host) return;
    const kind = p.kind;
    if (kind === "arrange" || kind === "functionTable" || kind === "categorize" || kind === "balance" || kind === "digitTiles") {
      wirePointerDrag(host);
    }
    if (kind === "balance")      paintSplit(host);
    if (kind === "numberLine")   wireNumberLine(host, p);
    if (kind === "linePlot")     wireLinePlot(host, p);
    if (kind === "partition")    wirePartition(host);
    if (kind === "ruler")        wireRuler(host);
    if (kind === "shapeCompose") wireShapeCompose(host);
    if (kind === "barGraph")     wireBarGraph(host);
    if (kind === "angle")        wireAngle(host);
  }

  // Pointer-based drag (mouse + touch via PointerEvents). Tokens move by
  // appending them into drop zones; positions are tracked via DOM parent.
  function wirePointerDrag(host) {
    const bank = host.querySelector("[data-bank]");
    const slots = Array.from(host.querySelectorAll(".dd-slot, [data-bucket-drop]"));

    // Clicks, taps and Enter. Taps come through here only: handling them on
    // pointerup as well made one tap place two cards.
    let dragged = false;
    host.addEventListener("click", (e) => {
      if (dragged) { dragged = false; return; }
      const picked = host.querySelector(".dd-token.is-picked"), bucket = e.target.closest(".dd-bucket");
      if (picked && bucket) {
        pickToken(host, null);
        placeTokenIn(bucket.querySelector("[data-bucket-drop]"), picked);
        return;
      }
      const tok = e.target.closest(".dd-token");
      if (!tok || e.defaultPrevented) return;
      cycleTokenHome(tok, host);
    });

    // HTML5 DnD (mouse) — works everywhere desktop.
    host.addEventListener("dragstart", (e) => {
      const tok = e.target.closest(".dd-token");
      if (!tok) return;
      tok.classList.add("dd-dragging");
      e.dataTransfer.setData("text/plain", tok.dataset.token || "");
      // If the token is a REUSABLE template (e.g. balance kind), the "active"
      // token is a clone — the original stays in the bank.
      if (tok.classList.contains("dd-token-template")) {
        const clone = tok.cloneNode(true);
        clone.classList.remove("dd-token-template", "dd-dragging");
        host.__activeTok = clone;
      } else {
        host.__activeTok = tok;
      }
    });
    host.addEventListener("dragend", (e) => {
      const tok = e.target.closest(".dd-token");
      if (tok) tok.classList.remove("dd-dragging");
      host.__activeTok = null;
      host.querySelectorAll(".dd-droptarget").forEach((n) => n.classList.remove("dd-droptarget"));
    });
    const dropZones = [...slots, bank];
    dropZones.forEach((z) => {
      if (!z) return;
      // The whole box takes the card, its name too, as it does for a finger.
      const area = z.closest(".dd-bucket") || z;
      area.addEventListener("dragover", (e) => {
        e.preventDefault();
        z.classList.add("dd-droptarget");
      });
      area.addEventListener("dragleave", () => z.classList.remove("dd-droptarget"));
      area.addEventListener("drop", (e) => {
        e.preventDefault();
        z.classList.remove("dd-droptarget");
        const tok = host.__activeTok;
        if (!tok) return;
        placeTokenIn(z, tok);
      });
    });

    // Pointer-based drag (touch + pen): the card itself follows the finger.
    // It is always the top element under the finger, so look past it for the box.
    const zoneAt = (x, y, tok) => {
      const el = document.elementsFromPoint(x, y).find((n) => !tok.contains(n));
      const zone = el && el.closest(".dd-slot, .dd-bucket, [data-bank]");
      const drop = zone && (zone.querySelector("[data-bucket-drop]") || zone);
      return drop && dropZones.includes(drop) ? drop : null;
    };
    let touchActive = null;
    const mine = (e) => !!touchActive && e.pointerId === touchActive.id;
    const putBack = () => {
      const { tok } = touchActive;
      touchActive = null;
      tok.style.transform = tok.style.position = tok.style.zIndex = "";
      tok.classList.remove("dd-dragging");
      dropZones.forEach((z) => z && z.classList.remove("dd-droptarget"));
    };
    host.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse") return; // let native DnD handle mouse
      dragged = false;
      const tok = e.target.closest(".dd-token");
      if (!tok || touchActive) return;   // one card at a time: a second finger waits
      tok.setPointerCapture && tok.setPointerCapture(e.pointerId);
      const rect = tok.getBoundingClientRect();
      touchActive = {
        tok,
        id: e.pointerId,
        offsetX: e.clientX - rect.left,
        offsetY: e.clientY - rect.top,
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
      };
      tok.classList.add("dd-dragging");
      tok.style.position = "relative";
      tok.style.zIndex = "30";
    });
    host.addEventListener("pointermove", (e) => {
      if (!mine(e)) return;
      const dx = e.clientX - touchActive.startX;
      const dy = e.clientY - touchActive.startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) touchActive.moved = true;
      touchActive.tok.style.transform = `translate(${dx}px, ${dy}px)`;
      // Highlight zone under the pointer.
      dropZones.forEach((z) => z && z.classList.remove("dd-droptarget"));
      const zone = zoneAt(e.clientX, e.clientY, touchActive.tok);
      if (zone) zone.classList.add("dd-droptarget");
    });
    host.addEventListener("pointerup", (e) => {
      if (!mine(e)) return;
      const t = touchActive;
      putBack();
      if (!t.moved) return;   // a tap: the click event that follows handles it
      dragged = true;         // a pen also sends a click after a drag: not a tap
      setTimeout(() => { dragged = false; }, 0);
      const zone = zoneAt(e.clientX, e.clientY, t.tok);
      if (zone) {
        // Template tokens: place a clone so the template stays in the bank.
        let placeTok = t.tok;
        if (t.tok.classList.contains("dd-token-template")) {
          placeTok = t.tok.cloneNode(true);
          placeTok.classList.remove("dd-token-template");
        }
        placeTokenIn(zone, placeTok);
      }
    });
    host.addEventListener("pointercancel", (e) => { if (mine(e)) putBack(); });
  }

  // Sorting without dragging: the picked card waits for its box to be tapped.
  // Picking it again, or passing null, puts it down.
  function pickToken(host, tok) {
    const on = !!tok && !tok.classList.contains("is-picked");
    host.querySelectorAll(".dd-token.is-picked").forEach((t) => t.classList.remove("is-picked"));
    if (on) tok.classList.add("is-picked");
    host.querySelectorAll(".dd-bank .dd-token").forEach((t) => t.setAttribute("aria-pressed", String(t.classList.contains("is-picked"))));
    host.classList.toggle("has-pick", on);
    const label = host.querySelector(".dd-bank-label");
    if (label) label.textContent = on ? "Now tap its box." : SORT_HELP;
  }

  // Tap a card in the bank → it goes to the first empty slot, or, when sorting,
  // it is picked up. Tap a placed card → it goes back to the bank.
  const SINGLE_TOKEN_SLOT = ".dd-slot-arrange, .dd-slot-ft, .dd-slot-bal, .dd-slot-digit";
  function cycleTokenHome(tok, host) {
    const kind = host.dataset.kind;
    const parent = tok.parentElement;
    if (parent && parent.hasAttribute("data-bank")) {
      if (kind === "categorize") { pickToken(host, tok); return; }
      let target = null;
      if (kind === "arrange" || kind === "functionTable" || kind === "balance" || kind === "digitTiles") {
        target = Array.from(host.querySelectorAll(SINGLE_TOKEN_SLOT))
          .find((s) => !s.querySelector(".dd-token")) || null;
      }
      if (!target) {
        tok.classList.add("dd-shake");
        setTimeout(() => tok.classList.remove("dd-shake"), 400);
        return;
      }
      // Template tokens: place a clone so the template stays in the bank.
      let placeTok = tok;
      if (tok.classList.contains("dd-token-template")) {
        placeTok = tok.cloneNode(true);
        placeTok.classList.remove("dd-token-template");
      }
      placeTokenIn(target, placeTok);
    } else {
      const bank = host.querySelector("[data-bank]");
      placeTokenIn(bank, tok);
    }
  }

  // What just happened on the board, for screen readers only.
  function say(host, text) {
    let live = host.querySelector(".dd-live");
    if (!live) { live = document.createElement("div"); live.className = "dd-live sr-only"; live.setAttribute("role", "status"); host.appendChild(live); }
    live.textContent = text;
  }

  function placeTokenIn(zone, tok) {
    if (!zone || !tok) return;
    // Single-token slots swap: move any existing occupant back to the bank, or
    // discard it entirely when the bank is reusable (occupant is a throwaway
    // clone of a template).
    if (zone.matches && zone.matches(SINGLE_TOKEN_SLOT)) {
      const occupant = zone.querySelector(".dd-token");
      if (occupant && occupant !== tok) {
        const widget = zone.closest(".dd-widget");
        const bank = widget && widget.querySelector("[data-bank]");
        if (bank && bank.getAttribute("data-reusable") === "true") {
          occupant.remove();
        } else if (bank) {
          bank.appendChild(occupant);
        }
      }
    }
    // Dropping a placed-clone back onto a reusable bank → discard, don't stack.
    if (zone.hasAttribute && zone.hasAttribute("data-bank") &&
        zone.getAttribute("data-reusable") === "true" &&
        !tok.classList.contains("dd-token-template")) {
      const widget = tok.closest(".dd-widget"), had = document.activeElement === tok, text = tok.dataset.token;
      tok.remove();
      if (had) Array.from(zone.querySelectorAll(".dd-token")).find((t) => t.dataset.token === text)?.focus({ preventScroll: true });
      if (widget) { say(widget, `${text}: back with the cards.`); paintSplit(widget); }
      return;
    }
    const focused = document.activeElement === tok, board = zone.closest(".dd-widget");
    // A picked card that is dragged instead: the board stops waiting for a tap.
    if (board && board.classList.contains("has-pick")) pickToken(board, null);
    tok.classList.remove("is-picked");
    zone.appendChild(tok);
    if (focused) tok.focus({ preventScroll: true });   // moving a node drops its focus
    tok.removeAttribute("aria-pressed");
    const box = zone.closest(".dd-bucket"), name = tok.textContent.trim();
    say(board, zone.hasAttribute("data-bank") ? `${name}: back with the cards.`
      : `${name}: in ${box ? `the box ${box.querySelector(".dd-bucket-label").textContent.trim()}` : `box ${Array.from(board.querySelectorAll(".dd-slot")).indexOf(zone) + 1}`}.`);
    paintSplit(zone.closest(".dd-widget"));
  }

  // ------------------------------------------------------------------
  // Line-plot wiring
  // ------------------------------------------------------------------
  function wireLinePlot(host, p) {
    const count = (col) => { const n = col.querySelectorAll(".dd-lp-x").length; col.setAttribute("aria-label", `${onScale(p.scale, Number(col.dataset.value))}: ${n} X${n === 1 ? "" : "'s"}. Add one`); };
    const tell = (col) => { const n = col.querySelectorAll(".dd-lp-x").length; say(host, `${onScale(p.scale, Number(col.dataset.value))}: ${n} X${n === 1 ? "" : "'s"}`); };
    host.querySelectorAll(".dd-lp-col").forEach(count);
    const history = [], all = (p.marks || []).length, label = host.querySelector(".dd-bank-label"), help = label.textContent;
    host.querySelectorAll(".dd-lp-col").forEach((col) => {
      col.addEventListener("click", () => {
        if (all && history.length >= all) { label.textContent = `You have used all ${all} X's. Tap “Undo last” to move one.`; return; }
        const stack = col.querySelector(".dd-lp-stack");
        const mark = document.createElement("span");
        mark.className = "dd-lp-x";
        mark.textContent = "✕";
        stack.appendChild(mark);
        history.push({ value: col.dataset.value, node: mark });
        count(col); tell(col);
      });
    });
    host.querySelector(".dd-lp-undo").addEventListener("click", () => {
      const last = history.pop();
      label.textContent = help;
      if (!last) return;
      const col = last.node.closest(".dd-lp-col");
      last.node.remove();
      count(col); tell(col);
    });
    host.querySelector(".dd-lp-clear").addEventListener("click", () => {
      host.querySelectorAll(".dd-lp-stack").forEach((s) => (s.innerHTML = ""));
      host.querySelectorAll(".dd-lp-col").forEach(count);
      history.length = 0;
      label.textContent = help;
    });
  }

  // ------------------------------------------------------------------
  // Number-line wiring — markers snap to ticks (via click OR drag).
  // ------------------------------------------------------------------
  function wireNumberLine(host, p) {
    const bank = host.querySelector("[data-bank]");
    const rail = host.querySelector(".dd-nl-rail");
    host.__nlPlacements = {}; // markerId → value

    // Without dragging: tap a card, then its spot. With one card left there is
    // nothing to choose, so a tap on the spot is enough. A placed card goes back
    // to the others when tapped.
    let dragged = false;   // a click also follows every drag
    const label = host.querySelector(".dd-bank-label");
    const pick = (chip) => {
      const on = !!chip && !chip.classList.contains("is-picked");
      host.querySelectorAll(".is-picked").forEach((c) => c.classList.remove("is-picked"));
      if (on) chip.classList.add("is-picked");
      bank.querySelectorAll(".dd-nl-chip").forEach((c) => c.setAttribute("aria-pressed", String(c.classList.contains("is-picked"))));
      const to = isRounding(p) && ROUND_TO[p.scale.step];
      label.textContent = on ? (to ? `Now tap the ${to} it is nearest to.` : "Now tap its spot on the line.") : lineHelp(p);
    };
    // The pink dot shows where a number lives. Letting go there is not rounding
    // yet: ask the question the child has to answer.
    const atHome = (chip, x) => {
      const name = chip.textContent.trim(), home = valueOf(name), dot = host.querySelector(`.dd-nl-home[data-at="${home}"]`), tick = nearestTick(host, x);
      if (!dot || !tick) return false;
      const mid = (el) => { const r = el.getBoundingClientRect(); return r.left + r.width / 2; };
      const px = rail.getBoundingClientRect().width / ((p.scale.max - p.scale.min) / p.scale.step);
      const toTick = Math.abs(mid(tick) - x);
      if (toTick <= Math.max(px * .15, 6) || Math.abs(mid(dot) - x) >= toTick) return false;
      const low = Math.floor(home / p.scale.step) * p.scale.step;
      const show = (v) => onScale(p.scale, v);
      label.textContent = isHalfway(home, p.scale) ? `This is where ${name} is: exactly halfway. Halfway goes up.`
        : `This is where ${name} is. Is it nearer to ${show(low)} or to ${show(low + p.scale.step)}?`;
      return true;
    };
    host.addEventListener("click", (e) => {
      if (dragged) { dragged = false; return; }
      const chip = e.target.closest(".dd-nl-chip"), hit = e.target.closest(".dd-nl-tick");
      const tick = hit && e.detail ? nearestTick(host, e.clientX) : hit;   // detail 0: pressed by keyboard
      if (chip) {
        if (chip.classList.contains("dd-nl-placed")) returnChipToBank(host, chip); else pick(chip);
        return;
      }
      const left = bank.querySelectorAll(".dd-nl-chip"), card = host.querySelector(".is-picked") || (left.length === 1 ? left[0] : null);
      if (!tick) { if (card && e.target.closest(".dd-nl-rail")) atHome(card, e.clientX); return; }
      if (card) { pick(null); placeChipOnTick(host, tick, card); }
      else if (left.length) label.textContent = "First tap a card. Then tap its spot.";
    });

    // Pointer drag: chip follows finger/mouse, drops on nearest tick.
    let active = null;
    host.addEventListener("pointerdown", (e) => {
      dragged = false;
      const chip = e.target.closest(".dd-nl-chip");
      if (!chip || active) return;   // one card at a time: a second finger waits
      chip.setPointerCapture && chip.setPointerCapture(e.pointerId);
      active = { chip, id: e.pointerId, startX: e.clientX, startY: e.clientY, moved: false, from: chip.parentElement };
      chip.classList.add("dd-dragging");
      if (!chip.classList.contains("dd-nl-placed")) chip.style.position = "relative";
      active.from.style.zIndex = chip.style.zIndex = "40";   // above the other marks and cards
    });
    host.addEventListener("pointermove", (e) => {
      if (!active || e.pointerId !== active.id) return;
      const dx = e.clientX - active.startX, dy = e.clientY - active.startY;
      if (Math.abs(dx) + Math.abs(dy) > 4) active.moved = true;
      active.chip.style.translate = `${dx}px ${dy}px`;   // from wherever it lies: cards or line
    });
    const letGo = () => {
      const { chip, moved, from } = active;
      active = null;
      chip.classList.remove("dd-dragging");
      from.style.zIndex = chip.style.position = chip.style.zIndex = chip.style.translate = "";
      return moved ? chip : null;
    };
    host.addEventListener("pointerup", (e) => {
      if (!active || e.pointerId !== active.id) return;
      const chip = letGo();
      if (!chip) return;
      dragged = true;
      setTimeout(() => { dragged = false; }, 0);   // the click of this drag comes at once, or never
      pick(null);
      // Let go over the line: the nearest spot. Anywhere else: back to the cards.
      const r = rail.getBoundingClientRect(), tick = nearestTick(host, e.clientX);
      if (!tick || e.clientY < r.top - 70 || e.clientY > r.bottom + 30) returnChipToBank(host, chip);
      else if (atHome(chip, e.clientX)) returnChipToBank(host, chip);
      else placeChipOnTick(host, tick, chip);
    });
    host.addEventListener("pointercancel", (e) => { if (active && e.pointerId === active.id) letGo(); });

    function placeChipOnTick(host, tick, chip) {
      const v = tick.dataset.value;
      const mid = chip.dataset.markerId;
      // Remove any chip already on this tick.
      const existing = tick.querySelector(".dd-nl-placed");
      if (existing && existing !== chip) {
        bank.appendChild(existing);
        existing.classList.remove("dd-nl-placed");
        existing.style.left = "";
        delete host.__nlPlacements[existing.dataset.markerId];
      }
      const was = chip.closest(".dd-nl-tick");
      tick.appendChild(chip);
      chip.classList.add("dd-nl-placed");
      chip.style.left = "50%";
      chip.removeAttribute("aria-pressed");
      host.__nlPlacements[mid] = v;
      [was, tick].forEach(nameTick);
      say(host, `${chip.textContent.trim()}: placed at ${tick.dataset.name}.`);
    }

    function nameTick(tick) {
      const on = tick && tick.querySelector(".dd-nl-placed");
      if (tick) tick.setAttribute("aria-label", on ? `${tick.dataset.name}, holds ${on.textContent.trim()}` : tick.dataset.name);
    }

    function returnChipToBank(host, chip) {
      const focused = document.activeElement === chip, was = chip.closest(".dd-nl-tick");
      bank.appendChild(chip);
      if (focused) chip.focus({ preventScroll: true });
      chip.classList.remove("dd-nl-placed");
      chip.style.left = "";
      delete host.__nlPlacements[chip.dataset.markerId];
      nameTick(was);
      if (was) say(host, `${chip.textContent.trim()}: back with the cards.`);
    }

    function nearestTick(host, clientX) {
      const ticks = Array.from(host.querySelectorAll(".dd-nl-tick"));
      let best = null, bestD = Infinity;
      for (const t of ticks) {
        const r = t.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const d = Math.abs(cx - clientX);
        if (d < bestD) { bestD = d; best = t; }
      }
      return best;
    }
  }

  // ------------------------------------------------------------------
  // Partition wiring — click a wedge/part to toggle shade.
  // ------------------------------------------------------------------
  function wirePartition(host) {
    const counter = host.querySelector(".dd-pt-n");
    function update() {
      const shaded = host.querySelectorAll(".dd-pt-part.dd-pt-shaded").length;
      host.querySelectorAll(".dd-pt-part").forEach((x) => x.setAttribute("aria-pressed", String(x.classList.contains("dd-pt-shaded"))));
      if (counter) counter.textContent = String(shaded);
    }
    host.querySelectorAll(".dd-pt-part").forEach((part) => {
      const toggle = () => { part.classList.toggle("dd-pt-shaded"); update(); };
      part.addEventListener("click", toggle);
      part.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
      });
    });
    // The focused slice is outlined on top of its neighbours, which would cover it.
    const ring = host.querySelector(".dd-pt-ring");
    if (ring) {
      host.addEventListener("focusin", (e) => ring.setAttribute("d", e.target.matches(".dd-pt-wedge:focus-visible") ? e.target.getAttribute("d") : ""));
      host.addEventListener("focusout", () => ring.setAttribute("d", ""));
    }
    const clear = host.querySelector(".dd-pt-clear");
    if (clear) clear.addEventListener("click", () => {
      host.querySelectorAll(".dd-pt-part").forEach((p) => p.classList.remove("dd-pt-shaded"));
      update();
    });
  }

  // ------------------------------------------------------------------
  // Ruler wiring — drag the end marker along the scale, snap to ticks.
  // ------------------------------------------------------------------
  function wireRuler(host) {
    const marker = host.querySelector(".dd-ru-marker-end");
    const readout = host.querySelector(".dd-ru-readval");
    const ruler = host.querySelector(".dd-ru-ruler");
    const min = Number(host.dataset.scaleMin), max = Number(host.dataset.scaleMax);
    const step = Number(host.dataset.scaleStep) || 1;
    function pct(v) { return ((v - min) / (max - min)) * 100; }
    function snapVal(x, rect) {
      const pctX = Math.max(0, Math.min(1, (x - rect.left) / rect.width));
      const raw = min + pctX * (max - min);
      const snapped = Math.round(raw / step) * step;
      return Math.max(min, Math.min(max, snapped));
    }
    function setMarker(v) {
      marker.dataset.value = String(v);
      marker.style.left = pct(v) + "%";
      marker.setAttribute("aria-valuenow", String(v));
      if (readout) readout.textContent = String(v);
    }
    wireAsk(host);
    let finger = null;   // the one that holds the handle; a second one waits
    const follow = (e) => setMarker(snapVal(e.clientX, ruler.getBoundingClientRect()));
    marker.addEventListener("pointerdown", (e) => {
      if (finger != null) return;
      marker.setPointerCapture && marker.setPointerCapture(e.pointerId);
      finger = e.pointerId;
      marker.classList.add("dd-dragging");
    });
    host.addEventListener("pointermove", (e) => { if (e.pointerId === finger) follow(e); });
    const letGo = (e) => { if (e.pointerId === finger) { finger = null; marker.classList.remove("dd-dragging"); } };
    host.addEventListener("pointerup", letGo);
    host.addEventListener("pointercancel", letGo);
    // Without dragging: a tap on the ruler or on the ribbon brings the handle there.
    [ruler, host.querySelector(".dd-ru-object")].forEach((el) => el.addEventListener("click", (e) => { if (!e.target.closest(".dd-ru-marker-end")) follow(e); }));
    // Keyboard support
    marker.addEventListener("keydown", (e) => {
      const v = Number(marker.dataset.value);
      if (e.key === "ArrowRight" || e.key === "ArrowUp")   { setMarker(Math.min(max, v + step)); e.preventDefault(); }
      if (e.key === "ArrowLeft"  || e.key === "ArrowDown") { setMarker(Math.max(min, v - step)); e.preventDefault(); }
    });
  }

  // ------------------------------------------------------------------
  // Shape-compose wiring — a tap fills a row or empties it.
  // ------------------------------------------------------------------
  function wireShapeCompose(host) {
    host.querySelectorAll(".dd-sc-row").forEach((row) => row.addEventListener("click", () =>
      row.setAttribute("aria-pressed", String(row.classList.toggle("is-filled")))));
    wireAsk(host);
  }

  // ------------------------------------------------------------------
  // Bar-graph wiring — click a column to add/remove a bar unit.
  // ------------------------------------------------------------------
  function wireBarGraph(host) {
    const max = Number(host.dataset.max) || 10;

    // updateValue() syncs the numeric badge next to the +/- buttons with
    // the actual brick count in the stack. Called after every add/remove.
    // Also updates aria-valuenow on the column so screen readers announce
    // the new value when the kid changes it via click or arrow keys.
    function updateValue(cat) {
      const col = host.querySelector(`.dd-bg-col[data-cat="${CSS.escape(cat)}"]`);
      if (!col) return;
      const stack = col.querySelector(".dd-bg-stack");
      const count = stack.children.length;
      stack.style.height = (count / max) * 100 + "%";
      col.setAttribute("aria-valuenow", String(count));
      const valueEl = host.querySelector(`.dd-bg-value[data-cat="${CSS.escape(cat)}"]`);
      if (valueEl) valueEl.textContent = String(count);
    }

    function addBrick(cat) {
      const col = host.querySelector(`.dd-bg-col[data-cat="${CSS.escape(cat)}"]`);
      if (!col) return;
      const stack = col.querySelector(".dd-bg-stack");
      if (stack.children.length >= max) return;     // capped at scale.max
      const brick = document.createElement("span");
      brick.className = "dd-bg-unit-brick";
      stack.appendChild(brick);
      updateValue(cat);
    }

    function removeBrick(cat) {
      const col = host.querySelector(`.dd-bg-col[data-cat="${CSS.escape(cat)}"]`);
      if (!col) return;
      const stack = col.querySelector(".dd-bg-stack");
      if (stack.children.length === 0) return;     // can't go below 0
      stack.removeChild(stack.lastChild);
      updateValue(cat);
    }

    host.__setBar = (cat, n) => setBarTo(cat, n);   // for showSolution()

    // setBarTo(cat, n) clears the stack and rebuilds it with N bricks. Used
    // by the click-to-set-height interaction below — most powerful affordance
    // because it lets the kid jump straight to the value they want.
    function setBarTo(cat, value) {
      const col = host.querySelector(`.dd-bg-col[data-cat="${CSS.escape(cat)}"]`);
      if (!col) return;
      const stack = col.querySelector(".dd-bg-stack");
      const clamped = Math.max(0, Math.min(max, Math.round(value)));
      stack.innerHTML = "";
      for (let i = 0; i < clamped; i++) {
        const brick = document.createElement("span");
        brick.className = "dd-bg-unit-brick";
        stack.appendChild(brick);
      }
      updateValue(cat);
    }

    // Click anywhere on a bar column → set the bar to the clicked HEIGHT
    // (snapped to the nearest integer on the y-axis). This is the strongest
    // direct-manipulation pattern for 3rd graders: "I want it at 7? Click
    // where the 7 line is." The bar grows or shrinks to match.
    //
    // The +/- stepper buttons (below) remain for fine-grained adjustment;
    // the col click is the gross-adjustment shortcut.
    host.querySelectorAll(".dd-bg-col").forEach((col) => {
      const cat = col.dataset.cat;
      if (!cat) return;
      col.addEventListener("click", (e) => {
        const rect = col.getBoundingClientRect();
        const y = e.clientY - rect.top;
        // y=0 is the top of the column (= max value); y=height is the
        // baseline (= 0). Round to nearest integer so the bar snaps to a
        // grid line, which is what the kid was aiming at anyway.
        if (y > rect.height) return;   // the name below the line is not the bar
        const ratio = (rect.height - y) / rect.height;
        const value = Math.round(ratio * max);
        setBarTo(cat, value);
      });
      // Keyboard accessibility for role="slider" on the column: arrow keys
      // adjust the bar by 1, Home/End jump to min/max. Standard slider WAI
      // pattern. Screen readers announce the new value via aria-valuenow.
      col.addEventListener("keydown", (e) => {
        let handled = true;
        if (e.key === "ArrowUp" || e.key === "ArrowRight") addBrick(cat);
        else if (e.key === "ArrowDown" || e.key === "ArrowLeft") removeBrick(cat);
        else if (e.key === "Home") setBarTo(cat, 0);
        else if (e.key === "End") setBarTo(cat, max);
        else handled = false;
        if (handled) e.preventDefault();
      });
    });

    // Explicit +/- stepper buttons (precise ±1 control).
    host.querySelectorAll(".dd-bg-plus").forEach((btn) =>
      btn.addEventListener("click", () => addBrick(btn.dataset.cat))
    );
    host.querySelectorAll(".dd-bg-minus").forEach((btn) =>
      btn.addEventListener("click", () => removeBrick(btn.dataset.cat))
    );

    // Clear all — still useful for a fresh restart.
    host.querySelector(".dd-bg-clear").addEventListener("click", () => {
      host.querySelectorAll(".dd-bg-col").forEach((col) => setBarTo(col.dataset.cat, 0));
    });
  }

  // ------------------------------------------------------------------
  // Validation — runner calls optionsEqual on submit.
  // ------------------------------------------------------------------
  function optionsEqual(chosen, answer, p) {
    const host = document.getElementById(p._dragId);
    if (!host) return false;
    if (p.kind === "arrange")       return validateArrange(p, host);
    if (p.kind === "functionTable") return validateFunctionTable(p, host);
    if (p.kind === "categorize")    return validateCategorize(p, host);
    if (p.kind === "linePlot")     return validateLinePlot(p, host);
    if (p.kind === "numberLine")   return validateNumberLine(p, host);
    if (p.kind === "partition")    return validatePartition(p, host);
    if (p.kind === "balance")      return validateBalance(p, host);
    if (p.kind === "digitTiles")   return validateDigitTiles(p, host);
    if (p.kind === "ruler")        return validateRuler(p, host);
    if (p.kind === "shapeCompose") return validateShapeCompose(p, host);
    if (p.kind === "barGraph")     return validateBarGraph(p, host);
    if (p.kind === "angle")        return Number(host.dataset.deg) === Number(p.target);
    return false;
  }

  function validateArrange(p, host) {
    const slots = Array.from(host.querySelectorAll(".dd-slot"));
    const placed = slots.map((s) => {
      const t = s.querySelector(".dd-token");
      return t ? t.dataset.token : null;
    });
    const target = p.answer || [];
    if (placed.length !== target.length) return false;
    for (let i = 0; i < target.length; i++) {
      if (placed[i] !== target[i]) return false;
    }
    return true;
  }

  // Function-table slots live inside table cells, not a single slots row, but
  // the validation contract is identical: each .dd-slot-ft in DOM order holds
  // the token that should equal answer[i]. Reuse the same compare loop.
  function validateFunctionTable(p, host) {
    const slots = Array.from(host.querySelectorAll(".dd-slot-ft"));
    const placed = slots.map((s) => {
      const t = s.querySelector(".dd-token");
      return t ? t.dataset.token : null;
    });
    const target = p.answer || [];
    if (placed.length !== target.length) return false;
    for (let i = 0; i < target.length; i++) {
      if (placed[i] !== target[i]) return false;
    }
    return true;
  }

  function validateCategorize(p, host) {
    const drops = Array.from(host.querySelectorAll("[data-bucket-drop]"));
    for (const zone of drops) {
      const wantId = zone.getAttribute("data-bucket-drop");
      const toks = zone.querySelectorAll(".dd-token");
      for (const t of toks) {
        // A token's `data-bucket` may be a single id ("noun") or a comma-
        // separated list of valid ids ("noun,verb") for genuinely ambiguous
        // tokens (e.g. "red" could be adjective or noun).
        const valid = String(t.dataset.bucket || "")
          .split(",").map((s) => s.trim()).filter(Boolean);
        if (!valid.includes(wantId)) return false;
      }
    }
    // Also require EVERY token to be placed (none left in the bank).
    const bank = host.querySelector("[data-bank]");
    if (bank && bank.querySelector(".dd-token")) return false;
    return true;
  }

  function validateLinePlot(p, host) {
    const want = (p.marks || []).slice().sort((a, b) => a - b).map(String);
    const got = [];
    host.querySelectorAll(".dd-lp-col").forEach((col) => {
      const v = col.dataset.value;
      const n = col.querySelectorAll(".dd-lp-x").length;
      for (let i = 0; i < n; i++) got.push(v);
    });
    got.sort((a, b) => Number(a) - Number(b));
    if (got.length !== want.length) return false;
    for (let i = 0; i < want.length; i++) if (got[i] !== want[i]) return false;
    return true;
  }

  function validateNumberLine(p, host) {
    const placements = host.__nlPlacements || {};
    const markers = p.markers || [];
    if (Object.keys(placements).length !== markers.length) return false;
    for (const m of markers) {
      const got = placements[m.id];
      if (got == null) return false;
      if (Number(got) !== Number(m.target)) return false;
    }
    return true;
  }

  function validatePartition(p, host) {
    const shadedIdx = Array.from(host.querySelectorAll(".dd-pt-part.dd-pt-shaded"))
      .map((el) => Number(el.dataset.index));
    const want = p.shade || 0;
    if (p.answer && Array.isArray(p.answer)) {
      // exact indices required (rare)
      const set = new Set(shadedIdx);
      return p.answer.length === shadedIdx.length && p.answer.every((i) => set.has(Number(i)));
    }
    return shadedIdx.length === want;
  }

  // Safely evaluate a simple arithmetic expression — digits, whitespace,
  // parens, and + - × ÷ (or * /). Strings come from trusted pool content or
  // numeric user tokens, so a whitelist + Function() is safe here.
  function evalBalanceExpr(expr) {
    const norm = String(expr).replace(/×/g, "*").replace(/÷/g, "/");
    if (!/^[\s\d+\-*/().]+$/.test(norm)) return null;
    try { return Function('"use strict"; return (' + norm + ');')(); }
    catch (e) { return null; }
  }

  function validateBalance(p, host) {
    const slots = Array.from(host.querySelectorAll(".dd-slot-bal"));
    // Every slot must be filled.
    const values = [];
    for (const s of slots) {
      const t = s.querySelector(".dd-token");
      if (!t) return false;
      values.push(t.dataset.token);
    }
    return balances(p, values);
  }

  // Evaluate the equation mathematically — any fill that balances is
  // correct, not just the canonical `answer` stored on the question.
  function balances(p, values) {
    const leftVal = (p.leftValue != null)
      ? Number(p.leftValue)
      : evalBalanceExpr(p.leftLabel || p.left || "");
    let idx = 0;
    const rightExpr = String(p.rightTemplate || "").replace(/__/g, () => {
      const v = values[idx++];
      return v == null ? "0" : v;
    });
    const rightVal = evalBalanceExpr(rightExpr);
    if (!Number.isFinite(leftVal) || !Number.isFinite(rightVal)) return false;
    // "Split into two equal parts": the same number has to go in every blank.
    if (p.equal && values.some((v) => v !== values[0])) return false;
    return leftVal === rightVal;
  }

  // Can other numbers from the cards be right too? A card can be used twice;
  // the same numbers in another order do not count as others.
  function hasOtherFill(p) {
    const key = (list) => list.map(String).sort().join(), mine = key(p.answer);
    const search = (chosen) => chosen.length === p.answer.length
      ? balances(p, chosen) && key(chosen) !== mine
      : p.bank.some((card) => search([...chosen, card]));
    return search([]);
  }

  function validateDigitTiles(p, host) {
    const slots = Array.from(host.querySelectorAll(".dd-slot-digit"));
    const answer = p.answer || [];
    if (slots.length !== answer.length) return false;
    for (let i = 0; i < slots.length; i++) {
      const t = slots[i].querySelector(".dd-token");
      if (!t) return false;
      if (String(t.dataset.token) !== String(answer[i])) return false;
    }
    return true;
  }

  function validateRuler(p, host) {
    const marker = host.querySelector(".dd-ru-marker-end");
    if (!marker) return false;
    // The handle marks WHERE the ribbon ends. `answer` is its length, which is a
    // different number whenever the ribbon does not start at 0.
    return Number(marker.dataset.value) === Number((p.segment || {}).end) && asked(host) === Number(p.answer);
  }

  function validateShapeCompose(p, host) {
    return !host.querySelector(".dd-sc-row:not(.is-filled)") && asked(host) === Number(p.answer);
  }

  function validateBarGraph(p, host) {
    const got = {};
    host.querySelectorAll(".dd-bg-col").forEach((col) => {
      got[col.dataset.cat] = col.querySelectorAll(".dd-bg-unit-brick").length;
    });
    const answer = p.answer || {};
    const keys = Object.keys(answer);
    for (const k of keys) {
      if (Number(got[k]) !== Number(answer[k])) return false;
    }
    return true;
  }

  // ------------------------------------------------------------------
  // Unfinished boards — "Check" on these is a slip, not a wrong answer.
  // ------------------------------------------------------------------
  function unfinished(p) {
    const host = document.getElementById(p._dragId);
    if (!host) return "";
    const count = (sel) => host.querySelectorAll(sel).length;
    if (["arrange", "functionTable", "balance", "digitTiles"].includes(p.kind)) {
      const empty = Array.from(host.querySelectorAll(".dd-slot")).filter((s) => !s.querySelector(".dd-token")).length;
      return empty ? `Not finished yet. ${empty === 1 ? "One box is" : `${empty} boxes are`} still empty.` : "";
    }
    if (p.kind === "categorize" || p.kind === "numberLine") {
      const left = count(".dd-bank .dd-token, .dd-bank .dd-nl-chip");
      return left ? `Not finished yet. ${left === 1 ? "One card is" : `${left} cards are`} still waiting.` : "";
    }
    if (p.kind === "linePlot") {
      const have = count(".dd-lp-x"), all = (p.marks || []).length;
      if (!have) return "Tap a number to put an X above it.";
      return have < all ? `Not finished yet. The list has ${all} numbers. You have ${have === 1 ? "1 X" : `${have} X's`}.` : "";
    }
    if (p.kind === "partition")    return count(".dd-pt-shaded") ? "" : "Tap the parts to shade them.";
    if (p.kind === "shapeCompose") {
      if (!count(".is-filled")) return "Tap each row to fill it with tiles.";
      if (count(".dd-sc-row:not(.is-filled)")) return "Not finished yet. Some rows have no tiles.";
      return asked(host) == null ? "Now tap how many tiles there are." : "";
    }
    if (p.kind === "barGraph") {
      const flat = Array.from(host.querySelectorAll(".dd-bg-col")).filter((c) => (p.answer || {})[c.dataset.cat] > 0 && !c.querySelector(".dd-bg-unit-brick")).length;
      if (!count(".dd-bg-unit-brick")) return "Tap + to build the bars.";
      return flat ? `Not finished yet. ${flat === 1 ? "One bar is" : `${flat} bars are`} still missing.` : "";
    }
    if (p.kind === "ruler") {
      return Number(host.querySelector(".dd-ru-marker-end").dataset.value) === Number((p.segment || {}).start) ? "Drag the pink handle first."
        : asked(host) == null ? "Now tap how long it is." : "";
    }
    if (p.kind === "angle") return host.dataset.deg === "0" ? "Drag the purple ray first." : "";
    return "";
  }

  // What went wrong first, in the child's own work. Called before the board is
  // put right. "" → the runner shows the hint of the question instead.
  function mistake(p, rootEl) {
    const host = rootEl.querySelector(`#${p._dragId}`);
    if (!host) return "";
    if (p.kind === "numberLine" && isRounding(p)) {
      const m = p.markers.find((x) => {
        const chip = host.querySelector(`.dd-nl-chip[data-marker-id="${CSS.escape(x.id)}"]`), tick = chip && chip.closest(".dd-nl-tick");
        return !tick || Number(tick.dataset.value) !== Number(x.target);
      });
      if (!m) return "";
      const n = valueOf(m.label), step = p.scale.step, low = Math.floor(n / step) * step, show = (v) => onScale(p.scale, v);
      return n - low === step / 2 ? `${m.label} is exactly halfway between ${show(low)} and ${show(low + step)}. Halfway goes up.`
        : `${m.label} is between ${show(low)} and ${show(low + step)}. It is nearer to ${show(m.target)}.`;
    }
    if (p.kind === "categorize") {
      const tok = Array.from(host.querySelectorAll("[data-bucket-drop] .dd-token")).find((t) =>
        !t.dataset.bucket.split(",").map((s) => s.trim()).includes(t.closest("[data-bucket-drop]").dataset.bucketDrop));
      if (!tok) return "";
      const home = p.buckets.find((b) => b.id === tok.dataset.bucket.split(",")[0].trim());
      // The box by its words: "📏 Centimeters" and "= 1/2" → "Centimeters" and "1/2".
      return `<b>${escapeHtml(tok.dataset.token)}</b> goes into the box “${escapeHtml(home.label.replace(/^[^\p{L}\d]+/u, ""))}”. ${p.hint || ""}`;
    }
    if (p.kind === "barGraph") {
      const cat = Object.keys(p.answer || {}).find((c) =>
        Number(host.querySelector(`.dd-bg-value[data-cat="${CSS.escape(c)}"]`).textContent) !== p.answer[c]);
      return cat ? `Look at <b>${escapeHtml(cat)}</b>. That bar goes up to ${p.answer[cat]}.` : "";
    }
    if (p.kind === "linePlot") {
      const times = (v) => p.marks.filter((x) => String(x) === v).length;
      const col = Array.from(host.querySelectorAll(".dd-lp-col")).find((c) => c.querySelectorAll(".dd-lp-x").length !== times(c.dataset.value));
      if (!col) return "";
      const n = times(col.dataset.value), v = onScale(p.scale, Number(col.dataset.value));
      return n ? `Look at <b>${v}</b>. It is in the list ${n === 1 ? "one time" : `${n} times`}, so it gets ${n === 1 ? "1 X" : `${n} X's`}.`
        : `Look at <b>${v}</b>. It is not in the list, so it gets no X.`;
    }
    if (p.kind === "ruler" && Number(host.querySelector(".dd-ru-marker-end").dataset.value) !== Number(p.segment.end)) {
      return "The pink handle was not at the end. Look where the color stops.";
    }
    if (p.kind === "angle") {
      const got = Number(host.dataset.deg);
      return p.both && got === 180 - p.target ? `That angle is ${got}°. You read the row that starts on the other side. Start at the 0 on the gray ray.`
        : `That angle is ${got}°. It has to be ${got < p.target ? "more open" : "less open"}: ${p.target}°.`;
    }
    return "";
  }

  // ------------------------------------------------------------------
  // Reveal answer — called by runner on a wrong submit. The child's own board
  // is put right, so the answer is seen where the work was done. What had to
  // move gets the class is-fixed (bars do not); what was right already stays as it is.
  // ------------------------------------------------------------------
  function showAsked(host, n) {
    host.querySelectorAll(".dd-ask-btn").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.n) === n)));
  }
  function showSolution(p, host) {
    const slots = Array.from(host.querySelectorAll(".dd-slot"));
    if (slots.length && Array.isArray(p.answer)) {
      slots.forEach((slot, i) => {
        const tok = slot.querySelector(".dd-token"), want = String(p.answer[i]);
        if (tok && tok.dataset.token === want) return;
        slot.innerHTML = `<span class="dd-token is-fixed" data-token="${encodeAttr(want)}">${escapeHtml(want)}</span>`;
      });
      paintSplit(host);
    } else if (p.kind === "categorize") {
      host.querySelectorAll(".dd-token").forEach((tok) => {
        const homes = tok.dataset.bucket.split(",").map((s) => s.trim()), now = tok.closest("[data-bucket-drop]");
        if (now && homes.includes(now.dataset.bucketDrop)) return;
        host.querySelector(`[data-bucket-drop="${CSS.escape(homes[0])}"]`).appendChild(tok);
        tok.classList.remove("is-picked");
        tok.classList.add("is-fixed");
      });
    } else if (p.kind === "numberLine") {
      (p.markers || []).forEach((m) => {
        const chip = host.querySelector(`.dd-nl-chip[data-marker-id="${CSS.escape(m.id)}"]`);
        const tick = host.querySelector(`.dd-nl-tick[data-value="${CSS.escape(String(m.target))}"]`);
        if (!chip || !tick || chip.parentElement === tick) return;
        tick.appendChild(chip);
        chip.style.left = "50%";
        chip.classList.remove("is-picked");
        chip.classList.add("dd-nl-placed", "is-fixed");
      });
    } else if (p.kind === "linePlot") {
      host.querySelectorAll(".dd-lp-col").forEach((col) => {
        const want = (p.marks || []).filter((v) => String(v) === col.dataset.value).length, stack = col.querySelector(".dd-lp-stack");
        while (stack.children.length > want) stack.lastChild.remove();
        while (stack.children.length < want) stack.insertAdjacentHTML("beforeend", `<span class="dd-lp-x is-fixed">✕</span>`);
      });
    } else if (p.kind === "partition") {
      const parts = Array.from(host.querySelectorAll(".dd-pt-part")), on = parts.filter((x) => x.classList.contains("dd-pt-shaded"));
      const off = parts.filter((x) => !on.includes(x)), need = p.shade || 0;
      while (on.length > need) on.pop().classList.remove("dd-pt-shaded");
      for (let n = on.length; n < need; n++) off.shift().classList.add("dd-pt-shaded", "is-fixed");
      host.querySelector(".dd-pt-n").textContent = String(need);
    } else if (p.kind === "ruler") {
      const m = host.querySelector(".dd-ru-marker-end"), min = Number(host.dataset.scaleMin), max = Number(host.dataset.scaleMax);
      m.dataset.value = String(p.segment.end);
      m.style.left = ((p.segment.end - min) / (max - min)) * 100 + "%";
      host.querySelector(".dd-ru-readval").textContent = String(p.segment.end);
      showAsked(host, p.answer);
    } else if (p.kind === "shapeCompose") {
      host.querySelectorAll(".dd-sc-row:not(.is-filled)").forEach((r) => r.classList.add("is-filled", "is-fixed"));
      showAsked(host, p.answer);
    } else if (p.kind === "barGraph" && host.__setBar) {
      Object.entries(p.answer || {}).forEach(([cat, n]) => host.__setBar(cat, n));
    } else if (p.kind === "angle") {
      turnTo(host, p.target);
      host.querySelector(".dd-bank-label").textContent = `This is ${p.target}°.`;
    }
    host.classList.add("is-solved");
    host.inert = true;
  }

  function revealAnswer(p, rootEl) {
    const host = rootEl.querySelector(`#${p._dragId}`) || rootEl;
    if (!host) return;
    showSolution(p, host);
    const panel = document.createElement("div");
    panel.className = "dd-reveal";
    if (p.kind === "arrange") {
      panel.innerHTML = `<strong>Right order:</strong> ${(p.answer || []).map(escapeHtml).join(" ")}`;
    } else if (p.kind === "functionTable") {
      let i = 0;
      const next = (v) => v == null ? (p.answer || [])[i++] : v;
      panel.innerHTML = `<strong>Right table:</strong> ${(p.rows || []).map((r) => `${escapeHtml(next(r.in))} → ${escapeHtml(next(r.out))}`).join(" · ")}`;
    } else if (p.kind === "categorize") {
      const by = {};
      (p.tokens || []).forEach((t) => { const home = t.bucket.split(",")[0].trim(); (by[home] = by[home] || []).push(t.text); });
      const lines = (p.buckets || []).map((b) =>
        `<div><strong>${escapeHtml(b.label.replace(/^= /, ""))}:</strong> ${(by[b.id] || []).map(escapeHtml).join(", ") || "—"}</div>`
      ).join("");
      panel.innerHTML = `<strong>Right boxes:</strong>${lines}`;
    } else if (p.kind === "linePlot") {
      const counts = {};
      (p.marks || []).forEach((v) => { counts[v] = (counts[v] || 0) + 1; });
      const summary = Object.keys(counts).sort((a, b) => Number(a) - Number(b))
        .map((v) => `Above ${onScale(p.scale, Number(v))}: ${counts[v] === 1 ? "1 X" : `${counts[v]} X's`}.`).join(" ");
      panel.innerHTML = summary;
    } else if (p.kind === "numberLine") {
      const lines = (p.markers || []).map((m) =>
        `<div><strong>${escapeHtml(m.label || m.id)}</strong> → ${escapeHtml(onScale(p.scale, m.target))}</div>`
      ).join("");
      panel.innerHTML = `<strong>Right places:</strong>${lines}`;
    } else if (p.kind === "partition") {
      const txt = p.answer && Array.isArray(p.answer)
        ? `Shade parts ${p.answer.map((n) => Number(n) + 1).join(", ")}`
        : `Shade ${p.shade || 0} of ${p.cuts || 0} equal parts`;
      panel.innerHTML = `<strong>Right answer:</strong> ${escapeHtml(txt)}`;
    } else if (p.kind === "balance") {
      const ans = (p.answer || []).map(escapeHtml).join(", ");
      panel.innerHTML = `<strong>Right answer:</strong> ${ans} ${hasOtherFill(p) ? "<em>(Other numbers can be right too.)</em>" : ""}`;
    } else if (p.kind === "digitTiles") {
      const ans = (p.columns || []).map((c, i) => `${c}: ${(p.answer || [])[i]}`).join(" · ");
      panel.innerHTML = `<strong>Right digits:</strong> ${escapeHtml(ans)}`;
    } else if (p.kind === "ruler") {
      const seg = p.segment || {};
      panel.innerHTML = `<strong>It goes from ${escapeHtml(seg.start)} to ${escapeHtml(seg.end)}.</strong> ${seg.start ? `${escapeHtml(seg.end)} − ${escapeHtml(seg.start)} = ${escapeHtml(p.answer)}. ` : ""}It is ${escapeHtml(p.answer)} ${escapeHtml((p.scale && p.scale.unit) || "")} long.`;
    } else if (p.kind === "shapeCompose") {
      panel.innerHTML = `<strong>${p.rows} ${p.rows === 1 ? "row" : "rows"} of ${p.cols}:</strong> ${p.rows} × ${p.cols} = ${escapeHtml(p.answer)} tiles`;
    } else if (p.kind === "barGraph") {
      const lines = Object.keys(p.answer || {}).map((k) =>
        `<div><strong>${escapeHtml(k)}:</strong> ${escapeHtml(p.answer[k])}</div>`
      ).join("");
      panel.innerHTML = `<strong>Right bars:</strong>${lines}`;
    } else if (p.kind === "angle") {
      panel.innerHTML = `<strong>${escapeHtml(p.target)}°:</strong> one ray is at 0, the other one at ${escapeHtml(p.target)}.`;
    }
    host.appendChild(panel);
    // Two colours on the solved board: say what they mean.
    if (host.querySelector(".is-fixed:is(.dd-token, .dd-nl-chip)")) {
      host.insertAdjacentHTML("beforeend", `<div class="dd-legend">${host.querySelector(":is(.dd-token, .dd-nl-chip):not(.is-fixed)")
        ? `<span class="is-right">you had it right</span>` : ""}<span class="is-moved">put right for you</span></div>`);
    }
  }

  // ------------------------------------------------------------------
  // Hint + formatting
  // ------------------------------------------------------------------
  function hintFor(p) {
    return p && p.hint ? p.hint : "Drag each piece into place, then tap Check.";
  }

  function formatOption(opt /*, p */) {
    return opt || "Check";
  }

  // ------------------------------------------------------------------
  // Helpers
  // ------------------------------------------------------------------
  function encodeAttr(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  window.MR = window.MR || {};
  window.MR.Engines = window.MR.Engines || {};
  window.MR.Engines.dragDrop = {
    generate, planRound, renderPrompt, renderVisual,
    hintFor, formatOption, optionsEqual, unfinished, mistake, wireInteractive, revealAnswer, hasOtherFill,
  };
})();
