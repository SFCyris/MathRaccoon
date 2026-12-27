/*!
 * Teaching op — × and ÷ are inverses (arithmetic).
 *
 * Angle: multiplication and division *undo* each other via arrays. Rather
 * than teaching how to multiply or divide, this op builds fluency moving
 * between multiplication facts and their division partners.
 *
 * Distinct pedagogy vs op-multiplication / op-division:
 *   - Uses one array to see BOTH operations simultaneously.
 *   - Core move: "cover one dimension, and the other reveals the quotient."
 *   - Focuses on known-from-unknown reasoning: knowing 4×6=24 gives you
 *     24÷6=4 and 24÷4=6 for free.
 */
(function () {
  MR.Content.registerOp({
    id: "ari-op-mul-div-inverse",
    moduleId: "arithmetic",
    label: "× and ÷ Together",
    emoji: "🔁",
    tagline: "Same array, two stories.",
    accent: "#6ee7b7",
    strategies: [
      {
        id: "same-array",
        title: "One Array, Two Facts",
        subtitle: "Rows × cols = total. Total ÷ rows = cols.",
        emoji: "🔲",
        idea: {
          hook: "An array is a box of dots in rows and columns. The SAME box tells you a times-fact AND a divide-fact. You don't learn them twice — you learn them together.",
          viz: { type: "array", params: { rows: 3, cols: 4, label: "3 rows × 4 cols = 12" } },
          caption: "3 × 4 = 12 counts the dots. 12 ÷ 3 = 4 asks 'how many in each row?'",
        },
        watchMe: [
          { text: "Here's an array: 2 rows of 5.",
            viz: { type: "array", params: { rows: 2, cols: 5, label: "2 × 5" } } },
          { text: "Counting dots: 2 × 5 = 10.",
            equation: "2 × 5 = 10" },
          { text: "Look at the same 10 dots arranged as 2 rows. How many per row?",
            viz: { type: "array", params: { rows: 2, cols: 5, color: "#ff7a93", label: "10 ÷ 2 = ?" } } },
          { text: "5 per row. 10 ÷ 2 = 5. Same array — one divide fact.",
            equation: "10 ÷ 2 = 5" },
          { text: "Or split into rows of 5: that's 2 rows. 10 ÷ 5 = 2. Two divide facts from one multiplication.",
            viz: { type: "array", params: { rows: 2, cols: 5, color: "#ff7a93" } },
            equation: "10 ÷ 5 = 2" },
        ],
        practice: [
          {
            prompt: "You know 6 × 4 = 24. What is 24 ÷ 4?",
            viz: { type: "array", params: { rows: 6, cols: 4, label: "6 × 4 = 24" } },
            options: [4, 6, 8],
            answer: 6,
            hint: "Every row has 4 dots. How many rows of 4 make 24?", why: "6 rows of 4 make 24. So 24 ÷ 4 = 6.",
          },
          {
            prompt: "If 5 × 3 = 15, what is 15 ÷ 3?",
            viz: { type: "array", params: { rows: 5, cols: 3, label: "5 × 3 = 15" } },
            options: [3, 5, 15],
            answer: 5,
            hint: "Every row has 3 dots. How many rows of 3 make 15?", why: "5 rows of 3 make 15. So 15 ÷ 3 = 5.",
          },
        ],
      },
      {
        id: "cover-a-side",
        title: "Count the Rows",
        subtitle: "How many rows are there?",
        emoji: "🙈",
        idea: {
          hook: "12 ÷ 3 asks: how many rows of 3 make 12? Each row has 3 dots. Count the rows.",
          viz: { type: "array", params: { rows: 4, cols: 3, rowNumbers: true, label: "12 dots, 3 in each row" } },
          caption: "There are 4 rows. So 12 ÷ 3 = 4.",
        },
        watchMe: [
          { text: "We want 18 ÷ 6. Here are 18 dots, with 6 in each row.",
            viz: { type: "array", params: { rows: 3, cols: 6, label: "18 dots" } } },
          { text: "Each row has 6. Count the rows from top to bottom: 1, 2, 3.",
            viz: { type: "array", params: { rows: 3, cols: 6, rowNumbers: true, label: "18 dots" } } },
          { text: "There are 3 rows of 6. So 18 ÷ 6 = 3.",
            equation: "18 ÷ 6 = 3" },
          { text: "The same dots also show 3 × 6 = 18." },
        ],
        practice: [
          {
            prompt: "There are 20 dots. Each row has 4. How many rows are there?",
            viz: { type: "array", params: { rows: 5, cols: 4, label: "20 dots, 4 in each row" } },
            equation: "20 ÷ 4 = ?",
            options: [4, 5, 6],
            answer: 5,
            hint: "Put your finger on each row. Count the rows from top to bottom.",
          },
          {
            prompt: "You know 9 × 2 = 18. What is 18 ÷ 9?",
            viz: { type: "array", params: { rows: 9, cols: 2, label: "9 × 2 = 18" } },
            options: [2, 4, 9],
            answer: 2,
            hint: "There are 9 rows. How many dots are in each row?",
          },
        ],
      },
      {
        id: "missing-factor",
        title: "The Missing Factor",
        subtitle: "4 × ? = 20. Division knows.",
        emoji: "❓",
        idea: {
          hook: "When one factor is hidden — like 4 × ? = 20 — division is the tool that finds it. Ask: 20 ÷ 4 = ?",
          viz: { type: "equalGroups", params: { groups: 4, size: 5, emoji: "⭐", label: "4 groups of ? make 20" } },
          caption: "We have 4 groups making 20 stars. How many in each group? Divide.",
        },
        watchMe: [
          { text: "Puzzle: 3 × ? = 21. Three times something equals twenty-one.",
            viz: { type: "barModel", params: { whole: 21, parts: [{ value: 7, label: "?" }, { value: 7, label: "?" }, { value: 7, label: "?" }] } },
            equation: "3 × ? = 21" },
          { text: "Flip it into a division: 21 ÷ 3 tells us the missing number.",
            viz: { type: "barModel", params: { whole: 21, parts: [{ value: 7, label: "?" }, { value: 7, label: "?" }, { value: 7, label: "?" }] } },
            equation: "21 ÷ 3 = ?" },
          { text: "21 split into 3 equal groups is 7 in each. The missing factor is 7.",
            equation: "3 × 7 = 21",
            viz: { type: "equalGroups", params: { groups: 3, size: 7, emoji: "🍓" } } },
        ],
        practice: [
          {
            prompt: "How many groups of 5 make 35?",
            viz: { type: "equalGroups", params: { groups: 7, size: 5, emoji: "⭐" } },
            equation: "? × 5 = 35",
            options: [5, 6, 7],
            answer: 7,
            hint: "35 ÷ 5 — how many fives in thirty-five?", why: "7 fives make 35. So 35 ÷ 5 = 7.",
          },
          {
            prompt: "8 equal groups make 24. How many are in each group?",
            viz: { type: "equalGroups", params: { groups: 8, size: 3, emoji: "🍓" } },
            equation: "8 × ? = 24",
            options: [3, 4, 8],
            answer: 3,
            hint: "24 ÷ 8 = ?",
          },
        ],
      },
      {
        id: "distributive",
        title: "Break-Apart Arrays",
        subtitle: "7 × 6 = (5 × 6) + (2 × 6).",
        emoji: "✂️",
        idea: {
          hook: "A tricky multiplication like 7 × 6 can split into two easier ones. Break the 7 rows into a 5-row piece and a 2-row piece — the pieces add to the whole.",
          viz: { type: "breakApartArray", params: { rows: 7, cols: 6, splitAxis: "row", splitTarget: 5, showSum: false } },
          caption: "Cut the array after row 5. You get a 5×6 and a 2×6.",
        },
        watchMe: [
          { text: "The tricky one: 7 × 6.",
            viz: { type: "array", params: { rows: 7, cols: 6, label: "7 × 6" } } },
          { text: "Split the 7 into 5 + 2.",
            viz: { type: "breakApartArray", params: { rows: 7, cols: 6, splitAxis: "row", splitTarget: 5, showSum: false } },
            equation: "5 + 2 = 7" },
          { text: "Top piece: 5 × 6 = 30. Easy.",
            equation: "5 × 6 = 30",
            viz: { type: "array", params: { rows: 5, cols: 6, color: "#7dd3fc", label: "5 × 6 = 30" } } },
          { text: "Bottom piece: 2 × 6 = 12. Also easy.",
            equation: "2 × 6 = 12",
            viz: { type: "array", params: { rows: 2, cols: 6, color: "#6ee7b7", label: "2 × 6 = 12" } } },
          { text: "Add the pieces: 30 + 12 = 42. So 7 × 6 = 42.",
            viz: { type: "breakApartArray", params: { rows: 7, cols: 6, splitAxis: "row", splitTarget: 5 } },
            equation: "7 × 6 = 42" },
        ],
        practice: [
          {
            prompt: "Tap a gap between rows to split 6 × 8 into a 5-row piece and a 1-row piece. Then pick the total.",
            viz: { type: "breakApartArray", params: { rows: 6, cols: 8, splitTarget: 5, startWhole: true, label: "Cut after row 5. Then add both pieces." } },
            options: [40, 45, 48],
            answer: 48,
            hint: "Look at the two colored pieces. Add the two products to get the total.",
          },
          {
            prompt: "Tap a gap to split 9 × 4 into a 5-row piece and a 4-row piece. Then pick the total.",
            viz: { type: "breakApartArray", params: { rows: 9, cols: 4, splitTarget: 5, startWhole: true, label: "Cut after row 5. Then add both pieces." } },
            options: [32, 36, 40],
            answer: 36,
            hint: "Look at the two colored pieces. Add the two products to get the total.",
          },
        ],
      },
    ],
  });
})();
