/*!
 * Teaching op — Patterns (arithmetic).
 *
 * CCSS 3.OA.9: "Identify arithmetic patterns (including patterns in the
 * addition table or multiplication table), and explain them using
 * properties of operations."
 *
 * Strategies:
 *   1. Even & odd — sums & products follow rules.
 *   2. Skip-counting — spot the rhythm.
 *   3. Function tables — rule in → rule out.
 */
(function () {
  MR.Content.registerOp({
    id: "ari-op-patterns",
    moduleId: "arithmetic",
    label: "Patterns",
    emoji: "pattern",
    tagline: "Numbers have a beat.",
    accent: "#b78af0",
    strategies: [
      {
        id: "even-odd",
        title: "Even & Odd",
        subtitle: "Pairs make patterns.",
        emoji: "🎯",
        idea: {
          hook: "Put the dots in pairs. An even number makes pairs with none left over. An odd number has 1 left over.",
          viz: { type: "equalGroups", params: { groups: 3, size: 2, emoji: "🔵", label: "6 makes 3 pairs: even" } },
          caption: "6 is even. Every dot has a partner.",
        },
        watchMe: [
          { text: "2 + 4. Both numbers are even. All the dots are in pairs, so 6 is even.",
            viz: { type: "equalGroups", params: { groups: 3, size: 2, emoji: "🔵", emoji2: "🟣", split: 2, label: "2 blue and 4 purple: 3 pairs, none left over" } },
            equation: "2 + 4 = 6" },
          { text: "3 + 5. Both numbers are odd. Each has 1 left over. The two left-over dots make a pair, so 8 is even.",
            viz: { type: "equalGroups", params: { groups: 4, size: 2, emoji: "🔵", emoji2: "🟣", split: 3, label: "3 blue and 5 purple: 4 pairs, none left over" } },
            equation: "3 + 5 = 8" },
          { text: "4 + 3. One number is even and one is odd. 1 dot has no partner, so 7 is odd.",
            viz: { type: "equalGroups", params: { groups: 3, size: 2, emoji: "🔵", emoji2: "🟣", split: 4, leftover: 1, label: "4 blue and 3 purple: 3 pairs and 1 left over" } },
            equation: "4 + 3 = 7" },
          { text: "5 × 2 is 5 pairs. Any number times 2 makes pairs, so the answer is always even.",
            viz: { type: "equalGroups", params: { groups: 5, size: 2, emoji: "🔵", label: "5 × 2 makes 5 pairs, none left over" } },
            equation: "5 × 2 = 10" },
        ],
        practice: [
          {
            prompt: "Is the answer to 7 + 5 even or odd?",
            viz: { type: "barModel", params: { parts: [{ value: 7, label: "7 (odd)" }, { value: 5, label: "5 (odd)" }] } },
            options: ["Even", "Odd", "Can't tell"],
            answer: "Even",
            hint: "Each odd number has 1 left over. Can the two left-over ones make a pair?", why: "The two left-over ones make a pair. Nothing is left over, so the sum is even.",
          },
          {
            prompt: "Is the answer to 6 × 3 even or odd?",
            viz: { type: "barModel", params: { parts: [{ value: 6, label: "6" }, { value: 6, label: "6" }, { value: 6, label: "6" }] } },
            options: ["Even", "Odd"],
            answer: "Even",
            hint: "6 makes pairs. Nothing is left over. Does that change with 3 groups of 6?",
            why: "Every group of 6 is all pairs. 3 groups are all pairs too.",
          },
          {
            prompt: "Is the answer to 9 + 4 even or odd?",
            viz: { type: "barModel", params: { parts: [{ value: 9, label: "9 (odd)" }, { value: 4, label: "4 (even)" }] } },
            options: ["Even", "Odd"],
            answer: "Odd",
            hint: "9 has 1 left over. 4 has none left over. Does the left-over one get a partner?", why: "The left-over one stays alone, so the sum is odd.",
          },
        ],
      },
      {
        id: "skip-count",
        title: "Skip-Counting",
        subtitle: "The rhythm of the table.",
        emoji: "🦘",
        idea: {
          hook: "Counting by 2s, 3s, 5s, or 10s makes a beat. You can see the beat on a number line — the hops are always the same size. The multiplication table is just skip-counting lined up!",
          viz: { type: "numberLine", params: { min: 0, max: 25, at: 25, hops: [5, 10, 15, 20, 25], label: "Count by 5s" } },
          caption: "5, 10, 15, 20, 25 — every hop is +5.",
        },
        watchMe: [
          { text: "Count by 3s: 3, 6, 9, 12, 15. Each jump is 3.",
            viz: { type: "numberLine", params: { min: 0, max: 15, at: 15, hops: [3, 6, 9, 12, 15] } } },
          { text: "That's the 3s times table! 1×3, 2×3, 3×3, 4×3, 5×3.",
            equation: "3, 6, 9, 12, 15" },
          { text: "Count by 10s: 10, 20, 30, 40, 50. Notice the ones digit is always 0.",
            viz: { type: "numberLine", params: { min: 0, max: 50, at: 50, hops: [10, 20, 30, 40, 50] } },
            equation: "10, 20, 30, 40, 50" },
          { text: "Count by 5s: 5, 10, 15, 20, 25. The ones digit goes 5, 0, 5, 0, 5.",
            viz: { type: "numberLine", params: { min: 0, max: 25, at: 25, hops: [5, 10, 15, 20, 25] } },
            equation: "5, 10, 15, 20, 25" },
        ],
        practice: [
          {
            prompt: "What comes next? 4, 8, 12, 16, __",
            viz: { type: "numberLine", params: { min: 0, max: 24, at: 16, hops: [4, 8, 12, 16] } },
            options: [18, 20, 24],
            answer: 20,
            hint: "Every hop is 4. Hop 4 more from 16.", why: "16 + 4 = 20.",
          },
          {
            prompt: "What comes next? 10, 20, 30, __",
            viz: { type: "numberLine", params: { min: 0, max: 50, at: 30, hops: [10, 20, 30] } },
            options: [35, 40, 50],
            answer: 40,
            hint: "Every hop is 10. Hop 10 more from 30.", why: "30 + 10 = 40.",
          },
          {
            prompt: "Skip by 3s: 3, 6, 9, __, __",
            viz: { type: "numberLine", params: { min: 0, max: 18, at: 9, hops: [3, 6, 9] } },
            options: ["12, 15", "11, 13", "12, 14"],
            answer: "12, 15",
            hint: "Every hop is 3. Hop 3 from 9. Then hop 3 again.",
          },
        ],
      },
      {
        id: "function-tables",
        title: "Function Tables",
        subtitle: "Same rule for every row.",
        emoji: "📋",
        // --- IDEA: Stage A — watch the machine run on its own --------------
        idea: {
          hook: "A function table has an <strong>IN</strong> column and an <strong>OUT</strong> column. One <strong>RULE</strong> turns every IN into its OUT — the same rule every row. Watch the machine run.",
          viz: {
            type: "functionTable",
            params: {
              rule: { op: "+", n: 3 },
              rows: [
                { in: 1, out: 4 },
                { in: 2, out: 5 },
                { in: 3, out: 6 },
                { in: 4, out: 7 },
              ],
              autoPlay: true,
              caption: "The machine never changes its rule. +3 every time.",
            },
          },
          caption: "Blue: IN · Yellow: RULE · Green: OUT. A coral “?” means we don’t know that one yet.",
        },
        // --- WATCH ME: walk through how the same picture asks different ----
        //     questions (forward → reverse → detective) -----------------------
        watchMe: [
          {
            text: "Here's a table. The RULE is <strong>+3</strong>. The IN goes into the machine, the rule adds 3, the OUT pops out. Same rule for every row.",
            viz: {
              type: "functionTable",
              params: {
                rule: { op: "+", n: 3 },
                rows: [
                  { in: 1, out: 4 },
                  { in: 2, out: 5 },
                  { in: 3, out: 6 },
                ],
                machine: { in: 2, out: 5, showOut: true },
                activeRowIdx: 1,
              },
            },
            equation: "IN + 3 = OUT",
          },
          {
            text: "<strong>Forward:</strong> if I know the rule and I know the IN, I can find the OUT. The IN is 7 and the rule is +3, so the OUT is <strong>10</strong>.",
            viz: {
              type: "functionTable",
              params: {
                rule: { op: "+", n: 3 },
                rows: [
                  { in: 7, out: 10 },
                ],
                machine: { in: 7, out: 10, showOut: true },
                activeRowIdx: 0,
                caption: "Forward: we know the IN. We find the OUT.",
              },
            },
          },
          {
            text: "<strong>Reverse:</strong> sometimes the OUT is shown and the IN is the mystery. The OUT is 9 and the rule is +3. What went in?",
            viz: {
              type: "functionTable",
              params: {
                rule: { op: "+", n: 3 },
                rows: [
                  { in: null, out: 9 },
                ],
                machine: { in: "?", out: 9, showOut: true },
                activeRowIdx: 0,
                caption: "Reverse: we know the OUT. We find the IN.",
              },
            },
          },
          {
            text: "Undo the rule: take away the 3. 9 − 3 = 6, so the IN is <strong>6</strong>. Check: 6 + 3 = 9.",
            viz: {
              type: "functionTable",
              params: {
                rule: { op: "+", n: 3 },
                rows: [
                  { in: 6, out: 9 },
                ],
                machine: { in: 6, out: 9, showOut: true },
                activeRowIdx: 0,
                caption: "Found it: the IN is 6.",
              },
            },
            equation: "9 − 3 = 6",
          },
          {
            text: "<strong>Detective:</strong> the rule is hidden. Compare the rows to spot it. 2 became 10. 3 became 15. 4 became 20.",
            viz: {
              type: "functionTable",
              params: {
                rule: null,
                rows: [
                  { in: 2, out: 10 },
                  { in: 3, out: 15 },
                  { in: 4, out: 20 },
                ],
                caption: "Detective: pairs → find the rule.",
              },
            },
          },
          {
            text: "The OUT is always 5 times the IN, so the rule is <strong>×5</strong>.",
            viz: {
              type: "functionTable",
              params: {
                rule: { op: "×", n: 5 },
                rows: [
                  { in: 2, out: 10 },
                  { in: 3, out: 15 },
                  { in: 4, out: 20 },
                ],
                caption: "Found it: the rule is ×5.",
              },
            },
            equation: "IN × 5 = OUT",
          },
          {
            text: "Once you know the rule, you can fill in any gap — even a mix of forwards and backwards in the same table.",
            viz: {
              type: "functionTable",
              params: {
                rule: { op: "×", n: 5 },
                rows: [
                  { in: 2, out: 10 },
                  { in: 3, out: 15 },
                  { in: 4, out: null },
                  { in: null, out: 30 },
                ],
                caption: "Same machine, every row.",
              },
            },
            equation: "4 × 5 = 20 and 30 ÷ 5 = 6",
          },
        ],
        // --- YOUR TURN: B (forward), C (reverse), D (detective), E (gaps) ---
        practice: [
          {
            // Stage B — forward
            prompt: "The rule is <strong>+5</strong>. The machine runs IN: 7. What pops out?",
            viz: {
              type: "functionTable",
              params: {
                rule: { op: "+", n: 5 },
                rows: [{ in: 7, out: null }],
                machine: { in: 7, out: null, showOut: true },
                activeRowIdx: 0,
              },
            },
            options: [12, 13, 35],
            answer: 12,
            hint: "The IN is 7. The machine adds 5.", why: "7 + 5 = 12.",
          },
          {
            // Stage B — forward (multiplication, builds on ×)
            prompt: "The rule is <strong>×10</strong>. IN: 6. What's the OUT?",
            viz: {
              type: "functionTable",
              params: {
                rule: { op: "×", n: 10 },
                rows: [{ in: 6, out: null }],
                machine: { in: 6, out: null, showOut: true },
                activeRowIdx: 0,
              },
            },
            options: [16, 60, 600],
            answer: 60,
            hint: "6 goes in and becomes 6 tens. How much is 6 tens?", why: "6 × 10 = 60. That is 6 tens.",
          },
          {
            // Stage C — reverse
            prompt: "The rule is <strong>+4</strong>. The OUT was 11. What went IN?",
            viz: {
              type: "functionTable",
              params: {
                rule: { op: "+", n: 4 },
                rows: [{ in: null, out: 11 }],
                machine: { in: "?", out: 11, showOut: true },
                activeRowIdx: 0,
              },
            },
            options: [6, 7, 15],
            answer: 7,
            hint: "The machine added 4. Undo it: start at 11 and take 4 away.", why: "11 − 4 = 7. Check: 7 + 4 = 11.",
          },
          {
            // Stage D — detective (additive)
            prompt: "Three rows of a table. The rule is hidden. What is it?",
            viz: {
              type: "functionTable",
              params: {
                rule: null,
                rows: [
                  { in: 1, out: 4 },
                  { in: 2, out: 5 },
                  { in: 3, out: 6 },
                ],
              },
            },
            options: ["+3", "×3", "×4"],
            answer: "+3",
            hint: "Look at one row. How much bigger is the OUT than the IN? Check the next row: is it the same?", why: "4 − 1 = 3, 5 − 2 = 3, and 6 − 3 = 3. Every OUT is 3 more than its IN.",
          },
          {
            // Stage D — detective (multiplicative)
            prompt: "Hidden rule again. Look closely: 2→8, 3→12, 5→20.",
            viz: {
              type: "functionTable",
              params: {
                rule: null,
                rows: [
                  { in: 2, out: 8 },
                  { in: 3, out: 12 },
                  { in: 5, out: 20 },
                ],
              },
            },
            options: ["+6", "×4", "×3"],
            answer: "×4",
            hint: "Try one row. 2 times what makes 8? Check your rule on the next row.", why: "2 × 4 = 8, 3 × 4 = 12, and 5 × 4 = 20. The rule works in every row.",
          },
          {
            // Stage E — gaps (rule given, mix of forward + reverse)
            prompt: "The rule is <strong>×2</strong>. Row 3 has a gap. Which IN number is missing?",
            viz: {
              type: "functionTable",
              params: {
                rule: { op: "×", n: 2 },
                rows: [
                  { in: 3, out: 6 },
                  { in: 5, out: 10 },
                  { in: null, out: 14 },
                ],
                activeRowIdx: 2,
              },
            },
            options: [6, 7, 12],
            answer: 7,
            hint: "Go backwards in row 3. What number times 2 makes 14?", why: "14 ÷ 2 = 7. Check: 7 × 2 = 14.",
          },
        ],
      },
    ],
  });
})();
