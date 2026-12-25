/*!
 * Teaching op — Multiplication (arithmetic).
 * Strategies: equal groups, arrays, skip-count, break-apart.
 */
(function () {
  MR.Content.registerOp({
    id: "ari-op-multiplication",
    moduleId: "arithmetic",
    label: "Multiplication",
    emoji: "✖️",
    tagline: "Let's make groups!",
    accent: "#ffb077",
    strategies: [
      {
        id: "equal-groups",
        title: "Equal Groups",
        subtitle: "Same number in each basket.",
        emoji: "🧺",
        idea: {
          hook: "Multiplication is fast counting of equal groups. 3 × 4 means 3 groups with 4 in each.",
          viz: { type: "equalGroups", params: { groups: 3, size: 4, emoji: "🍓", label: "3 × 4 = 12" } },
          caption: "Three baskets, four berries each. Twelve berries in all."
        },
        watchMe: [
          { text: "Let's find 4 × 3. That's 4 groups of 3.",
            viz: { type: "equalGroups", params: { groups: 4, size: 3, emoji: "🍎" } } },
          { text: "Count by 3s: 3, 6, 9, 12." },
          { text: "So 4 × 3 = 12.", equation: "4 × 3 = 12" },
        ],
        practice: [
          {
            prompt: "How many apples? 5 groups of 2.",
            viz: { type: "equalGroups", params: { groups: 5, size: 2, emoji: "🍎" } },
            options: [8, 10, 12],
            answer: 10,
            hint: "Count by 2. Say one number for each group.",
            why: "2, 4, 6, 8, 10. 5 groups of 2 make 10."
          },
          {
            prompt: "3 × 6 = ?",
            viz: { type: "equalGroups", params: { groups: 3, size: 6, emoji: "🍇" } },
            options: [15, 18, 21],
            answer: 18,
            hint: "3 groups of 6. Count by 6, three times.",
            why: "6, 12, 18. So 3 × 6 = 18.",
          },
        ],
      },
      {
        id: "arrays",
        title: "Rows and Columns",
        subtitle: "Make a neat grid.",
        emoji: "🟪",
        idea: {
          hook: "An array lines up objects in rows and columns. 3 rows of 5 dots is the same as 5 rows of 3 dots — that's 15 either way.",
          viz: { type: "array", params: { rows: 3, cols: 5, label: "3 × 5 = 15" } },
          caption: "Turn the array sideways: rows and columns swap, but the number of dots stays the same."
        },
        watchMe: [
          { text: "Try 4 × 6 as an array — 4 rows of 6 dots.",
            viz: { type: "array", params: { rows: 4, cols: 6 } } },
          { text: "Count one row: 6. Now we have 4 of those." },
          { text: "6 + 6 + 6 + 6 = 24. So 4 × 6 = 24.",
            equation: "4 × 6 = 24" },
          { text: "Same answer if we turn it sideways: 6 × 4 = 24.",
            viz: { type: "array", params: { rows: 6, cols: 4, color: "#ff7a93" } } },
        ],
        practice: [
          {
            prompt: "How many dots? 2 rows of 7.",
            viz: { type: "array", params: { rows: 2, cols: 7 } },
            options: [12, 14, 16],
            answer: 14,
            hint: "There are 7 dots in a row. Count two rows.",
            why: "7 + 7 = 14.",
          },
          {
            prompt: "4 × 5 = ?",
            viz: { type: "array", params: { rows: 4, cols: 5 } },
            options: [18, 20, 22],
            answer: 20,
            hint: "4 rows of 5. Count by 5. Say one number for each row.",
            why: "5, 10, 15, 20. So 4 × 5 = 20.",
          },
        ],
      },
      {
        id: "skip-count",
        title: "Skip Count",
        subtitle: "Hop by the same amount.",
        emoji: "🦘",
        idea: {
          hook: "Skip-counting is multiplication in action. Count by 5s: 5, 10, 15, 20. That's four hops of 5.",
          viz: { type: "numberLine", params: { min: 0, max: 20, at: 20, hops: [5, 10, 15, 20], label: "4 × 5 = 20" } },
        },
        watchMe: [
          { text: "Try 3 × 4 on a number line. Start at 0 and hop 4 three times.",
            viz: { type: "numberLine", params: { min: 0, max: 14, at: 0 } } },
          { text: "First hop — 4.",
            viz: { type: "numberLine", params: { min: 0, max: 14, at: 4, hops: [4], step: 4 } } },
          { text: "Second hop — 8.",
            viz: { type: "numberLine", params: { min: 0, max: 14, at: 8, hops: [4, 8] } } },
          { text: "Third hop — 12. So 3 × 4 = 12.",
            equation: "3 × 4 = 12",
            viz: { type: "numberLine", params: { min: 0, max: 14, at: 12, hops: [4, 8, 12] } } },
        ],
        practice: [
          {
            prompt: "Hop by 2 four times. Where do you land? That's 4 × 2.",
            viz: { type: "numberLine", params: { min: 0, max: 10, at: 0, hops: [2, 4, 6, 8] } },
            options: [7, 8, 9],
            answer: 8,
            hint: "Count by 2. Stop after four hops.",
            why: "2, 4, 6, 8. You land on 8.",
          },
          {
            prompt: "4 × 3 on a number line. Start at 0, hop 3 four times. Where do you land?",
            viz: { type: "numberLine", params: { min: 0, max: 14, at: 0, hops: [3, 6, 9, 12] } },
            options: [9, 12, 15],
            answer: 12,
            hint: "Count by 3. Stop after four hops.",
            why: "3, 6, 9, 12. You land on 12.",
          },
        ],
      },
      {
        id: "break-apart",
        title: "Break Apart",
        subtitle: "Split a tricky fact.",
        emoji: "✂️",
        idea: {
          hook: "Tricky facts can be split into easier pieces. The blue piece is 7 × 4 = 28. The mint piece is also 7 × 4 = 28. Together: 56. That's 7 × 8.",
          viz: { type: "breakApartArray", params: { rows: 7, cols: 8, splitAxis: "col", splitTarget: 4, label: "7 × 8 split down the middle." } },
          caption: "Split the array. Each piece is an easier fact. Add the two pieces to get the total.",
        },
        watchMe: [
          { text: "Start with 6 × 7. That's 6 rows with 7 dots in each row.",
            viz: { type: "array", params: { rows: 6, cols: 7, label: "6 rows of 7" } } },
          { text: "Split the 7 columns into 5 + 2. The blue piece is 6 × 5. The mint piece is 6 × 2.",
            viz: { type: "breakApartArray", params: { rows: 6, cols: 7, splitAxis: "col", splitTarget: 5, label: "Blue: 6 × 5 = 30. Mint: 6 × 2 = 12." } },
            equation: "6 × 7 = 30 + 12" },
          { text: "Both pieces add to the same total: 42. So 6 × 7 = 42.",
            equation: "6 × 7 = 42" },
          { text: "The split works on ANY tricky fact. Pick a friendly factor like 5 to split toward." },
        ],
        practice: [
          {
            prompt: "Tap to split 7 × 6 into a 7×5 piece and a 7×1 piece. Add both pieces. What is the total?",
            viz: { type: "breakApartArray", params: { rows: 7, cols: 6, splitAxis: "col", splitTarget: 5, startWhole: true, label: "Cut after column 5. Then add both pieces." } },
            options: [40, 42, 44],
            answer: 42,
            hint: "Look at the blue piece: 7 × 5. Look at the mint piece: 7 × 1. Add their products.",
          },
          {
            prompt: "Tap to split 8 × 6 into an 8×5 piece and an 8×1 piece. What is the total?",
            viz: { type: "breakApartArray", params: { rows: 8, cols: 6, splitAxis: "col", splitTarget: 5, startWhole: true, label: "Cut after column 5. Then add both pieces." } },
            options: [40, 48, 56],
            answer: 48,
            hint: "Blue: 8 × 5. Mint: 8 × 1. Add their products.",
          },
        ],
      },
    ],
  });
})();
