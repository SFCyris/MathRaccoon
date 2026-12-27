/*!
 * Golden State Reader · Arcade. One entry per game; the questions are in pools.js.
 */
(function () {
  const game = (id, title, description, emoji, accent, engine, poolId, problemsPerRound, learnOp) => MR.Content.registerGame({
    id, moduleId: "ca-reading", title, description, emoji, accent, engine, engineConfig: { poolId, problemsPerRound, revisit: true }, learnOp,
  });
  game("arc-car-root-rangers", "Root Rangers", "Find the small part inside a big word.", "🌱", "#6ee7b7", "reading", "ca-read-roots", 6, "ca-read-op-roots");
  game("arc-car-clue-canyon", "Clue Canyon", "The other words tell you what it means.", "🔎", "#7dd3fc", "reading", "ca-read-clues", 6, "ca-read-op-context");
  game("arc-car-saying-safari", "Saying Safari", "What do people really mean?", "🐸", "#86efac", "reading", "ca-read-sayings", 6, "ca-read-op-sayings");
  game("arc-car-sentence-fixer", "Sentence Fixer", "Find the word or the mark that fits.", "🔧", "#ffb077", "reading", "ca-read-fixer", 6, "ca-read-op-grammar");
  game("arc-car-word-train", "Word Train", "Put the words in the right order.", "🚂", "#ff9bb3", "dragDrop", "ca-read-train", 5, "ca-read-op-sentences");
  game("arc-car-trail-stories", "Trail Stories", "Read a short text. Then find the answer in it.", "🔥", "#c4b5fd", "reading", "ca-read-stories", 5, "ca-read-op-main-idea");
  game("arc-car-story-posts", "Story Posts", "Sort sentences: cause, effect, detail.", "🧩", "#ffd93d", "dragDrop", "ca-read-posts", 4, "ca-read-op-structure");
})();
