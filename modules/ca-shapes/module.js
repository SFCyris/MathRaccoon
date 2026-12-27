/*!
 * Angle Canyon — grade 4 geometry and measuring for California (4.G, 4.MD.1–3, 4.MD.5–7).
 * One of the four books of the California Trail. Its files:
 *   module.js · chapters.js · arcade.js · pools.js (questions) · teach.js (lessons)
 */
(function () {
  MR.Content.registerModule({
    id: "ca-shapes",
    title: "Angle Canyon",
    subtitle: "Angles, shapes and measuring",
    emoji: "📐",
    accent: "#ffb077",
    grade: "Gr. 4",
    order: 13,
    status: "live",
    section: "california",
    chapters: ["ch-cas-01-streets", "ch-cas-02-desert", "ch-cas-03-lighthouse", "ch-cas-04-islands", "ch-cas-05-yosemite"],
    arcadeGames: [
      "arc-cas-line-lookout", "arc-cas-angle-reader", "arc-cas-angle-aces", "arc-cas-shape-sorter",
      "arc-cas-mirror-match", "arc-cas-island-plans", "arc-cas-unit-table",
    ],
    teachingOps: [
      "ca-geo-op-lines", "ca-geo-op-angles", "ca-geo-op-protractor", "ca-geo-op-angle-sums",
      "ca-geo-op-sort-shapes", "ca-geo-op-symmetry", "ca-geo-op-area", "ca-geo-op-units",
    ],
    critterPool: ["ca-mountain-lion", "ca-tortoise", "ca-gray-whale", "ca-island-fox", "ca-bighorn"],
  });
})();
