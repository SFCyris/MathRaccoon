/*!
 * Arithmetic · Chapter 9 — Firefly Formation
 */
(function () {
  MR.Content.registerChapter({
    id: "ch-ari-09-fireflies",
    moduleId: "arithmetic",
    order: 9,
    title: "Ch. 9 — Firefly Formation",
    description: "Count firefly groups for the summer dance.",
    emoji: "✨",
    accent: "#ff7a93",
    requires: "ch-ari-08-hedgehog-heist",
    narrative: {
      intro: [
        { speaker: "narrator",  text: "Fireflies blink in groups. Every group has the same number." },
        { speaker: "fireflies", text: "We want to dance in equal groups! Multiply to see how many of us are in the show." },
      ],
      outro: [
        { speaker: "narrator",  text: "The meadow glows like a starfield." },
        { speaker: "fireflies", text: "Encore! Encore!" },
      ],
    },
    engine: "arithmetic",
    engineConfig: { op: "×", minFactor: 2, maxFactor: 10, problemsPerRound: 6 },
    rewards: { critterOnPass: "baby-skunk", journalEntry: "ari-ch-09" },
  });
})();
