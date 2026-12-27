/*!
 * Fraction Coast — grade 4 fractions and decimals for California (4.NF, 4.MD.2, 4.MD.4).
 * One of the four books of the California Trail. Its files:
 *   module.js · chapters.js · arcade.js · pools.js (questions) · teach.js (lessons)
 */
(function () {
  MR.Content.registerModule({
    id: "ca-fractions",
    title: "Fraction Coast",
    subtitle: "Fractions and decimals",
    emoji: "🌊",
    accent: "#6ee7b7",
    grade: "Gr. 4",
    order: 12,
    status: "live",
    section: "california",
    chapters: ["ch-caf-01-bakery", "ch-caf-02-berries", "ch-caf-03-kelp", "ch-caf-04-boardwalk", "ch-caf-05-monarchs"],
    arcadeGames: [
      "arc-caf-twin-fractions", "arc-caf-half-check", "arc-caf-fraction-duel", "arc-caf-basket-sums", "arc-caf-kelp-hops",
      "arc-caf-decimal-dash", "arc-caf-decimal-duel", "arc-caf-shell-plot",
    ],
    teachingOps: [
      "ca-frac-op-same", "ca-frac-op-compare", "ca-frac-op-add", "ca-frac-op-mixed", "ca-frac-op-times",
      "ca-frac-op-decimals", "ca-frac-op-compare-decimals", "ca-frac-op-plots",
    ],
    critterPool: ["ca-gull", "ca-sea-otter", "ca-ladybug", "ca-pelican", "ca-monarch"],
  });
})();
