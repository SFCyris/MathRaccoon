/*!
 * ui/stacked.js — fractions written the way grade 4 books write them: one
 * number above the other, with a line between.
 *
 * In one line, "1 3/8" (one and three eighths) is easily read as 13/8, and
 * "2 × 3" over "2 × 4" cannot be written at all. So on the pages of the
 * California Trail every "3/8" in a text becomes a stacked fraction.
 * The other books keep "3/8", as in all of their pictures.
 *
 *   "3/8"                → 3 over 8
 *   "1 3/8"              → a 1 with 3 over 8 close behind it
 *   "{2 × 3}/{2 × 4}"    → 2 × 3 over 2 × 4
 *
 * The slash stays in the text (it is only hidden), so copied text still says
 * "3/8". Reading aloud and screen readers get the words: "3 eighths", and
 * "1 and 3 eighths" for a mixed number.
 *
 *   MR.Stacked.in(element)   stack every fraction inside an element
 */
(function () {
  const FRACTION = /(?:(\d+)[ \u00a0])?(?:(\d{1,3}|\?)\/(\d{1,3}|\?)(?![\d/])|\{([^{}]+)\}\/\{([^{}]+)\})/g;
  const SKIP = "svg, .fr, .hero-ring, script, style, textarea, input, .teach-viz-error";

  const part = (tag, text) => { const el = document.createElement(tag); el.textContent = text; return el; };

  function split(node) {
    const text = node.data, out = document.createDocumentFragment();
    let at = 0, m;
    FRACTION.lastIndex = 0;
    while ((m = FRACTION.exec(text))) {
      // "?/?" stands for nothing, and "24/7" style numbers behind a digit are not fractions.
      if (/[\d/]/.test(text[m.index - 1] || "") || (m[2] === "?" && m[3] === "?")) continue;
      out.append(text.slice(at, m.index));
      const top = m[2] != null ? m[2] : m[4], bottom = m[3] != null ? m[3] : m[5];
      const fr = document.createElement("span");
      fr.className = "fr";
      fr.append(part("b", top), part("i", "/"), part("b", bottom));
      fr.setAttribute("role", "img");
      fr.setAttribute("aria-label", (m[1] ? "and " : "") + window.MR.Audio.sayable(m[2] != null ? `${top}/${bottom}` : `{${top}}/{${bottom}}`));
      at = m.index + m[0].length;
      // A comma or full stop behind it must not start the next line on its own.
      const tail = /^[.,;:!?)”]+/.exec(text.slice(at)), keep = document.createElement("span");
      keep.className = m[1] ? "fr-mixed" : "fr-keep";
      if (m[1]) keep.append(`${m[1]}\u00a0`);
      keep.append(fr);
      if (tail) { keep.append(tail[0]); at += tail[0].length; }
      out.append(m[1] || tail ? keep : fr);
    }
    if (!at) return;
    out.append(text.slice(at));
    node.replaceWith(out);
  }

  function stackIn(root) {
    if (!root || (root.nodeType === 1 && root.closest(SKIP))) return;
    if (root.nodeType === 3) { if (/[\d?}]\/[\d?{]/.test(root.data) && root.parentElement && !root.parentElement.closest(SKIP)) split(root); return; }
    if (root.nodeType !== 1 || !/[\d?}]\/[\d?{]/.test(root.textContent)) return;
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), found = [];
    while (walk.nextNode()) {
      const t = walk.currentNode;
      if (/[\d?}]\/[\d?{]/.test(t.data) && !t.parentElement.closest(SKIP)) found.push(t);
    }
    found.forEach(split);
  }

  // The screens are rebuilt in many places (question, hint, answer, lesson
  // step). Watching the page catches all of them.
  const inTrail = () => /^#\/?ca-/.test(location.hash);
  // The styles of these books (grade4.css) hang on this class.
  const mark = () => document.body.classList.toggle("is-trail", inTrail());
  function watch() {
    mark();
    window.addEventListener("hashchange", mark);
    const screen = document.getElementById("screen");
    if (!screen) return;
    new MutationObserver((list) => {
      if (!inTrail()) return;
      list.forEach((m) => { if (m.type === "characterData") stackIn(m.target); else m.addedNodes.forEach(stackIn); });
    }).observe(screen, { childList: true, subtree: true, characterData: true });
    if (inTrail()) stackIn(screen);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch); else watch();

  window.MR = window.MR || {};
  window.MR.Stacked = { in: stackIn };
})();
