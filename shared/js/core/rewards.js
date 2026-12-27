/*!
 * rewards.js — central "award X" helpers with toast UI.
 *
 * Exposes:
 *   MR.Rewards.toast({emoji,art,title,name})   — art: sprite id, shown instead of the emoji
 *   MR.Rewards.earnAchievement(def)        — shows toast if newly earned
 *   MR.Rewards.earnFriend(friend)          — ditto
 *   MR.Rewards.earnCritter(critter)        — ditto
 *   MR.Rewards.unlockJournal(entry)        — ditto
 *   MR.Rewards.checkAchievements(ctx)      — runs Achievements.check + toasts each
 *   MR.Rewards.dripCritter(moduleId)       — picks next unearned critter if totalCorrect crossed a 5-boundary
 *   MR.Rewards.onChapterPassed(chapterId)  — awards friend, maybe module mascot
 */
(function () {
  const S = window.MR.Storage;
  const C = window.MR.Content;
  const A = window.MR.Achievements;

  const TOAST_MS   = 2600;
  const TOAST_GAP  = 500; // spacing between multiple queued toasts

  let toastQueue = [];
  let toastBusy = false;

  // On a phone a toast covers the hint of the question being worked on. There the
  // rewards wait until the round is over or left.
  // And nobody wants a party while the screen says "Not quite".
  const inTheWay = () => !!document.querySelector(".feedback-banner.oops") ||
    (window.matchMedia("(max-width: 700px)").matches && !!document.querySelector(".game-body .answer-btn"));

  function runToast() {
    if (toastBusy || !toastQueue.length || inTheWay()) return;
    toastBusy = true;
    const t = toastQueue.shift();
    const el = document.createElement("div");
    el.className = "reward-toast";
    el.setAttribute("role", "status");
    el.innerHTML = `
      <div class="reward-toast-emoji">${t.art ? window.MR.Art.img(t.art) : window.MR.Art.glyph(t.emoji || "🎉")}</div>
      <div>
        <div class="reward-toast-title">${t.title || "Unlocked!"}</div>
        <div class="reward-toast-name">${t.name || ""}</div>
      </div>`;
    document.body.appendChild(el);
    setTimeout(() => {
      el.classList.add("leaving");
      setTimeout(() => {
        el.remove();
        toastBusy = false;
        setTimeout(runToast, TOAST_GAP);
      }, 350);
    }, TOAST_MS);
  }

  window.addEventListener("hashchange", () => setTimeout(runToast, TOAST_GAP));
  document.addEventListener("click", () => setTimeout(runToast, TOAST_GAP));   // "Got it" was tapped

  function toast(opts) {
    toastQueue.push(opts || {});
    runToast();
  }

  function earnAchievement(def) {
    if (!def) return false;
    const newly = S.earnAchievement(def.id);
    if (newly) toast({ emoji: def.icon, title: "Trophy earned!", name: def.name });
    return newly;
  }
  function earnFriend(friend) {
    if (!friend) return false;
    const newly = S.earnFriend(friend.id);
    if (newly) toast({ art: window.MR.Art && window.MR.Art.forFriend(friend), emoji: friend.emoji, title: "New valley friend!", name: friend.name });
    return newly;
  }
  function earnCritter(critter) {
    if (!critter) return false;
    const newly = S.earnCritter(critter.id);
    if (newly) toast({ art: critter.art, emoji: "🐾", title: "Critter spotted!", name: critter.name });
    return newly;
  }
  function unlockJournal(entry) {
    if (!entry) return false;
    const newly = S.unlockJournalEntry(entry.id);
    if (newly) toast({ emoji: entry.emoji || "📝", title: "Journal page unlocked!", name: entry.title });
    return newly;
  }

  function checkAchievements(partial) {
    const earned = A.check(partial || {});
    for (const def of earned) {
      toast({ emoji: def.icon, title: "Trophy earned!", name: def.name });
    }
    return earned;
  }

  // Pick the next unearned critter and award it: first one of the same part of
  // the app (valley or California Trail), there first one of the book being
  // played, else in catalog order. Used by the 1-per-5-correct drip.
  function dripCritter(moduleId) {
    const here = C.isTrail(moduleId), rank = (c) => (C.isTrail(c.moduleHint) !== here ? 2 : here && c.moduleHint !== moduleId ? 1 : 0);
    const all = C.allCritters().sort((a, b) => rank(a) - rank(b));
    const owned = new Set(S.getCritters());
    for (const c of all) {
      if (!owned.has(c.id)) {
        if (S.earnCritter(c.id)) {
          toast({ art: c.art, emoji: "🐾", title: "Critter spotted!", name: c.name });
          return c;
        }
      }
    }
    return null;
  }

  // Call after each answer — awards a new critter every 5th correct total.
  function maybeDripAfterAnswer(moduleId) {
    const totals = S.getTotals();
    // Before/after deltas aren't tracked, but we can use modulo of totals.correct:
    if (totals.correct > 0 && totals.correct % 5 === 0) {
      // Only drip if we haven't awarded a critter for this exact count yet.
      // Guard: record last-drip-count in memory; if we see the same count twice, skip.
      if (maybeDripAfterAnswer._lastCount === totals.correct) return null;
      maybeDripAfterAnswer._lastCount = totals.correct;
      return dripCritter(moduleId);
    }
    return null;
  }

  // When a chapter is passed, award its friend + maybe the module mascot.
  function onChapterPassed(chapterId) {
    const ch = C.getChapter(chapterId);
    if (!ch) return;
    const friend = C.friendForChapter(chapterId);
    if (friend) earnFriend(friend);

    // Module mascot: awarded when every chapter in the module is complete.
    const modId = ch.moduleId;
    if (modId) {
      const mod = C.getModule(modId);
      if (mod) {
        const allDone = (mod.chapters || []).every((id) => S.isChapterComplete(id));
        if (allDone) {
          const mascot = C.friendForModuleCompletion(modId);
          if (mascot) earnFriend(mascot);
        }
      }
    }
  }

  window.MR = window.MR || {};
  window.MR.Rewards = {
    showWaiting: runToast,
    toast, earnAchievement, earnFriend, earnCritter, unlockJournal,
    checkAchievements, dripCritter, maybeDripAfterAnswer, onChapterPassed,
  };
})();
