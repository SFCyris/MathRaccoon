/*!
 * ui/dailyVisit.js — the "Daily Raccoon Visit": a small window with a streak chip
 * and ONE quick question from a random engine. It opens only when the child
 * presses Start on the home page, never by itself.
 *
 * Usage:
 *   MR.DailyVisit.show(onClose)   // onClose runs if the child is still on the home page
 */
(function () {
  const S = window.MR.Storage;
  const Engines = window.MR.Engines;

  function playerName() {
    const s = (S && S.getSettings && S.getSettings()) || {};
    return (s.playerName || "friend").trim() || "friend";
  }

  // playerName is user-supplied; escape before going through innerHTML.
  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // Pick a friendly, easy one-shot problem. Falls through to arithmetic add
  // if a chosen engine throws, so the popup never crashes the hub.
  function pickProblem() {
    const choices = [
      () => Engines.arithmetic.generate({ op: "+", digits: 1 }, 0),
      () => Engines.arithmetic.generate({ op: "-", digits: 1 }, 0),
      () => Engines.arithmetic.generate({ op: "×", minFactor: 1, maxFactor: 5 }, 0),
      () => Engines.placeValue && Engines.placeValue.generate({ digits: 2, modes: ["read"] }, 0),
      () => Engines.fraction && Engines.fraction.generate({ modes: ["name"] }, 0),
    ].filter(Boolean);
    for (let i = 0; i < 4; i++) {
      const fn = choices[Math.floor(Math.random() * choices.length)];
      try {
        const p = fn();
        if (p && Array.isArray(p.options) && p.options.length) {
          return { engine: engineForProblem(p), problem: p };
        }
      } catch (e) { /* try again */ }
    }
    return {
      engine: Engines.arithmetic,
      problem: Engines.arithmetic.generate({ op: "+", digits: 1 }, 0),
    };
  }

  function engineForProblem(p) {
    if (p && p.op) return Engines.arithmetic;
    if (p && p.mode && (p.n != null || p.placeName)) return Engines.placeValue;
    if (p && p.f) return Engines.fraction;
    return Engines.arithmetic;
  }

  function formatEquation(engine, p) {
    if (engine === Engines.arithmetic && p.a != null && p.b != null) {
      return `
        <div class="problem-equation">
          <span class="num">${p.a}</span>
          <span class="op">${(engine.op || p.op || "+").replace("-", "−")}</span>
          <span class="num">${p.b}</span>
          <span class="eq">=</span>
          <span class="blank">?</span>
        </div>`;
    }
    if (engine.renderPrompt) {
      return `<div class="problem-equation">${engine.renderPrompt(p)}</div>`;
    }
    return `<div class="problem-equation"><span class="blank">?</span></div>`;
  }

  // Closing twice (Escape while the window already fades) must run onClose once.
  function dismiss(el, onClose) {
    if (el.classList.contains("leaving")) return;
    el.classList.add("leaving");
    window.MR.Audio.stopLine();
    setTimeout(() => {
      if (!el.open) return;   // another page took over meanwhile
      el.close();
      el.remove();
      if (typeof onClose !== "function") return;
      onClose();
      // The home page was built anew: its heading takes the keyboard focus.
      const title = document.querySelector("#screen h1, #screen h2");
      if (title && document.activeElement === document.body) { title.tabIndex = -1; title.focus({ preventScroll: true }); }
    }, 280);
  }

  function buildModal({ onClose }) {
    const streak = S.dailyStreak();
    const name = playerName();

    const raccoonSvg = (window.MR.Raccoon && window.MR.Raccoon.render)
      ? window.MR.Raccoon.render("cheer", { size: 180 })
      : "🦝";

    const safeName = escapeHtml(name);
    const greet = streak > 1
      ? `${streak}-day streak, ${safeName}! 🔥`
      : `Hi, ${safeName}! Nice to see you.`;

    // A real dialog: the page behind it can not be reached, Escape closes it,
    // and the focus goes back to where it was.
    const overlay = document.createElement("dialog");
    overlay.className = "daily-overlay";
    overlay.setAttribute("aria-labelledby", "daily-title");
    overlay.innerHTML = `
      <div class="daily-card">
        <button type="button" class="daily-close" aria-label="Close">×</button>
        <div class="daily-raccoon">${raccoonSvg}</div>
        <div class="daily-streak-chip">🔥 <strong>${streak || 1}</strong>${(streak || 1) === 1 ? " day" : " days"}</div>
        <h2 class="daily-title" id="daily-title">${greet}</h2>
        <p class="daily-sub">Want to try one quick question?</p>
        <div class="daily-actions">
          <button class="btn btn-primary" data-act="yes">Yes, one question!</button>
          <button class="btn btn-ghost"   data-act="later">Maybe later</button>
        </div>
        <div class="daily-slot" tabindex="-1"></div>
      </div>`;

    const closeBtn = overlay.querySelector(".daily-close");
    const yesBtn   = overlay.querySelector('[data-act="yes"]');
    const laterBtn = overlay.querySelector('[data-act="later"]');
    const slot     = overlay.querySelector(".daily-slot");
    const actions  = overlay.querySelector(".daily-actions");

    // Close (×) consumes today's visit — banner goes away until tomorrow.
    closeBtn.onclick = () => { S.markDailyVisit(); dismiss(overlay, onClose); };
    // Maybe later leaves the visit open — banner stays, no re-render needed.
    laterBtn.onclick = () => dismiss(overlay);
    let answered = false;   // then the visit is over, however the window is closed
    overlay.addEventListener("cancel", (e) => { e.preventDefault(); dismiss(overlay, answered ? onClose : null); });

    yesBtn.onclick = () => {
      const pick = pickProblem();
      const engine = pick.engine, p = pick.problem;
      actions.style.display = "none";

      const visual = engine.renderVisual ? engine.renderVisual(p) : "";
      const visualHtml = typeof visual === "string"
        ? visual
        : (visual && visual.outerHTML) || "";

      slot.innerHTML = `
        ${formatEquation(engine, p)}
        ${visualHtml}
        <div class="daily-options"></div>
        <div class="daily-feedback" role="status"></div>`;
      slot.focus({ preventScroll: true });
      window.MR.Audio.speak(slot.querySelector(".problem-equation"));

      const opts = slot.querySelector(".daily-options");
      const fb = slot.querySelector(".daily-feedback");

      (p.options || []).forEach((opt) => {
        const btn = document.createElement("button");
        btn.className = "answer-btn";
        btn.innerHTML = engine.formatOption ? engine.formatOption(opt, p) : String(opt);
        btn.__opt = opt;
        btn.onclick = () => {
          const chosen = btn.__opt;
          const isEq = engine.optionsEqual
            ? engine.optionsEqual(chosen, p.answer, p)
            : chosen === p.answer;
          opts.querySelectorAll(".answer-btn").forEach((b) => { b.classList.add("disabled"); b.disabled = true; });
          if (isEq) {
            btn.classList.add("correct");
            fb.className = "daily-feedback happy";
            fb.textContent = "Yes! 🎉 See you tomorrow!";
          } else {
            btn.classList.add("wrong");
            opts.querySelectorAll(".answer-btn").forEach((b) => {
              if (engine.optionsEqual ? engine.optionsEqual(b.__opt, p.answer, p) : b.__opt === p.answer) b.classList.add("correct");
            });
            fb.className = "daily-feedback oops";
            fb.innerHTML = `Not quite. The answer is ${window.MR.Runner.answerSentence(engine, p)} See you tomorrow! `;
          }
          window.MR.Audio.speak(fb);
          answered = true;
          S.markDailyVisit();
          S.recordDailyAnswer(isEq);
          // A right answer closes by itself. After a wrong one the child needs
          // time to look, so it waits for "Got it", as in the games.
          if (isEq) { setTimeout(() => dismiss(overlay, onClose), 1800); return; }
          const ok = document.createElement("button");
          ok.type = "button";
          ok.className = "feedback-continue";
          ok.textContent = "Got it →";
          ok.onclick = () => dismiss(overlay, onClose);
          fb.append(ok);
          ok.focus();
        };
        opts.appendChild(btn);
      });
    };

    return overlay;
  }

  function show(onClose) {
    const modal = buildModal({ onClose });
    document.body.appendChild(modal);
    modal.showModal();
    modal.querySelector('[data-act="yes"]').focus();
    // The browser's Back button leaves the home page: router.js closes this window.
    modal.addEventListener("close", () => modal.remove());
  }

  window.MR = window.MR || {};
  window.MR.DailyVisit = { show };
})();
