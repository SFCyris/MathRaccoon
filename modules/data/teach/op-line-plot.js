/*!
 * Teaching op — Line Plots (data).
 *
 * CCSS 3.MD.B.4: "Generate measurement data by measuring lengths using
 * rulers marked with halves and fourths of an inch. Show the data by
 * making a line plot, where the horizontal scale is marked off in
 * appropriate units — whole numbers, halves, or quarters."
 *
 * Three strategies:
 *   1. WHAT is a line plot? (read one)
 *   2. How to BUILD one (turn a list into a chart)
 *   3. READ it (answer questions — most / fewest / total / difference)
 *
 * Uses the linePlot teaching viz.
 */
(function () {
  MR.Content.registerOp({
    id: "dat-op-line-plot",
    moduleId: "data",
    label: "Line Plots",
    emoji: "line-plot",
    tagline: "X marks the count.",
    accent: "#ff7a93",
    strategies: [
      {
        id: "what-is-line-plot",
        title: "What's a Line Plot?",
        subtitle: "A number line with stacks of X's.",
        emoji: "📏",
        idea: {
          hook: "A line plot is a number line with a column of X's stacked above each number. Each X means one measurement. Where the tallest stack is — that's the most common answer.",
          viz: { type: "linePlot", params: {
            min: 1, max: 6, step: 1, unit: "inches",
            marks: [3, 3, 4, 4, 4, 5, 5, 2, 6],
            label: "Acorn lengths raccoon measured",
          } },
          caption: "4 inches is the tallest stack — the most common length.",
        },
        watchMe: [
          { text: "Raccoon measures 7 acorns. They're 2, 3, 3, 4, 4, 4, and 5 inches long.",
            viz: { type: "linePlot", params: {
              min: 1, max: 6, step: 1, unit: "inches",
              marks: [2, 3, 3, 4, 4, 4, 5],
            } } },
          { text: "Above the number 4, we stacked THREE X's. That's because three acorns were 4 inches.",
            viz: { type: "linePlot", params: {
              min: 1, max: 6, step: 1, unit: "inches",
              marks: [2, 3, 3, 4, 4, 4, 5],
              highlight: 4,
            } },
            equation: "4 inches: 3 acorns" },
          { text: "No acorns were 1 or 6 inches, so those columns are EMPTY. That's okay — empty means zero." },
        ],
        practice: [
          {
            prompt: "How many acorns were 3 inches long?",
            viz: { type: "linePlot", params: {
              min: 1, max: 5, step: 1, unit: "in",
              marks: [2, 3, 3, 3, 4, 4, 5],
              highlight: 3,
            } },
            options: [2, 3, 4],
            answer: 3,
            hint: "Find 3 on the line. How many X's are above it?",
            why: "There are 3 X's above the 3.",
          },
          {
            prompt: "Which length is most common?",
            viz: { type: "linePlot", params: {
              min: 1, max: 6, step: 1, unit: "in",
              marks: [2, 3, 4, 4, 4, 4, 5, 5, 6],
            } },
            options: ["3 in", "4 in", "5 in"],
            answer: "4 in",
            hint: "The tallest stack tells you the most common.",
          },
        ],
      },
      {
        id: "build-a-line-plot",
        title: "Build One Yourself",
        subtitle: "Every number gets one X per measurement.",
        emoji: "✏️",
        idea: {
          hook: "Got a list of measurements? A line plot turns them into a picture. For EACH number in your list, add ONE X above that value on the line. Same number twice? Stack them.",
          viz: { type: "linePlot", params: {
            min: 2, max: 6, step: 1, unit: "cm",
            marks: [3, 5, 3, 4, 5, 3],
            label: "List: 3, 5, 3, 4, 5, 3 → stacks above those numbers",
          } },
          caption: "Three 3's → three X's stacked at 3. Two 5's → two X's stacked at 5.",
        },
        watchMe: [
          { text: "We measured 6 leaves. Here is the list, in inches. The number line is still empty.",
            viz: { type: "linePlot", params: {
              min: 1, max: 6, step: 1, unit: "in",
              marks: [], list: [2, 4, 4, 5, 2, 4], used: 0,
            } } },
          { text: "The first number is 2. Put an X above 2. Cross 2 off the list.",
            viz: { type: "linePlot", params: {
              min: 1, max: 6, step: 1, unit: "in",
              marks: [2], highlight: 2, list: [2, 4, 4, 5, 2, 4], used: 1,
            } } },
          { text: "The next two numbers are 4 and 4. Put 2 X's above 4, one on top of the other.",
            viz: { type: "linePlot", params: {
              min: 1, max: 6, step: 1, unit: "in",
              marks: [2, 4, 4], highlight: 4, list: [2, 4, 4, 5, 2, 4], used: 3,
            } } },
          { text: "Finish the list: 5, 2, 4. Every number becomes one X.",
            viz: { type: "linePlot", params: {
              min: 1, max: 6, step: 1, unit: "in",
              marks: [2, 4, 4, 5, 2, 4],
            } },
            equation: "6 values → 6 X's total" },
        ],
        practice: [
          {
            prompt: "Raccoon plotted 5 X's for sticks: 3, 4, 4, 5, 4. How many X's are stacked above 4?",
            viz: { type: "linePlot", params: {
              min: 2, max: 6, step: 1, unit: "in",
              marks: [3, 4, 4, 5, 4], highlight: 4,
            } },
            options: [2, 3, 4],
            answer: 3,
            hint: "Find every 4 in the list. Count them.",
            why: "The list has three 4's. Each one gets an X.",
          },
          {
            prompt: "The list is: 5, 6, 5, 5, 7. Above which number is the TALLEST stack?",
            viz: { type: "linePlot", params: {
              min: 4, max: 8, step: 1, unit: "cm",
              marks: [5, 6, 5, 5, 7],
            } },
            options: [5, 6, 7],
            answer: 5,
            hint: "Count each number in the list. Which one comes most often?",
            why: "5 is there three times. That makes the tallest stack.",
          },
        ],
      },
      {
        id: "read-and-compare",
        title: "Ask Questions",
        subtitle: "Most, fewest, total, how many more?",
        emoji: "🔎",
        idea: {
          hook: "Once you've made a line plot, you can answer questions fast: which length appears most? fewest? how many were shorter than 5? TOTAL number of measurements (count ALL the X's)?",
          viz: { type: "linePlot", params: {
            min: 1, max: 6, step: 1, unit: "in",
            marks: [2, 3, 3, 3, 4, 4, 5, 5, 5, 5, 6],
            label: "11 measurements total",
          } },
          caption: "Count all X's for the total (11). The tallest stack is at 5 in.",
        },
        watchMe: [
          { text: "Look at the plot — acorn lengths.",
            viz: { type: "linePlot", params: {
              min: 2, max: 6, step: 1, unit: "in",
              marks: [2, 3, 3, 4, 4, 4, 4, 5, 6, 6],
            } } },
          { text: "TOTAL acorns: count every X. 1 + 2 + 4 + 1 + 2 = 10.",
            equation: "1 + 2 + 4 + 1 + 2 = 10" },
          { text: "MOST common: the tallest stack is at 4 inches (4 acorns).",
            viz: { type: "linePlot", params: { min: 2, max: 6, step: 1, unit: "in", highlight: 4, marks: [2, 3, 3, 4, 4, 4, 4, 5, 6, 6] } },
            equation: "Most common length: 4 in" },
          { text: "How many MORE acorns were 4 in than 5 in? 4 − 1 = 3.",
            viz: { type: "linePlot", params: { min: 2, max: 6, step: 1, unit: "in", highlight: [4, 5], marks: [2, 3, 3, 4, 4, 4, 4, 5, 6, 6] } },
            equation: "4 − 1 = 3" },
        ],
        practice: [
          {
            prompt: "What's the TOTAL number of X's on this plot?",
            viz: { type: "linePlot", params: {
              min: 1, max: 5, step: 1, unit: "cm",
              marks: [2, 2, 3, 4, 4, 4, 5],
            } },
            options: [5, 6, 7],
            answer: 7,
            hint: "Add the heights of every column together.",
          },
          {
            prompt: "How many MORE measurements were 3 in than 5 in?",
            viz: { type: "linePlot", params: {
              min: 1, max: 6, step: 1, unit: "in",
              marks: [2, 3, 3, 3, 3, 4, 5, 6],
            } },
            options: [1, 2, 3],
            answer: 3,
            hint: "Find the column at 3 inches and the column at 5 inches. Subtract the heights.",
          },
          {
            prompt: "Which length has the fewest X's?",
            viz: { type: "linePlot", params: {
              min: 1, max: 4, step: 1, unit: "in",
              marks: [1, 2, 2, 3, 3, 3, 4, 4],
            } },
            options: ["1 in", "2 in", "4 in"],
            answer: "1 in",
            hint: "Find the column with the fewest X's.",
          },
        ],
      },
    ],
  });
})();
