/*!
 * Arithmetic · Arcade — Bubble Blocks (addition).
 */
(function () {
  MR.Content.registerGame({
    id: "arc-bubble-blocks",
    moduleId: "arithmetic",
    title: "Bubble Blocks",
    description: "Add two numbers. Make a new ten.",
    emoji: "🧱",
    accent: "#6ee7b7",
    engine: "arithmetic",
    engineConfig: {
      op: "+", digits: 2, regroup: true, problemsPerRound: 8,
      poolId: "arith-arcade-bubble-blocks", revisit: true,
    },
    unlocks: "arc-treasure-trail",
  });
})();
