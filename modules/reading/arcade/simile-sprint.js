/*!
 * Reading · Arcade — Simile Sprint (figurative mix).
 */
(function () {
  MR.Content.registerGame({
    id: "arc-simile-sprint",
    moduleId: "reading",
    title: "Simile Sprint",
    description: "“As bright as the sun.” What do these sayings mean?",
    emoji: "🌈",
    accent: "#ffb37a",
    engine: "reading",
    engineConfig: {
      poolId: "reading-arcade-simile",
      problemsPerRound: 8,
      revisit: true,
    },
    unlocks: "arc-library-lookup",
    learnOp: "rd-op-figurative",
  });
})();
