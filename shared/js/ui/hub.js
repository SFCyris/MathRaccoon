/*!
 * ui/hub.js — renders the hub (one tile per book) and the book pages.
 */
(function () {
  const { h } = window.MR.Viz;
  const C = window.MR.Content;
  const S = window.MR.Storage;
  const P = window.MR.Progress;
  const R = window.MR.Router;
  const T = (k, v) => window.MR.Strings.t(k, v);

  // Escape user-controlled strings before injecting into innerHTML.
  // The only field that ever flows in from the kid (or parent) typing is
  // playerName, but defense in depth here keeps anything else accidentally
  // routed through innerHTML from becoming an XSS surface.
  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  const Art = window.MR.Art;
  // book id → the tab that was open there. An activity counts as well: after a
  // game, "Back" leads to the games, also when it was opened from the hub.
  const lastTab = {};
  const TAB_OF = { teach: "learn", chapter: "adventure", arcade: "arcade" };
  function noteTab() {
    const at = R.parse();
    if (TAB_OF[at.view]) lastTab[at.moduleId] = TAB_OF[at.view];
  }
  window.addEventListener("hashchange", noteTab);
  noteTab();
  // <tag class="cls">html</tag> as a node — for trusted sprite markup.
  function box(tag, cls, html) {
    const el = h(tag, { class: cls });
    el.innerHTML = html;
    return el;
  }

  function mount(node) {
    const screen = document.getElementById("screen");
    screen.innerHTML = "";
    screen.appendChild(node);
  }

  function timeGreeting() {
    const hr = new Date().getHours();
    if (hr < 12) return { emoji: "🌤", phrase: "Good morning" };
    if (hr < 18) return { emoji: "☀️", phrase: "Good afternoon" };
    return { emoji: "🌙", phrase: "Good evening" };
  }

  // ---- Hub ----
  function renderHub() {
    const name = S.getSettings().playerName || "friend";
    const modules = C.allModules();

    const greet = timeGreeting();
    const raccoonSvg = (window.MR.Raccoon && window.MR.Raccoon.render)
      ? window.MR.Raccoon.render("wave", { size: 190 })
      : "🦝";
    const greetCard = h("div", { class: "hub-greet card" });
    greetCard.innerHTML = `
      <div class="greet-raccoon">${raccoonSvg}</div>
      <div class="greet-bubble">
        <h1 class="greet-title"><span aria-hidden="true">${Art.glyph(greet.emoji)}</span> ${greet.phrase}, <span class="greet-name">${escapeHtml(name)}</span>!</h1>
        I'm Math Raccoon. Pick a book and let's have fun learning together! 💜
      </div>`;

    // Both daily cards share one row, so the books stay in view.
    const daily = h("div", { class: "hub-daily" });
    const children = [greetCard, daily];

    if (!S.hasSeenDailyToday() && !S.getSettings().calmMode) {
      const streak = S.dailyStreak();
      const banner = h("div", { class: "daily-banner" });
      banner.innerHTML = `
        <div class="db-left">
          <span class="db-icon">${Art.img("raccoon-head")}</span>
          <div>
            <div class="db-title">Daily Raccoon Visit</div>
            <div class="db-sub">${streak >= 1
              ? `You're on a 🔥 ${streak}-day streak — one quick question to keep it going!`
              : `Math Raccoon has one quick question for you today.`}</div>
          </div>
        </div>
        <button class="btn btn-primary db-start" type="button">Start →</button>`;
      banner.querySelector(".db-start").onclick = () => {
        if (window.MR.DailyVisit && window.MR.DailyVisit.show) {
          window.MR.DailyVisit.show(() => renderHub());
        }
      };
      daily.appendChild(banner);
    }

    // ---- Daily Challenge card ----
    const DC = window.MR.DailyChallenge;
    if (DC) {
      const game = DC.todaysGame();
      if (game) {
        const cStreak = DC.streak();
        const done    = DC.isTodayDone();
        const mod     = C.getModule(game.moduleId);
        const modTitle = mod ? mod.title : "Practice";
        const accent = game.accent || (mod && mod.accent) || "#ff7a93";
        const card = h("div", {
          class: "daily-challenge-card card" + (done ? " is-done" : ""),
          style: `--dc-accent:${accent};`,
        });
        const actionLabel = done ? "✓ Done today" : "Start →";
        const actionCls   = done ? "btn btn-ghost dc-go" : "btn btn-primary dc-go";
        const streakLine  = cStreak >= 1
          ? `🔥 ${cStreak}-day streak${done ? " — see you tomorrow!" : " — keep it going!"}`
          : (done ? "First day on the board!" : "Start your streak today.");
        card.innerHTML = `
          <div class="dc-head">
            <span class="dc-icon">${Art.glyph("🎯")}</span>
            <div class="dc-title">Daily Challenge</div>
            <span class="dc-streak" title="Consecutive days">🔥 ${cStreak}</span>
          </div>
          <div class="dc-body">
            <span class="dc-emoji">${Art.glyph(game.emoji || "🎮")}</span>
            <div>
              <div class="dc-game">${game.title}</div>
              <div class="dc-sub">${modTitle} · ${game.description || "Quick 5-question round"}</div>
              <div class="dc-streak-line">${streakLine}</div>
            </div>
            <button type="button" class="${actionCls}">${actionLabel}</button>
          </div>`;
        const btn = card.querySelector(".dc-go");
        btn.onclick = () => {
          if (done) return;
          R.go(R.arcadeHash(game.moduleId, game.id));
        };
        daily.appendChild(card);
      }
    }

    function makeTile(m) {
      const prog = P.moduleProgress(m.id);
      const pct = Math.round(prog.pct * 100);
      const isStub = m.status === "stub";
      return h("button", {
        class: "tile",
        style: `--tile-accent: ${m.accent}; --progress-color: ${m.accent};`,
        onclick: () => R.go(R.moduleHash(m.id)),
      }, [
        box("div", "tile-emoji", Art.moduleIcon(m)),
        h("div", { class: "tile-title" }, m.title),
        h("div", { class: "tile-sub" }, m.subtitle || m.grade),
        isStub
          ? h("div", { class: "tile-sub", style: "margin-top:10px;font-style:italic" }, T("hub.tile.stub"))
          : h("div", { class: "tile-bar" }, [
              h("div", { class: "progress" }, [
                h("span", { style: `width:${pct}%` }),
              ]),
              h("div", { class: "tile-sub", style: "margin-top:6px" },
                T("hub.tile.progress", { done: prog.completed, total: prog.total })),
            ]),
      ]);
    }

    const SECTION_META = {
      math:    { title: "Math Raccoon",    art: "raccoon-happy",   sub: "Numbers, shapes & measurement" },
      reading: { title: "Reading Raccoon", art: "raccoon-reading", sub: "Words, stories & meaning" },
      california: { title: "California Trail", art: "raccoon-ranger", sub: "Grade 4 math & reading" },
    };
    const ORDER = ["math", "reading", "california"];

    const bySection = {};
    modules.forEach((m) => {
      const key = m.section || "math";
      (bySection[key] = bySection[key] || []).push(m);
    });

    ORDER.forEach((key) => {
      const list = bySection[key];
      if (!list || !list.length) return;
      const meta = SECTION_META[key];
      const heading = h("div", { class: "hub-section-heading" }, [
        box("span", "hub-section-emoji", Art.img(meta.art)),
        h("div", { class: "hub-section-text" }, [
          h("h2", { class: "hub-section-title" }, meta.title),
          h("p",  { class: "hub-section-sub" },  meta.sub),
        ]),
      ]);
      const grid = h("div", { class: "hub-grid" }, list.map(makeTile));
      children.push(heading);
      children.push(grid);
    });
    // Any leftover sections not in ORDER
    Object.keys(bySection).forEach((key) => {
      if (ORDER.includes(key)) return;
      const list = bySection[key];
      const grid = h("div", { class: "hub-grid" }, list.map(makeTile));
      children.push(grid);
    });
    const wrap = h("div", { class: "screen" }, children);
    mount(wrap);
  }

  // ---- Module home ----
  function cleanChapterTitle(t) {
    if (!t) return "";
    return String(t).replace(/^Ch\.\s*\d+\s*[—\-:]\s*/i, "").trim();
  }

  function interp(text) {
    const name = S.getSettings().playerName || "friend";
    return String(text || "").replace(/\{(\w+)\}/g, (m, k) =>
      k === "NAME" || k === "name" ? name : m
    );
  }

  function firstDialogue(lines) {
    if (!lines || !lines.length) return "";
    const dialog = lines.find((l) => l.speaker && l.speaker !== "narrator");
    const pick = dialog || lines[0];
    return interp(pick.text || "");
  }

  function renderStoryNode({ moduleId, item, kind, fallbackAccent }) {
    const unlocked = kind === "arcade"
      ? P.gameUnlocked(item.id)
      : P.chapterUnlocked(item.id);
    const done = kind === "arcade"
      ? S.hasPassed(item.id)
      : S.isChapterComplete(item.id);
    const prog = S.getProgress(item.id);
    const acc  = prog.bestRoundPct ? Math.round(prog.bestRoundPct * 100) : 0;
    const accent = item.accent || fallbackAccent;

    // What opens a closed chapter or game: the one before it, by name.
    const before = unlocked ? null : kind === "arcade" ? window.MR.Progress.gameGate(item) : C.getChapter(item.requires);
    const badge = done ? "✨ Done" : unlocked ? "Play!" : before ? `🔒 First: ${interp(cleanChapterTitle(before.title))}` : "🔒 Locked";
    const statusCls = done ? "done" : (unlocked ? "open" : "locked");
    const chipLabel = kind === "arcade"
      ? "Arcade"
      : (item.order != null ? `Ch. ${item.order}` : "Chapter");
    const displayTitle = kind === "arcade" ? item.title : cleanChapterTitle(item.title);
    const desc = interp(item.description
      || (kind === "chapter" && item.narrative ? firstDialogue(item.narrative.intro) : ""));

    const hash = kind === "arcade"
      ? R.arcadeHash(moduleId, item.id)
      : R.chapterHash(moduleId, item.id);

    const children = [
      h("div", { class: "story-chip" }, chipLabel),
      box("span", "story-emoji", Art.glyph(item.emoji || (kind === "arcade" ? "🎮" : "📖"), "", moduleId)),
      h("div", { class: "story-title" }, displayTitle),
      desc ? h("div", { class: "story-desc" }, desc) : h("div", { class: "story-desc" }, ""),
      h("div", { class: "story-meta" }, [
        h("span", { class: "story-badge" }, badge),
        acc ? h("span", { class: "story-pct" }, `Best ${acc}%`) : null,
      ]),
    ];

    return h("button", {
      class: `story-node ${statusCls}`,
      style: `--card-accent:${accent};`,
      "aria-disabled": unlocked ? "false" : "true",
      onclick: () => { if (unlocked) R.go(hash); },
    }, children);
  }

  function renderModule({ moduleId }) {
    const m = C.getModule(moduleId);
    if (!m) { R.redirect(R.hubHash()); return; }

    const back = h("button", { class: "hero-back", onclick: () => R.go(R.hubHash()) }, [
      h("span", { class: "hero-back-arrow", "aria-hidden": "true" }, "←"),
      h("span", {}, "Back"),
    ]);

    const badge = h("div", { class: "hero-badge", "aria-hidden": "true" }, [
      h("span", { class: "hero-badge-glow" }),
      box("span", "hero-emoji", Art.moduleIcon(m)),
      h("span", { class: "hero-spark spark-1" }, "✦"),
      h("span", { class: "hero-spark spark-2" }, "✧"),
      h("span", { class: "hero-spark spark-3" }, "✦"),
    ]);

    const prog = P.moduleProgress(moduleId);
    const pct = Math.round(prog.pct * 100);
    const ring = prog.total > 0
      ? h("div", {
          class: "hero-ring",
          title: `${prog.completed} of ${prog.total} chapters complete`,
        }, [
          h("div", { class: "hero-ring-dial", style: `--ring-pct:${pct}` }, [
            h("span", { class: "hero-ring-num" }, `${prog.completed}/${prog.total}`),
          ]),
          h("div", { class: "hero-ring-label" }, pct >= 100 ? "Complete" : "Progress"),
        ])
      : h("div", { class: "hero-ring-placeholder", "aria-hidden": "true" });

    const header = h("div", {
      class: "module-hero",
      style: `--hero-accent:${m.accent};`,
    }, [
      h("div", { class: "hero-slot hero-left" }, [back]),
      h("div", { class: "hero-slot hero-center" }, [
        badge,
        h("h1", { class: "hero-title" }, m.title),
        m.subtitle ? h("p", { class: "hero-subtitle" }, m.subtitle) : null,
      ]),
      h("div", { class: "hero-slot hero-right" }, [ring]),
    ]);

    // ---- Build tab panes ----
    const isReading = m.subject === "reading";
    // Games a parent has switched off are not shown at all.
    const games = C.gamesForModule(moduleId).filter((g) => S.isGameEnabled(g.id));
    const chapters = C.chaptersForModule(moduleId);
    const ops = C.opsForModule(moduleId);

    function renderArcadePane() {
      if (!games.length && C.gamesForModule(moduleId).length) {
        return h("div", { class: "learn-empty" }, [
          h("div", { class: "learn-emoji" }, "🎮"),
          h("h2", { class: "learn-title" }, "The games are switched off"),
          h("p", { class: "learn-sub" }, "A grown-up can switch them on again. The stories and lessons are open."),
        ]);
      }
      if (!games.length) {
        return h("div", { class: "learn-empty" }, [
          h("div", { class: "learn-emoji" }, "🎮"),
          h("h2", { class: "learn-title" }, "Arcade coming soon"),
          h("p", { class: "learn-sub" }, "Quick warm-up rounds will land here."),
        ]);
      }
      const nodes = games.map((g) =>
        renderStoryNode({ moduleId, item: g, kind: "arcade", fallbackAccent: m.accent })
      );
      return h("div", { class: "pane-section" }, [
        h("p", { class: "pane-hint" },
          "Quick rounds. Pick a game."),
        h("section", { class: "story-map" }, nodes),
      ]);
    }

    function renderAdventurePane() {
      if (!chapters.length) {
        return h("div", { class: "learn-empty" }, [
          h("div", { class: "learn-emoji" }, "📖"),
          h("h2", { class: "learn-title" }, "Adventure coming soon"),
          h("p", { class: "learn-sub" }, "Story chapters will be added as the book grows."),
        ]);
      }
      const nodes = chapters.map((c) =>
        renderStoryNode({ moduleId, item: c, kind: "chapter", fallbackAccent: m.accent })
      );
      return h("div", { class: "pane-section" }, [
        h("h2", { class: "pane-story" }, `${m.story || m.title}: ${chapters.length} chapters`),
        h("p", { class: "pane-hint" },
          "Step into the story. Get 3 out of every 4 right to open the next chapter."),
        h("section", { class: "story-map" }, nodes),
      ]);
    }

    function renderLearnPane() {
      if (!ops.length) {
        return h("div", { class: "learn-empty" }, [
          h("div", { class: "learn-emoji" }, "📚"),
          h("h2", { class: "learn-title" }, T("module.learn.title")),
          h("p", { class: "learn-sub" }, T("module.learn.soon")),
        ]);
      }

      const completed = S.getLessonsTried();

      const cards = ops.map((op) => {
        const accent = op.accent || m.accent;
        const total = op.strategies.length;
        const done = op.strategies.filter((s) =>
          completed.includes(`${op.id}::${s.id}`)
        ).length;
        const status = done === 0
          ? "Not started"
          : done === total
            ? "✨ All done"
            : `${done}/${total} tried`;
        const ways = `${total} way${total === 1 ? "" : "s"}`;
        return h("button", {
          class: "teach-op-card",
          style: `--card-accent:${accent};`,
          onclick: () => R.go(R.teachHash(moduleId, op.id)),
        }, [
          box("span", "teach-op-emoji", Art.glyph(op.emoji || "🎓")),
          h("h3", { class: "teach-op-title" }, op.label),
          h("p", { class: "teach-op-tagline" }, op.tagline || ""),
          h("div", { class: "teach-op-meta" }, [
            h("span", { class: "teach-op-count" }, ways),
            h("span", { class: "teach-op-progress" }, status),
          ]),
        ]);
      });

      return h("div", { class: "pane-section teach-home-pane" }, [
        h("p", { class: "pane-hint" },
          `No scores, no timer. ${isReading ? "Reading Raccoon shows you how words and stories work." : "Math Raccoon shows you different ways to think about math."} Pick a topic to explore.`),
        h("div", { class: "teach-op-grid" }, cards),
        h("p", { class: "teach-footnote" },
          "💜 Every path is the right path. Try any way — the one that clicks is the right one for you."),
      ]);
    }

    const tabDefs = [
      { key: "learn",     emoji: "📚", label: T("module.tab.learn"),  render: renderLearnPane     },
      { key: "adventure", emoji: "📖", label: T("module.tab.story"),  render: renderAdventurePane },
      { key: "arcade",    emoji: "🎮", label: T("module.tab.arcade"), render: renderArcadePane    },
    ];

    // The tab the child was on last time. At first: the first one that has something in it.
    let activeKey = lastTab[moduleId] || (ops.length ? "learn" : (chapters.length ? "adventure" : "arcade"));

    const paneMount = h("div", { class: "module-pane", role: "tabpanel" });

    function tabBtn(def) {
      return h("button", {
        class: "module-tab" + (def.key === activeKey ? " active" : ""),
        role: "tab",
        "aria-selected": String(def.key === activeKey),
        onclick: () => {
          if (activeKey === def.key) return;
          activeKey = lastTab[moduleId] = def.key;
          paneMount.innerHTML = "";
          paneMount.appendChild(def.render());
          Array.from(tabsRow.children).forEach((b, i) => {
            b.classList.toggle("active", tabDefs[i].key === activeKey);
            b.setAttribute("aria-selected", String(tabDefs[i].key === activeKey));
          });
        },
      }, [
        box("span", "tab-emoji", Art.glyph(def.emoji)),
        h("span", {}, def.label),
      ]);
    }

    const tabsRow = h("div", { class: "module-tabs", role: "tablist" },
      tabDefs.map(tabBtn));
    const tabsWrap = h("div", {
      class: "module-tabs-wrap",
      style: `--hero-accent:${m.accent};`,
    }, [tabsRow]);

    paneMount.appendChild(tabDefs.find((d) => d.key === activeKey).render());

    if (m.status === "stub" && !games.length && !chapters.length && !ops.length) {
      mount(h("div", { class: "screen" }, [
        header,
        h("div", { class: "card" }, [h("p", {}, T("hub.tile.stub"))]),
      ]));
      return;
    }

    // The other books, so that a story in another book is not taken for lost.
    const others = C.allModules().filter((o) => o.id !== moduleId);
    const more = h("nav", { class: "more-books", "aria-label": "More books" }, [
      h("h2", { class: "more-books-title" }, "More books"),
      h("div", { class: "more-books-row" }, others.map((o) => h("button", {
        class: "more-book",
        style: `--card-accent:${o.accent};`,
        // From chapters to chapters, from games to games.
        onclick: () => { lastTab[o.id] = activeKey; R.go(R.moduleHash(o.id)); },
      }, [
        box("span", "more-book-icon", Art.moduleIcon(o)),
        h("span", { class: "more-book-text" }, [
          h("b", {}, o.title),
          h("span", {}, `${C.isTrail(o.id) && !C.isTrail(moduleId) ? "Grade 4 · " : ""}${C.chaptersForModule(o.id).length} chapters`),
        ]),
      ]))),
    ]);

    mount(h("div", { class: "screen" }, [header, tabsWrap, paneMount, more]));
  }

  window.MR = window.MR || {};
  window.MR.Hub = { renderHub, renderModule, mount };
})();
