/*!
 * Teaching op — Subtraction (arithmetic).
 * Strategies: count back, count up, think addition, regroup.
 */
(function () {
  MR.Content.registerOp({
    id: "ari-op-subtraction",
    moduleId: "arithmetic",
    label: "Subtraction",
    emoji: "➖",
    tagline: "Let's take apart!",
    accent: "#7dd3fc",
    strategies: [
      {
        id: "count-back",
        title: "Count Back",
        subtitle: "Hop down from the bigger number.",
        emoji: "⬅️",
        idea: {
          hook: "Take-away is like hopping backwards. Start at the bigger number and hop back the smaller number of times.",
          viz: { type: "numberLine", params: { min: 0, max: 12, at: 9, hops: [8, 7], dir: "down", label: "9 − 2 = ?" } },
          caption: "Raccoon hops backwards from 9: 8, 7."
        },
        watchMe: [
          { text: "Let's try 10 − 3. Find 10.",
            viz: { type: "numberLine", params: { min: 0, max: 12, at: 10 } } },
          { text: "Hop back: 9.",
            viz: { type: "numberLine", params: { min: 0, max: 12, at: 9, hops: [9], dir: "down", visited: [10] } } },
          { text: "Hop back again: 8.",
            viz: { type: "numberLine", params: { min: 0, max: 12, at: 8, hops: [9, 8], dir: "down", visited: [10, 9] } } },
          { text: "One more hop: 7. So 10 − 3 = 7.",
            equation: "10 − 3 = 7",
            viz: { type: "numberLine", params: { min: 0, max: 12, at: 7, hops: [9, 8, 7], dir: "down", visited: [10, 9, 8] } } },
        ],
        practice: [
          {
            prompt: "12 − 4 = ?",
            viz: { type: "numberLine", params: { min: 0, max: 14, at: 12 } },
            options: [7, 8, 9],
            answer: 8,
            hint: "Start at 12. Hop back 4 times. Say each number.",
            why: "11, 10, 9, 8. So 12 − 4 = 8."
          },
          {
            prompt: "11 − 3 = ?",
            viz: { type: "numberLine", params: { min: 5, max: 13, at: 11 } },
            options: [7, 8, 9],
            answer: 8,
            hint: "Start at 11, hop back 3 times."
          },
        ],
      },
      {
        id: "count-up",
        title: "Count Up",
        subtitle: "Close the gap.",
        emoji: "🪜",
        idea: {
          hook: "Another way to subtract is to count up from the smaller number to the bigger number. How many hops did it take?",
          viz: { type: "numberLine", params: { min: 0, max: 12, at: 7, hops: [8, 9, 10], label: "10 − 7 = ?" } },
          caption: "From 7 to 10 is 3 hops, so 10 − 7 = 3."
        },
        watchMe: [
          { text: "Try 13 − 9. Find the smaller number, 9.",
            viz: { type: "numberLine", params: { min: 5, max: 15, at: 9 } } },
          { text: "How many hops to 13? Let's count: 10…",
            viz: { type: "numberLine", params: { min: 5, max: 15, at: 10, hops: [10], visited: [9] } } },
          { text: "…11, 12, 13. That's 4 hops.",
            viz: { type: "numberLine", params: { min: 5, max: 15, at: 13, hops: [10, 11, 12, 13], visited: [9, 10, 11, 12] } } },
          { text: "So 13 − 9 = 4.", equation: "13 − 9 = 4" },
        ],
        practice: [
          {
            prompt: "15 − 11 = ? (count up from 11)",
            viz: { type: "numberLine", params: { min: 8, max: 17, at: 11 } },
            options: [3, 4, 5],
            answer: 4,
            hint: "Start at 11. Hop to 15. Count your hops.",
            why: "12, 13, 14, 15. That is 4 hops."
          },
          {
            prompt: "14 − 9 = ?",
            viz: { type: "numberLine", params: { min: 7, max: 16, at: 9 } },
            options: [4, 5, 6],
            answer: 5,
            hint: "Start at 9. Hop to 14. Count your hops.",
            why: "10, 11, 12, 13, 14. That is 5 hops."
          },
        ],
      },
      {
        id: "think-addition",
        title: "Think Addition",
        subtitle: "Use the related addition fact.",
        emoji: "🔄",
        idea: {
          hook: "Every subtraction has an addition twin. If you know 6 + 7 = 13, then you also know 13 − 7 = 6 and 13 − 6 = 7.",
          viz: { type: "factFamily", params: { a: 6, b: 7, product: 13, op: "+", revealCount: 4, mark: 0 } },
          caption: "Four facts share the same trio: 6, 7, 13."
        },
        watchMe: [
          { text: "We want 12 − 5. Think: what plus 5 makes 12?",
            viz: { type: "barModel", params: { whole: 12, parts: [{ value: 5, label: "5" }, { value: 7, label: "?" }] } },
            equation: "5 + ? = 12" },
          { text: "5 + 7 = 12. So the missing part is 7.",
            viz: { type: "barModel", params: { whole: 12, parts: [{ value: 5, label: "5" }, { value: 7, label: "7" }] } },
            equation: "5 + 7 = 12" },
          { text: "That means 12 − 5 = 7.",
            viz: { type: "barModel", params: { whole: 12, parts: [{ value: 5, label: "5" }, { value: 7, label: "7" }] } },
            equation: "12 − 5 = 7" },
        ],
        practice: [
          {
            prompt: "16 − 9 = ? Think: 9 + ? = 16.",
            viz: { type: "barModel", params: { whole: 16, parts: [{ value: 9, label: "9" }, { value: 7, label: "?" }] } },
            options: [6, 7, 8],
            answer: 7,
            hint: "Start at 9. Count up to 16. How many steps?",
            why: "9 + 7 = 16. So 16 − 9 = 7.",
          },
          {
            prompt: "14 − 6 = ? Think: 6 + ? = 14.",
            viz: { type: "barModel", params: { whole: 14, parts: [{ value: 6, label: "6" }, { value: 8, label: "?" }] } },
            options: [7, 8, 9],
            answer: 8,
            hint: "Start at 6. Count up to 14. How many steps?",
            why: "6 + 8 = 14. So 14 − 6 = 8.",
          },
        ],
      },
      {
        id: "open-a-ten",
        title: "Open a Ten",
        subtitle: "Not enough ones? Trade 1 ten.",
        emoji: "🧱",
        idea: {
          hook: "Sometimes there are not enough ones to take away. Then trade 1 ten for 10 ones.",
          viz: { type: "tradeBlocks", params: { rows: [{ tens: 1, label: "10" }, { ones: 10, ring: 10, label: "10" }], across: true, label: "1 ten → 10 ones" } },
          caption: "The number stays the same. It only looks different."
        },
        watchMe: [
          { text: "We want 42 − 17. We need to take away 7 ones. But there are only 2 ones.",
            viz: { type: "tradeBlocks", params: { rows: [{ tens: 4, ones: 2, label: "42" }] } } },
          { text: "Trade 1 ten for 10 ones. Now there are 3 tens and 12 ones. It is still 42.",
            equation: "30 + 12 = 42",
            viz: { type: "tradeBlocks", params: { rows: [{ tens: 3, ones: 12, ring: 10, label: "42" }] } } },
          { text: "Take away 7 ones. 5 ones stay.",
            equation: "12 − 7 = 5",
            viz: { type: "tradeBlocks", params: { rows: [{ tens: 3, ones: 12, goneOnes: 7 }] } } },
          { text: "Take away 1 ten. 2 tens stay. 2 tens and 5 ones make 25.",
            equation: "42 − 17 = 25",
            viz: { type: "tradeBlocks", params: { rows: [{ tens: 3, ones: 12, goneTens: 1, goneOnes: 7 }] } } },
        ],
        practice: [
          {
            prompt: "Try it: 53 − 26 = ?",
            viz: { type: "tradeBlocks", params: { rows: [{ tens: 5, ones: 3, label: "53" }] } },
            options: [27, 33, 37],
            answer: 27,
            hint: "3 ones are not enough. Trade 1 ten: now you have 4 tens and 13 ones.",
            why: "13 − 6 = 7 ones. 4 tens − 2 tens = 2 tens. That makes 27."
          },
          {
            prompt: "One more: 61 − 14 = ?",
            viz: { type: "tradeBlocks", params: { rows: [{ tens: 6, ones: 1, label: "61" }] } },
            options: [47, 53, 57],
            answer: 47,
            hint: "1 one is not enough. Trade 1 ten: now you have 5 tens and 11 ones.",
            why: "11 − 4 = 7 ones. 5 tens − 1 ten = 4 tens. That makes 47."
          },
        ],
      },
    ],
  });
})();
