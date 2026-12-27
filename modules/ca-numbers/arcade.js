/*!
 * Big Number Trail · Arcade. One entry per game; the questions are in pools.js.
 */
(function () {
  const game = (id, title, description, emoji, accent, engine, poolId, problemsPerRound, learnOp) => MR.Content.registerGame({
    id, moduleId: "ca-numbers", title, description, emoji, accent, engine, engineConfig: { poolId, problemsPerRound, revisit: true }, learnOp,
  });
  game("arc-can-million-march", "Million March", "Read, build and compare numbers up to a million.", "🔢", "#7dd3fc", "wordProblem", "ca-num-million-march", 6, "ca-num-op-big-numbers");
  game("arc-can-rounding-ridge", "Rounding Ridge", "Put big numbers on the nearest mark.", "🎯", "#fda4af", "dragDrop", "ca-num-rounding-ridge", 4, "ca-num-op-round-big");
  game("arc-can-giant-sums", "Giant Sums", "Add and subtract in columns.", "➕", "#6ee7b7", "wordProblem", "ca-num-giant-sums", 6, "ca-num-op-add-sub-big");
  game("arc-can-times-tower", "Times Tower", "How many times as many?", "🪜", "#f4c77a", "wordProblem", "ca-num-times-tower", 6, "ca-num-op-times-as-many");
  game("arc-can-box-factory", "Box Factory", "Cut big × problems into easy boxes.", "🧱", "#c4b5fd", "wordProblem", "ca-num-box-factory", 6, "ca-num-op-big-multiply");
  game("arc-can-share-ship", "Share Ship", "Share big numbers. What is left over?", "➗", "#ffb077", "wordProblem", "ca-num-share-ship", 6, "ca-num-op-long-division");
  game("arc-can-factor-forest", "Factor Forest", "Sort factors, multiples and primes.", "🌲", "#86efac", "dragDrop", "ca-num-factor-forest", 4, "ca-num-op-factors");
  game("arc-can-pattern-path", "Pattern Path", "Follow the rule to the end of the path.", "pattern", "#ff9bb3", "dragDrop", "ca-num-pattern-path", 5, "ca-num-op-patterns");
  game("arc-can-trail-mix", "Trail Mix", "Solve problems one step at a time.", "🥾", "#8fd8f0", "wordProblem", "ca-num-trail-mix", 5, "ca-num-op-multi-step");
})();
