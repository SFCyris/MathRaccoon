/*!
 * viz/readingViz.js — visual widgets for Reading Raccoon lessons.
 *
 * Registered types:
 *   wordBreak   — shows a word broken into morpheme parts, each color-labeled
 *   exampleList — a definition plus a list of worked examples
 *   sentence    — the word, sentence or passage being studied, key parts marked
 *   likePair    — the two things a simile compares, side by side
 *   wordPair    — a word and the empty place for its synonym or antonym
 *   letterTiles — a word as letter tiles, for sounds and spelling
 *   scene       — what a sentence is about, as pictures
 *   saying      — an idiom: what the words say, and a "?" for what it means
 *   richText    — escape hatch: renders an HTML string inside a soft card
 */
(function () {
  const { h, register } = window.MR.Viz;

  // ---- wordBreak ----
  //   params: {
  //     parts: [{ text: "un", role: "prefix" }, { text: "happy", role: "root" }],
  //     // a part with `mean: "far"` shows what it means instead of its role
  //     word: "unhappy",              // optional — shown above the parts
  //     gloss: "not happy"            // optional — shown below
  //   }
  register("wordBreak", function ({ parts = [], word = "", gloss = "" }) {
    const wrap = h("div", { class: "teach-viz reading-wordbreak" });
    if (word) wrap.appendChild(h("div", { class: "rwb-word" }, word));
    const row = h("div", { class: "rwb-parts" });
    parts.forEach((p, i) => {
      if (i > 0) row.appendChild(h("span", { class: "rwb-plus" }, "+"));
      const col = h("div", { class: `rwb-part rwb-${p.role || "part"}` }, [
        h("span", { class: "rwb-part-text" }, p.text),
        h("span", { class: "rwb-part-label" }, p.mean || p.role || ""),
      ]);
      row.appendChild(col);
    });
    wrap.appendChild(row);
    if (gloss) {
      wrap.appendChild(h("div", { class: "rwb-gloss" }, [
        h("span", { class: "rwb-gloss-arrow" }, "→ "),
        h("span", {}, gloss),
      ]));
    }
    return wrap;
  });

  // ---- exampleList ----
  //   params: {
  //     definition: "A simile compares two things using 'like' or 'as'.",
  //     examples: [
  //       { text: "fast as a cheetah",     note: "very fast" },
  //       { text: "quiet like a mouse",    note: "very quiet" },
  //     ],
  //     arrow: false    // "text: note" for names and labels. Else "text → note".
  //   }
  register("exampleList", function ({ definition = "", examples = [], label = "Examples", arrow = true }) {
    // What the voice reads: the title line, then one line for every row.
    const say = [definition, ...examples.map((ex) => `${ex.text}${ex.note ? `${/[.!?]['"”’]?$/.test(ex.text) ? "" : ":"} ${ex.note}` : ""}`)];
    const wrap = h("div", { class: "teach-viz reading-example-list", "data-say": say.filter(Boolean).join("\n").replace(/<[^>]+>/g, "") });
    if (definition) {
      const def = h("div", { class: "rex-def" });
      def.innerHTML = definition;
      wrap.appendChild(def);
    }
    if (examples.length) {
      if (label) wrap.appendChild(h("div", { class: "rex-label" }, label));
      const list = h("ul", { class: "rex-list" });
      examples.forEach((ex) => {
        const li = h("li", { class: "rex-item" });
        li.innerHTML = `<span class="rex-text">${ex.text}${ex.note && !arrow ? ":" : ""}</span>${
          ex.note ? `${arrow ? '<span class="rex-arrow">→</span>' : ""}<span class="rex-note">${ex.note}</span>` : ""
        }`;
        list.appendChild(li);
      });
      wrap.appendChild(list);
    }
    return wrap;
  });

  // ---- sentence ----
  //   params: {
  //     text: "The [clever|describes] fox hid the key.",  // or an array, one entry per line
  //     note: "clever tells us about the fox",            // optional — shown below
  //     pics: ["🦊", "🔑"],                                // optional — what it is about
  //     solved: "…"                                       // optional — text after the answer (teach.js)
  //   }
  //   [word]        marks a word (or part of one: "[k|silent]night")
  //   [word|label]  also names its job, right underneath
  //   ___           is the blank to fill, drawn like every other unknown.
  //                 blankMark: "" leaves it empty, for questions about end
  //                 marks, where a printed "?" would look like an answer.
  register("sentence", function ({ text = "", note = "", blankMark = "?", pics = [] }) {
    const lines = Array.isArray(text) ? text : [text];
    const len = (t) => t.replace(/\|[^\]]*\]/g, "").replace(/\[|\]/g, "").length;
    const plain = len(lines[0]), list = lines.length > 1 && lines.every((t) => len(t) <= 11);
    const size = list ? "is-wordlist" : lines.length > 1 ? "is-passage" : plain <= 11 ? "is-word" : plain <= 19 ? "is-phrase" : "is-line";
    const wrap = h("div", { class: `teach-viz reading-sentence ${size}` });
    if (pics.length) wrap.appendChild(window.MR.Viz.render({ type: "scene", params: { pics } }));
    // What the voice reads: the lines without the brackets and without the names of the parts.
    const page = h("div", { class: "rs-page", "data-say": [...lines.map((t) => t.replace(/\[([^\]|]+)(?:\|[^\]]+)?\]/g, "$1").replace(/<[^>]+>/g, "")), note].filter(Boolean).join("\n") });
    lines.forEach((line) => {
      const p = h("p", { class: "rs-line" + (/\[[^\]]*\|/.test(line) ? " has-labels" : "") });
      // "stopped[.]" and "un[happy]" are one word: no new line in the middle of it.
      p.innerHTML = line
        .replace(/[^\s[\]]*\[[^\]\s|]+(?:\|[^\]]+)?\][^\s[\]]*/g, (m) => (/^\[.*\]$/.test(m) ? m : `<span class="rs-keep">${m}</span>`))
        .replace(/\[([^\]|]+)(?:\|([^\]]+))?\]/g, (m, word, label, at, all) =>
          `<span class="rs-mark${all.slice(at + m.length).replace("</span>", "") ? "" : " is-last"}">${word}${label ? `<small>${label}</small>` : ""}</span>`)
        .replace(/_{2,}/g, '<span class="rs-blank" role="img" aria-label="blank">' + (blankMark || "&nbsp;") + "</span>");
      page.appendChild(p);
    });
    wrap.appendChild(page);
    if (note) wrap.appendChild(h("div", { class: "tv-label" }, note));
    return wrap;
  });

  // ---- likePair ----
  //   params: { a: { icon: "😊", text: "her smile" }, b: { icon: "☀️", text: "the sun" } }
  //   a.many: "his hands ARE like ice"
  //   Shows WHAT is compared. How they are alike stays the child's question.
  //   Things with no emoji of their own are drawn, here and in scenes.
  const DRAWN = {
    plate: `<svg viewBox="0 0 64 56"><ellipse cx="32" cy="30" rx="29" ry="22" fill="#5f86c9"/><ellipse cx="32" cy="27" rx="29" ry="22" fill="#fff" stroke="#5f86c9" stroke-width="3"/><ellipse cx="32" cy="27" rx="23" ry="16.5" fill="none" stroke="#5f86c9" stroke-width="2.4" stroke-dasharray="5 4"/><ellipse cx="32" cy="27" rx="16" ry="11" fill="#e9f1ff" stroke="#a9c2ea" stroke-width="1.6"/></svg>`,
    "wooden-bridge": `<svg viewBox="0 0 64 56"><path d="M0 44Q16 39 32 44T64 44V56H0Z" fill="#5cc3f5"/><path d="M2 33Q32 13 62 33" fill="none" stroke="#6b3f16" stroke-width="11"/><path d="M2 33Q32 13 62 33" fill="none" stroke="#c98a4b" stroke-width="7" stroke-dasharray="5 1.6"/><path d="M6 31V14M19 25V8M32 23V6M45 25V8M58 31V14" stroke="#8a5423" stroke-width="3.4" stroke-linecap="round"/><path d="M4 16Q32 -3 60 16" fill="none" stroke="#a9682d" stroke-width="3.6" stroke-linecap="round"/><path d="M8 35V48M56 35V48" stroke="#6b3f16" stroke-width="5" stroke-linecap="round"/></svg>`,
    "camp-tent": `<svg viewBox="0 0 64 56"><ellipse cx="32" cy="48" rx="31" ry="7" fill="#8fdc9a"/><path d="M34 8L60 47H22Z" fill="#ff9f5a" stroke="#a4521c" stroke-width="2.6" stroke-linejoin="round"/><path d="M34 8L42 47H6Z" fill="#ffc48a" stroke="#a4521c" stroke-width="2.6" stroke-linejoin="round"/><path d="M33 15L31 47H17Z" fill="#6b4a8f" stroke="#a4521c" stroke-width="2" stroke-linejoin="round"/></svg>`,
    ribbon: `<svg viewBox="0 0 64 56"><path d="M4 40C14 8 24 8 30 28s16 18 30-14" fill="none" stroke="#b3264f" stroke-width="13" stroke-linecap="butt"/><path d="M4 40C14 8 24 8 30 28s16 18 30-14" fill="none" stroke="#ff7a93" stroke-width="8"/><path d="M8 32C15 13 22 13 27 28" fill="none" stroke="#ffd0da" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    silk: `<svg viewBox="0 0 64 56"><path d="M5 12c10-6 18 5 28 0s18-5 26 1c-4 10 2 18-1 30-9 6-17-4-26 1s-18 5-27-2c4-11-3-19 0-30Z" fill="#b79bff" stroke="#6a4bc0" stroke-width="2.5" stroke-linejoin="round"/><path d="M17 13c3 10-3 18 1 29M33 13c4 11-3 18 0 30M47 11c3 10-2 19 1 30" fill="none" stroke="#8d6fe0" stroke-width="3" stroke-linecap="round"/><path d="M24 14c3 9-2 16 1 26M40 13c3 9-2 17 0 28" fill="none" stroke="#e6dcff" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    room: `<svg viewBox="0 0 64 56"><path d="M4 4H60V52H4Z" fill="#ffe9c9" stroke="#8a6a3c" stroke-width="3" stroke-linejoin="round"/><path d="M4 52L16 38H48L60 52Z" fill="#d9a066" stroke="#8a6a3c" stroke-width="2.5" stroke-linejoin="round"/><path d="M16 38V4M48 38V4" stroke="#e3c08c" stroke-width="2"/><rect x="23" y="11" width="18" height="14" rx="2" fill="#a9e2fd" stroke="#8a6a3c" stroke-width="2.5"/><path d="M32 11v14" stroke="#8a6a3c" stroke-width="2"/><rect x="22" y="33" width="20" height="9" rx="3" fill="#a78bfa" stroke="#5b3fa8" stroke-width="2"/><path d="M25 42v4M39 42v4" stroke="#5b3fa8" stroke-width="3" stroke-linecap="round"/></svg>`,
    "drinking-glass": `<svg viewBox="0 0 64 56"><path d="M18 5H46L42 51H22Z" fill="#e8f7ff" fill-opacity=".75" stroke="#5a8fb0" stroke-width="3" stroke-linejoin="round"/><path d="M19.4 21H44.6L42 51H22Z" fill="#8fd6f7" fill-opacity=".6"/><path d="M24 11l2 33" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    rug: `<svg viewBox="0 0 64 56"><path d="M6 12v32M58 12v32" stroke="#cfc3ea" stroke-width="7" stroke-dasharray="3 3"/><rect x="9" y="8" width="46" height="40" rx="5" fill="#fff" stroke="#b9a8e6" stroke-width="3"/><rect x="17" y="16" width="30" height="24" rx="3" fill="none" stroke="#e4daf8" stroke-width="4"/></svg>`,
    oven: `<svg viewBox="0 0 64 56"><rect x="8" y="3" width="48" height="50" rx="6" fill="#8d83b5" stroke="#4b3a78" stroke-width="3"/><circle cx="19" cy="12" r="3.4" fill="#fff"/><circle cx="32" cy="12" r="3.4" fill="#fff"/><circle cx="45" cy="12" r="3.4" fill="#fff"/><rect x="15" y="22" width="34" height="23" rx="4" fill="#ffb347" stroke="#4b3a78" stroke-width="3"/><path d="M20 40h24" stroke="#ff6a3d" stroke-width="5" stroke-linecap="round"/></svg>`,
    pillow: `<svg viewBox="0 0 64 56"><path d="M5 14Q32 3 59 14Q52 28 59 43Q32 53 5 43Q12 28 5 14Z" fill="#cdeafe" stroke="#6fa6cb" stroke-width="2.8" stroke-linejoin="round"/><path d="M15 20q7 8 2 17M49 20q-7 8-2 17" fill="none" stroke="#8fc0de" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    needle: `<svg viewBox="0 0 64 56"><path d="M55 9C40 2 60 30 40 28S36 50 18 47" fill="none" stroke="#e8506e" stroke-width="2.4" stroke-linecap="round"/><path d="M7 50L50 11L57 6L54 14L11 52Z" fill="#c9d1e0" stroke="#5d667c" stroke-width="1.8" stroke-linejoin="round"/><path d="M50 14l3.6-4" stroke="#5d667c" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    haystack: `<svg viewBox="0 0 64 56"><ellipse cx="32" cy="50" rx="31" ry="5" fill="#8fdc9a"/><path d="M5 49C7 24 19 6 32 6s25 18 27 43Z" fill="#f4c84a" stroke="#a97812" stroke-width="2.6" stroke-linejoin="round"/><path d="M19 21l7 6M31 12l-3 9M40 18l5 7M13 36l8-3M27 33l6 5M44 36l8 3M20 45l7-4M36 46l8-4M36 26l5-4" fill="none" stroke="#b98a1c" stroke-width="2" stroke-linecap="round"/></svg>`,
    crow: `<svg viewBox="0 0 64 56"><path d="M27 44v8M35 44v8M23 53h8M31 53h8" fill="none" stroke="#8a6d2f" stroke-width="2.6" stroke-linecap="round"/><path d="M3 44L20 26 30 41Z" fill="#23233a"/><ellipse cx="31" cy="32" rx="17" ry="14" fill="#3a3a58"/><circle cx="44" cy="17" r="11" fill="#3a3a58"/><path d="M53 12L64 18 53 22Z" fill="#8d8fa6"/><path d="M17 29q13-7 25 3-9 12-25-3Z" fill="#23233a"/><circle cx="47" cy="15" r="3.8" fill="#fff"/><circle cx="48" cy="15" r="2" fill="#111"/></svg>`,
    barbell: `<svg viewBox="0 0 64 56"><rect x="2" y="26" width="60" height="5" rx="2.5" fill="#b9c2d6" stroke="#56607a" stroke-width="1.8"/><g stroke-width="2.4"><rect x="16" y="9" width="8" height="39" rx="4" fill="#ff7a93" stroke="#a01c44"/><rect x="40" y="9" width="8" height="39" rx="4" fill="#ff7a93" stroke="#a01c44"/><rect x="8" y="15" width="7" height="27" rx="3.5" fill="#7cc4ff" stroke="#2d6fb0"/><rect x="49" y="15" width="7" height="27" rx="3.5" fill="#7cc4ff" stroke="#2d6fb0"/></g><path d="M18.5 14v13M42.5 14v13M10.4 19v9M51.4 19v9" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/></svg>`,
    "red-boat": `<svg viewBox="0 0 64 56"><path d="M31 5V37" stroke="#6e431b" stroke-width="3.4" stroke-linecap="round"/><path d="M34 7C46 14 52 24 53 33H34Z" fill="#fff" stroke="#b9a8e6" stroke-width="2.2" stroke-linejoin="round"/><path d="M28 12C20 18 15 26 13 33H28Z" fill="#fff" stroke="#b9a8e6" stroke-width="2.2" stroke-linejoin="round"/><path d="M4 37H60C57 47 50 51 42 51H22C14 51 7 47 4 37Z" fill="#e5383b" stroke="#8d1418" stroke-width="2.6" stroke-linejoin="round"/><path d="M8.500 41H55.500" stroke="#ff8a8c" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    "blue-moon": `<svg viewBox="0 0 64 56"><path d="M40 4A24 24 0 1 0 55 37A20 20 0 0 1 40 4Z" fill="#4da3ff" stroke="#1f5fae" stroke-width="2.6" stroke-linejoin="round"/><g fill="#8cc6ff"><circle cx="24" cy="24" r="4"/><circle cx="30" cy="38" r="3"/><circle cx="20" cy="35" r="2"/></g></svg>`,
    "bad-apple": `<svg viewBox="0 0 64 56"><path d="M32 16C24 9 9 12 9 29C9 42 19 52 26 52C29 52 30 50 32 50S35 52 38 52C45 52 55 42 55 29C55 12 40 9 32 16Z" fill="#9a6a35" stroke="#5b3a15" stroke-width="2.6" stroke-linejoin="round"/><path d="M32 16C32 11 34 7 38 4" stroke="#5b3a15" stroke-width="3" stroke-linecap="round" fill="none"/><g fill="#5b3a15"><ellipse cx="22" cy="30" rx="5.500" ry="4.500"/><ellipse cx="41" cy="38" rx="4.500" ry="3.600"/><circle cx="42" cy="24" r="2.200"/><circle cx="29" cy="41" r="1.800"/></g></svg>`,
    "dog-bed": `<svg viewBox="0 0 64 56"><path d="M4 30C4 12 16 7 32 7S60 12 60 30V41Q60 50 50 50H14Q4 50 4 41Z" fill="#b9793f" stroke="#6e431b" stroke-width="2.6" stroke-linejoin="round"/><path d="M11 30C11 18 20 14 32 14S53 18 53 30V36H11Z" fill="#8a5526"/><path d="M11 36C9 26 18 25 32 25S55 26 53 36Z" fill="#ff9db0" stroke="#c45a76" stroke-width="2" stroke-linejoin="round"/><path d="M4 36C14 34 16 38 22 38H42C48 38 50 34 60 36V41Q60 50 50 50H14Q4 50 4 41Z" fill="#d6965a" stroke="#6e431b" stroke-width="2.6" stroke-linejoin="round"/><g transform="translate(32 44)" fill="#fff"><rect x="-5" y="-1.5" width="10" height="3"/><circle cx="-5.5" cy="-1.7" r="2"/><circle cx="-5.5" cy="1.7" r="2"/><circle cx="5.5" cy="-1.7" r="2"/><circle cx="5.5" cy="1.7" r="2"/></g></svg>`,
    "dark-cloud": `<svg viewBox="0 0 64 56"><path d="M17 45a12 12 0 0 1-1-24 16 16 0 0 1 31-4 14 14 0 0 1 1 28Z" fill="#7d869c" stroke="#4f586e" stroke-width="2.6" stroke-linejoin="round"/><path d="M17 26q6-7 13-3M35 18q7-3 11 3" fill="none" stroke="#a9b1c4" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    blanket: `<svg viewBox="0 0 64 56"><g fill="#fff" stroke="#b9a8e6" stroke-width="3" stroke-linejoin="round"><rect x="6" y="37" width="52" height="14" rx="7"/><rect x="6" y="24" width="52" height="14" rx="7"/><path d="M13 10h38a7 7 0 0 1 7 7v22c-4 4-8-2-12 1s-8 3-11 0-7-4-11-1V24H13a7 7 0 0 1 0-14Z"/></g><path d="M24 17h27M31 24v11M42 24v10M51 24v11" fill="none" stroke="#e4daf8" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    river: `<svg viewBox="0 0 64 56"><ellipse cx="32" cy="31" rx="31" ry="23" fill="#8fdc9a" stroke="#4b9a62" stroke-width="2"/><path d="M40 9c-15 6 9 12-7 20-12 6-14 12-10 24h22c-4-11 1-14 7-21 8-10-11-13-4-22Z" fill="#5cc3f5" stroke="#2d86bd" stroke-width="2" stroke-linejoin="round"/><path d="M36 28c-5 4-8 6-8 11M41 41c0-4 3-6 5-9" fill="none" stroke="#e3f6ff" stroke-width="3" stroke-linecap="round"/></svg>`,
    gold: `<svg viewBox="0 0 64 56"><path d="M18 14H46L58 44H6Z" fill="#ffd93d" stroke="#a87b00" stroke-width="3" stroke-linejoin="round"/><path d="M18 14H46L43 24H21Z" fill="#fff0a8"/><path d="M46 6l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fff" stroke="#e0b400" stroke-width="1"/></svg>`,
  };
  // The white blanket stands for fog and snow. Where the color could look like the answer, it is pink.
  DRAWN["pink-blanket"] = DRAWN.blanket.replace('fill="#fff" stroke="#b9a8e6"', 'fill="#ffc2d1" stroke="#c45a76"').replace('stroke="#e4daf8"', 'stroke="#f093ab"');
  const picture = (name, cls = "") => DRAWN[name] || window.MR.Art.glyph(name, cls, "reading");
  window.MR.Viz.picture = picture;   // the boards use the same pictures
  register("likePair", function ({ a = {}, b = {}, metaphor = false }) {
    const wrap = h("div", { class: "teach-viz reading-likepair" });
    const card = (o) => `<div class="rlp-card"><span class="rlp-icon" aria-hidden="true">${picture(o.icon)}</span><b>${o.text}</b></div>`;
    wrap.innerHTML = `${card(a)}<span class="rlp-like">${a.many ? "are" : "is"}${metaphor ? "" : " like"}</span>${card(b)}`;
    return wrap;
  });

  // ---- wordPair ----
  //   params: { word: "happy", rel: "same" | "opposite", says?: "almost the same" }
  register("wordPair", function ({ word = "", rel = "same", says = "" }) {
    const wrap = h("div", { class: `teach-viz reading-wordpair is-${rel}` });
    wrap.innerHTML = `<b class="rwp-word">${word}</b><span class="rwp-rel"><i aria-hidden="true">${rel === "same" ? "≈" : "⇄"}</i>${says || (rel === "same" ? "same meaning" : "opposite")}</span><b class="rwp-word is-unknown">?</b>`;
    return wrap;
  });

  // ---- letterTiles ----
  //   params: { word: "knight" }
  register("letterTiles", function ({ word = "" }) {
    const wrap = h("div", { class: "teach-viz reading-letters", "aria-label": word });
    wrap.setAttribute("role", "img");
    [...word].forEach((c) => wrap.appendChild(h("span", { class: "rlt-tile" }, c)));
    return wrap;
  });

  // ---- scene ----
  //   params: { pics: ["🐿️", "🌰"] }
  //   What a sentence or story is about, as one to four things on the ground.
  //   Animals are the app's own 3D characters. It never shows the answer.
  register("scene", function ({ pics = [] }) {
    const wrap = h("div", { class: "teach-viz reading-scene", "aria-hidden": "true" });
    wrap.innerHTML = pics.map((p) => `<span class="rsc-thing">${picture(p, "rsc-art")}</span>`).join("");
    return wrap;
  });

  // ---- saying ----
  //   params: { pics: ["🍰"], means: "easy" } — the words of an idiom taken literally. Marked as
  //   "the words say", so nobody takes the picture for the meaning.
  register("saying", function ({ pics = [], means = "" }) {
    const wrap = h("div", { class: "teach-viz reading-wordpair is-saying" });
    wrap.innerHTML = `<div class="rlp-card"><span class="rlp-icon" aria-hidden="true">${pics.map((p) => picture(p)).join("")}</span><b>The words say this</b></div>
      <span class="rlp-like">but it means</span><b class="rwp-word${means ? "" : " is-unknown"}">${means || "?"}</b>`;
    return wrap;
  });

  // ---- richText ----
  //   params: { html: "..." }
  register("richText", function ({ html = "" }) {
    const wrap = h("div", { class: "teach-viz reading-rich" });
    wrap.innerHTML = html;
    return wrap;
  });
})();
