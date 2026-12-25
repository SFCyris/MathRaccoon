/*
 * Pool: Tile Tally (Geometry · Arcade)
 * =======================================
 * Tap the rows of a rows×cols grid to tile it completely, then count.
 * Uses dragDrop engine, kind: "shapeCompose".
 *
 * CCSS 3.MD.7 — "Find the area of a rectangle by tiling… and relate
 * tiling to multiplication."
 *
 * FORMAT:
 *   {
 *     "kind": "shapeCompose",
 *     "prompt": "...",
 *     "rows": 3, "cols": 4,
 *     "answer": 12,      // rows × cols
 *     "hint":   "..."
 *   }
 */
MR.Pools.register({
  "id": "geo-arcade-tile-tally",
  "title": "Tile Tally",
  "askedPerRound": 6,
  "questions": [
    { "kind": "shapeCompose",
      "prompt": "Tile this 2 × 3 rectangle. How many tiles?",
      "rows": 2, "cols": 3, "answer": 6,
      "hint": "Each row has 3 tiles. Skip-count by 3: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "Fill the 3 × 3 square. How many tiles?",
      "rows": 3, "cols": 3, "answer": 9,
      "hint": "Each row has 3 tiles. Skip-count by 3: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "How many tiles for a 2 × 5 rug?",
      "rows": 2, "cols": 5, "answer": 10,
      "hint": "Each row has 5 tiles. Skip-count by 5: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "Tile the 3 × 4 patio. How many tiles?",
      "rows": 3, "cols": 4, "answer": 12,
      "hint": "Each row has 4 tiles. Skip-count by 4: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "Fill this 4 × 4 checkerboard. How many tiles?",
      "rows": 4, "cols": 4, "answer": 16,
      "hint": "Each row has 4 tiles. Skip-count by 4: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "A 3 × 5 garden bed. How many tiles?",
      "rows": 3, "cols": 5, "answer": 15,
      "hint": "Each row has 5 tiles. Skip-count by 5: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "Tile the 4 × 5 kitchen floor. How many tiles?",
      "rows": 4, "cols": 5, "answer": 20,
      "hint": "Each row has 5 tiles. Skip-count by 5: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "How many tiles for a 2 × 6 strip?",
      "rows": 2, "cols": 6, "answer": 12,
      "hint": "Each row has 6 tiles. Skip-count by 6: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "Fill a 3 × 6 sidewalk. How many tiles?",
      "rows": 3, "cols": 6, "answer": 18,
      "hint": "Each row has 6 tiles. Skip-count by 6: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "Tile this 5 × 5 puzzle. How many tiles?",
      "rows": 5, "cols": 5, "answer": 25,
      "hint": "Each row has 5 tiles. Skip-count by 5: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "A 4 × 6 bathroom. How many tiles?",
      "rows": 4, "cols": 6, "answer": 24,
      "hint": "Each row has 6 tiles. Skip-count by 6: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "Fill the 2 × 7 hallway. How many tiles?",
      "rows": 2, "cols": 7, "answer": 14,
      "hint": "Each row has 7 tiles. Skip-count by 7: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "How many tiles for a 3 × 7 rug?",
      "rows": 3, "cols": 7, "answer": 21,
      "hint": "Each row has 7 tiles. Skip-count by 7: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "Tile the 5 × 6 shed floor. How many tiles?",
      "rows": 5, "cols": 6, "answer": 30,
      "hint": "Each row has 6 tiles. Skip-count by 6: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "Fill the 2 × 4 table top. How many tiles?",
      "rows": 2, "cols": 4, "answer": 8,
      "hint": "Each row has 4 tiles. Skip-count by 4: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "Tile this 3 × 8 bench. How many tiles?",
      "rows": 3, "cols": 8, "answer": 24,
      "hint": "Each row has 8 tiles. Skip-count by 8: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "A 4 × 7 yard. How many tiles?",
      "rows": 4, "cols": 7, "answer": 28,
      "hint": "Each row has 7 tiles. Skip-count by 7: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "Fill this 5 × 4 rug. How many tiles?",
      "rows": 5, "cols": 4, "answer": 20,
      "hint": "Each row has 4 tiles. Skip-count by 4: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "Tile the 6 × 6 puzzle. How many tiles?",
      "rows": 6, "cols": 6, "answer": 36,
      "hint": "Each row has 6 tiles. Skip-count by 6: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "How many tiles for a 2 × 8 mat?",
      "rows": 2, "cols": 8, "answer": 16,
      "hint": "Each row has 8 tiles. Skip-count by 8: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "Fill this 3 × 2 stepping-stone path. How many tiles?",
      "rows": 3, "cols": 2, "answer": 6,
      "hint": "Each row has 2 tiles. Skip-count by 2: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "A 4 × 3 tray. How many tiles?",
      "rows": 4, "cols": 3, "answer": 12,
      "hint": "Each row has 3 tiles. Skip-count by 3: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "Fill this 5 × 7 garden. How many tiles?",
      "rows": 5, "cols": 7, "answer": 35,
      "hint": "Each row has 7 tiles. Skip-count by 7: one count for each row." },

    { "kind": "shapeCompose",
      "prompt": "How many tiles for a 1 × 9 strip?",
      "rows": 1, "cols": 9, "answer": 9,
      "hint": "Only 1 row. Count the tiles in it." },

    { "kind": "shapeCompose",
      "prompt": "Tile the 6 × 3 poster. How many tiles?",
      "rows": 6, "cols": 3, "answer": 18,
      "hint": "Each row has 3 tiles. Skip-count by 3: one count for each row." },
  ],
});
