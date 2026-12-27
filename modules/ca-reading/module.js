/*!
 * Golden State Reader — grade 4 reading and language for California (RL.4, RI.4, L.4).
 * One of the four books of the California Trail. Its files:
 *   module.js · chapters.js · arcade.js · pools.js (questions) · teach.js (lessons)
 */
(function () {
  MR.Content.registerModule({
    id: "ca-reading",
    title: "Golden State Reader",
    subtitle: "Words, sentences and stories",
    emoji: "📖",
    accent: "#ffd93d",
    grade: "Gr. 4",
    order: 14,
    status: "live",
    section: "california",
    subject: "reading",
    chapters: ["ch-car-01-tar-pits", "ch-car-02-angels-camp", "ch-car-03-railroad", "ch-car-04-lassen", "ch-car-05-pinnacles"],
    arcadeGames: [
      "arc-car-root-rangers", "arc-car-clue-canyon", "arc-car-saying-safari", "arc-car-sentence-fixer",
      "arc-car-word-train", "arc-car-trail-stories", "arc-car-story-posts",
    ],
    teachingOps: [
      "ca-read-op-roots", "ca-read-op-context", "ca-read-op-sayings", "ca-read-op-grammar",
      "ca-read-op-sentences", "ca-read-op-main-idea", "ca-read-op-structure", "ca-read-op-theme",
    ],
    critterPool: ["ca-saber-cub", "ca-frog", "ca-rail-kitten", "ca-lassen-owl", "ca-condor"],
  });
})();
