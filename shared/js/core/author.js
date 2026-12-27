/*!
 * core/author.js — short forms for writing lessons and question pools.
 *
 * The California books keep all their questions of one kind in one file. Most
 * maths questions there are a row of numbers: the answer, the picture and the
 * wrong choices (each one a mistake children really make) are worked out from
 * them, so an answer can not disagree with its question.
 *
 *   v("areaModel", { … })                 a picture
 *   q(prompt, picture, options, answer, hint, why, more)      a question
 *                                         more: { suffix: "ft" }, { fact: "…" }, { know: false }, or in a
 *                                         lesson { after: picture } — the finished picture, shown after the answer
 *   lesson(id, title, subtitle, emoji, [hook, picture, caption], steps, practice)
 *   near(answer, …wrong)                  4 number choices, smallest first
 *   fracs(answer, …wrong)                 4 fractions, smallest first. A wrong one that
 *                                         is worth the same as the answer is left out
 *   choose(answer, …wrong)                up to 4 choices in words
 */
(function () {
  const { comma } = window.MR.Engines.Util;
  const v = (type, params) => ({ type, params });
  const num = (x) => Number(String(x).replace(/,/g, ""));

  function q(prompt, viz, options, answer, hint, why, more) {
    return Object.assign({ prompt, viz: viz || null, options: options.map(String), answer: String(answer), hint, why: why || "" }, more);
  }
  function lesson(id, title, subtitle, emoji, [hook, viz, caption], watchMe, practice) {
    return { id, title, subtitle, emoji, idea: { hook, viz, caption }, watchMe: watchMe.map(([text, pic, equation]) => Object.assign({ text }, pic && { viz: pic }, equation && { equation })),
      practice: practice.map(moved) };
  }
  // ---- Where the right answer stands ---------------------------------------
  // It must never have a favourite place: a child would learn "always the third".
  // The place comes from the question itself, so it is the same every time.
  const pickOf = (text, k) => { let x = 2166137281;   // start number chosen so that no place wins in any game
    for (const c of String(text)) x = Math.imul(x ^ c.charCodeAt(0), 16777619); x ^= x >>> 13; x = Math.imul(x, 0x5bd1e995); return ((x ^ (x >>> 15)) >>> 0) % k; };

  // Lessons show their choices in the written order. Numbers stay in order of
  // size, and pairs that come back often keep their order (Yes before No).
  // In all other lists the right answer moves to any place, the first one too.
  const PAIRS = [["Yes", "No"], ["less", "more"], ["prime", "composite"]];
  const isNumber = (o) => !isNaN(num(o)), isName = (o) => /^[A-Z]$/.test(o);
  function moved(p) {
    const list = p.options.slice(), begins = (w, o) => new RegExp(`^${w}\\b`).test(o || "");
    if (list.includes("=") || list.every(isNumber) || list.every(isName)) return p;
    const pair = list.length === 2 && PAIRS.find(([a, b]) => list.some((o) => begins(a, o)) && list.some((o) => begins(b, o)));
    if (pair) return Object.assign({}, p, { options: list.sort((x, y) => begins(pair[1], x) - begins(pair[1], y)) });
    list.splice(list.indexOf(p.answer), 1);
    list.splice(pickOf(p.prompt + p.answer + list, list.length + 1), 0, p.answer);
    return Object.assign({}, p, { options: list });
  }

  // `wrong` are real mistakes, the most typical first. How many of the three
  // stand below the answer changes from question to question. Where the mistakes
  // lie on one side only, a slip of one step fills the other side.
  function spread(answer, wrong, slips, less) {
    const below = wrong.filter((w) => less(w, answer)), above = wrong.filter((w) => less(answer, w));
    const rest = slips.filter((s) => ![answer, ...wrong].some((w) => !less(w, s) && !less(s, w)));
    below.push(...rest.filter((w) => less(w, answer))); above.push(...rest.filter((w) => less(answer, w)));
    const from = Math.max(0, 3 - above.length), to = Math.min(3, below.length);
    const b = from > to ? to : from + pickOf(`${answer}|${wrong}`, to - from + 1);
    return [...below.slice(0, b), answer, ...above.slice(0, 3 - b)].sort((x, y) => (less(x, y) ? -1 : 1));
  }
  function near(answer, ...wrong) {
    const n = num(answer), long = String(n).length, step = long > 2 ? 10 ** (long - 2) : n >= 20 ? 10 : 1;
    const ok = [...new Set(wrong.map(num))].filter((w) => w >= 0 && w <= 1e6 && Number.isInteger(w) && w !== n);
    return spread(n, ok, [n + step, n - step, n + 2 * step, n - 2 * step, n + 3 * step].filter((w) => w > 0), (a, b) => a < b).map(comma);
  }
  // "1 3/8" → 1.375, "0.4" → 0.4
  function worth(t) {
    const m = /^(?:(\d+) )?(\d+)\/(\d+)$/.exec(String(t));
    return m ? Number(m[1] || 0) + m[2] / m[3] : num(t);
  }
  function fracs(answer, ...wrong) {
    const a = String(answer), less = (x, y) => worth(x) < worth(y) - 1e-9, ok = [], [, w, k, d] = /^(?:(\d+) )?(\d+)\/(\d+)$/.exec(a).map(Number);
    wrong.map(String).forEach((x) => { if (worth(x) > 0 && ![a, ...ok].some((l) => !less(l, x) && !less(x, l))) ok.push(x); });
    // One piece more or less, with the same whole number in front.
    const slips = [1, -1, 2, -2, 3].map((s) => k + s).filter((t) => t > 0 && (!w || t < d)).map((t) => `${w ? `${w} ` : ""}${t}/${d}`);
    return spread(a, ok, slips, less);
  }
  const choose = (answer, ...wrong) => [...new Set([answer, ...wrong].map(String))].slice(0, 4);

  window.MR = window.MR || {};
  window.MR.Author = { v, q, lesson, near, fracs, worth, choose, comma, num };
})();
