/*
 * Pool: Slice & Shade (Geometry · Arcade)
 * =======================================
 * Tap/click pieces of a pre-partitioned shape to shade the right
 * fraction. Uses dragDrop engine, kind: "partition".
 *
 * CCSS 3.G.2.
 *
 * FORMAT:
 *   {
 *     "kind": "partition",
 *     "prompt": "Shade 3/4 of the rectangle.",
 *     "shape": "rect" | "circle",
 *     "cuts": 4,        // number of equal parts
 *     "shade": 3,       // how many of them to shade
 *     "hint": "..."
 *   }
 */
MR.Pools.register({
  "id": "geo-arcade-slice-shade",
  "title": "Slice & Shade",
  "askedPerRound": 6,
  "questions": [
    { "kind": "partition",
      "prompt": "Shade 1/2 of the rectangle.",
      "shape": "rect", "cuts": 2, "shade": 1,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 1/4 of the pizza.",
      "shape": "circle", "cuts": 4, "shade": 1,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 3/4 of the rectangle.",
      "shape": "rect", "cuts": 4, "shade": 3,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 2/3 of the pizza.",
      "shape": "circle", "cuts": 3, "shade": 2,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 5/8 of the pizza.",
      "shape": "circle", "cuts": 8, "shade": 5,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 1/3 of the rectangle.",
      "shape": "rect", "cuts": 3, "shade": 1,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 3/6 of the rectangle.",
      "shape": "rect", "cuts": 6, "shade": 3,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 4/8 of the pizza.",
      "shape": "circle", "cuts": 8, "shade": 4,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 2/6 of the pizza.",
      "shape": "circle", "cuts": 6, "shade": 2,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 5/6 of the rectangle.",
      "shape": "rect", "cuts": 6, "shade": 5,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 7/8 of the pizza.",
      "shape": "circle", "cuts": 8, "shade": 7,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 1/6 of the rectangle.",
      "shape": "rect", "cuts": 6, "shade": 1,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 3/8 of the rectangle.",
      "shape": "rect", "cuts": 8, "shade": 3,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 2/4 of the pizza.",
      "shape": "circle", "cuts": 4, "shade": 2,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 1/8 of the rectangle.",
      "shape": "rect", "cuts": 8, "shade": 1,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 3/3 of the rectangle.",
      "shape": "rect", "cuts": 3, "shade": 3,
      "hint": "Look at the two numbers. They are the same. How many parts will you shade?" },

    { "kind": "partition",
      "prompt": "Shade 6/8 of the pizza.",
      "shape": "circle", "cuts": 8, "shade": 6,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 4/6 of the rectangle.",
      "shape": "rect", "cuts": 6, "shade": 4,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 3/4 of the pizza.",
      "shape": "circle", "cuts": 4, "shade": 3,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 1/3 of the pizza.",
      "shape": "circle", "cuts": 3, "shade": 1,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 5/6 of the pizza.",
      "shape": "circle", "cuts": 6, "shade": 5,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },

    { "kind": "partition",
      "prompt": "Shade 2/2 of the rectangle.",
      "shape": "rect", "cuts": 2, "shade": 2,
      "hint": "Look at the two numbers. They are the same. How many parts will you shade?" },

    { "kind": "partition",
      "prompt": "Shade 4/4 of the pizza.",
      "shape": "circle", "cuts": 4, "shade": 4,
      "hint": "Look at the two numbers. They are the same. How many parts will you shade?" },

    { "kind": "partition",
      "prompt": "Shade 6/6 of the rectangle.",
      "shape": "rect", "cuts": 6, "shade": 6,
      "hint": "Look at the two numbers. They are the same. How many parts will you shade?" },

    { "kind": "partition",
      "prompt": "Shade 2/8 of the rectangle.",
      "shape": "rect", "cuts": 8, "shade": 2,
      "hint": "The bottom number tells how many parts there are. The top number tells how many parts to shade." },
  ],
});
