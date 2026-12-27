/*!
 * Angle Canyon · Arcade. One entry per game; the questions are in pools.js.
 */
(function () {
  const game = (id, title, description, emoji, accent, engine, poolId, problemsPerRound, learnOp) => MR.Content.registerGame({
    id, moduleId: "ca-shapes", title, description, emoji, accent, engine, engineConfig: { poolId, problemsPerRound, revisit: true }, learnOp,
  });
  game("arc-cas-line-lookout", "Line Lookout", "Find rays, parallel lines and right angles.", "🛣️", "#7dd3fc", "wordProblem", "ca-geo-lines", 6, "ca-geo-op-lines");
  game("arc-cas-angle-reader", "Angle Reader", "Name angles, read them and add them.", "📐", "#c4b5fd", "wordProblem", "ca-geo-angles", 6, "ca-geo-op-protractor");
  game("arc-cas-angle-aces", "Angle Aces", "Turn the ray. Make the angle.", "🔦", "#ffd93d", "dragDrop", "ca-geo-angle-aces", 5, "ca-geo-op-protractor");
  game("arc-cas-shape-sorter", "Shape Sorter", "Sort shapes by their sides and corners.", "🔷", "#6ee7b7", "dragDrop", "ca-geo-shape-sorter", 4, "ca-geo-op-sort-shapes");
  game("arc-cas-mirror-match", "Mirror Match", "Fold it. Do both halves match?", "🦋", "#ff9bb3", "wordProblem", "ca-geo-mirror", 6, "ca-geo-op-symmetry");
  game("arc-cas-island-plans", "Island Plans", "Find the area and the way around.", "🏝️", "#86efac", "wordProblem", "ca-geo-plans", 6, "ca-geo-op-area");
  game("arc-cas-unit-table", "Unit Table", "Feet to inches, hours to minutes.", "⚖️", "#f4c77a", "wordProblem", "ca-geo-units", 6, "ca-geo-op-units");
})();
