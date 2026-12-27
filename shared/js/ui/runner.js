/*!
 * ui/runner.js — generic round runner. Pulls problems from a registered engine,
 * asks multiple-choice questions, reports result, persists progress.
 *
 * Supports:
 *   - runChapter({moduleId, id})  — intro → round → outro → back
 *   - runArcade({moduleId, id})   — bare round → result → back
 *
 * Engine extension points:
 *   - engine.generate(cfg, qIndex) → problem {options, answer, ...}
 *   - engine.renderPrompt(problem)
 *   - engine.renderVisual(problem)
 *   - engine.formatOption(opt, problem?) → HTML string (optional)
 *   - engine.optionsEqual(a, b, problem?) → boolean (optional)
 *   - engine.unfinished(problem) → what is still to do, or "" (optional)
 */
(function () {
  const { h } = window.MR.Viz;
  const S = window.MR.Storage;
  const C = window.MR.Content;
  const R = window.MR.Router;
  const T = (k, v) => window.MR.Strings.t(k, v);
  const StoryReader = window.MR.StoryReader;
  const Engines = window.MR.Engines;

  function mountTo(node) {
    const screen = document.getElementById("screen");
    screen.innerHTML = "";
    screen.appendChild(node);
  }
  // The result takes the place of the button that was pressed last, so the
  // keyboard and the screen reader go on from its heading.
  function mountResult(node) {
    mountTo(node);
    const title = node.querySelector("h2");
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    window.MR.Rewards.showWaiting();
  }

  const PRAISES = [
    "Yes! You got it! 🎉", "Beautiful work! 💜", "Woohoo! That's right!",
    "Superstar! ⭐", "You are doing great! 🌟", "Amazing, {NAME}!", "Well done! 🙌",
  ];
  function playerName() {
    const s = (S && S.getSettings && S.getSettings()) || {};
    return (s.playerName || "friend").trim() || "friend";
  }
  // HTML-safe variant: escapes the player name when interpolating into a
  // string that will be assigned via innerHTML. The template itself is
  // trusted (engine output / static strings); only the substituted name
  // could in theory contain stray characters.
  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function subNameHtml(template) {
    return String(template || "").replace(/\{NAME\}/g, escapeHtml(playerName()));
  }
  function pickPraise() { return PRAISES[Math.floor(Math.random() * PRAISES.length)]; }

  // "Learn more" leaves a round half-way. The round waits here, and is put back
  // as it was when the child returns to it from the lesson.
  let kept = null;
  function keptRound() { return kept ? { hash: kept.hash, title: kept.title } : null; }
  function resumeKept() {
    if (!kept || kept.hash !== location.hash) return false;
    const round = kept;
    kept = null;
    round.resume();
    return true;
  }
  window.addEventListener("hashchange", () => {
    if (kept && location.hash !== kept.hash && R.parse().view !== "teach") kept = null;
  });

  // What makes two generated questions the same to a child. Stories count as
  // the same when only their numbers differ.
  const questionKey = (p) => JSON.stringify([p._engineKey, p.prompt, p.story, p.passage, p.op, p.a, p.b, p.mode, p.n, p.placeIdx, p.f, p.other]);
  const storyKey = (p) => p.story ? p.story.replace(/\d+/g, "#") : questionKey(p);

  function formatEquation(engine, p) {
    const op = (p && p.op) || engine.op;
    if (op && p.a != null && p.b != null) {
      return `
        <div class="problem-equation">
          <span class="num">${p.a}</span>
          <span class="op">${op === "-" ? "−" : op}</span>
          <span class="num">${p.b}</span>
          <span class="eq">=</span>
          <span class="blank">?</span>
        </div>`;
    }
    if (engine.renderPrompt) {
      return `<div class="problem-equation is-text">${engine.renderPrompt(p)}</div>`;
    }
    return `<div class="problem-equation"><span class="blank">?</span></div>`;
  }

  function formatAnswerText(engine, answer, problem) {
    if (engine.formatOption) return engine.formatOption(answer, problem);
    return String(answer);
  }

  // The answer as the end of a sentence. The small coin, bill and dot helpers
  // belong on the buttons: in a sentence they run into the number.
  const BUTTON_ONLY = ".ans-chips-coins, .ans-chips-bills, .ans-chips-dots";
  function answerSentence(engine, p) {
    const el = document.createElement("div");
    el.innerHTML = formatAnswerText(engine, p.answer, p);
    // "." or "×" is drawn large on its button. In a sentence: "the period ( . )".
    const said = window.MR.AnswerChips.say(p.answer);
    if (said !== String(p.answer)) el.innerHTML = said;
    el.querySelectorAll(BUTTON_ONLY).forEach((chip) => chip.replaceWith(""));
    if (!/[.!?]\s*$/.test(el.textContent)) (el.querySelector(".ans-text") || el).append(".");
    keepUnits(el);
    return el.innerHTML;
  }

  // "21 cm" is one thing: no line break between the number and its unit.
  function keepUnits(el) {
    const words = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (words.nextNode()) words.currentNode.data = words.currentNode.data.replace(/(\d) (?=(?:[ap]\.m\.|(?:cm|m|km|mL|L|g|kg|min|in|ft|hours?|minutes?)\b))/g, "$1\u00a0");
  }

  // Map a (module, engine, config, problem) to the best-matching Teaching
  // Corner op id. Chapters/arcades can opt in explicitly via `learnOp`; when
  // they don't, we try to infer from engine + op / modes / topics. Returns
  // `null` if no confident match (in which case the "Learn more" button hides).
  function resolveTeachOp(moduleId, engineKey, engineConfig, problem, explicit) {
    if (problem && problem._learnOp) return problem._learnOp;   // a question's own lesson
    if (explicit) return explicit;
    const cfg = engineConfig || {};
    const op  = (problem && problem.op) || cfg.op;
    const mode = (cfg.modes && cfg.modes[0]) || (cfg.topics && cfg.topics[0]);

    if (moduleId === "arithmetic") {
      if (engineKey === "arithmetic" || engineKey === "mixed") {
        if (op === "+") return "ari-op-addition";
        if (op === "-") return "ari-op-subtraction";
        if (op === "×" || op === "*" || op === "x") return "ari-op-multiplication";
        if (op === "÷" || op === "/") return "ari-op-division";
      }
      if (engineKey === "fraction") {
        if (mode === "equivalent")  return "ari-op-equivalent-fractions";
        if (mode === "compare")     return "ari-op-compare-fractions";
        if (mode === "numberline")  return "ari-op-fractions-numberline";
        return "ari-op-fractions";
      }
      if (engineKey === "placeValue")  return "ari-op-place-value";
      if (engineKey === "wordProblem") return "ari-op-word-problems";
    }

    if (moduleId === "measurement") {
      if (mode === "length")   return "mea-op-length";
      if (mode === "time")     return "mea-op-time";
      if (mode === "elapsed")  return "mea-op-elapsed-time";
      if (mode === "money")    return "mea-op-money";
      if (mode === "capacity") return "mea-op-capacity";
      if (mode === "convert" || mode === "units") return "mea-op-unit-convert";
    }

    if (moduleId === "geometry") {
      if (mode === "shapes")         return "geo-op-shapes";
      if (mode === "perimeter")      return "geo-op-perimeter";
      if (mode === "area")           return "geo-op-area";
      if (mode === "quadrilaterals") return "geo-op-quadrilaterals";
      if (mode === "partition" || mode === "fractions") return "geo-op-partition";
    }

    if (moduleId === "data") {
      if (mode === "pictograph" || mode === "picto") return "dat-op-pictograph";
      if (mode === "line-plot" || mode === "lineplot" || mode === "plot") return "dat-op-line-plot";
      if (mode === "graphs" || mode === "bar") return "dat-op-graphs";
    }

    if (moduleId === "reading") {
      if (mode === "vocabulary")    return "rd-op-vocabulary";
      if (mode === "grammar")       return "rd-op-grammar";
      if (mode === "phonics")       return "rd-op-phonics";
      if (mode === "figurative")    return "rd-op-figurative";
      if (mode === "comprehension") return "rd-op-comprehension";
    }

    return null;
  }

  function titleArt(emoji, moduleId) {
    const el = h("span", { class: "g-art", "aria-hidden": "true" });
    el.innerHTML = window.MR.Art.glyph(emoji, "", moduleId);
    return el;
  }

  function runRound(round) {
    const { id, moduleId, kind, title, emoji, engineKey, engineConfig, learnOp, onPass, onFail, onFinish } = round;
    let total = round.total;
    const engine = Engines[engineKey];
    if (!engine || !engine.generate) {
      mountTo(h("div", { class: "card" }, [
        h("p", {}, `Engine "${engineKey}" not found.`),
        h("button", { class: "btn", onclick: () => R.go(R.moduleHash(moduleId)) }, "Back"),
      ]));
      return;
    }

    // Let engines pre-plan a round (pool-backed arcade) so questions don't repeat.
    let planned = null;
    if (engine.planRound) {
      try { planned = engine.planRound(engineConfig || {}, total); } catch (e) { planned = null; }
      if (planned && planned.length) total = planned.length;
    }
    const roundTotal = total;   // `total` becomes the shorter "try again" list later

    const state = {
      qIndex: 0, correct: 0, score: 0, streak: 0,
      paused: false, answered: false, current: null,
      moveOn: false,   // the answer was right and the next question is due
      asked: new Set(),
      // Track wrong-answered problems for optional end-of-round revisit.
      misses: [],
      revisiting: false, revisitQueue: [], revisitIdx: 0,
    };

    // Build persistent shell (header stays mounted across questions)
    const titleEl = h("h1", { class: "g-title" }, [
      titleArt(emoji || "🎮", moduleId),
      title || "Practice",
    ]);
    const progFill  = h("div", { class: "fill" });
    const progLabel = h("div", { class: "label" });
    const progBar   = h("div", { class: "progress-bar", role: "progressbar", "aria-valuemin": "0" }, [progFill, progLabel]);
    const scoreNum  = h("strong", {}, "0");
    const scoreEl   = h("span", { class: "score-chip" }, [h("span", {}, "⭐ "), scoreNum]);

    const btnFace = (icon, word) => [h("span", { "aria-hidden": "true" }, icon), h("span", { class: "g-word" }, word)];
    const pauseBtn   = h("button", { class: "g-icon-btn", title: "Pause", "aria-label": "Pause" }, btnFace("⏸", "Pause"));
    const restartBtn = h("button", { class: "g-icon-btn", title: "Start again", "aria-label": "Start again" }, btnFace("🔄", "Restart"));
    const homeBtn    = h("button", { class: "g-icon-btn danger", title: "Back to the book", "aria-label": "Back to the book" }, btnFace("⏹", "Home"));

    const setPaused = (on) => {
      state.paused = on;
      shell.classList.toggle("is-paused", on);
      cover.hidden = !on;
      body.inert = on;
      if (on) { window.MR.Audio.stopLine(); cover.querySelector("button").focus({ preventScroll: true }); }
      else { pauseBtn.focus({ preventScroll: true }); if (state.moveOn) advance(); }
    };
    pauseBtn.onclick = () => setPaused(!state.paused);
    // A new round from the first question: score, misses and questions start over.
    restartBtn.onclick = () => runRound(round);
    homeBtn.onclick = () => R.go(R.moduleHash(moduleId));

    const header = h("div", { class: "game-header" }, [
      titleEl, progBar, scoreEl,
      h("div", { class: "g-controls" }, [pauseBtn, restartBtn, homeBtn]),
    ]);

    const body = h("div", { class: "game-body" });
    const cover = h("div", { class: "pause-cover" }, [
      resultRaccoon(false),
      h("h2", {}, "Paused"),
      h("p", {}, "Take your time. Your game waits for you."),
      h("button", { class: "btn btn-primary", onclick: () => setPaused(false) }, "▶ Keep playing"),
    ]);
    cover.hidden = true;
    const shell = h("div", { class: "screen" }, [
      h("div", { class: "game-shell" }, [header, body, cover]),
    ]);

    function setProgress() {
      const done = state.revisiting ? state.revisitIdx : state.qIndex, now = Math.min(done + 1, total);
      progFill.style.width = (total ? Math.min(100, Math.round((done / total) * 100)) : 0) + "%";
      progLabel.textContent = `${now} of ${total}`;
      progBar.setAttribute("aria-label", "Questions");
      progBar.setAttribute("aria-valuemax", String(total));
      progBar.setAttribute("aria-valuenow", String(now));
      progBar.setAttribute("aria-valuetext", `Question ${now} of ${total}`);
    }

    // On a phone every question starts at the same place: the bar with "3 of 8" at
    // the top edge, so more of the question and its answers fit on the screen.
    // On larger screens the page only moves when the question is above the edge.
    function toQuestion() {
      if (!shell.isConnected) return;
      if (window.matchMedia("(max-width: 700px)").matches) {
        // Layout position: the entry animation must not move the target.
        let y = 0;
        for (let el = header; el; el = el.offsetParent) y += el.offsetTop;
        window.scrollTo(0, y - 8);
        return;
      }
      const top = body.getBoundingClientRect().top;
      if (top < 0) window.scrollTo(0, window.scrollY + top - 8);
    }

    // A question the child has not had yet in this round. Small banks can run
    // out; then the same story with new numbers is allowed, and at last a repeat.
    function newProblem() {
      let p = null;
      for (let i = 0; i < 24; i++) {
        p = engine.generate(engineConfig, state.qIndex);
        const key = i < 12 ? storyKey(p) : questionKey(p);
        if (!state.asked.has(key)) break;
      }
      state.asked.add(storyKey(p)).add(questionKey(p));
      return p;
    }

    // On to the next question. Used by the short wait after a right answer and
    // by "Got it" after a wrong one.
    function advance() {
      state.moveOn = false;
      if (state.revisiting) state.revisitIdx += 1; else state.qIndex += 1;
      step();
    }

    function renderQuestion() {
      if (state.revisiting) {
        state.current = state.revisitQueue[state.revisitIdx];
      } else if (planned && planned[state.qIndex]) {
        state.current = planned[state.qIndex];
      } else {
        state.current = newProblem();
      }
      state.answered = false;
      setProgress();

      body.innerHTML = "";

      const hintText = engine.hintFor ? engine.hintFor(state.current) : "";
      const raccoonSvg = (window.MR.Raccoon && window.MR.Raccoon.render)
        ? window.MR.Raccoon.render((C.getModule(moduleId) || {}).subject === "reading" ? "reading" : "think", { size: 104 })
        : "🦝";
      const hint = h("div", { class: "raccoon-hint" });

      // "Learn more" — links out to the relevant Teaching Corner op for the
      // current question. Hidden if we can't confidently pick a topic.
      const promptHtml = engine.renderPrompt ? engine.renderPrompt(state.current) : "";
      const teachOpId = resolveTeachOp(moduleId, engineKey, engineConfig, state.current, learnOp);
      let learnBtnHtml = "";
      if (teachOpId) {
        const teachOp = C.getOp ? C.getOp(teachOpId) : null;
        const title = teachOp ? `Learn more about ${teachOp.label || teachOp.title || "this"}` : "Learn more";
        learnBtnHtml = `<button type="button" class="raccoon-hint-learn" data-teach-op="${teachOpId}" title="${title}">
          <span class="learn-emoji">🎓</span>
          <span class="learn-label">Learn more</span>
        </button>`;
      }

      // The hint is closed at first: the child tries alone, and asks for help.
      hint.innerHTML = `
        <div class="raccoon-small">${raccoonSvg}</div>
        ${hintText ? `<button type="button" class="hint-open"><span aria-hidden="true">💡</span> Need a hint?</button>
        <div class="hint-text" tabindex="-1" hidden>${subNameHtml(hintText)}</div>` : ""}
        ${learnBtnHtml}`;
      hint.hidden = !hintText && !teachOpId;
      if (hintText) hint.querySelector(".hint-open").onclick = openHint;

      if (teachOpId) {
        const learnBtn = hint.querySelector(".raccoon-hint-learn");
        if (learnBtn) {
          learnBtn.addEventListener("click", () => {
            const y = window.scrollY;
            kept = { hash: location.hash, title: title || "the game", resume: () => {
              mountTo(shell);
              if (state.moveOn) { advance(); return; }
              // Back where the child left: same place, and the keyboard with it.
              window.scrollTo(0, y);
              const next = body.querySelector(".feedback-continue") || learnBtn;
              next.focus({ preventScroll: true });
              next.scrollIntoView({ block: "nearest" });
              window.MR.Audio.readScreen();
            } };
            R.go(R.teachHash(moduleId, teachOpId));
          });
        }
      }

      const card = h("div", { class: "problem-card", tabindex: "-1" });
      const vizHtml = engine.renderVisual ? engine.renderVisual(state.current) : "";
      card.innerHTML = `
        ${formatEquation(engine, state.current)}
        ${window.MR.Know.line(state.current, promptHtml)}
        ${typeof vizHtml === "string" ? vizHtml : (vizHtml && vizHtml.outerHTML) || ""}`;
      card.querySelector(".problem-equation").dataset.read = "";
      keepUnits(card.querySelector(".problem-equation"));
      card.appendChild(h("button", { class: "say-again", type: "button", onclick: () => window.MR.Audio.readScreen() }, "🔊 Say it again"));

      const opts = h("div", { class: "answer-options" });
      if (state.current.interactive) {
        // Interactive problems render their widget inside the card; we only
        // need one big "Check my answer" button here.
        opts.classList.add("answer-options-check");
        const btn = h("button", { class: "answer-btn answer-btn-check" });
        btn.innerHTML = "✓ Check my answer";
        btn.__opt = state.current.options && state.current.options[0];
        btn.onclick = () => handleAnswer(btn, btn.__opt);
        opts.appendChild(btn);
      } else {
        (state.current.options || []).forEach((opt) => {
          const btn = h("button", { class: "answer-btn" });
          btn.innerHTML = engine.formatOption ? engine.formatOption(opt, state.current) : String(opt);
          btn.__opt = opt;
          btn.onclick = () => handleAnswer(btn, opt);
          opts.appendChild(btn);
        });
        // Long answers, or three of them, read as a list; the rest as a 2 × 2 grid.
        const btns = Array.from(opts.children);
        opts.classList.toggle("is-list", btns.length === 3 || btns.some((b) => b.textContent.trim().length > 14));
      }
      // Picture left, answers right (as in the lessons), unless the picture is
      // itself the thing to work on and needs the full width.
      body.classList.toggle("is-choice", !state.current.interactive);
      body.classList.remove("is-shown");

      const feedback = h("div", { class: "feedback-banner idle", role: "status" },
        state.current.interactive ? "Tap “Check my answer” when you are done." : "Pick an answer.");
      feedback.id = "run-feedback";

      body.appendChild(hint);
      body.appendChild(card);
      body.appendChild(opts);
      body.appendChild(feedback);

      // The child pressed something that is gone now. Bring the new question
      // into view and move the keyboard there.
      if (shell.isConnected && document.activeElement === document.body) card.focus({ preventScroll: true });
      toQuestion();
      window.MR.Audio.readScreen();

      // Post-mount wiring hook — interactive engines attach drag handlers etc.
      if (engine.wireInteractive && state.current.interactive) {
        try { engine.wireInteractive(state.current, body); } catch (e) { console.warn("wireInteractive failed", e); }
      }
    }

    function openHint() {
      const text = body.querySelector(".hint-text");
      body.querySelector(".hint-open").remove();
      text.hidden = false;
      text.focus({ preventScroll: true });
      window.MR.Audio.speak(text);
    }
    // After a wrong answer the hint says why, right where the child is looking.
    // If it is open and in view already, it is not said twice.
    function whyHtml() {
      const text = body.querySelector(".hint-text"), btn = body.querySelector(".hint-open");
      const seen = !btn && text && text.getBoundingClientRect().top >= 0 && window.matchMedia("(min-width: 1024px)").matches;
      if (btn) btn.remove();
      // On a board: what went wrong first in the child's own work, if the engine can tell.
      const own = state.current.interactive && engine.mistake ? engine.mistake(state.current, body) : "";
      // A question that brings its own explanation shows that. The hint is only a first step.
      const why = own || (state.current.why ? subNameHtml(state.current.why) : "") || (text && !seen ? text.innerHTML : "");
      return why ? `<p class="feedback-why">${why}</p>` : "";
    }

    function handleAnswer(btn, chosen) {
      if (state.answered || state.paused || performance.now() < (state.tapFrom || 0)) return;

      const p = state.current;
      const feedback = body.querySelector("#run-feedback");
      // An unfinished board is not a wrong answer: say what is still missing.
      const todo = p.interactive && engine.unfinished ? engine.unfinished(p) : "";
      if (todo) {
        feedback.className = "feedback-banner idle is-todo";
        feedback.textContent = todo;
        window.MR.Audio.speak(todo);
        return;
      }
      state.answered = true;
      const isEq = engine.optionsEqual
        ? engine.optionsEqual(chosen, p.answer, p)
        : chosen === p.answer;

      body.querySelectorAll(".answer-btn").forEach((b) => { b.classList.add("disabled"); b.setAttribute("aria-disabled", "true"); });

      if (isEq) {
        btn.classList.add("correct");
        if (state.revisiting) {
          // Credit the do-over.
          state.correct += 1;
          state.score += 10;
          scoreNum.textContent = String(state.score);
        } else {
          state.correct += 1;
          state.streak += 1;
          state.score += 10;
          scoreNum.textContent = String(state.score);
        }
        if (feedback) {
          feedback.className = "feedback-banner happy";
          feedback.innerHTML = subNameHtml(state.revisiting ? "Yes! You fixed it. 💜" : pickPraise());
          window.MR.Audio.speak(feedback);
        }
      } else {
        btn.classList.add("wrong");
        state.streak = 0;
        if (!state.revisiting) {
          state.misses.push(p);
        }
        if (!p.interactive) {
          body.querySelectorAll(".answer-btn").forEach((b) => {
            const opt = b.__opt;
            const match = opt != null && (engine.optionsEqual
              ? engine.optionsEqual(opt, p.answer, p)
              : opt === p.answer);
            if (match) b.classList.add("correct");
          });
        }
        if (feedback) {
          feedback.className = "feedback-banner oops";
          // Use innerHTML — the answer can include markup (fractions, place-
          // value spans, equations) that would otherwise show up as raw
          // <span class="..."> text. The template itself is trusted; only
          // the player name needs escaping (handled by subNameHtml).
          const messageHtml = p.interactive
            ? "Not quite. Now the board shows the right answer."
            // A whole phrase as the answer needs the colon: "The answer is: She woke up early."
            : `Not quite. The answer is${typeof p.answer === "string" && /\s\S+\s/.test(p.answer) ? ":" : ""} ${answerSentence(engine, p)}`;
          feedback.innerHTML = `
            <div class="feedback-message">${subNameHtml(messageHtml)}${whyHtml()}</div>
            <button type="button" class="feedback-continue">Got it →</button>
          `;
          // Wait for explicit acknowledgement — kids with reading or
          // processing differences need time to read and absorb the
          // feedback before the next problem appears.
          const continueBtn = feedback.querySelector(".feedback-continue");
          if (continueBtn) {
            continueBtn.addEventListener("click", () => {
              advance();
              // The next answers can stand right under this finger: a second tap is not an answer.
              state.tapFrom = performance.now() + 450;
            });
            // Move keyboard focus onto the Continue button so it can be
            // dismissed with Enter/Space, and so screen readers announce
            // the feedback when it appears.
            // On a phone it can lie below the edge: bring it into view, no further.
            requestAnimationFrame(() => {
              continueBtn.focus({ preventScroll: true });
              feedback.scrollIntoView({ block: "nearest" });
            });
          }
          window.MR.Audio.speak(feedback.querySelector(".feedback-message"));
        }
        if (p.interactive && engine.revealAnswer) {
          try { engine.revealAnswer(p, body); } catch (e) { /* ignore */ }
          body.classList.add("is-shown");
        }
      }

      S.recordAnswer(id, isEq, state.streak);

      // Trophy + critter-drip hooks.
      const Rewards = window.MR.Rewards;
      if (Rewards) {
        Rewards.checkAchievements({
          event: "answer",
          gameId: id,
          moduleId,
          correct: isEq,
          streak: state.streak,
        });
        if (isEq) Rewards.maybeDripAfterAnswer(moduleId);
      }

      // Correct → auto-advance after a short pause for the praise to land.
      // Wrong  → wait for the kid to click "Got it →".
      // Only if this round is still on the screen: the child may have left it.
      if (isEq) {
        state.moveOn = true;
        // The next question would cut the voice off, so wait up to 3 seconds more for it.
        const next = (waits) => {
          if (!state.moveOn || state.paused || !shell.isConnected) return;
          if (waits > 0 && window.MR.Audio.isReading()) setTimeout(next, 200, waits - 1);
          else advance();
        };
        setTimeout(next, 1200, 15);
      }
    }

    function step() {
      if (state.revisiting) {
        if (state.revisitIdx >= state.revisitQueue.length) return finishRevisit();
        renderQuestion();
        return;
      }
      if (state.qIndex >= total) return finish();
      renderQuestion();
    }

    function startRevisit(queue) {
      state.revisiting = true;
      state.revisitQueue = queue;
      state.revisitIdx = 0;
      state.answered = false;
      state.misses = queue.slice();
      total = queue.length;
      titleEl.textContent = "";
      titleEl.append(titleArt("🔁", moduleId), `Try again: ${title || "Practice"}`);
      // Result card replaced the shell on screen; remount before rendering.
      mountTo(shell);
      step();
    }

    function finishRevisit() {
      // Re-show the overall result using the updated correct count.
      const origTotal = roundTotal;
      const pct = state.correct / origTotal;
      const passed = pct >= S.UNLOCK_THRESHOLD;
      S.recordRoundResult(id, state.correct, origTotal);
      if (passed && onPass) onPass({ correct: state.correct, total: origTotal });

      const Rewards = window.MR.Rewards;
      if (Rewards) {
        Rewards.checkAchievements({
          event: "round_complete",
          gameId: id,
          moduleId,
          kind: kind || null,
          passed,
          roundPct: pct,
          roundPerfect: state.correct === origTotal && origTotal > 0,
          revisited: true,
        });
      }

      // Daily Challenge — bump streak if revisit brought the round to a pass.
      if (window.MR.DailyChallenge) {
        window.MR.DailyChallenge.markCompleted(id, passed);
      }

      if (onFinish) onFinish({ correct: state.correct, total: origTotal, passed, revisited: true });
    }

    function finish() {
      setProgress();
      S.recordRun(id);
      S.recordRoundResult(id, state.correct, total);
      const pct = state.correct / total;
      const passed = pct >= S.UNLOCK_THRESHOLD;
      if (passed && onPass) onPass({ correct: state.correct, total });
      else if (!passed && onFail) onFail({ correct: state.correct, total });

      // Trophy check for round-complete events.
      const Rewards = window.MR.Rewards;
      if (Rewards) {
        Rewards.checkAchievements({
          event: "round_complete",
          gameId: id,
          moduleId,
          kind: kind || null,
          passed,
          roundPct: pct,
          roundPerfect: state.correct === total && total > 0,
        });
      }

      // Daily Challenge — if this was today's pick and the round passed,
      // bump the challenge streak.
      if (window.MR.DailyChallenge) {
        window.MR.DailyChallenge.markCompleted(id, passed);
      }

      // Offer revisit only when: config enables it, at least one miss exists,
      // and we're not already in revisit mode.
      const canRevisit = !!(engineConfig && engineConfig.revisit) && state.misses.length > 0;
      if (onFinish) onFinish({
        correct: state.correct,
        total,
        passed,
        canRevisit,
        missCount: state.misses.length,
        startRevisit: canRevisit ? () => startRevisit(state.misses.slice()) : null,
      });
    }

    mountTo(shell);
    step();
  }

  function resultRaccoon(passed) {
    const el = h("div", { class: "result-raccoon" });
    window.MR.Raccoon.mount(el, passed ? "cheer" : "happy", { size: 200 });
    return el;
  }

  function runChapter({ moduleId, id }) {
    const ch = C.getChapter(id);
    if (!ch) { R.redirect(R.moduleHash(moduleId)); return; }
    if (resumeKept()) return "resumed";

    let phase = "intro";

    function startRound() {
      runRound({
        id,
        moduleId,
        kind: "chapter",
        title: ch.title,
        emoji: ch.emoji,
        engineKey: ch.engine,
        engineConfig: ch.engineConfig || {},
        learnOp: ch.learnOp || null,
        total: (ch.engineConfig && ch.engineConfig.problemsPerRound) || 6,
        onPass: () => {
          const firstPass = S.markChapterComplete(id);
          const Rewards = window.MR.Rewards;
          // Chapter-declared rewards (critter + journal entry).
          if (ch.rewards && ch.rewards.critterOnPass) {
            const critter = C.getCritter(ch.rewards.critterOnPass);
            if (Rewards) Rewards.earnCritter(critter);
            else S.earnCritter(ch.rewards.critterOnPass);
          }
          if (ch.rewards && ch.rewards.journalEntry) {
            const entry = C.getJournalEntry(ch.rewards.journalEntry);
            if (Rewards) Rewards.unlockJournal(entry);
            else S.unlockJournalEntry(ch.rewards.journalEntry);
          }
          // Module finale: if every chapter in this module is now done, unlock
          // the module's "finale" journal entry (if one is declared).
          (function checkModuleFinale() {
            const mod = C.getModule(moduleId);
            if (!mod || !Array.isArray(mod.chapters)) return;
            const doneSet = new Set(S.getChapters());
            const allDone = mod.chapters.every((cid) => doneSet.has(cid));
            if (!allDone) return;
            const finale = C.allJournalEntries().find(
              (e) => e.moduleId === moduleId && e.finale === true
            );
            if (!finale) return;
            if (Rewards) Rewards.unlockJournal(finale);
            else S.unlockJournalEntry(finale.id);
          })();
          // Friend + module mascot (only on first pass; safe to re-call — dup-guarded).
          if (Rewards) Rewards.onChapterPassed(id);
        },
        onFinish: ({ correct, total, passed }) => {
          showChapterResult({ ch, moduleId, correct, total, passed });
        },
      });
    }

    function showChapterResult({ ch, moduleId, correct, total, passed }) {
      const buttons = [];
      if (passed) {
        buttons.push(h("button", {
          class: "btn btn-primary",
          onclick: () => {
            StoryReader.render({
              chapter: ch,
              lines: ch.narrative.outro || [],
              mount: mountTo,
              isOutro: true,
              onDone: () => R.go(R.moduleHash(moduleId)),
            });
          },
        }, T("runner.continue")));
      } else {
        buttons.push(h("button", {
          class: "btn btn-primary",
          onclick: () => startRound(),
        }, "Try again"));
      }
      buttons.push(h("button", {
        class: "btn btn-ghost",
        onclick: () => R.go(R.moduleHash(moduleId)),
      }, T("runner.home")));

      mountResult(h("div", { class: "screen" }, [
        h("div", { class: "card result-card" }, [
          resultRaccoon(passed),
          h("h2", {}, passed ? T("runner.pass") : T("runner.retry")),
          h("p", {}, T("runner.result", { correct, total })),
          h("div", { style: "display:flex;gap:10px;margin-top:12px;justify-content:center;flex-wrap:wrap" }, buttons),
        ]),
      ]));
    }

    if (phase === "intro") {
      StoryReader.render({
        chapter: ch,
        lines: ch.narrative.intro || [],
        mount: mountTo,
        onDone: () => { phase = "round"; startRound(); },
      });
    }
  }

  function runArcade({ moduleId, id }) {
    const g = C.getGame(id);
    // A game a grown-up has switched off does not open by its address either.
    if (!g || !S.isGameEnabled(id)) { R.redirect(R.moduleHash(moduleId)); return; }
    if (resumeKept()) return "resumed";

    function start() {
      runRound({
        id,
        moduleId,
        kind: "arcade",
        title: g.title,
        emoji: g.emoji,
        engineKey: g.engine,
        engineConfig: g.engineConfig || {},
        learnOp: g.learnOp || null,
        total: (g.engineConfig && g.engineConfig.problemsPerRound) || 8,
        onFinish: (res) => showResult(res),
      });
    }

    function showResult({ correct, total, passed, canRevisit, missCount, startRevisit, revisited }) {
      const buttons = [];
      if (canRevisit && !revisited) {
        buttons.push(h("button", {
          class: "btn btn-primary",
          onclick: () => startRevisit(),
        }, `🔁 Try ${missCount === 1 ? "the one" : `the ${missCount}`} you missed`));
      }
      buttons.push(h("button", {
        class: canRevisit && !revisited ? "btn btn-ghost" : "btn btn-primary",
        onclick: () => start(),
      }, "Play again"));
      buttons.push(h("button", {
        class: "btn btn-ghost",
        onclick: () => R.go(R.moduleHash(moduleId)),
      }, T("runner.home")));

      mountResult(h("div", { class: "screen" }, [
        h("div", { class: "card result-card" }, [
          resultRaccoon(passed),
          h("h2", {}, passed ? T("runner.passRound") : T("runner.retry")),
          h("p", {}, T("runner.result", { correct, total })),
          revisited
            ? h("p", { class: "hint-text" }, "You went back to the ones you missed. Well done!")
            : (canRevisit ? h("p", { class: "hint-text" }, missCount === 1 ? "Do you want to try the one you missed again?" : "Do you want to try the ones you missed again?") : null),
          h("div", { style: "display:flex;gap:10px;margin-top:12px;justify-content:center;flex-wrap:wrap" }, buttons),
        ]),
      ]));
    }

    start();
  }

  window.MR = window.MR || {};
  window.MR.Runner = { runChapter, runArcade, answerSentence, keptRound };
})();
