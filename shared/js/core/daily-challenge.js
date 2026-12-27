/*!
 * daily-challenge.js — picks a curated curriculum challenge once per
 * calendar day and tracks a "challenge streak" separate from the hub-
 * visit streak already recorded in storage.js.
 *
 * The game of the day follows from today's date and the games that are open
 * for this child: no dice, so a reload does not change it. Two devices show
 * the same game only when the same games are open on both.
 *
 * Storage key: `mathRaccoon::v2:dailyChallenge`
 *   { lastDate: "YYYY-M-D",    // last time we refreshed
 *     streak:   3,              // consecutive days completed
 *     todayId:  "arc-round-up", // today's pick
 *     todayDone: false          // completed today yet?
 *   }
 *
 * The runner calls `MR.DailyChallenge.markCompleted(gameId, passed)`
 * when a round finishes. If the id matches today and the round passed,
 * we bump the streak and show a reward toast.
 */
(function () {
  // Resolve deps lazily — Content and Router might register after us
  // depending on <script> load order.
  function C()     { return window.MR && window.MR.Content; }
  function Router(){ return window.MR && window.MR.Router; }

  // Arcade games that make a good daily challenge. Ids that do not exist,
  // and games that are switched off or still locked, are skipped at pick time.
  const CHALLENGE_GAMES = [
    "arc-bubble-blocks",
    "arc-treasure-trail",
    "arc-multiply-mountain",
    "arc-share-shack",
    "arc-place-parade",
    "arc-pattern-parade",
    "arc-round-up",
    "arc-thousand-quest",
    "arc-ten-times",
    "arc-array-split",
    "arc-fraction-match",
    "arc-slice-shade",
    "arc-length-dash",
    "arc-tile-tally",
    "arc-bar-burst",
  ];

  // The California Trail is grade 4. A game of it can be the game of the day
  // only for a child who has already passed it.
  const GRADE_4 = () => (C() ? C().allModules() : []).filter((m) => m.section === "california")
    .flatMap((m) => m.arcadeGames).filter((id) => window.MR.Storage.hasPassed(id));

  const getState = () => window.MR.Storage.getChallenge();
  const saveState = (s) => window.MR.Storage.setChallenge(s);

  function dateKey(d) {
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }
  function todayKey() { return dateKey(new Date()); }
  function yesterdayKey() {
    const d = new Date(); d.setDate(d.getDate() - 1);
    return dateKey(d);
  }
  function todaySeed() {
    const d = new Date();
    return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  }

  const playable = (id) => !!id && !!C() && window.MR.Progress.gameUnlocked(id);

  function pickGameId() {
    const available = CHALLENGE_GAMES.concat(GRADE_4()).filter(playable);
    if (!available.length) return null;
    return available[todaySeed() % available.length];
  }

  // Refresh state for today — rotates the pick and clears todayDone if
  // a new calendar day has started. Resets the streak if yesterday was
  // skipped (gap ≥ 2 days since last completion).
  function refresh() {
    const s = getState();
    const k = todayKey();
    if (s.lastDate === k) {
      // Same day: keep today's game, unless a parent has just switched it off.
      if (!s.todayDone && !playable(s.todayId)) {
        const id = pickGameId();   // null when every game of the list is off
        if (id !== s.todayId) { s.todayId = id; saveState(s); }
      }
      return s;
    }
    // New day → pick fresh challenge.
    // Keep the streak only if yesterday's challenge was finished. Just opening
    // the page yesterday is not enough.
    const nextStreak = (s.lastDate === yesterdayKey() && s.todayDone) ? s.streak : 0;
    const next = {
      lastDate: k,
      streak: nextStreak,
      todayId: pickGameId(),
      todayDone: false,
    };
    saveState(next);
    return next;
  }

  function todaysGame() {
    const s = refresh();
    const content = C();
    return (s.todayId && content) ? (content.getGame(s.todayId) || null) : null;
  }

  function todayHash() {
    const g = todaysGame();
    const r = Router();
    return (g && r) ? r.arcadeHash(g.moduleId, g.id) : null;
  }

  function isTodayDone() {
    return refresh().todayDone === true;
  }

  function streak() {
    return refresh().streak;
  }

  // Called by the runner when a round finishes. Only counts as completion
  // when the played game matches today's pick AND the round passed.
  function markCompleted(gameId, passed) {
    if (!passed) return;
    const s = refresh();
    if (s.todayDone) return;
    if (!s.todayId || s.todayId !== gameId) return;
    s.todayDone = true;
    s.streak += 1;
    s.lastDate = todayKey();
    saveState(s);
    if (window.MR.Rewards && window.MR.Rewards.toast) {
      window.MR.Rewards.toast({
        emoji: "🎯",
        title: "Daily Challenge done!",
        name: `${s.streak}-day streak`,
      });
    }
    // Trophy for hitting streak milestones — delegate to Rewards so it
    // shows nicely and persists. The achievements module exposes `get`, not
    // `byId`, and the actual trophy ids use underscores (see achievements.js):
    //   streak_3, streak_5, streak_10, streak_20.
    const Rewards = window.MR.Rewards;
    const A = window.MR.Achievements;
    if (Rewards && A && A.get) {
      if (s.streak === 3  && A.get("streak_3"))  Rewards.earnAchievement(A.get("streak_3"));
      if (s.streak === 5  && A.get("streak_5"))  Rewards.earnAchievement(A.get("streak_5"));
      if (s.streak === 10 && A.get("streak_10")) Rewards.earnAchievement(A.get("streak_10"));
      if (s.streak === 20 && A.get("streak_20")) Rewards.earnAchievement(A.get("streak_20"));
    }
  }

  const DailyChallenge = {
    CHALLENGE_GAMES,
    refresh,
    getState,
    streak,
    isTodayDone,
    todaysGame,
    todayHash,
    markCompleted,
  };

  window.MR = window.MR || {};
  window.MR.DailyChallenge = DailyChallenge;
})();
