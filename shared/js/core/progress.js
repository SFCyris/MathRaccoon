/*!
 * progress.js — cross-module unlock/completion logic on top of storage.
 */
(function () {
  const S = window.MR.Storage;
  const C = window.MR.Content;

  function chapterUnlocked(id) {
    const ch = C.getChapter(id); if (!ch) return false;
    if (S.isChapterForceUnlocked(id)) return true;
    if (!ch.requires) return true;
    return S.isChapterComplete(ch.requires) || S.hasPassed(ch.requires);
  }

  function gameUnlocked(id) {
    const g = C.getGame(id); if (!g) return false;
    if (!S.isGameEnabled(id)) return false;
    if (S.isForceUnlocked(id)) return true;
    const gate = gameGate(g);
    return !gate || S.hasPassed(gate.id);
  }

  // The game that has to be passed first. One a grown-up has switched off cannot
  // be passed, so the one before it counts.
  function gameGate(g) {
    let gate = C.getGame(g.requiresPass);
    while (gate && !S.isGameEnabled(gate.id) && !S.hasPassed(gate.id)) gate = C.getGame(gate.requiresPass);
    return gate || null;
  }

  function moduleProgress(modId) {
    const chapters = C.chaptersForModule(modId);
    const completed = chapters.filter((c) => S.isChapterComplete(c.id)).length;
    return {
      completed, total: chapters.length,
      pct: chapters.length ? completed / chapters.length : 0,
    };
  }

  window.MR = window.MR || {};
  window.MR.Progress = { chapterUnlocked, gameUnlocked, gameGate, moduleProgress };
})();
