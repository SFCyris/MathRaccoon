/*!
 * Data · Chapter 3 — Picnic Pictograph.
 * Builds on dat-op-pictograph. CCSS 3.MD.3 (scaled pictograph).
 */
(function () {
  MR.Content.registerChapter({
    id: "ch-dat-03-picnic-pictograph",
    moduleId: "data",
    order: 3,
    title: "Ch. 3 — Picnic Pictograph",
    description: "Each basket stands for a number — read the picture-graph.",
    emoji: "🧺",
    accent: "#fcd34d",
    requires: "ch-dat-02-graph-grove",
    narrative: {
      intro: [
        { speaker: "narrator", text: "Picnic baskets line the hilltop. A raccoon scholar unrolls a picture-graph." },
        { speaker: "scholar",  text: "Each basket-icon stands for THIS many sandwiches, {NAME}. Read the key first!" },
        { speaker: "raccoon",  text: "The key tells how many each picture means. Count the pictures, then multiply." },
      ],
      outro: [
        { speaker: "scholar",  text: "Key read. Rows counted. You speak picture-graph fluently now!" },
        { speaker: "narrator", text: "The picnic baskets rustle in approval." },
      ],
    },
    engine: "wordProblem",
    engineConfig: { poolId: "dat-arcade-picto-pop", problemsPerRound: 8 },
    learnOp: "dat-op-pictograph",
    rewards: { critterOnPass: null, journalEntry: "dat-ch-03" },
  });
})();
