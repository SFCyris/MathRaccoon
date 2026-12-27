/*
 * Pool: Pattern Parade (Arithmetic · Arcade)
 * ===========================================
 * Drag the three missing pieces into a skip-count or function-table row.
 * Uses the `arrange` kind of the dragDrop engine.
 *
 * FORMAT — each question's `answer` array has exactly the pieces the child
 * must place, in order. `tokens` always contains the answer set plus two
 * decoy values so it's not a pure drag-all-three.
 *
 * CCSS 3.OA.9.
 */
MR.Pools.register({
  "id": "ari-arcade-pattern-parade",
  "title": "Pattern Parade",
  "askedPerRound": 6,
  "questions": [
    { "kind": "arrange",
      "prompt": "Count by 2s. Fill in: 2, __, __, __, 10.",
      "tokens": ["4", "6", "8", "5", "7"],
      "answer": ["4", "6", "8"],
      "hint": "Start with 2. Add 2 to get the next number." },

    { "kind": "arrange",
      "prompt": "Count by 5s. Fill in: 5, __, __, __, 25.",
      "tokens": ["10", "15", "20", "12", "18"],
      "answer": ["10", "15", "20"],
      "hint": "Start with 5. Add 5 to get the next number." },

    { "kind": "arrange",
      "prompt": "Count by 3s. Fill in: 3, __, __, __, 15.",
      "tokens": ["6", "9", "12", "8", "10"],
      "answer": ["6", "9", "12"],
      "hint": "Start with 3. Add 3 to get the next number." },

    { "kind": "arrange",
      "prompt": "Count by 10s. Fill in: 10, __, __, __, 50.",
      "tokens": ["20", "30", "40", "25", "35"],
      "answer": ["20", "30", "40"],
      "hint": "Start with 10. Add 10 to get the next number." },

    { "kind": "functionTable",
      "prompt": "The machine's rule is +4. Drop the right OUT into each row.",
      "rule":   { "op": "+", "n": 4 },
      "rows":   [{ "in": 1, "out": null }, { "in": 2, "out": null }, { "in": 3, "out": null }],
      "tokens": ["5", "6", "7", "4", "8"],
      "answer": ["5", "6", "7"],
      "hint": "Look at the first row. The IN is 1. Add 4 to it." },

    { "kind": "functionTable",
      "prompt": "The machine's rule is ×3. Drop the right OUT into each row.",
      "rule":   { "op": "×", "n": 3 },
      "rows":   [{ "in": 2, "out": null }, { "in": 3, "out": null }, { "in": 4, "out": null }],
      "tokens": ["6", "9", "12", "8", "10"],
      "answer": ["6", "9", "12"],
      "hint": "Look at the first row. The IN is 2. What is 3 times 2?" },

    { "kind": "arrange",
      "prompt": "Count by 4s. Fill in: 4, __, __, __, 20.",
      "tokens": ["8", "12", "16", "10", "14"],
      "answer": ["8", "12", "16"],
      "hint": "Start with 4. Add 4 to get the next number." },

    { "kind": "arrange",
      "prompt": "Put the sums in order. Start with the smallest answer.",
      "tokens": ["1+3", "2+4", "3+5"],
      "answer": ["1+3", "2+4", "3+5"],
      "hint": "Work out each sum first. Then look for the smallest one." },

    { "kind": "functionTable",
      "prompt": "The machine's rule is ×5. Drop the right OUT into each row.",
      "rule":   { "op": "×", "n": 5 },
      "rows":   [{ "in": 2, "out": null }, { "in": 4, "out": null }, { "in": 6, "out": null }],
      "tokens": ["10", "20", "30", "15", "25"],
      "answer": ["10", "20", "30"],
      "hint": "Look at the first row. The IN is 2. What is 5 times 2?" },

    { "kind": "arrange",
      "prompt": "Add 6 each time. Fill in: 6, __, __, __.",
      "tokens": ["12", "18", "24", "10", "20"],
      "answer": ["12", "18", "24"],
      "hint": "Start with 6. Add 6 to get the next number." },

    { "kind": "arrange",
      "prompt": "Count by 2s, starting at 14: 14, __, __, __, 22.",
      "tokens": ["16", "18", "20", "21", "17"],
      "answer": ["16", "18", "20"],
      "hint": "Start with 14. Add 2 to get the next number." },

    { "kind": "arrange",
      "prompt": "Count DOWN by 5s: 30, __, __, __, 10.",
      "tokens": ["25", "20", "15", "5", "35"],
      "answer": ["25", "20", "15"],
      "hint": "Start with 30. Take away 5 to get the next number." },

    { "kind": "arrange",
      "prompt": "Count by 7s. Fill in: 7, __, __, __, 35.",
      "tokens": ["14", "21", "28", "20", "30"],
      "answer": ["14", "21", "28"],
      "hint": "Start with 7. Add 7 to get the next number." },

    { "kind": "arrange",
      "prompt": "Count by 8s. Fill in: 8, __, __, __, 40.",
      "tokens": ["16", "24", "32", "20", "36"],
      "answer": ["16", "24", "32"],
      "hint": "Start with 8. Add 8 to get the next number." },

    { "kind": "functionTable",
      "prompt": "The machine's rule is +10. Drop the right OUT into each row.",
      "rule":   { "op": "+", "n": 10 },
      "rows":   [{ "in": 3, "out": null }, { "in": 5, "out": null }, { "in": 8, "out": null }],
      "tokens": ["13", "15", "18", "11", "14"],
      "answer": ["13", "15", "18"],
      "hint": "Look at the first row. The IN is 3. Add 10 to it." },

    { "kind": "functionTable",
      "prompt": "The machine's rule is −3. Drop the right OUT into each row.",
      "rule":   { "op": "−", "n": 3 },
      "rows":   [{ "in": 7, "out": null }, { "in": 10, "out": null }, { "in": 12, "out": null }],
      "tokens": ["4", "7", "9", "5", "11"],
      "answer": ["4", "7", "9"],
      "hint": "Look at the first row. The IN is 7. Take away 3." },

    { "kind": "arrange",
      "prompt": "Count DOWN by 10s: 80, __, __, __, 40.",
      "tokens": ["70", "60", "50", "30", "65"],
      "answer": ["70", "60", "50"],
      "hint": "Start with 80. Take away 10 to get the next number." },

    { "kind": "arrange",
      "prompt": "Count by 9s. Fill in: 9, __, __, __, 45.",
      "tokens": ["18", "27", "36", "24", "30"],
      "answer": ["18", "27", "36"],
      "hint": "Start with 9. Add 9 to get the next number." },

    { "kind": "functionTable",
      "prompt": "The machine's rule is ×2. Drop the right OUT into each row.",
      "rule":   { "op": "×", "n": 2 },
      "rows":   [{ "in": 4, "out": null }, { "in": 6, "out": null }, { "in": 8, "out": null }],
      "tokens": ["8", "12", "16", "10", "14"],
      "answer": ["8", "12", "16"],
      "hint": "Look at the first row. The IN is 4. Double it." },

    { "kind": "arrange",
      "prompt": "Put these in order. Start with the smallest answer.",
      "tokens": ["3×2", "2×5", "4×4"],
      "answer": ["3×2", "2×5", "4×4"],
      "hint": "Work out each one first. Then look for the smallest answer." },

    { "kind": "arrange",
      "prompt": "Count by 25s. Fill in: 25, __, __, __, 125.",
      "tokens": ["50", "75", "100", "80", "110"],
      "answer": ["50", "75", "100"],
      "hint": "Start with 25. Add 25 to get the next number." },

    { "kind": "functionTable",
      "prompt": "The machine's rule is +6. Drop the right OUT into each row.",
      "rule":   { "op": "+", "n": 6 },
      "rows":   [{ "in": 2, "out": null }, { "in": 5, "out": null }, { "in": 9, "out": null }],
      "tokens": ["8", "11", "15", "10", "13"],
      "answer": ["8", "11", "15"],
      "hint": "Look at the first row. The IN is 2. Add 6 to it." },

    { "kind": "arrange",
      "prompt": "Add 3 each time. Fill in: 4, __, __, __.",
      "tokens": ["7", "10", "13", "11", "15"],
      "answer": ["7", "10", "13"],
      "hint": "Start with 4. Add 3 to get the next number." },

    // ---- REVERSE: machine runs backwards (rule + OUT → IN) -----------------
    { "kind": "functionTable",
      "prompt": "🔍 Reverse: the rule is +5. Drop the right IN that made each OUT.",
      "rule":   { "op": "+", "n": 5 },
      "rows":   [{ "in": null, "out": 8 }, { "in": null, "out": 11 }, { "in": null, "out": 14 }],
      "tokens": ["3", "6", "9", "5", "7"],
      "answer": ["3", "6", "9"],
      "hint": "Go backwards. The machine added 5, so take away 5. Start with the OUT 8." },

    { "kind": "functionTable",
      "prompt": "🔍 Reverse: the rule is ×4. Drop the right IN that made each OUT.",
      "rule":   { "op": "×", "n": 4 },
      "rows":   [{ "in": null, "out": 8 }, { "in": null, "out": 12 }, { "in": null, "out": 20 }],
      "tokens": ["2", "3", "5", "4", "6"],
      "answer": ["2", "3", "5"],
      "hint": "Go backwards. Look at the OUT 8. Which number times 4 makes 8?" },

    { "kind": "functionTable",
      "prompt": "🔍 Reverse: the rule is ×10. Drop the right IN that made each OUT.",
      "rule":   { "op": "×", "n": 10 },
      "rows":   [{ "in": null, "out": 40 }, { "in": null, "out": 70 }, { "in": null, "out": 90 }],
      "tokens": ["4", "7", "9", "5", "8"],
      "answer": ["4", "7", "9"],
      "hint": "Go backwards. Look at the OUT 40. Which number times 10 makes 40?" },

    { "kind": "functionTable",
      "prompt": "🔍 Reverse: the rule is −2. Drop the right IN that made each OUT.",
      "rule":   { "op": "−", "n": 2 },
      "rows":   [{ "in": null, "out": 5 }, { "in": null, "out": 8 }, { "in": null, "out": 11 }],
      "tokens": ["7", "10", "13", "6", "9"],
      "answer": ["7", "10", "13"],
      "hint": "Go backwards. The machine took away 2, so add 2. Start with the OUT 5." },
  ],
});
