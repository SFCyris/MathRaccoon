/*!
 * Teaching op — Perimeter (geometry).
 *
 * Distinct from op-shapes (which names shapes). This op focuses on
 * TRACING THE EDGES. Perimeter = the walk around the outside. Emphasizes
 * the physical tracing motion to prevent confusion with area.
 *
 * Uses perimeterShape viz which highlights edges one at a time.
 */
(function () {
  MR.Content.registerOp({
    id: "geo-op-perimeter",
    moduleId: "geometry",
    label: "Perimeter",
    emoji: "perimeter",
    tagline: "Walk around the outside.",
    accent: "#ffb077",
    strategies: [
      {
        id: "trace-the-edges",
        title: "Trace the Fence",
        subtitle: "Perimeter is the path around.",
        emoji: "🚶",
        idea: {
          hook: "Look at the garden. The perimeter is the total length of fence around it — you walk around the outside edge and add up every side.",
          viz: { type: "perimeterShape", params: { w: 5, h: 3, label: "A garden 5 by 3" } },
          caption: "Walk: 5 across the top + 3 down the side + 5 along the bottom + 3 up the other side.",
        },
        watchMe: [
          { text: "Here's a rectangle, 4 by 2. Let's walk around it.",
            viz: { type: "perimeterShape", params: { w: 4, h: 2 } } },
          { text: "Start at the top-left. Walk across the top: 4.",
            viz: { type: "perimeterShape", params: { w: 4, h: 2, traceEdge: 0 } } },
          { text: "Turn and walk down the right side: 2.",
            viz: { type: "perimeterShape", params: { w: 4, h: 2, traceEdge: 1 } } },
          { text: "Walk across the bottom: 4.",
            viz: { type: "perimeterShape", params: { w: 4, h: 2, traceEdge: 2 } } },
          { text: "And up the left side: 2. Back where we started.",
            viz: { type: "perimeterShape", params: { w: 4, h: 2, traceEdge: 3 } } },
          { text: "Add the four edges. The perimeter is 12.",
            viz: { type: "perimeterShape", params: { w: 4, h: 2, traceEdge: [0, 1, 2, 3] } },
            equation: "4 + 2 + 4 + 2 = 12" },
        ],
        practice: [
          {
            prompt: "What's the perimeter of this 6-by-3 rectangle?",
            viz: { type: "perimeterShape", params: { w: 6, h: 3 } },
            options: [9, 18, 12],
            answer: 18,
            hint: "Go all the way around. Add all four sides.",
            why: "6 + 3 + 6 + 3 = 18.",
          },
          {
            prompt: "A square has all 4 sides equal to 5. Perimeter?",
            viz: { type: "perimeterShape", params: { w: 5, h: 5, label: "Square, side 5" } },
            options: [10, 20, 25],
            answer: 20,
            hint: "Go all the way around. All four sides are the same.",
            why: "5 + 5 + 5 + 5 = 20.",
          },
        ],
      },
      {
        id: "rectangle-shortcut",
        title: "Two Longs + Two Shorts",
        subtitle: "For rectangles: 2 × (length + width).",
        emoji: "📐",
        idea: {
          hook: "Rectangles have pairs of equal sides. Two long sides, two short sides. So you don't need to add all four — just add one long and one short, then double.",
          viz: { type: "perimeterShape", params: { w: 7, h: 4, label: "Rectangle: 7 by 4" } },
        },
        watchMe: [
          { text: "A rectangle: 8 across, 3 tall.",
            viz: { type: "perimeterShape", params: { w: 8, h: 3 } } },
          { text: "Add ONE long side + ONE short side: 8 + 3 = 11.",
            viz: { type: "perimeterShape", params: { w: 8, h: 3, traceEdge: [0, 1] } },
            equation: "8 + 3 = 11" },
          { text: "There are two of each. Double the total: 11 × 2 = 22.",
            viz: { type: "perimeterShape", params: { w: 8, h: 3, traceEdge: [0, 1, 2, 3] } },
            equation: "2 × (8 + 3) = 22" },
          { text: "The perimeter is 22. Same answer, fewer steps." },
        ],
        practice: [
          {
            prompt: "Rectangle 10 by 6. Perimeter using the shortcut?",
            viz: { type: "perimeterShape", params: { w: 10, h: 6 } },
            options: [16, 26, 32],
            answer: 32,
            hint: "Add one long side and one short side. Then double it.",
            why: "10 + 6 = 16. 16 + 16 = 32.",
          },
          {
            prompt: "A rectangle is 9 wide and 2 tall. Perimeter?",
            viz: { type: "perimeterShape", params: { w: 9, h: 2 } },
            options: [11, 18, 22],
            answer: 22,
            hint: "Add one long side and one short side. Then double it.",
            why: "9 + 2 = 11. 11 + 11 = 22.",
          },
        ],
      },
      {
        id: "missing-side",
        title: "Finding a Missing Side",
        subtitle: "Perimeter backwards.",
        emoji: "🧩",
        idea: {
          hook: "You know how far it is all the way around: 14. You know the long sides. Take them away. What is left is the two short sides together. Split it in 2.",
          viz: { type: "perimeterShape", params: { w: 5, h: 2, hide: "h", label: "Perimeter: 14" } },
          caption: "5 + 5 = 10. 14 − 10 = 4. Split 4 in 2: each short side is 2.",
        },
        watchMe: [
          { text: "A rectangle has perimeter 20. One side is 7. What's the OTHER side?",
            viz: { type: "perimeterShape", params: { w: 7, h: 3, hide: "h", label: "Perimeter: 20" } } },
          { text: "All four sides together make 20. The two long sides are 7 each: 7 + 7 = 14.",
            viz: { type: "perimeterShape", params: { w: 7, h: 3, hide: "h", traceEdge: [0, 2], label: "Perimeter: 20" } },
            equation: "7 + 7 = 14" },
          { text: "What is left is the two short sides together: 20 − 14 = 6.",
            viz: { type: "perimeterShape", params: { w: 7, h: 3, hide: "h", traceEdge: [1, 3], label: "Perimeter: 20" } },
            equation: "20 − 14 = 6" },
          { text: "Share the 6 between two sides: 6 ÷ 2 = 3. The missing side is 3.",
            viz: { type: "perimeterShape", params: { w: 7, h: 3, traceEdge: [1, 3], label: "Perimeter: 20" } },
            equation: "6 ÷ 2 = 3" },
        ],
        practice: [
          {
            prompt: "Rectangle with perimeter 24. One side is 8. What's the other side?",
            viz: { type: "perimeterShape", params: { w: 8, h: 4, hide: "h", label: "Perimeter: 24" } },
            options: [2, 4, 16],
            answer: 4,
            hint: "Take the two long sides away from 24. Share the rest between the two short sides.",
            why: "8 + 8 = 16. 24 − 16 = 8. Half of 8 is 4.",
          },
          {
            prompt: "Square has perimeter 32. How long is one side?",
            viz: { type: "perimeterShape", params: { w: 8, h: 8, hide: "both", label: "Perimeter: 32" } },
            options: [4, 8, 16],
            answer: 8,
            hint: "All four sides are equal. What number times 4 gives 32?",
          },
        ],
      },
    ],
  });
})();
