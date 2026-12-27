/*!
 * viz/factFamily.js — three numbers, four sentences.
 * params: { a, b, product, op: "×" | "+", revealCount?: 0..4, mark?: 0 | [1, 3] }
 *   mark: which sentences get an outline (counted from 1; 0 for none). Left
 *   out, it is the sentence that was revealed last.
 *
 * Colour follows each NUMBER through all four sentences (part a blue, part b
 * mint, whole yellow), so a child can see that nothing new appears: the same
 * three numbers only change places. In a question, the number being asked for
 * is "?" everywhere it appears.
 */
(function () {
  const { h } = window.MR.Viz;

  window.MR.Viz.register("factFamily", function ({ a, b, product, op = "×", revealCount = null, mark = null }, ctx) {
    const add = op === "+", f = add ? "+" : "×", inv = add ? "−" : "÷";
    const num = (v, cls) => ctx && ctx.practice && String(ctx.ask) === String(v) ? `<b class="ff-q">?</b>` : `<b class="${cls}">${v}</b>`;
    const A = num(a, "ff-a"), B = num(b, "ff-b"), P = num(product, "ff-p");
    const lines = [`${A} ${f} ${B} = ${P}`, `${B} ${f} ${A} = ${P}`, `${P} ${inv} ${A} = ${B}`, `${P} ${inv} ${B} = ${A}`];
    const shown = revealCount == null ? 4 : revealCount;
    const marked = mark == null ? (revealCount != null ? [shown] : []) : [].concat(mark);
    // A sentence that hasn't been revealed is blank, not faded: a faded one can
    // still be read, which spoils both the build-up and the question.
    const cards = lines.map((t, i) => i < shown
      ? `<div class="teach-ff-ray teach-ff-ray-lit${marked.includes(i + 1) ? " teach-ff-ray-new" : ""}">${t}</div>`
      : `<div class="teach-ff-ray teach-ff-ray-blank" aria-label="Sentence not shown yet"></div>`);
    const node = h("div", { class: "teach-viz teach-factfamily" });
    node.innerHTML = `
      <div class="ff-house">${P}<div class="ff-parts">${A}<span>${f}</span>${B}</div></div>
      <div class="teach-ff-rays">${cards.join("")}</div>`;
    return node;
  });
})();
