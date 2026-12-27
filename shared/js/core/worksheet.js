/*!
 * worksheet.js — printable worksheets for any registered arcade game.
 *
 * Usage:
 *   MR.Worksheet.open("arc-pie-pals", { count: 12 });
 *
 * Opens a new browser tab with the questions, their pictures and, on a page of
 * its own, the answer key. The questions come from the game's own engine, so a
 * sheet shows the same wording and the same pictures as the game. Things that
 * only make sense on a screen (drag, tap, buttons) are turned into things to
 * do with a pencil.
 *
 * Needs the engines and the viz scripts on the page (index.html, admin.html).
 */
(function () {
  const Engines = window.MR.Engines, Content = window.MR.Content, { onScale } = Engines.Util;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  const node = (html) => { const el = document.createElement("div"); el.innerHTML = html; return el; };

  function pickQuestions(game, count) {
    const engine = Engines[game.engine], cfg = game.engineConfig || {};
    if (!engine) return [];
    const drawn = engine.planRound && engine.planRound(cfg, count);
    if (drawn && drawn.length) return drawn;
    return Array.from({ length: count }, (_, i) => engine.generate(cfg, i));
  }

  // ---- Boards (drag-and-drop games) -------------------------------------
  // Screen words → pencil words.
  const PENCIL = [
    [/Drop the right (IN|OUT) (into|that)/g, "Write the right $1 $2"], [/Drop each number\./g, "Write each number at its place."],
    [/, drop them in\./g, ". Write each number at its place."], [/ Drop each number\.$/, ""], [/\s*Drag the handle to its end\./g, ""],
    [/Drag the handle to the end of the ribbon\./g, "Where does the ribbon end?"],
  ];
  const BANK_WORDS = {
    arrange: "Use these cards:", functionTable: "Choose from:", categorize: "Write the letter of each card in its box:",
    balance: "Choose from:", digitTiles: "Use these digits:", numberLine: "Write each one at its place on the line:", angle: "Draw the second ray with a ruler:",
  };
  const SCREEN_ONLY = ".dd-lp-controls, .dd-lp-count, .dd-bg-controls, .dd-bg-steppers, .dd-pt-bar, .dd-ask, .dd-ru-readout, .dd-ru-marker-end, .dd-ru-marker-start, .dd-array-key, .dd-an-hand, .dd-an-fill, .dd-an-steps";

  const NAMED = /^(Shape )?[A-Z]$/;

  // letters: a sorting card's text → the letter it has on this sheet
  function boardAnswer(p, engine, letters) {
    const list = (o) => Object.entries(o).map(([k, v]) => `${k}: ${v}`).join(" · ");
    switch (p.kind) {
      case "balance": return p.answer.join(", ") + (engine.hasOtherFill(p) ? " (others can be right too)" : "");
      case "arrange": case "functionTable": return (p.answer || []).join(p.kind === "arrange" ? "  " : ", ");
      case "digitTiles":   return (p.answer || []).join("");
      case "categorize":   return (p.buckets || []).map((b) => `${b.label}: ${(p.tokens || [])
        .filter((t) => t.bucket.split(",").map((s) => s.trim()).includes(b.id)).map((t) => letters[t.text] + (NAMED.test(t.text) ? "" : ` (${t.text})`)).join(", ")}`).join(" · ");
      case "numberLine":   return (p.markers || []).map((m) => `${m.label} → ${onScale(p.scale, m.target)}`).join(" · ");
      case "linePlot": {
        const n = {};
        (p.marks || []).slice().sort((a, b) => a - b).forEach((v) => { n[v] = (n[v] || 0) + 1; });
        return "X's above " + Object.keys(n).sort((a, b) => a - b).map((v) => `${onScale(p.scale, Number(v))} (${n[v]})`).join(", ");
      }
      case "angle":        return `${p.target}°`;
      case "partition":    return `Any ${p.shade} of the ${p.cuts} parts`;
      case "ruler":        return `${p.answer} ${(p.scale && p.scale.unit) || ""}`.trim();
      case "shapeCompose": return `${p.answer} tiles`;
      case "barGraph":     return list(p.answer || {});
      default:             return String(p.answer);
    }
  }

  function boardRow(p, engine) {
    const board = node(engine.renderVisual(p));
    board.querySelectorAll(SCREEN_ONLY).forEach((el) => el.remove());
    const label = board.querySelector(".dd-bank-label"), letters = {};
    // Whole sentences do not fit into a box by hand, a letter does.
    if (p.kind === "categorize") board.querySelectorAll(".dd-bank .dd-token").forEach((t, i) => {
      letters[t.dataset.token] = "ABCDEFGHIJKL"[i];
      // "Shape B" under the letter A would be two names for one card.
      if (NAMED.test(t.dataset.token)) t.lastChild.remove();
      t.insertAdjacentHTML("afterbegin", `<b class="ws-letter">${"ABCDEFGHIJKL"[i]}</b>`);
    });
    // Words need a line to write on, numbers fit into the boxes.
    const words = p.kind === "arrange" && p.answer.some((a) => /[a-z]{2}/i.test(a));
    if (words) board.querySelector(".dd-slots-row").outerHTML = '<p class="ws-long"></p>';
    // "Round 47" is written down, not placed: 47 has its own spot on the line.
    if (p.kind === "numberLine" && (p.markers || []).some((m) => Number(String(m.label).replace(/,/g, "")) !== Number(m.target) && !/\//.test(m.label))) {
      if (label) label.remove();
      board.querySelector(".dd-bank").outerHTML = `<p class="ws-line">${p.markers.map((m) => `${esc(m.label)} → ______`).join(" &emsp; ")}</p>`;
    } else if (label) { if (BANK_WORDS[p.kind]) label.textContent = BANK_WORDS[p.kind]; else label.remove(); }
    let prompt = engine.renderPrompt(p);
    PENCIL.forEach(([from, to]) => { prompt = prompt.replace(from, to); });
    const unit = (p.scale && p.scale.unit) || "";
    const line = p.kind === "ruler" ? `It is ______ ${esc(unit)} long.` : p.kind === "shapeCompose" ? "______ tiles" : "";
    return { prompt: prompt + window.MR.Know.line(p, prompt), picture: board.innerHTML, line, answer: boardAnswer(p, engine, letters) };
  }

  // Two pictures next to each other do not fit into half a page.
  const WIDE = ["twoSides", "sideBySide", "clockPair", "capacityJugPair"];

  // ---- One question → { prompt, picture, wide, choices, line, answer } ---
  // prompt, picture and choices are HTML from the engines; answer is plain text.
  function row(p, engine) {
    if (p.interactive) return boardRow(p, engine);
    if (p.a != null && p.b != null && p.op) {
      return {
        prompt: `<b class="ws-sum">${p.a} ${p.op === "-" ? "−" : p.op} ${p.b} = ______</b>`,
        picture: engine.renderVisual ? engine.renderVisual(p) : "", answer: String(p.answer),
      };
    }
    const text = (opt) => {
      if (opt && opt.d != null) return `${opt.n}/${opt.d}`;
      const el = node(engine.formatOption ? engine.formatOption(opt, p) : String(opt));
      return (el.querySelector(".ans-text") || el.querySelector(".ans-mark") || el).textContent.trim();
    };
    const numeric = (p.options || []).every((o) => typeof o === "number");
    return {
      prompt:  engine.renderPrompt(p) + window.MR.Know.line(p, engine.renderPrompt(p)),
      picture: p.topic && !p.viz ? "" : engine.renderVisual ? engine.renderVisual(p) : "",
      wide:    WIDE.includes((p.viz || {}).type),
      choices: numeric ? [] : (p.options || []).map((o) => o && o.d != null ? `<span class="ws-frac"><i>${o.n}</i><i>${o.d}</i></span>` : esc(text(o))),
      line:    !numeric ? "" : p.suffix === "$" ? "Answer: $ ______" : `Answer: ______ ${esc(p.suffix || "")}`,
      answer:  text(p.answer),
    };
  }

  const PAGE_CSS = `
  body { background: #fff; padding: 28px 36px 60px; height: auto; min-height: 0; color: #2b2144; }
  body, body * { -webkit-print-color-adjust: exact; print-color-adjust: exact; animation: none !important; }
  /* Blurred shadows come out of a Mac's PDF viewer as grey blocks. Paper needs none. */
  .ws-list *, .ws-list *::before, .ws-list *::after { box-shadow: none !important; }
  /* A thin line instead, so that empty boxes, cards and tiles can be seen and counted. */
  .ws-list :is(.dd-slot, .dd-token, .dd-sc-cell, .dd-array i, .rs-blank, .rlt-tile, .is-unknown, .rlp-card, .rs-page) { outline: 1.5px solid #9583c7; outline-offset: -1px; }
  .ws-list .dd-pt-rect .dd-pt-part + .dd-pt-part { border-left: 2px solid #b98a5b; }
  .ws-list .dd-pt-rect .dd-pt-part { border-right: 0; }
  .ws-list .dd-pt-wedge { stroke: #b98a5b; stroke-width: 2; }
  .ws-head { border-bottom: 3px solid #6b5b95; padding-bottom: 12px; margin-bottom: 18px; }
  .ws-head h1 { font-size: 1.7rem; }
  .ws-meta { display: flex; flex-wrap: wrap; gap: 8px 22px; margin-top: 10px; }
  .ws-meta i { display: inline-block; min-width: 150px; border-bottom: 1.5px solid #999; }
  .ws-list { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 14px 20px; }
  .ws-list.is-wide { grid-template-columns: 1fr; }
  .ws-item.is-wide { grid-column: 1 / -1; }
  .ws-item { min-width: 0; padding: 12px 14px 18px; border: 1.5px dashed #b9a8e6; border-radius: 10px; break-inside: avoid; }
  .ws-top { display: flex; gap: 10px; font-size: 1.05rem; line-height: 1.45; }
  .ws-num { font-weight: 800; }
  .ws-sum { font-size: 1.4rem; }
  .know-line { margin: 6px 0 0; padding: 4px 10px; border-left: 4px solid #b9a8e6; font-size: 0.95rem; }
  .ws-picture { margin: 10px 0 4px; pointer-events: none; }
  .ws-list .dd-prompt, .ws-list .reading-prompt em { font-size: 1.1rem; }
  .ws-list .reading-scene { gap: 10px; padding-inline: 16px; }
  .ws-list .reading-likepair, .ws-list .reading-wordpair { flex-wrap: nowrap; gap: 8px; }
  .ws-list .rlp-card { min-width: 0; padding: 10px 8px; font-size: 1rem; line-height: 1.2; text-align: center; }
  .ws-list .rlp-icon { justify-content: center; font-size: 2.4rem; }
  .ws-list .rlp-like { padding: 5px 9px; font-size: 0.95rem; }
  .ws-list .rwp-word { min-width: 64px; padding: 6px 14px; font-size: 1.6rem; }
  .ws-list .rsc-art { width: 84px; height: 84px; }
  .ws-list .rsc-thing { font-size: 3.2rem; }
  .ws-choices { display: flex; flex-wrap: wrap; gap: 8px 22px; padding: 0; margin: 12px 0 0; list-style: none; }
  .ws-choices li { display: flex; align-items: center; gap: 8px; }
  .ws-choices li::before { content: ""; width: 15px; height: 15px; border: 2px solid #6b5b95; border-radius: 50%; }
  .ws-frac { display: inline-grid; text-align: center; font-weight: 700; }
  .ws-frac i { font-style: normal; padding: 0 5px; }
  .ws-frac i + i { border-top: 2px solid; }
  .ws-long { height: 58px; margin: 0 8px 18px; border-bottom: 2px solid #6b5b95; }
  .ws-letter { display: inline-grid; place-items: center; width: 1.6em; height: 1.6em; margin-right: 6px; border-radius: 50%; background: #6b5b95; color: #fff; font-size: 0.85em; }
  .ws-line { margin: 14px 0 0; font-weight: 700; }
  .ws-key { margin-top: 42px; break-before: page; }
  .ws-key ol { columns: 2; column-gap: 60px; padding-left: 1.6em; }
  .ws-key li { margin: 0 0 6px; break-inside: avoid; }
  /* Paper is short: two groups side by side, letter + shape + name in one line. */
  .ws-list .teach-eg-row, .ws-list .teach-shape-row { zoom: 0.6; }
  .ws-list .ws-picture > div > .group-row { zoom: 0.8; }
  .ws-list .teach-clock svg { max-width: 190px !important; }
  .ws-list .dd-token.has-pic { flex-direction: row; gap: 8px; }
  .ws-list .dd-token .dd-pic { height: 34px; }
  .ws-list .dd-buckets { margin-top: 0; gap: 10px; }
  .ws-list .dd-bucket { padding: 6px; box-shadow: none; border: 1.5px solid #b9a8e6; }
  .ws-list .dd-buckets .dd-bucket-label { min-height: 0; padding: 5px 8px; box-shadow: none; }
  .ws-list .dd-bucket-drop { min-height: 40px; box-shadow: none; background: #fff; }
  .ws-list .dd-categorize .dd-bank { gap: 7px; padding: 8px; margin-top: 0; box-shadow: none; }
  .ws-list .dd-categorize .dd-bank-label { margin: 6px 0 4px; }
  .ws-list .dd-categorize .dd-token { min-height: 0; padding: 5px 10px; }
  .ws-list .teach-perimeter svg { max-height: 210px; }
  /* Pictures A, B and C stand next to each other, also in half a page. */
  .ws-list .g4-figs:not(.is-solo) { flex-wrap: nowrap; gap: 8px; }
  .ws-list .g4-figs:not(.is-solo) .g4-fig { flex: 1 1 0; min-width: 0; }
  .ws-list .g4-table { zoom: 0.84; }
  .ws-list .g4-amounts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .ws-list .g4-am { min-width: 0; padding: 6px 6px 8px; font-size: 0.95rem; }
  .ws-list .reading-passage { white-space: pre-line; }
  .ws-list .dd-lineplot.is-frac .dd-lp-board { height: 186px; }
  .ws-list .dd-array-side { zoom: 0.72; }
  .ws-list .dd-widget { padding-top: 0; }
  .ws-tools { position: fixed; top: 14px; right: 18px; z-index: 9; display: flex; gap: 10px; }
  @media print { .ws-tools { display: none; } body { padding: 0; } }`;

  function buildHtml(game, questions) {
    const engine = Engines[game.engine], mod = Content.getModule(game.moduleId);
    // Boards need the whole width of the paper. Shapes and protractors do not.
    const wide = questions.some((q) => q.interactive && !["partition", "angle"].includes(q.kind));
    window.MR.Viz.onPaper = !wide;   // pictures for half the width: large numbers
    const rows = questions.map((q) => row(q, engine));
    window.MR.Viz.onPaper = false;
    // The California books write their fractions one number above the other.
    const stacked = (html) => {
      if (!/^ca-/.test(game.moduleId)) return html;
      const box = node(html);
      window.MR.Stacked.in(box);
      return box.innerHTML;
    };
    const styles = Array.from(document.querySelectorAll('link[rel="stylesheet"]'), (l) => l.href);
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(game.title)} — Worksheet</title>
${styles.map((s) => `<link rel="stylesheet" href="${esc(s)}">`).join("\n")}
<style>${PAGE_CSS}</style>
</head>
<body>
  ${window.MR.Solid.paints()}
  <div class="ws-tools">
    <button type="button" class="btn btn-ghost" onclick="window.close()">← Close</button>
    <button type="button" class="btn btn-primary" onclick="window.print()">🖨 Print</button>
  </div>
  <header class="ws-head">
    <h1>${esc(game.title)}</h1>
    <div>${esc(mod ? mod.title : "")}</div>
    <div class="ws-meta">
      <span>Name: <i></i></span><span>Date: <i></i></span><span>Score: ______ / ${rows.length}</span>
    </div>
  </header>
  ${stacked(`<ol class="ws-list${wide ? " is-wide" : ""}">${rows.map((r, i) => `
    <li class="ws-item${r.wide ? " is-wide" : ""}">
      <div class="ws-top"><span class="ws-num">${i + 1}.</span><div>${r.prompt}</div></div>
      ${r.picture ? `<div class="ws-picture" inert>${r.picture}</div>` : ""}
      ${r.choices && r.choices.length ? `<ul class="ws-choices">${r.choices.map((c) => `<li>${c}</li>`).join("")}</ul>` : ""}
      ${r.line ? `<p class="ws-line">${r.line}</p>` : ""}
    </li>`).join("")}
  </ol>
  <section class="ws-key">
    <h2>Answer key (for grown-ups)</h2>
    <ol>${rows.map((r) => `<li>${esc(r.answer)}</li>`).join("")}</ol>
  </section>`)}
</body>
</html>`;
  }

  function open(gameId, opts) {
    const game = Content.getGame(gameId);
    if (!game) { alert(`No game registered with id "${gameId}".`); return; }
    const count = Math.max(4, Math.min(40, (opts && opts.count) || 12));
    const html = buildHtml(game, pickQuestions(game, count));
    // No "noopener" here: with it the browser opens the tab but returns nothing to write to.
    const w = window.open("", "_blank");
    if (!w) {
      alert("Pop-up was blocked. Please allow pop-ups for this site and try again.");
      return;
    }
    w.document.open();
    w.document.write(html);
    w.document.close();
  }

  window.MR = window.MR || {};
  window.MR.Worksheet = { open };
})();
