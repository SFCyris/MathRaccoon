/*!
 * Teaching op — Mass (measurement).
 *
 * CCSS 3.MD.2: "Measure and estimate liquid volumes and masses of objects
 * using standard units of grams (g), kilograms (kg), and liters (l)."
 *
 * Distinct pedagogy: mass is estimation + unit intuition, paired with the
 * conversion (1 kg = 1000 g). The point is building a kid's sense for what
 * a gram vs a kilogram FEELS like, then linking that to the right number.
 *
 * Mirrors op-capacity's structure (unit-sense → compare → convert) so kids
 * who learned capacity recognize the pattern.
 */
(function () {
  MR.Content.registerOp({
    id: "mea-op-mass",
    moduleId: "measurement",
    label: "How Much It Weighs",
    emoji: "⚖️",
    tagline: "Grams and kilograms.",
    accent: "#a78bfa",
    strategies: [
      {
        id: "unit-sense-mass",
        title: "Feel the Unit",
        subtitle: "Grams for light things. Kilograms for heavy things.",
        emoji: "🪶",
        idea: {
          hook: "A gram (g) is about as heavy as one paper clip. A kilogram (kg) is about as heavy as a pineapple. The heavy side of a scale goes down.",
          viz: { type: "balance", params: { left: { icon: "🍍", name: "pineapple", amount: "1 kg" }, right: { icon: "📎", name: "paper clip", amount: "1 g" }, tilt: "left" } },
          caption: "Heavy things use kg. Light things use g.",
        },
        watchMe: [
          { text: "Put a pineapple on the scale. It takes 1 kilogram (kg) to make both sides level.",
            viz: { type: "balance", params: { left: { icon: "🍍", name: "pineapple" }, right: { icon: "weight", name: "", amount: "1 kg" }, tilt: "even" } },
            equation: "Pineapple: about 1 kg" },
          { text: "One grape is light. It takes only 5 grams (g) to make both sides level.",
            viz: { type: "balance", params: { left: { icon: "grape", name: "one grape" }, right: { icon: "weight", name: "", amount: "5 g" }, tilt: "even" } },
            equation: "Grape: about 5 g" },
          { text: "Heavy things use kg. A full backpack is about 3 kg. A big dog is about 30 kg.",
            viz: { type: "unitScale", params: { unitA: { label: "🎒 3 kg", size: 60, count: 1 }, unitB: { label: "🐕 30 kg", size: 60, count: 1 } } },
            equation: "Heavy: use kg" },
          { text: "Light things use g. A nickel is 5 g. A pencil is about 6 g.",
            viz: { type: "unitScale", params: { unitA: { label: "🪙 5 g", size: 40, count: 1 }, unitB: { label: "✏️ 6 g", size: 46, count: 1 } } },
            equation: "Light: use g" },
        ],
        practice: [
          {
            prompt: "Which unit do we use to weigh a big dog?",
            viz: { type: "unitScale", params: {
              unitA: { label: "🐕 a big dog", size: 66, count: 1 },
              caption: "Is it heavy or light?",
            } },
            options: ["g", "kg"],
            answer: "kg",
            hint: "Is it heavy or light to lift?",
            why: "A big dog is heavy. For heavy things, use kilograms (kg).",
          },
          {
            prompt: "Which unit do we use to weigh one paper clip?",
            viz: { type: "unitScale", params: {
              unitA: { label: "📎 one paper clip", size: 30, count: 1 },
              caption: "Is it heavy or light?",
            } },
            options: ["g", "kg"],
            answer: "g",
            hint: "Is it heavy or light to lift?",
            why: "A paper clip is light. For light things, use grams (g).",
          },
          {
            prompt: "Which unit do we use to weigh a bicycle?",
            viz: { type: "unitScale", params: {
              unitA: { label: "🚲 a bicycle", size: 70, count: 1 },
              caption: "Is it heavy or light?",
            } },
            options: ["g", "kg"],
            answer: "kg",
            hint: "Is it heavy or light to lift?",
            why: "A bicycle is heavy. For heavy things, use kilograms (kg).",
          },
          {
            prompt: "Which unit do we use to weigh a feather?",
            viz: { type: "unitScale", params: {
              unitA: { label: "🪶 a feather", size: 40, count: 1 },
              caption: "Is it heavy or light?",
            } },
            options: ["g", "kg"],
            answer: "g",
            hint: "Is it heavy or light to lift?",
            why: "A feather is light. For light things, use grams (g).",
          },
        ],
      },
      {
        id: "compare-mass",
        title: "Comparing Mass",
        subtitle: "Which is heavier?",
        emoji: "⚖️",
        idea: {
          hook: "Bigger does not always mean heavier. A balloon is big, but it is very light. A small rock is heavier.",
          viz: { type: "balance", params: { left: { icon: "🎈", name: "balloon", amount: "5 g", scale: 1.4 }, right: { icon: "🪨", name: "small rock", amount: "400 g", scale: 0.62 }, tilt: "right" } },
          caption: "The heavy side goes down. Here the small rock is heavier.",
        },
        watchMe: [
          { text: "A melon is 3 kg. A bag of nuts is 1500 g. Which is heavier? The units are different.",
            viz: { type: "balance", params: { left: { icon: "🍈", name: "melon", amount: "3 kg" }, right: { icon: "nuts", name: "nuts", amount: "1500 g" }, tilt: "even", locked: true } } },
          { text: "Make the units match. 1 kg is 1000 g, so 3 kg is 3000 g.",
            viz: { type: "balance", params: { left: { icon: "🍈", name: "melon", amount: "3000 g" }, right: { icon: "nuts", name: "nuts", amount: "1500 g" }, tilt: "even", locked: true } },
            equation: "3 × 1000 = 3000" },
          { text: "Now compare grams with grams. 3000 g is more, so the melon is heavier.",
            viz: { type: "balance", params: { left: { icon: "🍈", name: "melon", amount: "3000 g" }, right: { icon: "nuts", name: "nuts", amount: "1500 g" }, tilt: "left" } },
            equation: "3000 > 1500" },
        ],
        practice: [
          {
            prompt: "Which is heavier: a 2 kg book or a 1500 g pillow?",
            viz: { type: "balance", params: { left: { icon: "📘", name: "book", amount: "2 kg" }, right: { icon: "pillow", name: "pillow", amount: "1500 g" }, tilt: "left", label: "Change both to grams first." } },
            options: ["2 kg book", "1500 g pillow", "equal"],
            answer: "2 kg book",
            hint: "First change 2 kg to grams. Then compare.",
            why: "2 kg is 2000 g. 2000 is more than 1500.",
          },
          {
            prompt: "Which is heavier: 800 g of grapes or 1 kg of grapes?",
            viz: { type: "balance", params: { left: { icon: "🍇", name: "grapes", amount: "800 g" }, right: { icon: "🍇", name: "grapes", amount: "1 kg" }, tilt: "right", label: "Change both to grams first." } },
            options: ["800 g", "1 kg", "equal"],
            answer: "1 kg",
            hint: "1 kg is 1000 g. Now compare the two numbers.",
            why: "1000 g is more than 800 g.",
          },
          {
            prompt: "A bag of rice is 2 kg. A bag of sugar is 2000 g. Which is heavier?",
            viz: { type: "balance", params: { left: { icon: "rice", name: "rice", amount: "2 kg" }, right: { icon: "bag", name: "sugar", amount: "2000 g" }, tilt: "even", label: "Change both to grams first." } },
            options: ["rice", "sugar", "equal"],
            answer: "equal",
            hint: "First change 2 kg to grams. Then compare.",
            why: "2 kg is 2000 g. Both bags weigh the same.",
          },
        ],
      },
      {
        id: "kg-g-convert",
        title: "1 kg = 1000 g",
        subtitle: "A thousand grams make one kilogram.",
        emoji: "🔢",
        idea: {
          hook: "One kilogram is the same as 1000 grams. To change kg to g, multiply by 1000.",
          viz: {
            type: "functionTable",
            params: {
              rule: { op: "×", n: 1000 },
              rows: [
                { in: 1, out: 1000 },
                { in: 2, out: 2000 },
                { in: 5, out: 5000 },
              ],
              caption: "kg → g machine: ×1000 every row.",
            },
          },
          caption: "Every kilogram is worth 1000 grams.",
        },
        watchMe: [
          { text: "1 kilogram is the same as 1000 grams. This is the fact to remember.",
            viz: { type: "unitScale", params: {
              unitA: { label: "1 kg",    size: 60, count: 1 },
              unitB: { label: "1000 g",  size: 6,  count: 20 },
              caption: "1 kg = 1000 g",
            } },
            equation: "1 kg = 1000 g" },
          { text: "2 kg is 2 thousands of grams: 2000 g.",
            viz: { type: "unitScale", params: { unitA: { label: "2 kg", size: 60, count: 2 }, unitB: { label: "2000 g", size: 6, count: 20 }, caption: "2 kg = 2000 g" } },
            equation: "2 × 1000 = 2000" },
          { text: "Going the other way, divide by 1000. 4000 g is 4 kg.",
            viz: {
              type: "functionTable",
              params: {
                rule: { op: "÷", n: 1000 },
                rows: [
                  { in: 1000, out: 1 },
                  { in: 4000, out: 4 },
                  { in: 7000, out: 7 },
                ],
                caption: "g → kg machine: ÷1000 every row.",
              },
            },
            equation: "4000 ÷ 1000 = 4" },
        ],
        practice: [
          {
            prompt: "How many grams are in 5 kilograms?",
            viz: { type: "functionTable", params: { rule: { op: "×", n: 1000 }, rows: [{ in: 5, out: null }], machine: { in: 5, out: null, showOut: true }, activeRowIdx: 0 } },
            options: ["50", "500", "5000"],
            answer: "5000",
            hint: "1 kg is 1000 g. 5 kg is 5 thousands.",
          },
          {
            prompt: "How many kilograms is 6000 g?",
            viz: { type: "functionTable", params: { rule: { op: "÷", n: 1000 }, rows: [{ in: 6000, out: null }], machine: { in: 6000, out: null, showOut: true }, activeRowIdx: 0 } },
            options: ["6 kg", "60 kg", "600 kg"],
            answer: "6 kg",
            hint: "How many thousands are in 6000?",
          },
          {
            prompt: "Is 1500 g more or less than 1 kilogram?",
            viz: { type: "balance", params: { left: { icon: "weight", name: "", amount: "1500 g" }, right: { icon: "weight", name: "", amount: "1 kg" }, tilt: "left", label: "1 kg is 1000 g." } },
            options: ["more", "less", "equal"],
            answer: "more",
            hint: "1 kilogram is 1000 g. Now compare the two numbers.",
            why: "1500 g is bigger than 1000 g.",
          },
          {
            prompt: "A bag of flour is 2 kg. How many grams is that?",
            viz: { type: "functionTable", params: { rule: { op: "×", n: 1000 }, rows: [{ in: 2, out: null }], machine: { in: 2, out: null, showOut: true }, activeRowIdx: 0 } },
            options: ["20 g", "200 g", "2000 g"],
            answer: "2000 g",
            hint: "1 kg is 1000 g. 2 kg is 2 thousands.",
          },
        ],
      },
    ],
  });
})();
