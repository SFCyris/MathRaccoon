/*!
 * Teaching op — Money (measurement).
 *
 * Distinct pedagogy: coins aren't a computation problem — they're a
 * recognition problem. Kids can add 25 + 10 on paper but fail
 * "a quarter plus a dime" because the values aren't visible. This op
 * starts with the coin→value link, then builds counting (biggest first),
 * then making change via count-up.
 *
 * Uses the coinSet viz throughout.
 */
(function () {
  MR.Content.registerOp({
    id: "mea-op-money",
    moduleId: "measurement",
    label: "Money",
    emoji: "💰",
    tagline: "Coins, bills, and change.",
    accent: "#6ee7b7",
    strategies: [
      {
        id: "coin-values",
        title: "Meet the Coins",
        subtitle: "Learn what each coin is worth.",
        emoji: "🪙",
        idea: {
          hook: "Our coins show their value. Real coins may not show it as a number, so learn each one. Bigger does not always mean more: the dime is smaller than the nickel, but it is worth more.",
          viz: { type: "coinSet", params: { coins: ["penny", "nickel", "dime", "quarter"], label: "1¢ · 5¢ · 10¢ · 25¢" } },
        },
        watchMe: [
          { text: "The penny is copper-colored and worth 1 cent.",
            viz: { type: "coinSet", params: { coins: ["penny"] } } },
          { text: "The nickel is bigger than the dime. It is worth 5 cents.",
            viz: { type: "coinSet", params: { coins: ["nickel"] } } },
          { text: "The dime is the smallest coin. It is worth 10 cents.",
            viz: { type: "coinSet", params: { coins: ["dime"] } } },
          { text: "The quarter is the biggest common coin. 25 cents.",
            viz: { type: "coinSet", params: { coins: ["quarter"] } } },
        ],
        practice: [
          {
            prompt: "Which coin is worth 10¢?",
            viz: { type: "coinSet", params: { coins: ["penny", "nickel", "dime"], label: "Penny · Nickel · Dime" } },
            options: ["penny", "nickel", "dime"],
            answer: "dime",
            hint: "It is the smallest coin.",
          },
          {
            prompt: "Which coin is worth 25¢?",
            viz: { type: "coinSet", params: { coins: ["nickel", "dime", "quarter"], label: "Nickel · Dime · Quarter" } },
            options: ["nickel", "dime", "quarter"],
            answer: "quarter",
            hint: "Look at the numbers on the coins.",
            why: "A quarter is worth 25¢.",
          },
        ],
      },
      {
        id: "count-biggest-first",
        title: "Count Biggest First",
        subtitle: "Quarters, then dimes, then nickels, then pennies.",
        emoji: "📉",
        idea: {
          hook: "When you have a pile of mixed coins, sort them biggest first. Quarters, dimes, nickels, pennies — always that order. It keeps the counting tidy.",
          viz: { type: "coinSet", params: {
            coins: ["quarter", "quarter", "dime", "nickel", "penny", "penny"],
            label: "25¢ + 25¢ + 10¢ + 5¢ + 1¢ + 1¢ = 67¢",
          } },
          caption: "Start with the quarters, work down to pennies.",
        },
        watchMe: [
          { text: "We've got: 1 quarter, 2 dimes, 1 nickel. What's the total?",
            viz: { type: "coinSet", params: { coins: ["quarter", "dime", "dime", "nickel"] } } },
          { text: "Start with the quarter: 25¢.",
            equation: "25¢" },
          { text: "Add the two dimes: 25¢ + 10¢ = 35¢, then 35¢ + 10¢ = 45¢.",
            equation: "25¢ + 10¢ + 10¢ = 45¢" },
          { text: "Add the nickel: 45¢ + 5¢ = 50¢.",
            equation: "Total: 50¢",
            viz: { type: "coinSet", params: { coins: ["quarter", "dime", "dime", "nickel"], label: "50¢" } } },
          { text: "Biggest first keeps the adding easy. You add small amounts to a big number." },
        ],
        practice: [
          {
            prompt: "What's the total: 2 quarters + 1 dime?",
            viz: { type: "coinSet", params: { coins: ["quarter", "quarter", "dime"] } },
            options: ["35¢", "50¢", "60¢"],
            answer: "60¢",
            hint: "Quarters first. How much are 2 quarters? Then add the dime.",
            why: "25 + 25 = 50. 50 + 10 = 60.",
          },
          {
            prompt: "Tap coins to build 33¢. Which coins make 33¢?",
            viz: { type: "interactiveCoinPile", params: { targetCents: 33, label: "Tap a coin to add it. Tap it in your pile to take it away." } },
            options: ["1 quarter, 3 pennies", "1 quarter, 1 nickel, 3 pennies", "3 dimes, 1 nickel"],
            answer: "1 quarter, 1 nickel, 3 pennies",
            hint: "Start with the biggest coin that fits into 33¢. Then find the next one that fits.",
            why: "A quarter is 25¢. A nickel makes 30¢. 3 pennies make 33¢.",
          },
        ],
      },
      {
        id: "count-up-change",
        title: "Making Change",
        subtitle: "Count UP from the price to what was paid.",
        emoji: "🧾",
        idea: {
          hook: "Change is the money you get back. To find it, count up. Start at the price, 37¢. Hop up to what you paid, 50¢.",
          viz: { type: "numberLine", params: { min: 35, max: 50, at: 37, jumps: [{ from: 37, to: 38, text: "1¢" }, { from: 38, to: 39, text: "1¢" }, { from: 39, to: 40, text: "1¢" }, { from: 40, to: 50, text: "10¢" }], print: [35, 37, 40, 45, 50] } },
          caption: "Three pennies get you from 37 to 40. A dime gets you from 40 to 50.",
        },
        watchMe: [
          { text: "The apple costs 44¢. You pay 50¢. How much change?",
            viz: { type: "numberLine", params: { min: 40, max: 50, at: 44, marks: [50], label: "From 44¢ up to 50¢" } } },
          { text: "Start at 44. Hop 1¢ to 45. That is a penny.",
            viz: { type: "numberLine", params: { min: 40, max: 50, at: 44, jumps: [{ from: 44, to: 45, text: "1¢" }] } } },
          { text: "Hop 5¢ to 50. That is a nickel. Now you are at 50.",
            viz: { type: "numberLine", params: { min: 40, max: 50, at: 44, jumps: [{ from: 44, to: 45, text: "1¢" }, { from: 45, to: 50, text: "5¢" }] } } },
          { text: "Add the hops: 1¢ + 5¢ = 6¢. The change is a penny and a nickel.",
            viz: { type: "coinSet", params: { coins: ["penny", "nickel"] } },
            equation: "50¢ − 44¢ = 6¢" },
          { text: "Counting up also shows you which coins to give back." },
        ],
        practice: [
          {
            prompt: "A toy costs 70¢. You pay $1, which is 100¢. How much change do you get?",
            viz: { type: "numberLine", params: { min: 70, max: 100, at: 70, marks: [80, 90, 100], label: "From 70¢ up to 100¢" } },
            options: ["20¢", "30¢", "40¢"],
            answer: "30¢",
            hint: "Count up by tens: 70, 80, 90, 100. How many tens did you hop?",
          },
          {
            prompt: "A snack costs 85¢. You pay $1, which is 100¢. How much change do you get?",
            viz: { type: "numberLine", params: { min: 80, max: 100, at: 85, marks: [90, 95, 100], label: "From 85¢ up to 100¢" } },
            options: ["5¢", "10¢", "15¢"],
            answer: "15¢",
            hint: "First hop to 90. Then hop to 100. Add your hops.",
            why: "5¢ and 10¢ make 15¢.",
          },
        ],
      },
    ],
  });
})();
