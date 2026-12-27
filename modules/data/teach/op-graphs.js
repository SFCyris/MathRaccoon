/*!
 * Teaching op — Reading graphs (data).
 */
(function () {
  MR.Content.registerOp({
    id: "dat-op-graphs",
    moduleId: "data",
    label: "Reading Graphs",
    emoji: "📊",
    tagline: "Let the picture tell the story.",
    accent: "#c4b5fd",
    strategies: [
      {
        id: "tallies",
        title: "Tally Marks",
        subtitle: "Count by 5s.",
        emoji: "✋",
        idea: {
          hook: "Tally marks are quick counts. Four single marks, then a slash across for 5. It's the fastest way to count with a pencil.",
          viz: { type: "tally", params: { count: 8, label: "8" } },
          caption: "One bundle of 5, and 3 more. 5 + 3 = 8."
        },
        watchMe: [
          { text: "Count these tallies:",
            viz: { type: "tally", params: { count: 12 } } },
          { text: "Each bundle is 5. Two bundles make 10." },
          { text: "Now add the 2 single marks. 10 + 2 = 12.",
            equation: "5 + 5 + 2 = 12" },
        ],
        practice: [
          {
            prompt: "How many are shown?",
            viz: { type: "tally", params: { count: 7 } },
            options: [5, 6, 7],
            answer: 7,
            hint: "A group with a line across is 5. Count on from there.",
            why: "5 and 2 more make 7.",
          },
          {
            prompt: "How many are shown?",
            viz: { type: "tally", params: { count: 11 } },
            options: [10, 11, 12],
            answer: 11,
            hint: "A group with a line across is 5. Count by 5 first.",
            why: "5, 10, and 1 more make 11.",
          },
        ],
      },
      {
        id: "bar-graph",
        title: "Bar Graphs",
        subtitle: "Taller bar, more stuff.",
        emoji: "📏",
        idea: {
          hook: "A bar graph turns numbers into tall rectangles. A taller bar means more. Compare bars to see which category has the most.",
          viz: { type: "barChart", params: { bars: [
            { label: "🍎", value: 4 }, { label: "🍇", value: 7 }, { label: "🍓", value: 3 },
          ], label: "Favorite fruit" } },
          caption: "Seven kids picked grapes. Grapes wins!"
        },
        watchMe: [
          { text: "Here's a bar graph of book types the forest critters love.",
            viz: { type: "barChart", params: { bars: [
              { label: "fairy", value: 5 }, { label: "mystery", value: 8 }, { label: "science", value: 2 },
            ] } } },
          { text: "Mystery has the tallest bar. That's the favorite.",
            viz: { type: "barChart", params: { highlight: "mystery", bars: [
              { label: "fairy", value: 5 }, { label: "mystery", value: 8 }, { label: "science", value: 2 },
            ] } } },
          { text: "Science has the shortest bar — the fewest fans.",
            viz: { type: "barChart", params: { highlight: "science", bars: [
              { label: "fairy", value: 5 }, { label: "mystery", value: 8 }, { label: "science", value: 2 },
            ] } },
            equation: "Most: mystery. Fewest: science." },
        ],
        practice: [
          {
            prompt: "Which bar is tallest?",
            viz: { type: "barChart", params: { bars: [
              { label: "🐰", value: 4 }, { label: "🦊", value: 9 }, { label: "🦝", value: 6 },
            ] } },
            options: ["🐰", "🦊", "🦝"],
            answer: "🦊",
            hint: "Look at the tops of the bars. Which one goes up the most?",
            why: "The fox bar goes up the most.",
          },
          {
            prompt: "How many voted for 🌟?",
            viz: { type: "barChart", params: { bars: [
              { label: "🌙", value: 3 }, { label: "🌟", value: 7 }, { label: "☁️", value: 5 },
            ] } },
            options: [5, 6, 7],
            answer: 7,
            hint: "Find the star. Go to the top of its bar. Read the number.",
            why: "The top of the star bar is at 7.",
          },
        ],
      },
      {
        id: "reverse-graph",
        title: "Reverse — Numbers Into a Graph",
        subtitle: "Match the data to the picture.",
        emoji: "🔍",
        idea: {
          hook: "A graph shows a list of numbers. Read each bar, and you can write the list.",
          viz: { type: "barChart", params: { bars: [
            { label: "🐰", value: 6 }, { label: "🦊", value: 3 }, { label: "🦝", value: 5 },
          ], label: "🐰 6 · 🦊 3 · 🦝 5" } },
          caption: "The bunny bar goes up to 6. The fox bar goes up to 3. The raccoon bar goes up to 5.",
        },
        watchMe: [
          { text: "Here is a graph. Read each bar. How high does it go?",
            viz: { type: "barChart", params: { bars: [
              { label: "A", value: 4 }, { label: "B", value: 7 }, { label: "C", value: 2 },
            ] } } },
          { text: "A goes up to 4. B goes up to 7. C goes up to 2. So the list is 4, 7, 2.",
            equation: "A: 4 · B: 7 · C: 2" },
          { text: "Try another graph. How high does each bar go?",
            viz: { type: "barChart", params: { bars: [
              { label: "🍎", value: 5 }, { label: "🍌", value: 2 }, { label: "🍇", value: 8 },
            ] } } },
          { text: "The apple bar goes up to 5. The banana bar goes up to 2. The grape bar goes up to 8.",
            equation: "🍎 5 · 🍌 2 · 🍇 8" },
        ],
        practice: [
          { prompt: "A graph shows 🐶: 3 and 🐱: 5. Which bar is TALLER?",
            viz: { type: "barChart", params: { bars: [
              { label: "🐶", value: 3 }, { label: "🐱", value: 5 },
            ] } },
            options: ["🐶", "🐱", "equal"], answer: "🐱",
            hint: "Read the number of each animal. Which number is bigger?",
            why: "5 is more than 3. So the cat bar is taller." },
          { prompt: "Look at the graph. Which list matches it?",
            viz: { type: "barChart", params: { bars: [
              { label: "X", value: 7 }, { label: "Y", value: 4 }, { label: "Z", value: 2 },
            ] } },
            options: ["X: 7, Y: 4, Z: 2", "X: 2, Y: 4, Z: 7", "X: 4, Y: 7, Z: 2"], answer: "X: 7, Y: 4, Z: 2",
            hint: "Start with X. How high does its bar go?" },
          { prompt: "All 3 bars are the same height. What does that tell you about the numbers?",
            viz: { type: "barChart", params: { bars: [
              { label: "A", value: 5 }, { label: "B", value: 5 }, { label: "C", value: 5 },
            ], label: "All bars same height" } },
            options: ["They are all different.", "They are all the same.", "Only two are the same."], answer: "They are all the same.",
            hint: "Read each bar. What number does it go up to?" },
        ],
      },
    ],
  });
})();
