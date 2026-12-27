/*!
 * Fraction Coast · Arcade. One entry per game; the questions are in pools.js.
 */
(function () {
  const game = (id, title, description, emoji, accent, engine, poolId, problemsPerRound, learnOp) => MR.Content.registerGame({
    id, moduleId: "ca-fractions", title, description, emoji, accent, engine, engineConfig: { poolId, problemsPerRound, revisit: true }, learnOp,
  });
  game("arc-caf-twin-fractions", "Twin Fractions", "Find fractions that are the same size.", "🥖", "#f4c77a", "wordProblem", "ca-frac-twins", 6, "ca-frac-op-same");
  game("arc-caf-half-check", "Half Check", "Is it more or less than one half?", "🌗", "#c4b5fd", "dragDrop", "ca-frac-half-check", 4, "ca-frac-op-compare");
  game("arc-caf-fraction-duel", "Fraction Duel", "Which fraction is bigger?", "🆚", "#fda4af", "wordProblem", "ca-frac-duel", 6, "ca-frac-op-compare");
  game("arc-caf-basket-sums", "Basket Sums", "Add, take away and split fractions.", "🍓", "#ff9bb3", "wordProblem", "ca-frac-sums", 6, "ca-frac-op-add");
  game("arc-caf-kelp-hops", "Kelp Hops", "Hop the same fraction again and again.", "🦦", "#7dd3fc", "wordProblem", "ca-frac-hops", 6, "ca-frac-op-times");
  game("arc-caf-decimal-dash", "Decimal Dash", "Put tenths and hundredths on the line.", "📏", "#86efac", "dragDrop", "ca-frac-decimal-dash", 4, "ca-frac-op-decimals");
  game("arc-caf-decimal-duel", "Decimal Duel", "Read, add and compare decimals.", "🎡", "#8fd8f0", "wordProblem", "ca-frac-decimal-duel", 6, "ca-frac-op-compare-decimals");
  game("arc-caf-shell-plot", "Shell Plot", "Plot shells that are parts of an inch long.", "🐚", "#ffb077", "dragDrop", "ca-frac-shell-plot", 4, "ca-frac-op-plots");
})();
