/*!
 * Teaching op — Pictographs (data).
 *
 * Distinct from op-graphs (which teaches tallies and bar charts). A
 * pictograph is different because one icon may represent MORE than one
 * thing. The scale factor trap (half-icons, reading the key) is the
 * central skill here, and it's not covered by bar charts or tallies.
 *
 * Uses the pictograph viz.
 */
(function () {
  MR.Content.registerOp({
    id: "dat-op-pictograph",
    moduleId: "data",
    label: "Pictographs",
    emoji: "pictograph",
    tagline: "Pictures that count.",
    accent: "#ff7a93",
    strategies: [
      {
        id: "read-one-to-one",
        title: "When Each Icon Means 1",
        subtitle: "Just count the pictures.",
        emoji: "1️⃣",
        idea: {
          hook: "The easiest pictograph is when every little picture stands for exactly one thing. If there are 4 apples in the row, that's 4 apples. Easy.",
          viz: { type: "pictograph", params: {
            rows: [
              { label: "Mon", count: 4, icon: "🍎" },
              { label: "Tue", count: 5, icon: "🍎" },
              { label: "Wed", count: 2, icon: "🍎" },
            ],
            label: "Apples picked each day",
          } },
          caption: "Look at Monday: 4 apple icons mean 4 real apples.",
        },
        watchMe: [
          { text: "Here's a chart of acorns raccoon collected. Each 🌰 means 1 acorn.",
            viz: { type: "pictograph", params: {
              rows: [
                { label: "Mon", count: 4, icon: "🌰" },
                { label: "Tue", count: 2, icon: "🌰" },
                { label: "Wed", count: 6, icon: "🌰" },
              ],
            } } },
          { text: "On Monday: count the icons. 4 acorns.",
            viz: { type: "pictograph", params: { highlight: "Mon", rows: [{ label: "Mon", count: 4, icon: "🌰" }, { label: "Tue", count: 2, icon: "🌰" }, { label: "Wed", count: 6, icon: "🌰" }] } },
            equation: "Monday: 4 acorns" },
          { text: "Wednesday had the most: 6 acorns.",
            viz: { type: "pictograph", params: { highlight: "Wed", rows: [{ label: "Mon", count: 4, icon: "🌰" }, { label: "Tue", count: 2, icon: "🌰" }, { label: "Wed", count: 6, icon: "🌰" }] } },
            equation: "Wednesday: 6 acorns" },
          { text: "Total across all three days: 4 + 2 + 6 = 12 acorns.",
            viz: { type: "pictograph", params: { rows: [{ label: "Mon", count: 4, icon: "🌰" }, { label: "Tue", count: 2, icon: "🌰" }, { label: "Wed", count: 6, icon: "🌰" }] } },
            equation: "4 + 2 + 6 = 12" },
        ],
        practice: [
          {
            prompt: "How many butterflies on Thursday?",
            viz: { type: "pictograph", params: {
              rows: [
                { label: "Wed", count: 2, icon: "🦋" },
                { label: "Thu", count: 5, icon: "🦋" },
                { label: "Fri", count: 3, icon: "🦋" },
              ],
            } },
            options: [3, 5, 10],
            answer: 5,
            hint: "Find Thursday. Count the butterflies in that row.",
            why: "There are 5 butterflies next to Thursday.",
          },
          {
            prompt: "Which day had the fewest fish?",
            viz: { type: "pictograph", params: {
              rows: [
                { label: "Mon", count: 4, icon: "🐟" },
                { label: "Tue", count: 2, icon: "🐟" },
                { label: "Wed", count: 6, icon: "🐟" },
              ],
            } },
            options: ["Mon", "Tue", "Wed"],
            answer: "Tue",
            hint: "Look for the shortest row.",
            why: "Tuesday has the shortest row.",
          },
        ],
      },
      {
        id: "read-the-key",
        title: "Always Check the Key",
        subtitle: "Sometimes one icon means more than one.",
        emoji: "🔑",
        idea: {
          hook: "One picture can stand for more than one thing. Here the key says: each 🐝 means 5 bees. First read the key. Then count.",
          viz: { type: "pictograph", params: {
            rows: [
              { label: "Hive 1", count: 3, icon: "🐝" },
              { label: "Hive 2", count: 5, icon: "🐝" },
            ],
            icon: "🐝",
            scale: 5,
            label: "How many bees in each hive?",
          } },
          caption: "Hive 1 has three 🐝 icons. Each one means 5 bees. 3 × 5 = 15 bees, not 3!",
        },
        watchMe: [
          { text: "A pictograph shows stars collected. Each ⭐ means 2 stars.",
            viz: { type: "pictograph", params: {
              rows: [
                { label: "Owl", count: 4, icon: "⭐" },
                { label: "Fox", count: 3, icon: "⭐" },
              ],
              icon: "⭐", scale: 2,
            } } },
          { text: "Owl's row has 4 icons. Each is worth 2. So 4 × 2 = 8 stars.",
            viz: { type: "pictograph", params: { highlight: "Owl", icon: "⭐", scale: 2, rows: [{ label: "Owl", count: 4, icon: "⭐" }, { label: "Fox", count: 3, icon: "⭐" }] } },
            equation: "4 × 2 = 8" },
          { text: "Fox's row: 3 × 2 = 6 stars.",
            viz: { type: "pictograph", params: { highlight: "Fox", icon: "⭐", scale: 2, rows: [{ label: "Owl", count: 4, icon: "⭐" }, { label: "Fox", count: 3, icon: "⭐" }] } },
            equation: "3 × 2 = 6" },
          { text: "Remember: do not just count the icons. Multiply the icons by the number in the key." },
        ],
        practice: [
          {
            prompt: "Each 🐟 means 10 fish. A row has 4 fish icons. How many real fish?",
            viz: { type: "pictograph", params: {
              rows: [{ label: "Lake", count: 4, icon: "🐟" }],
              icon: "🐟", scale: 10,
            } },
            options: [4, 14, 40],
            answer: 40,
            hint: "One picture is 10 fish. Count by 10, four times.",
            why: "10, 20, 30, 40. 4 × 10 = 40.",
          },
          {
            prompt: "Each 🌸 means 3 flowers. A row has 5 flower icons. How many real flowers?",
            viz: { type: "skipCountPicto", params: { icon: "🌸", scale: 3, count: 5 } },
            options: [8, 15, 35],
            answer: 15,
            hint: "Each icon stands for 3 flowers. Skip-count by 3s along the row.",
          },
        ],
      },
      {
        id: "compare-pictographs",
        title: "Comparing Rows",
        subtitle: "Which row has MORE?",
        emoji: "↕️",
        idea: {
          hook: "Read the key first. Here each picture means 1. So the longer row has more.",
          viz: { type: "pictograph", params: {
            rows: [
              { label: "Bees", count: 3, icon: "🐝" },
              { label: "Ants", count: 7, icon: "🐜" },
            ],
            key: "Key: each picture means 1",
          } },
          caption: "7 ants is more than 3 bees.",
        },
        watchMe: [
          { text: "Two rows, same icon (1 each).",
            viz: { type: "pictograph", params: {
              rows: [
                { label: "Team A", count: 6, icon: "🎯" },
                { label: "Team B", count: 9, icon: "🎯" },
              ],
            } } },
          { text: "Team B has more icons in the row. 9 > 6.",
            viz: { type: "pictograph", params: { highlight: "Team B", rows: [{ label: "Team A", count: 6, icon: "🎯" }, { label: "Team B", count: 9, icon: "🎯" }] } },
            equation: "9 > 6" },
          { text: "Difference: 9 − 6 = 3. Team B has 3 more points than A.",
            equation: "9 − 6 = 3" },
        ],
        practice: [
          {
            prompt: "Looking at the chart, how many MORE apples on Tuesday than Monday?",
            viz: { type: "pictograph", params: {
              rows: [
                { label: "Mon", count: 4, icon: "🍎" },
                { label: "Tue", count: 7, icon: "🍎" },
              ],
            } },
            options: [3, 4, 11],
            answer: 3,
            hint: "Find both rows. How many more pictures does Tuesday have?",
            why: "7 − 4 = 3.",
          },
          {
            prompt: "Each 🍓 means 5 berries. Row 1 has 2 icons. Row 2 has 4 icons. How many more berries in row 2?",
            viz: { type: "pictograph", params: {
              rows: [
                { label: "Row 1", count: 2, icon: "🍓" },
                { label: "Row 2", count: 4, icon: "🍓" },
              ],
              icon: "🍓", scale: 5,
            } },
            options: [2, 10, 20],
            answer: 10,
            hint: "Multiply each row by the key value. Then find the difference between the two totals.",
          },
        ],
      },
    ],
  });
})();
