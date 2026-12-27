/*!
 * Teaching op — Capacity (measurement).
 *
 * Distinct pedagogy: capacity is estimation, not precision. The point is
 * building intuition for what a milliliter vs a liter FEELS like, and
 * linking unit words to real-world containers. The capacityJug viz shows
 * fill levels rather than abstract numbers.
 *
 * Core moves:
 *   - unit-sense: mL = small (eyedropper), L = medium (bottle), no gallons yet
 *   - compare: when two jugs hold different amounts
 *   - convert: 1 L = 1000 mL, via fill-and-repeat visual
 */
(function () {
  MR.Content.registerOp({
    id: "mea-op-capacity",
    moduleId: "measurement",
    label: "How Much It Holds",
    emoji: "🥛",
    tagline: "Milliliters and liters.",
    accent: "#7dd3fc",
    strategies: [
      {
        id: "unit-sense",
        title: "Feel the Unit",
        subtitle: "mL for small amounts. L for big amounts.",
        emoji: "💧",
        idea: {
          hook: "A milliliter (mL) is tiny. A small spoon holds about 5 mL. A liter (L) is much bigger. A big water bottle holds about 1 L.",
          viz: { type: "capacityJug", params: { capacity: 1, fill: 0.8, unit: "L", label: "1 liter jug, almost full" } },
        },
        watchMe: [
          { text: "This is a 1-liter bottle. Imagine holding it — it's about 4 cups of water.",
            viz: { type: "capacityJug", params: { capacity: 1, fill: 1, unit: "L", label: "1 L: about a big drink bottle" } } },
          { text: "This is about 250 milliliters — a small cup of juice.",
            viz: { type: "capacityJug", params: { capacity: 1000, fill: 0.25, unit: "mL", label: "250 mL: about 1 cup" } } },
          { text: "And 10 mL? That's about two teaspoons — barely a sip.",
            viz: { type: "capacityJug", params: { capacity: 1000, fill: 0.01, unit: "mL", label: "10 mL: about 2 teaspoons" } } },
          { text: "When you see a number, picture it. A 5 L jug? Big — like a picnic jug. A 5 mL dose? Tiny — like medicine." },
        ],
        practice: [
          {
            prompt: "Which unit for a bathtub?",
            viz: { type: "unitScale", params: { unitA: { label: "🛁 a bathtub", size: 70, count: 1 }, caption: "Does it hold a lot or a little?" } },
            options: ["mL", "L"],
            answer: "L",
            hint: "Is it a lot of water or a little?",
            why: "A bathtub holds a lot of water. For a lot, use liters (L).",
          },
          {
            prompt: "Which unit for a spoonful of syrup?",
            viz: { type: "unitScale", params: { unitA: { label: "🥄 a spoonful", size: 46, count: 1 }, caption: "Does it hold a lot or a little?" } },
            options: ["mL", "L"],
            answer: "mL",
            hint: "Is it a lot of syrup or a little?",
            why: "A spoon holds only a little. For a little, use milliliters (mL).",
          },
          {
            prompt: "Which is more: 500 mL or 1 L?",
            viz: { type: "capacityJugPair", params: { left: { capacity: 1000, fill: 0.5, unit: "mL", label: "500 mL" }, right: { capacity: 1000, fill: 1, unit: "mL", label: "1 L" } } },
            options: ["500 mL", "1 L", "equal"],
            answer: "1 L",
            hint: "1 L is 1000 mL. Now compare the two numbers.",
            why: "1000 mL is more than 500 mL.",
          },
        ],
      },
      {
        id: "compare-jugs",
        title: "Comparing Capacity",
        subtitle: "Which holds more?",
        emoji: "⚖️",
        idea: {
          hook: "Taller does not always mean more. This tall glass is thin. This short jug is wide. The wide jug holds more water.",
          viz: { type: "capacityJugPair", params: { left: { capacity: 300, fill: 1, unit: "mL", label: "tall and thin", w: 62, h: 184 }, right: { capacity: 900, fill: 1, unit: "mL", label: "short and wide", w: 158, h: 84 } } },
          caption: "The number at the water line tells you how much is inside.",
        },
        watchMe: [
          { text: "Jug A holds 2 L, half full.",
            viz: { type: "capacityJug", params: { capacity: 2, fill: 0.5, unit: "L", label: "2 L jug, half full: 1 L inside" } } },
          { text: "Jug B holds 1 L, totally full.",
            viz: { type: "capacityJug", params: { capacity: 1, fill: 1, unit: "L", label: "1 L jug, full: 1 L inside" } } },
          { text: "Both have 1 liter inside! Same amount, different-looking jugs.",
            viz: { type: "capacityJugPair", params: { left: { capacity: 2, fill: 0.5, unit: "L" }, right: { capacity: 1, fill: 1, unit: "L" } } },
            equation: "Both jugs: 1 L" },
          { text: "To compare, read the number at the water line. Do not just look at how full the jug is." },
        ],
        practice: [
          {
            prompt: "Jug X: 3 L, filled to 1/3. Jug Y: 2 L, filled to 1/2. Which has MORE?",
            viz: { type: "capacityJugPair", params: { left: { capacity: 3, fill: 1/3, unit: "L", label: "Jug X (3 L, ⅓ full)" }, right: { capacity: 2, fill: 0.5, unit: "L", label: "Jug Y (2 L, half full)" } } },
            options: ["Jug X", "Jug Y", "equal"],
            answer: "equal",
            hint: "Read the number at each water line.",
            why: "1/3 of 3 L is 1 L. 1/2 of 2 L is 1 L. Both have 1 L.",
          },
          {
            prompt: "A full 500 mL bottle vs a half-full 1 L bottle — which is more?",
            viz: { type: "capacityJugPair", params: { left: { capacity: 500, fill: 1, unit: "mL", label: "500 mL bottle, full" }, right: { capacity: 1000, fill: 0.5, unit: "mL", label: "1000 mL bottle, half full" } } },
            options: ["500 mL bottle", "1 L bottle", "equal"],
            answer: "equal",
            hint: "1 L is 1000 mL. How much is half of that?",
            why: "Half of 1000 mL is 500 mL. The bottle has 500 mL too.",
          },
        ],
      },
      {
        id: "mL-L-convert",
        title: "1 L = 1000 mL",
        subtitle: "A thousand milliliters make one liter.",
        emoji: "🔢",
        idea: {
          hook: "One liter is the same as 1000 milliliters. To change L to mL, multiply by 1000.",
          viz: { type: "capacityJug", params: { capacity: 1000, fill: 1, unit: "mL", label: "1000 mL = 1 L" } },
        },
        watchMe: [
          { text: "One liter is the same as 1000 milliliters.",
            viz: { type: "capacityJug", params: { capacity: 1, fill: 1, unit: "L", label: "1 L" } },
            equation: "1 L = 1000 mL" },
          { text: "2 liters is 2 thousands of milliliters: 2000 mL.",
            viz: { type: "capacityJugPair", params: { left: { capacity: 1, fill: 1, unit: "L", label: "1000 mL" }, right: { capacity: 1, fill: 1, unit: "L", label: "1000 mL" } } },
            equation: "2 L = 2000 mL" },
          { text: "Going the other way: 500 mL is half a liter. 250 mL is a quarter.",
            viz: { type: "capacityJug", params: { capacity: 1, fill: 0.25, unit: "L", label: "250 mL = 1/4 L" } } },
          { text: "From L to mL, multiply by 1000. From mL to L, divide by 1000." },
        ],
        practice: [
          {
            prompt: "How many milliliters are in 5 liters?",
            viz: { type: "functionTable", params: { rule: { op: "×", n: 1000 }, rows: [{ in: 5, out: null }], machine: { in: 5, out: null, showOut: true }, activeRowIdx: 0 } },
            options: ["50", "500", "5000"],
            answer: "5000",
            hint: "1 L is 1000 mL. 5 L is 5 thousands.",
          },
          {
            prompt: "How many liters is 3000 mL?",
            viz: { type: "functionTable", params: { rule: { op: "÷", n: 1000 }, rows: [{ in: 3000, out: null }], machine: { in: 3000, out: null, showOut: true }, activeRowIdx: 0 } },
            options: ["3 L", "30 L", "300 L"],
            answer: "3 L",
            hint: "How many thousands are in 3000?",
          },
          {
            prompt: "Is 1500 mL more or less than 1 liter?",
            viz: { type: "capacityJug", params: { capacity: 2, fill: 0.75, unit: "L", label: "1500 mL — bigger or smaller than 1 L?" } },
            options: ["more", "less", "equal"],
            answer: "more",
            hint: "1 L is 1000 mL. Now compare the two numbers.",
            why: "1500 is more than 1000.",
          },
        ],
      },
    ],
  });
})();
