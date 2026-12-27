/*!
 * Big Number Trail — grade 4 numbers for California (4.OA, 4.NBT).
 * One of the four books of the California Trail. Its files:
 *   module.js · chapters.js · arcade.js · pools.js (questions) · teach.js (lessons)
 */
(function () {
  MR.Content.registerModule({
    id: "ca-numbers",
    title: "Big Number Trail",
    subtitle: "Big numbers, × and ÷",
    emoji: "🏔️",
    accent: "#7dd3fc",
    grade: "Gr. 4",
    order: 11,
    status: "live",
    section: "california",
    chapters: ["ch-can-01-redwoods", "ch-can-02-gold", "ch-can-03-valley", "ch-can-04-bridge", "ch-can-05-capitol"],
    arcadeGames: [
      "arc-can-million-march", "arc-can-rounding-ridge", "arc-can-giant-sums", "arc-can-times-tower", "arc-can-box-factory",
      "arc-can-share-ship", "arc-can-factor-forest", "arc-can-pattern-path", "arc-can-trail-mix",
    ],
    teachingOps: [
      "ca-num-op-big-numbers", "ca-num-op-round-big", "ca-num-op-add-sub-big", "ca-num-op-times-as-many", "ca-num-op-big-multiply",
      "ca-num-op-long-division", "ca-num-op-factors", "ca-num-op-patterns", "ca-num-op-multi-step",
    ],
    critterPool: ["ca-slug", "ca-grizzly", "ca-jackrabbit", "ca-sea-lion", "ca-quail"],
  });
})();
