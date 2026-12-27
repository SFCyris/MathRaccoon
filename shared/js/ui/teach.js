/*!
 * ui/teach.js — Teaching Corner runner.
 *
 * Routes: #/<module>/teach/<opId>             the strategies
 *         #/<module>/teach/<opId>/<strategy>  one lesson
 *
 * Flow:
 *   1. Strategy picker — grid of strategy cards for the op
 *   2. Strategy runner — three card-screens per strategy:
 *        Idea    → story hook + central viz
 *        Watch Me → step-paced worked example (Next / Prev / Replay)
 *        Your Turn → 1–2 scaffolded multiple-choice practice problems
 *
 * Attention design (steps 2):
 *   - The picture and its equation always sit in the same lit "stage" on the
 *     left; the words that explain them always sit on the right.
 *   - body.lesson-focus quiets everything else (scenery veiled and still, app
 *     header faded until used). No mascot shares the screen with the maths;
 *     the raccoon only appears once the strategy is finished.
 *
 * No timer, no failure penalty. Completion is tracked per strategy.
 */
(function () {
  const { h } = window.MR.Viz;
  const S = window.MR.Storage;
  const C = window.MR.Content;
  const R = window.MR.Router;
  const V = window.MR.Viz;
  const T = (k, v) => window.MR.Strings.t(k, v);

  const markStrategyDone = (opId, stratId) => S.addLessonTried(`${opId}::${stratId}`);
  function isStrategyDone(opId, stratId) {
    return S.getLessonsTried().includes(`${opId}::${stratId}`);
  }

  // The router switches it off again on every change of page.
  function setFocusMode(on) { document.body.classList.toggle("lesson-focus", on); }

  function mountTo(node) {
    const screen = document.getElementById("screen");
    screen.innerHTML = "";
    screen.appendChild(node);
  }

  // playerName is user-supplied. We substitute it into strings that get fed
  // into innerHTML by richP() below, so escape HTML special chars to prevent
  // an XSS surface (e.g. a kid typing "<script>" as their name).
  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function interp(text) {
    const name = (S.getSettings().playerName || "friend").trim() || "friend";
    const safeName = escapeHtml(name);
    return String(text || "").replace(/\{(\w+)\}/g, (m, k) =>
      k === "NAME" || k === "name" ? safeName : m
    );
  }

  // Lesson authors embed <strong>/<em> in hook/text/prompt/hint strings.
  // These are trusted (author-controlled, not user input) so innerHTML is safe.
  function richP(cls, raw) {
    const p = document.createElement("p");
    p.className = cls;
    p.innerHTML = keepSums(interp(raw));
    return p;
  }

  // Keep a number sentence on one line: "4 − 1 = 3" must not break after "4 −".
  // One too long for a phone may still break, but never just before its answer.
  function keepSums(html) {
    return html.replace(/[$\d?][\d,.¢/]*(?: [+−×÷=] [$\d?][\d,.¢/]*)+/g, (m) =>
      m.length <= 26 ? m.replace(/ /g, "\u00a0") : m.replace(/ = (\S+)$/, "\u00a0=\u00a0$1"))
      // "2 → 2000" and "× 1000" are one thing each.
      .replace(/(\d) → (\d)/g, "$1\u00a0→\u00a0$2").replace(/([×÷]) (\d)/g, "$1\u00a0$2");
  }

  // Colour the parts of an equation that carry meaning: a lone "?" is the thing
  // to find (coral, as in every picture), operators are tinted. Only text
  // between tags is touched, so authored markup passes through untouched.
  function formatEquation(raw) {
    return interp(raw).split(/(<[^>]*>)/).map((part) => part.startsWith("<") ? part : part
      .replace(/(^|[\s(])\?(?=[\s)]|$)/g, '$1<span class="eq-unknown">?</span>')
      .replace(/(^|\s)([+−×÷=])(?=\s|$)/g, '$1<span class="eq-op">$2</span>')).join("")
      // If a line is too short for all of it, it breaks before "=" and nowhere else.
      .split(/ (?=<span class="eq-op">=)/).map((side) => `<span class="eq-side">${side}</span>`).join(" ");
  }

  function glyph(cls, emoji) {
    const el = h("span", { class: cls });
    el.innerHTML = window.MR.Art.glyph(emoji);
    return el;
  }

  /** The lit area: picture on top, equation directly beneath it. */
  function stageFor({ viz, equation, ctx, held, stillEq }) {
    const node = viz ? V.render(viz, ctx) : null;
    if (!node && !equation) return null;
    const stage = h("div", { class: "lesson-stage" + (node ? "" : " is-equation-only") + (held ? " is-held" : "") });
    if (node) stage.appendChild(node);
    if (equation) {
      const eq = h("div", { class: "teach-watch-eq" + (stillEq ? "" : " is-new") });
      eq.innerHTML = formatEquation(equation);
      stage.appendChild(eq);
    }
    return stage;
  }

  // The button just pressed is gone: keyboard and screen reader go to the title.
  function toTitle(el) { el.tabIndex = -1; el.focus({ preventScroll: true }); }

  // Every lesson has its own address, so the browser's Back button leads from a
  // lesson to its strategies, and from there to the book.
  function pageOf(moduleId, opId, stratId) {
    const hash = R.teachHash(moduleId, opId, stratId);
    if (location.hash !== hash) history.pushState(null, "", hash);
  }
  function toPicker({ moduleId, op }) {
    window.MR.Audio.stopLine();
    pageOf(moduleId, op.id);
    renderPicker({ moduleId, op });
  }

  // ==========================================================================
  // STRATEGY PICKER
  // ==========================================================================
  function renderPicker({ moduleId, op }) {
    const m = C.getModule(moduleId);
    const accent = m ? m.accent : "#a78bfa";

    // Came here from a game's "Learn more": the way back leads to that game.
    const game = window.MR.Runner.keptRound();
    const back = h("button", { class: "hero-back", onclick: () => R.go(game ? game.hash : R.moduleHash(moduleId)) }, [
      h("span", { class: "hero-back-arrow", "aria-hidden": "true" }, "←"),
      h("span", {}, game ? "Back to my game" : "Back to book"),
    ]);

    const header = h("div", {
      class: "module-hero teach-hero",
      style: `--hero-accent:${accent};`,
    }, [
      h("div", { class: "hero-slot hero-left" }, [back]),
      h("div", { class: "hero-slot hero-center" }, [
        h("div", { class: "hero-badge", "aria-hidden": "true" }, [
          h("span", { class: "hero-badge-glow" }),
          glyph("hero-emoji", op.emoji || "🎓"),
        ]),
        h("h1", { class: "hero-title" }, op.label),
        h("p", { class: "hero-subtitle" }, "Pick a strategy to explore"),
      ]),
      h("div", { class: "hero-slot hero-right" }, [
        h("div", { class: "hero-ring-placeholder", "aria-hidden": "true" }),
      ]),
    ]);

    setFocusMode(false);
    const cards = (op.strategies || []).map((strat) => {
      const done = isStrategyDone(op.id, strat.id);
      return h("button", {
        class: "teach-strat-card" + (done ? " done" : ""),
        style: `--card-accent:${accent};`,
        onclick: () => { pageOf(moduleId, op.id, strat.id); renderStrategy({ moduleId, op, strategy: strat }); },
      }, [
        glyph("teach-strat-emoji", strat.emoji || "💡"),
        h("div", { class: "teach-strat-title" }, strat.title),
        strat.subtitle ? h("div", { class: "teach-strat-sub" }, strat.subtitle) : null,
        h("div", { class: "teach-strat-meta" }, done ? "✨ Explored" : "Let's go →"),
      ]);
    });

    const grid = h("div", { class: "teach-strat-grid" }, cards);
    mountTo(h("div", { class: "screen" }, [header, grid]));
    window.scrollTo(0, 0);
    document.title = `${op.label} · Math Raccoon`;
    toTitle(header.querySelector("h1"));
  }

  // ==========================================================================
  // STRATEGY RUNNER (3-screen stepper)
  // ==========================================================================
  function renderStrategy({ moduleId, op, strategy }) {
    const m = C.getModule(moduleId);
    const accent = m ? m.accent : "#a78bfa";

    const state = {
      screen: 0,          // 0=idea, 1=watch, 2=practice
      watchStep: 0,
      practiceIdx: 0,
      practiceAnswered: false,
    };

    const back = h("button", { class: "hero-back", onclick: () => toPicker({ moduleId, op }) }, [
      h("span", { class: "hero-back-arrow", "aria-hidden": "true" }, "←"),
      h("span", {}, "All strategies"),
    ]);

    // Named steps, always visible: a child can see where they are, what comes
    // next, and that the lesson has an end.
    const steps = ["The Idea", "Watch Me", "Your Turn"].map((name, i) =>
      h("li", { class: "lesson-step" }, [h("i", {}, String(i + 1)), h("span", {}, name)]));
    const bar = h("div", { class: "lesson-bar" }, [
      back,
      h("h1", { class: "lesson-title" }, strategy.title),
      h("ol", { class: "lesson-steps" }, steps),
    ]);

    const card = h("div", { class: "teach-card lesson-card", style: `--card-accent:${accent};` });

    function updateStepBar() {
      steps.forEach((el, i) => {
        el.classList.toggle("active", i === state.screen);
        el.classList.toggle("done", i < state.screen);
        if (i === state.screen) el.setAttribute("aria-current", "step");
        else el.removeAttribute("aria-current");
      });
    }

    // Every lesson screen has the same three zones, in the same places:
    // stage (left), words (right), buttons (bottom).
    const news = h("div", { class: "sr-only", "aria-live": "polite" });

    function layout({ stage, side, nav, practice }) {
      const hadFocus = card.contains(document.activeElement);
      card.innerHTML = "";
      card.appendChild(h("div", { class: "lesson-grid" + (stage ? "" : " is-solo") + (practice ? " is-practice" : "") }, [
        stage,
        h("div", { class: "lesson-side" }, side),
      ]));
      card.appendChild(h("div", { class: "teach-card-nav" }, nav));
      // Rebuilding the card drops keyboard focus; put it back on the way forward.
      if (hadFocus) {
        const next = card.querySelector(".teach-card-nav .btn-primary:not([disabled])") || card.querySelector(".answer-btn");
        if (next) next.focus({ preventScroll: true });
      }
      // The button just pressed can be far below the picture. On a phone the steps
      // go to the top edge, so the question, the picture and the answers have room.
      const phone = state.screen > 0 && window.matchMedia("(max-width: 700px)").matches;
      const top = (phone ? steps[0] : card).getBoundingClientRect().top;
      if (phone || top < 0) window.scrollTo(0, window.scrollY + top - 8);
      // In a worked example the same text stands there for some steps: say it once.
      window.MR.Audio.readScreen({ onlyNew: state.screen === 1 && state.watchStep > 0 });
      // The keyboard stays on "Next step". A screen reader hears the new words here.
      news.textContent = Array.from(card.querySelectorAll("[data-read]"), (el) => el.textContent).join(" ");
    }

    // Words to read aloud, and the button that says them again.
    const spoken = (el) => { if (el) el.dataset.read = ""; return el; };
    const sayAgain = () => h("button", { class: "say-again", type: "button", onclick: () => window.MR.Audio.readScreen() }, "🔊 Say it again");

    function renderIdea() {
      const idea = strategy.idea || {};
      layout({
        stage: stageFor({ viz: idea.viz }),
        side: [
          idea.hook ? spoken(richP("teach-card-lede", idea.hook)) : null,
          idea.caption ? spoken(richP("teach-card-caption", idea.caption)) : null,
          sayAgain(),
        ],
        nav: [
          h("button", { class: "btn btn-ghost", onclick: () => toPicker({ moduleId, op }) }, "← All strategies"),
          h("button", { class: "btn btn-primary", onclick: () => go(1) }, "Watch me →"),
        ],
      });
    }

    function renderWatch() {
      const frames = strategy.watchMe || [];
      const idx = Math.min(state.watchStep, Math.max(0, frames.length - 1));
      const frame = frames[idx] || {};

      // A step without its own picture is still talking about the one before
      // it, so that picture stays, with the new equation under it. It is shown
      // at rest: only what changed should move. A step about a different
      // problem must therefore bring its own viz.
      const back = (from, has) => { let k = from; while (k >= 0 && !has(frames[k] || {})) k--; return k; };
      const vizAt = back(idx, (f) => f.viz);
      const eqAt = back(idx, (f) => f.viz || f.equation);
      const equation = eqAt >= 0 ? frames[eqAt].equation : null;
      let viz = vizAt >= 0 ? frames[vizAt].viz : equation ? null : (strategy.idea || {}).viz;
      // The new equation replaces an old one written under the picture.
      if (vizAt !== idx && frame.equation && viz && viz.params && /[?=]/.test(viz.params.label || "")) {
        viz = { ...viz, params: { ...viz.params, label: null } };
      }

      const prev = h("button", {
        class: "btn btn-ghost",
        onclick: () => { if (state.watchStep > 0) { state.watchStep--; renderWatch(); } },
      }, "← Prev");
      prev.disabled = idx === 0;

      layout({
        stage: stageFor({ viz, equation, held: vizAt !== idx, stillEq: eqAt !== idx }),
        side: [
          counter("Step", idx, frames.length),
          frame.text ? spoken(richP("teach-card-lede", frame.text)) : null,
          sayAgain(),
        ],
        nav: [
          prev,
          h("button", { class: "btn btn-ghost", onclick: () => { state.watchStep = 0; renderWatch(); } }, "↻ Replay"),
          idx < frames.length - 1
            ? h("button", { class: "btn btn-primary", onclick: () => { state.watchStep++; renderWatch(); } }, "Next step →")
            : h("button", { class: "btn btn-primary", onclick: () => go(2) }, "Your turn →"),
        ],
      });
    }

    // "Step 2 of 5" plus one pip per step.
    function counter(word, idx, total) {
      return h("div", { class: "lesson-counter" }, [
        h("span", {}, `${word} ${idx + 1} of ${total}`),
        h("span", { class: "lesson-pips", "aria-hidden": "true" },
          Array.from({ length: total }, (_, i) => h("i", { class: i < idx ? "done" : i === idx ? "now" : "" }))),
      ]);
    }

    function renderPractice() {
      const problems = strategy.practice || [];
      const idx = Math.min(state.practiceIdx, Math.max(0, problems.length - 1));
      const prob = problems[idx];

      if (!prob) {
        layout({
          stage: null,
          side: [h("p", { class: "teach-card-lede" }, "Nothing to practice here yet. Great exploring!")],
          nav: [
            h("button", { class: "btn btn-ghost", onclick: () => go(1) }, "← Back to Watch Me"),
            h("button", { class: "btn btn-primary", onclick: () => finish() }, "Done ✓"),
          ],
        });
        return;
      }

      const feedback = h("div", { class: "feedback-banner idle" }, "Pick an answer.");
      feedback.setAttribute("role", "status");

      const opts = h("div", { class: "answer-options teach-answer-options" });
      (prob.options || []).forEach((opt) => {
        const btn = h("button", { class: "answer-btn" });
        // Use MR.AnswerChips so teach lessons get the same coin / shape /
        // time / dot chips as the wordProblem-driven arcade games.
        btn.innerHTML = window.MR.AnswerChips.format(opt, prob);
        // Equality must compare the RAW option, not the rich HTML. Stash
        // the option on the button so the "reveal the correct" pass below
        // can identify the right button regardless of its display content.
        btn.__opt = opt;
        btn.onclick = () => {
          if (state.practiceAnswered) return;
          state.practiceAnswered = true;
          const correct = opt === prob.answer;
          btn.classList.add(correct ? "correct" : "wrong");
          opts.querySelectorAll(".answer-btn").forEach((b) => {
            b.classList.add("disabled");
            if (!correct && b.__opt === prob.answer) b.classList.add("correct");
          });
          feedback.className = "feedback-banner " + (correct ? "happy" : "oops");
          const said = window.MR.AnswerChips.say(prob.answer);
          const right = `Not quite. The answer is${/\s\S+\s/.test(String(prob.answer)) ? ":" : ""} <b>${said}</b>${/[.!?]$/.test(said) ? "" : "."}`;
          feedback.innerHTML = correct ? "Yes! Beautiful. 💜"
            : `<p>${keepSums(right)}</p>${prob.why || prob.hint ? `<p class="feedback-why">${keepSums(interp(prob.why || prob.hint))}</p>` : ""}`;
          window.MR.Audio.speak(feedback);
          showAnswer(prob);

          hintBtn.style.visibility = "hidden";   // the explanation is on the screen now
          nextBtn.classList.remove("disabled");
          nextBtn.disabled = false;
          nextBtn.textContent = (idx < problems.length - 1) ? "Next problem →" : "Done ✓";
        };
        opts.appendChild(btn);
      });

      const hintBtn = h("button", {
        class: "btn btn-ghost",
        onclick: () => {
          feedback.className = "feedback-banner idle is-hint";
          feedback.innerHTML = keepSums(interp(prob.hint || "Take a breath — try walking through the Watch Me again if you need a peek."));
        },
      }, "💡 Need a hint?");

      const nextBtn = h("button", {
        class: "btn btn-primary disabled",
        onclick: () => {
          if (!state.practiceAnswered) return;
          if (idx < problems.length - 1) {
            state.practiceIdx++;
            state.practiceAnswered = false;
            renderPractice();
          } else {
            finish();
          }
        },
      }, "Pick an answer first");
      nextBtn.disabled = true;

      layout({
        practice: true,
        stage: stageFor({ viz: prob.viz, equation: prob.equation, ctx: { practice: true, ask: prob.answer } }),
        side: [
          counter("Problem", idx, problems.length),
          prob.prompt ? spoken(richP("teach-card-lede", prob.prompt)) : null,
          sayAgain(),
          opts,
          feedback,
        ],
        nav: [
          h("button", { class: "btn btn-ghost", onclick: () => go(1) }, "← Watch Me"),
          hintBtn,
          nextBtn,
        ],
      });
    }

    // After an answer the picture shows it: the "?" is filled, the scale tips.
    // Pictures the child has worked on stay as the child left them.
    function showAnswer(prob) {
      const old = card.querySelector(".lesson-stage");
      if (!old || /^interactive/.test((prob.viz || {}).type || "")) return;
      const viz = workedOut(prob), type = (viz || {}).type;
      const found = stageFor({ viz, equation: prob.equation, held: true, stillEq: true });
      found.classList.add("is-answered");
      // Machines and tables hold bare numbers: "2000 g" goes in as 2000.
      const said = type === "functionTable" ? String(prob.answer).replace(/(\d)\s*[A-Za-z]+$/, "$1") : prob.answer;
      const fill = (el) => { el.textContent = said; el.classList.add("is-found"); };
      const gaps = found.querySelectorAll(".teach-watch-eq .eq-unknown");
      if (gaps.length === 1) fill(gaps[0]);
      // In the picture: only when the answer is an amount (or the missing word).
      // After "Which operation?" the amount is still not known.
      const marks = Array.from(found.querySelectorAll(".teach-viz text, .teach-viz span, .teach-viz b, .teach-viz .tv-label"))
        .filter((el) => !el.children.length && el.textContent.trim() === "?");
      const isAmount = /^[^A-Za-z?]*\d/.test(String(prob.answer)) || type === "sentence" || type === "shapeGrid";
      // Several "?" mean the same number in these: equal shares, equal sides,
      // and a table row that the machine above it shows as well.
      const alike = ["barModel", "perimeterShape"].includes(type)
        || (type === "functionTable" && found.querySelectorAll(".ft-cell.is-unknown").length < 2);
      if (!prob.after && isAmount && (marks.length === 1 || alike)) marks.forEach(fill);
      old.replaceWith(found);
    }

    // The picture with the work done: every box of "steps" filled, the rule in
    // the machine, the total under the bars, an empty fraction bar shaded, the
    // array cut, the operation lit, the unit named.
    function workedOut(prob) {
      const v = prob.viz, frac = String(prob.answer).match(/^(\d+)\/(\d+)$/);
      if (prob.after) return prob.after;   // the question brings its own finished picture
      const withParams = (more) => ({ ...v, params: { ...v.params, ...more } });
      const rule = String(prob.answer).match(/^([+−×÷])\s*(\d+)$/);
      if (v && v.type === "functionTable" && !v.params.rule && rule) return withParams({ rule: { op: rule[1], n: +rule[2] } });
      // Bars that are put together: now the whole can be named.
      if (v && v.type === "barModel" && v.params.whole == null && !v.params.parts.some((x) => /^\?/.test(x.label || ""))) {
        return withParams({ whole: v.params.parts.reduce((sum, x) => sum + x.value, 0) });
      }
      if (v && v.type === "sentence" && v.params.solved) return withParams({ text: v.params.solved });
      if (v && v.type === "breakApartArray") return withParams({ startWhole: false });
      if (v && v.type === "storyProblem") return withParams({ highlight: v.params.solved || prob.answer });
      if (v && v.type === "unitScale" && !v.params.unitB) {
        return withParams({ caption: `${v.params.unitA.label.replace(/^\S+\s/, "")}: ${prob.answer}` });
      }
      if (v && v.type === "fractionBarPair" && v.params.bottomLabel === "?" && frac) {
        return withParams({ bottom: { numer: +frac[1], denom: +frac[2] }, bottomLabel: null });
      }
      if (!v || v.type !== "steps") return v;
      let now = parseFloat(v.params.start);
      const steps = v.params.steps.map((s) => {
        const [, sign, by] = s.do.match(/([+−×÷])\s*(\d+)/) || [];
        now = sign === "+" ? now + +by : sign === "−" ? now - by : sign === "×" ? now * by : now / by;
        return { ...s, now };
      });
      return String(now) === String(prob.answer) ? withParams({ steps }) : v;
    }

    function go(screen) {
      state.screen = screen;
      state.practiceAnswered = false;
      updateStepBar();
      if (screen === 0) renderIdea();
      else if (screen === 1) { state.watchStep = 0; renderWatch(); }
      else renderPractice();
    }

    function finish() {
      window.MR.Audio.stopLine();
      markStrategyDone(op.id, strategy.id);
      const raccoon = h("div", { class: "teach-done-badge" }), game = window.MR.Runner.keptRound();
      window.MR.Raccoon.mount(raccoon, "cheer", { size: 240 });
      card.innerHTML = "";
      card.appendChild(h("div", { class: "teach-done" }, [
        raccoon,
        h("h2", { class: "teach-card-title" }, "You explored it!"),
        richP("teach-card-lede", `Nice work, {NAME}. You just worked through "${strategy.title}".`),
        h("div", { class: "teach-card-nav" }, [
          h("button", { class: "btn btn-primary", onclick: () => toPicker({ moduleId, op }) }, "Pick another strategy"),
          game
            ? h("button", { class: "btn btn-primary", onclick: () => R.go(game.hash) }, "Back to my game")
            : h("button", { class: "btn btn-ghost", onclick: () => R.go(R.moduleHash(moduleId)) }, "Back to book"),
        ]),
      ]));
      toTitle(card.querySelector("h2"));
    }

    setFocusMode(true);
    mountTo(h("div", { class: "screen lesson" }, [bar, card, news]));
    window.scrollTo(0, 0);
    toTitle(bar.querySelector("h1"));
    document.title = `${strategy.title} · Math Raccoon`;
    go(0);
  }

  // ==========================================================================
  // ENTRY
  // ==========================================================================
  function runTeach({ moduleId, id }) {
    const [opId, stratId] = id.split("/"), op = C.getOp(opId);
    if (!op) { R.redirect(R.moduleHash(moduleId)); return; }
    const strategy = (op.strategies || []).find((s) => s.id === stratId);
    if (strategy) renderStrategy({ moduleId, op, strategy }); else renderPicker({ moduleId, op });
  }

  window.MR = window.MR || {};
  window.MR.Teach = { runTeach };
})();
