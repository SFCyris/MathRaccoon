/*!
 * Teaching op — Unit Conversion (measurement).
 *
 * CCSS 3.MD.A.2: "Measure and estimate liquid volumes and masses of objects
 * using standard units of grams (g), kilograms (kg), and liters (l)."
 * Also touches 4.MD.A.1 — convert between units in the same system.
 *
 * Focus: know which unit fits which thing, and basic conversions between
 * units in the same family (kg↔g, km↔m, L↔mL, ft↔in, hr↔min).
 */
(function () {
  MR.Content.registerOp({
    id: "mea-op-unit-convert",
    moduleId: "measurement",
    label: "Unit Conversion",
    emoji: "🔄",
    tagline: "Big unit. Little unit. Same thing.",
    accent: "#6ee7b7",
    strategies: [
      {
        id: "pick-the-right-unit",
        title: "Pick the Right Unit",
        subtitle: "Big unit for a big thing. Tiny unit for a tiny thing.",
        emoji: "🤔",
        idea: {
          hook: "Match the unit to the size. A playground is long, so we use meters. An ant is tiny, so we use centimeters.",
          viz: { type: "unitScale", params: {
            unitA: { label: "🛝 playground: about 30 m", size: 70, count: 1 },
            unitB: { label: "🐜 ant: about 1 cm", size: 22, count: 1 },
          } },
          caption: "Big units for big things. Small units for small things.",
        },
        watchMe: [
          { text: "Length: a PENCIL is about 7 inches — so we use INCHES (or cm).",
            viz: { type: "ruler", params: { length: 8, unit: "in", item: "✏️", itemLen: 7 } } },
          { text: "Length: a room is about 4 <strong>meters</strong> long. Use meters for big lengths.",
            viz: { type: "ruler", params: { length: 5, unit: "m", item: "🛏️", itemLen: 4 } },
            equation: "Room: about 4 m" },
          { text: "Mass: a full backpack is about 3 <strong>kilograms</strong> (kg). Use kilograms for heavy things.",
            viz: { type: "unitScale", params: { unitA: { label: "🎒 3 kg", size: 60, count: 1 } } },
            equation: "Backpack: about 3 kg" },
          { text: "Liquid: a big water bottle holds about 1 <strong>liter</strong> (L). A few drops of water are about 1 <strong>milliliter</strong> (mL).",
            viz: { type: "capacityJug", params: { capacity: 1, fill: 1, unit: "L" } },
            equation: "1 L = 1000 mL" },
        ],
        practice: [
          {
            prompt: "Which unit is best for the length of your foot?",
            viz: { type: "unitScale", params: { unitA: { label: "🦶 your foot", size: 60, count: 1 }, caption: "Is it a short length or a long one?" } },
            options: ["kilometers", "inches", "liters"],
            answer: "inches",
            hint: "Kilometers are for long trips. Liters are for water. Your foot is short.",
          },
          {
            prompt: "Which unit is best for the weight of a bear?",
            viz: { type: "unitScale", params: {
              unitA: { label: "🐻 a bear", size: 66, count: 1 },
              caption: "Is it heavy or light?",
            } },
            options: ["grams", "kilograms", "milliliters"],
            answer: "kilograms",
            hint: "A bear is heavy. Which of these units is for heavy things?", why: "Kilograms are for heavy things. Grams are for light things.",
          },
          {
            prompt: "Which unit is best for the water in a big bucket?",
            viz: { type: "unitScale", params: { unitA: { label: "🪣 a big bucket", size: 66, count: 1 }, caption: "Is it a lot of water or a little?" } },
            options: ["milliliters", "liters", "grams"],
            answer: "liters",
            hint: "Grams are for weight. A big bucket holds a lot of water. Which water unit is bigger?",
          },
        ],
      },
      {
        id: "big-to-small",
        title: "Big Unit → Small Unit",
        subtitle: "MULTIPLY when going smaller.",
        emoji: "⤵️",
        idea: {
          hook: "When you change to a smaller unit, you need more of them. So the number gets bigger. 1 kg is 1000 g.",
          viz: { type: "unitScale", params: {
            unitA: { label: "1 kg",   size: 64, count: 1 },
            unitB: { label: "1000 g", size: 6,  count: 16 },
            caption: "1 kg = 1000 g",
            note: "Smaller unit → bigger number.",
          } },
        },
        watchMe: [
          { text: "How many GRAMS are in 2 KILOGRAMS? Bigger unit → smaller unit, so number goes UP.",
            viz: { type: "unitScale", params: {
              unitA: { label: "2 kg",     size: 60, count: 2 },
              unitB: { label: "? g",      size: 6,  count: 0 },
              caption: "2 kg = ? g",
            } } },
          { text: "1 kg = 1000 g. So 2 kg = 2 × 1000 = 2000 g.",
            viz: { type: "unitScale", params: {
              unitA: { label: "2 kg",     size: 60, count: 2 },
              unitB: { label: "2000 g",   size: 6,  count: 20 },
              caption: "2 kg = 2000 g",
            } },
            equation: "2 × 1000 = 2000" },
          { text: "How many minutes are in 3 hours? 1 hour is 60 minutes, so multiply by 60.",
            viz: { type: "unitScale", params: {
              unitA: { label: "3 hr",     size: 50, count: 3 },
              unitB: { label: "180 min",  size: 5,  count: 24 },
              caption: "1 hr = 60 min, so 3 × 60 = 180",
            } },
            equation: "3 × 60 = 180" },
          { text: "How many inches are in 2 feet? 1 foot is 12 inches.",
            viz: { type: "ruler", params: { length: 24, unit: "in", item: "📏", itemLen: 24, labelEvery: 12 } },
            equation: "2 × 12 = 24 in" },
          { text: "Pattern: from big unit to small unit, ALWAYS multiply.",
            viz: { type: "functionTable", params: {
              rule: { op: "×", n: 1000 },
              rows: [{ in: 1, out: 1000 }, { in: 2, out: 2000 }, { in: 5, out: 5000 }],
              caption: "kg → g machine: ×1000 every time",
            } } },
        ],
        practice: [
          {
            prompt: "How many mL are in 3 L?",
            viz: { type: "functionTable", params: { rule: { op: "×", n: 1000 }, rows: [{ in: 3, out: null }], machine: { in: 3, out: null, showOut: true }, activeRowIdx: 0 } },
            options: [30, 300, 3000],
            answer: 3000,
            hint: "1 L is 1000 mL. How much are 3 of them?",
            why: "3 × 1000 = 3000.",
          },
          {
            prompt: "How many grams are in 5 kg?",
            viz: { type: "functionTable", params: { rule: { op: "×", n: 1000 }, rows: [{ in: 5, out: null }], machine: { in: 5, out: null, showOut: true }, activeRowIdx: 0 } },
            options: [500, 5000, 50],
            answer: 5000,
            hint: "1 kg is 1000 g. How much are 5 of them?",
            why: "5 × 1000 = 5000.",
          },
          {
            prompt: "How many minutes are in 2 hours?",
            viz: { type: "functionTable", params: { rule: { op: "×", n: 60 }, rows: [{ in: 2, out: null }], machine: { in: 2, out: null, showOut: true }, activeRowIdx: 0 } },
            options: [60, 120, 200],
            answer: 120,
            hint: "1 hour is 60 minutes. How much are 2 of them?",
            why: "2 × 60 = 120.",
          },
          {
            prompt: "How many inches are in 4 feet?",
            viz: { type: "functionTable", params: { rule: { op: "×", n: 12 }, rows: [{ in: 4, out: null }], machine: { in: 4, out: null, showOut: true }, activeRowIdx: 0 } },
            options: [12, 24, 48],
            answer: 48,
            hint: "Every foot is 12 inches. How much is 4 groups of 12?", why: "12 + 12 + 12 + 12 = 48.",
          },
        ],
      },
      {
        id: "small-to-big",
        title: "Small Unit → Big Unit",
        subtitle: "DIVIDE when going bigger.",
        emoji: "⤴️",
        idea: {
          hook: "Going the OTHER way — from smaller to bigger units — means the number gets SMALLER. DIVIDE. Example: 2000 g ÷ 1000 = 2 kg. If some small units are left over, just say how many are left.",
          viz: { type: "unitScale", params: {
            unitA: { label: "2000 g",  size: 6,  count: 20 },
            unitB: { label: "2 kg",    size: 64, count: 2 },
            caption: "2000 g = 2 kg (÷ 1000)",
          } },
        },
        watchMe: [
          { text: "How many hours is 120 minutes? Every hour is 60 minutes.",
            viz: { type: "timeline", params: { start: "0:00", end: "2:00", hops: [], label: "This line is 120 minutes long." } } },
          { text: "Count the groups of 60. There are 2, so 120 minutes is 2 hours.",
            viz: { type: "timeline", params: { start: "0:00", end: "2:00", hops: [{ from: "0:00", to: "1:00", text: "60min" }, { from: "1:00", to: "2:00", text: "60min" }], label: "2 hops of 60 minutes" } },
            equation: "120 ÷ 60 = 2" },
          { text: "A 150-minute movie: how many WHOLE hours fit, with what left over?",
            viz: { type: "timeline", params: { start: "0:00", end: "2:30", hops: [{ from: "0:00", to: "1:00", text: "+60" }, { from: "1:00", to: "2:00", text: "+60" }, { from: "2:00", to: "2:30", text: "+30" }], label: "Two whole hours + 30 min left over" } },
            equation: "150 minutes is 2 whole hours with 30 minutes left over" },
          { text: "2 hours and 30 minutes. The 30 is the leftover (not a whole hour)." },
          { text: "Pattern: small unit to big unit, ALWAYS divide.",
            viz: { type: "functionTable", params: {
              rule: { op: "÷", n: 1000 },
              rows: [{ in: 1000, out: 1 }, { in: 5000, out: 5 }, { in: 8000, out: 8 }],
              caption: "g → kg machine: ÷1000 every time",
            } } },
        ],
        practice: [
          {
            prompt: "How many liters is 5000 mL?",
            viz: { type: "functionTable", params: { rule: { op: "÷", n: 1000 }, rows: [{ in: 5000, out: null }], machine: { in: 5000, out: null, showOut: true }, activeRowIdx: 0 } },
            options: [5, 50, 500],
            answer: 5,
            hint: "1000 mL make 1 L. How many thousands are in 5000?",
            why: "5000 ÷ 1000 = 5.",
          },
          {
            prompt: "How many hours is 180 minutes?",
            viz: { type: "functionTable", params: { rule: { op: "÷", n: 60 }, rows: [{ in: 180, out: null }], machine: { in: 180, out: null, showOut: true }, activeRowIdx: 0 } },
            options: [2, 3, 6],
            answer: 3,
            hint: "Every hour is 60 minutes. How many groups of 60 are in 180?", why: "60 + 60 + 60 = 180. That is 3 groups of 60.",
          },
          {
            prompt: "How many feet is 36 inches?",
            viz: { type: "functionTable", params: { rule: { op: "÷", n: 12 }, rows: [{ in: 36, out: null }], machine: { in: 36, out: null, showOut: true }, activeRowIdx: 0 } },
            options: [2, 3, 4],
            answer: 3,
            hint: "Every foot is 12 inches. How many groups of 12 are in 36?", why: "12 + 12 + 12 = 36. That is 3 groups of 12.",
          },
          {
            prompt: "How many kilograms is 4000 grams?",
            viz: { type: "functionTable", params: { rule: { op: "÷", n: 1000 }, rows: [{ in: 4000, out: null }], machine: { in: 4000, out: null, showOut: true }, activeRowIdx: 0 } },
            options: [4, 40, 400],
            answer: 4,
            hint: "1000 grams make 1 kilogram. How many thousands are in 4000?", why: "There are 4 thousands in 4000, so it is 4 kilograms.",
          },
        ],
      },
      {
        id: "detective-unit",
        title: "Detective — Spot the Conversion",
        subtitle: "Given a pair, find the rule.",
        emoji: "🔍",
        idea: {
          hook: "Every pair of units has a rule. 1 kg = 1000 g, 1 hr = 60 min, 1 ft = 12 in. Look at a few rows of the table and you can find the hidden rule.",
          viz: {
            type: "functionTable",
            params: {
              rule: null,
              rows: [
                { in: 1, out: 60 },
                { in: 2, out: 120 },
                { in: 5, out: 300 },
              ],
              caption: "Hours → Minutes. What is the rule?",
            },
          },
          caption: "IN times what makes OUT? The rule is × that number.",
        },
        watchMe: [
          { text: "The rule is hidden. Look at the first row: 1 becomes 60. What could the rule be?",
            viz: { type: "functionTable", params: { rule: null, rows: [{ in: 1, out: 60 }, { in: 2, out: 120 }, { in: 5, out: 300 }] } } },
          { text: "1 × 60 = 60, so the rule is ×60. Check the next row: 2 × 60 = 120. This is HOURS → MINUTES.",
            viz: { type: "functionTable", params: { rule: { op: "×", n: 60 }, rows: [{ in: 1, out: 60 }, { in: 2, out: 120 }, { in: 5, out: 300 }] } },
            equation: "Rule: × 60" },
          { text: "Here is another hidden rule. 1 becomes 1000. 3 becomes 3000. What could the rule be?",
            viz: { type: "functionTable", params: { rule: null, rows: [{ in: 1, out: 1000 }, { in: 3, out: 3000 }, { in: 5, out: 5000 }] } } },
          { text: "The rule is ×1000. It works for kg → g, km → m, and L → mL.",
            viz: { type: "functionTable", params: { rule: { op: "×", n: 1000 }, rows: [{ in: 1, out: 1000 }, { in: 3, out: 3000 }, { in: 5, out: 5000 }] } },
            equation: "Rule: × 1000" },
        ],
        practice: [
          {
            prompt: "Find the rule: 1 → 1000, 2 → 2000, 5 → 5000.",
            viz: { type: "functionTable", params: { rule: null, rows: [{ in: 1, out: 1000 }, { in: 2, out: 2000 }, { in: 5, out: 5000 }] } },
            options: ["× 10", "× 100", "× 1000"],
            answer: "× 1000",
            hint: "Look at the second row. 2 times what makes 2000?", why: "2 × 1000 = 2000 and 5 × 1000 = 5000. The rule works in every row.",
          },
          {
            prompt: "Find the rule: 1 → 60, 2 → 120, 3 → 180.",
            viz: { type: "functionTable", params: { rule: null, rows: [{ in: 1, out: 60 }, { in: 2, out: 120 }, { in: 3, out: 180 }] } },
            options: ["× 6", "× 60", "× 100"],
            answer: "× 60",
            hint: "Look at the second row. 2 times what makes 120?", why: "2 × 60 = 120 and 3 × 60 = 180. The rule works in every row.",
          },
          {
            prompt: "Find the rule: 1 → 12, 2 → 24, 4 → 48.",
            viz: { type: "functionTable", params: { rule: null, rows: [{ in: 1, out: 12 }, { in: 2, out: 24 }, { in: 4, out: 48 }] } },
            options: ["× 10", "× 12", "× 24"],
            answer: "× 12",
            hint: "Look at the second row. 2 times what makes 24?", why: "2 × 12 = 24 and 4 × 12 = 48. The rule works in every row.",
          },
        ],
      },
    ],
  });
})();
