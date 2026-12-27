/*
 * Pool: Plot Party (Data · Arcade)
 * =================================
 * Build a line plot by clicking (or tapping) the scale to add X's.
 * Uses the `linePlot` kind of the dragDrop engine — no typing.
 *
 * FORMAT — each question is a JSON object:
 *   {
 *     "kind":   "linePlot",
 *     "prompt": "Raccoon measured 6 acorns: 2, 3, 3, 4, 5, 3 inches. Plot them!",
 *     "scale":  { "min": 1, "max": 6, "step": 1, "unit": "inches" },
 *     "marks":  [2, 3, 3, 3, 4, 5],
 *     "hint":   "Tap a number to add an X. The child must plot 6 X's total."
 *   }
 *
 * CCSS 3.MD.B.4. Teachers & parents: 12+ recommended.
 */
MR.Pools.register({
  "id": "dat-arcade-plot-party",
  "title": "Plot Party",
  "askedPerRound": 5,
  "questions": [
    { "kind": "linePlot",
      "prompt": "Raccoon measured 6 pinecones: 2, 3, 3, 4, 4, 5 inches. Put an X for each number.",
      "scale": { "min": 1, "max": 6, "step": 1, "unit": "inches" },
      "marks": [2, 3, 3, 4, 4, 5],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 6 X's in all." },

    { "kind": "linePlot",
      "prompt": "Owl weighed 5 mice: 2, 2, 3, 3, 3 oz. Put an X for each number.",
      "scale": { "min": 1, "max": 5, "step": 1, "unit": "oz" },
      "marks": [2, 2, 3, 3, 3],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 5 X's in all." },

    { "kind": "linePlot",
      "prompt": "Kids counted bugs on leaves: 1, 2, 2, 3, 3, 3, 4. Put an X for each number.",
      "scale": { "min": 1, "max": 5, "step": 1, "unit": "bugs" },
      "marks": [1, 2, 2, 3, 3, 3, 4],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 7 X's in all." },

    { "kind": "linePlot",
      "prompt": "Fox measured 6 sticks: 4, 4, 5, 6, 6, 7 cm. Put an X for each number.",
      "scale": { "min": 3, "max": 8, "step": 1, "unit": "cm" },
      "marks": [4, 4, 5, 6, 6, 7],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 6 X's in all." },

    { "kind": "linePlot",
      "prompt": "The class measured their pencils: 4, 5, 5, 5, 6, 6, 7 in. Put an X for each number.",
      "scale": { "min": 3, "max": 8, "step": 1, "unit": "inches" },
      "marks": [4, 5, 5, 5, 6, 6, 7],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 7 X's in all." },

    { "kind": "linePlot",
      "prompt": "Rabbit hopped these many times each day for a week: 3, 4, 4, 5, 5, 5, 6. Put an X for each number.",
      "scale": { "min": 1, "max": 8, "step": 1, "unit": "hops" },
      "marks": [3, 4, 4, 5, 5, 5, 6],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 7 X's in all." },

    { "kind": "linePlot",
      "prompt": "Squirrel's acorn list: 2, 3, 3, 3, 3, 4 inches. Put an X for each number.",
      "scale": { "min": 1, "max": 5, "step": 1, "unit": "inches" },
      "marks": [2, 3, 3, 3, 3, 4],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 6 X's in all." },

    { "kind": "linePlot",
      "prompt": "Daily rainfall in cm: 0, 1, 1, 2, 2, 2, 3. Put an X for each number.",
      "scale": { "min": 0, "max": 4, "step": 1, "unit": "cm" },
      "marks": [0, 1, 1, 2, 2, 2, 3],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 7 X's in all." },

    { "kind": "linePlot",
      "prompt": "Mouse counted nuts per day: 2, 3, 4, 4, 5, 5, 5, 6 nuts. Put an X for each number.",
      "scale": { "min": 1, "max": 7, "step": 1, "unit": "nuts" },
      "marks": [2, 3, 4, 4, 5, 5, 5, 6],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 8 X's in all." },

    { "kind": "linePlot",
      "prompt": "Bird nests with eggs: 1, 2, 2, 3, 3, 4. Put an X for each number.",
      "scale": { "min": 0, "max": 5, "step": 1, "unit": "eggs" },
      "marks": [1, 2, 2, 3, 3, 4],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 6 X's in all." },

    { "kind": "linePlot",
      "prompt": "Readers finished books each week: 1, 2, 2, 3, 3, 3. Put an X for each number.",
      "scale": { "min": 0, "max": 4, "step": 1, "unit": "books" },
      "marks": [1, 2, 2, 3, 3, 3],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 6 X's in all." },

    { "kind": "linePlot",
      "prompt": "Temperatures this week: 68, 70, 70, 72, 72, 72, 74 °F. Put an X for each number.",
      "scale": { "min": 66, "max": 76, "step": 2, "unit": "°F" },
      "marks": [68, 70, 70, 72, 72, 72, 74],
      "hint":  "The line counts by 2s. Start with the first number in the list. Put one X above it. Then do the next one. You need 7 X's in all." },

    { "kind": "linePlot",
      "prompt": "Cat naps per day: 3, 4, 4, 4, 5, 5, 6. Put an X for each number.",
      "scale": { "min": 1, "max": 8, "step": 1, "unit": "naps" },
      "marks": [3, 4, 4, 4, 5, 5, 6],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 7 X's in all." },

    { "kind": "linePlot",
      "prompt": "Hiking distances: 2, 3, 3, 4, 4, 4, 5 miles. Put an X for each number.",
      "scale": { "min": 1, "max": 6, "step": 1, "unit": "miles" },
      "marks": [2, 3, 3, 4, 4, 4, 5],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 7 X's in all." },

    { "kind": "linePlot",
      "prompt": "Baby teeth at the clinic: 4, 5, 5, 6, 6, 6, 7. Put an X for each number.",
      "scale": { "min": 3, "max": 8, "step": 1, "unit": "teeth" },
      "marks": [4, 5, 5, 6, 6, 6, 7],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 7 X's in all." },

    { "kind": "linePlot",
      "prompt": "Library books checked out: 1, 2, 2, 2, 3, 3, 4, 4. Put an X for each number.",
      "scale": { "min": 0, "max": 5, "step": 1, "unit": "books" },
      "marks": [1, 2, 2, 2, 3, 3, 4, 4],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 8 X's in all." },

    { "kind": "linePlot",
      "prompt": "Pumpkin weights: 6, 8, 8, 10, 10, 10, 12 lbs. Put an X for each number.",
      "scale": { "min": 4, "max": 14, "step": 2, "unit": "lbs" },
      "marks": [6, 8, 8, 10, 10, 10, 12],
      "hint":  "The line counts by 2s. Start with the first number in the list. Put one X above it. Then do the next one. You need 7 X's in all." },

    { "kind": "linePlot",
      "prompt": "Class shoe sizes: 2, 2, 3, 3, 3, 4, 5. Put an X for each number.",
      "scale": { "min": 1, "max": 6, "step": 1, "unit": "size" },
      "marks": [2, 2, 3, 3, 3, 4, 5],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 7 X's in all." },

    { "kind": "linePlot",
      "prompt": "Snowfall per day: 0, 1, 1, 2, 2, 3, 3, 3. Put an X for each number.",
      "scale": { "min": 0, "max": 4, "step": 1, "unit": "in" },
      "marks": [0, 1, 1, 2, 2, 3, 3, 3],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 8 X's in all." },

    { "kind": "linePlot",
      "prompt": "Pencil lengths: 5, 6, 6, 7, 7, 7, 8 cm. Put an X for each number.",
      "scale": { "min": 4, "max": 9, "step": 1, "unit": "cm" },
      "marks": [5, 6, 6, 7, 7, 7, 8],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 7 X's in all." },

    { "kind": "linePlot",
      "prompt": "Birdbath visits per hour: 1, 2, 2, 3, 3, 3, 4, 5. Put an X for each number.",
      "scale": { "min": 0, "max": 6, "step": 1, "unit": "birds" },
      "marks": [1, 2, 2, 3, 3, 3, 4, 5],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 8 X's in all." },

    { "kind": "linePlot",
      "prompt": "Lost marbles counted: 1, 1, 2, 2, 2, 2, 3. Put an X for each number.",
      "scale": { "min": 0, "max": 4, "step": 1, "unit": "marbles" },
      "marks": [1, 1, 2, 2, 2, 2, 3],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 7 X's in all." },

    { "kind": "linePlot",
      "prompt": "Bee visits per flower: 3, 4, 4, 5, 5, 5, 6, 7. Put an X for each number.",
      "scale": { "min": 2, "max": 8, "step": 1, "unit": "bees" },
      "marks": [3, 4, 4, 5, 5, 5, 6, 7],
      "hint":  "Start with the first number in the list. Put one X above it. Then do the next one. You need 8 X's in all." }
  ]
});
