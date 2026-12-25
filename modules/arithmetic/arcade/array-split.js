/*!
 * Arithmetic · Arcade — Array Split.
 * Distributive-property drills (3.OA.5) using the `balance` drag kind.
 */
(function () {
  MR.Content.registerGame({
    id: "arc-array-split",
    moduleId: "arithmetic",
    title: "Array Split",
    description: "Break a big array into two smaller ones. Fill in the missing numbers.",
    emoji: "🪟",
    accent: "#6ee7b7",
    engine: "dragDrop",
    engineConfig: {
      poolId: "ari-arcade-array-split",
      problemsPerRound: 6,
      revisit: true,
    },
    learnOp: "ari-op-distributive",
  });
})();
