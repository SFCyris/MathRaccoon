/*!
 * Geometry · Arcade — Quad Quest (sort quadrilaterals into families).
 * Uses the shared dragDrop engine (categorize kind).
 */
(function () {
  MR.Content.registerGame({
    id: "arc-quad-quest",
    moduleId: "geometry",
    title: "Quad Quest",
    description: "Sort shapes with 4 sides, and tell them apart.",
    emoji: "quads",
    accent: "#a78bfa",
    engine: "dragDrop",
    engineConfig: {
      poolId: "geo-arcade-quad-quest",
      problemsPerRound: 5,
      revisit: true,
    },
    learnOp: "geo-op-quadrilaterals",
  });
})();
