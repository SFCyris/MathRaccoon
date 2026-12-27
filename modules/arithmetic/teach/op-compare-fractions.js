/*!
 * Teaching op — Compare fractions (arithmetic).
 *
 * Distinct from the small "compare" strategy inside op-fractions: this op
 * goes deep on the four main comparison tools a 3rd/4th grader needs, with
 * a separate strategy for each — because "just look at the number" is a
 * trap when denominators differ.
 *
 * Strategies:
 *   - same-denom (count pieces)
 *   - same-numer (bigger denom = smaller piece — the classic gotcha)
 *   - half-benchmark (is it < 1/2, = 1/2, or > 1/2?)
 *   - side-by-side (visual bar lineup when you're stuck)
 */
(function () {
  MR.Content.registerOp({
    id: "ari-op-compare-fractions",
    moduleId: "arithmetic",
    label: "Comparing Fractions",
    emoji: "⚖️",
    tagline: "Which one is bigger?",
    accent: "#a78bfa",
    strategies: [
      {
        id: "same-denom",
        title: "Same Denominator",
        subtitle: "Just count the shaded pieces.",
        emoji: "🟰",
        idea: {
          hook: "When two fractions are cut into the same number of pieces, the one with more shaded pieces is bigger. The pieces are the same size.",
          viz: { type: "fractionBarPair", params: { top: { numer: 4, denom: 6 }, bottom: { numer: 2, denom: 6 } } },
          caption: "All sixths. Just count who shades more.",
        },
        watchMe: [
          { text: "Compare 3/8 and 5/8. Both are out of 8.",
            viz: { type: "fractionBarPair", params: { top: { numer: 3, denom: 8 }, bottom: { numer: 5, denom: 8 } } } },
          { text: "5/8 shades more pieces.",
            viz: { type: "fractionBarPair", params: { top: { numer: 3, denom: 8 }, bottom: { numer: 5, denom: 8 } } } },
          { text: "So 5/8 > 3/8. The pieces are the same size, 5 beats 3.",
            viz: { type: "fractionBarPair", params: { top: { numer: 3, denom: 8 }, bottom: { numer: 5, denom: 8 } } },
            equation: "5/8 > 3/8" },
        ],
        practice: [
          {
            prompt: "Which is bigger, 4/9 or 7/9?",
            viz: { type: "fractionBarPair", params: { top: { numer: 4, denom: 9 }, bottom: { numer: 7, denom: 9 } } },
            options: ["4/9", "7/9", "equal"],
            answer: "7/9",
            hint: "The parts are the same size. Which bar has more parts shaded?",
            why: "The parts are the same size. 7 parts are more than 4 parts.",
          },
          {
            prompt: "Which is smaller, 2/5 or 4/5?",
            viz: { type: "fractionBarPair", params: { top: { numer: 2, denom: 5 }, bottom: { numer: 4, denom: 5 } } },
            options: ["2/5", "4/5", "equal"],
            answer: "2/5",
            hint: "The parts are the same size. Which bar has fewer parts shaded?",
            why: "The parts are the same size. 2 parts are fewer than 4 parts.",
          },
        ],
      },
      {
        id: "same-numer",
        title: "Same Numerator — Watch Out!",
        subtitle: "More pieces means smaller pieces.",
        emoji: "⚠️",
        idea: {
          hook: "1/3 is bigger than 1/6, even though 6 is bigger than 3. A bar cut into 3 parts has bigger parts than a bar cut into 6.",
          viz: { type: "fractionBarPair", params: { top: { numer: 1, denom: 3 }, bottom: { numer: 1, denom: 6 } } },
          caption: "Each bar has 1 part shaded. The part in the top bar is bigger.",
        },
        watchMe: [
          { text: "1/3 of a bar: one out of three big pieces.",
            viz: { type: "fractionBar", params: { denom: 3, num: 1, label: "1/3" } } },
          { text: "1/6 of a bar: one out of six tiny pieces.",
            viz: { type: "fractionBar", params: { denom: 6, num: 1, label: "1/6" } } },
          { text: "Both bars are the same length. The 1/3 piece is much bigger.",
            viz: { type: "fractionBarPair", params: { top: { numer: 1, denom: 3 }, bottom: { numer: 1, denom: 6 } } },
            equation: "1/3 > 1/6" },
          { text: "Rule: when the tops match, the one with the SMALLER bottom is bigger. Fewer pieces → each one is chunkier." },
        ],
        practice: [
          {
            prompt: "Which is bigger, 1/4 or 1/8?",
            viz: { type: "fractionBarPair", params: { top: { numer: 1, denom: 4 }, bottom: { numer: 1, denom: 8 } } },
            options: ["1/4", "1/8", "equal"],
            answer: "1/4",
            hint: "Look at the two bars. Which bar has the bigger pieces?",
            why: "Fewer pieces in the whole means each piece is bigger.",
          },
          {
            prompt: "Which is bigger, 2/5 or 2/10?",
            viz: { type: "fractionBarPair", params: { top: { numer: 2, denom: 5 }, bottom: { numer: 2, denom: 10 } } },
            options: ["2/5", "2/10", "equal"],
            answer: "2/5",
            hint: "The tops are the same. Which pieces are bigger: fifths or tenths?",
            why: "Fifths are bigger pieces than tenths. 2 bigger pieces are more.",
          },
          {
            prompt: "Which is smaller, 3/4 or 3/12?",
            viz: { type: "fractionBarPair", params: { top: { numer: 3, denom: 4 }, bottom: { numer: 3, denom: 12 } } },
            options: ["3/4", "3/12", "equal"],
            answer: "3/12",
            hint: "The tops are the same. Which pieces are smaller: fourths or twelfths?",
            why: "Twelfths are smaller parts. 3 small parts are less than 3 big parts.",
          },
        ],
      },
      {
        id: "half-benchmark",
        title: "The Half Test",
        subtitle: "Is it more or less than 1/2?",
        emoji: "🪙",
        idea: {
          hook: "Look at the middle of the bar. That is one half. If one fraction is more than half and the other is less than half, you know which is bigger.",
          viz: { type: "fractionBar", params: { denom: 2, num: 1, label: "1/2" } },
          caption: "Find the middle of the bar. Does the shaded part reach it?",
        },
        watchMe: [
          { text: "Compare 3/8 and 4/6. The tops are different. The bottoms are different too.",
            viz: { type: "fractionBarPair", params: { top: { numer: 3, denom: 8 }, bottom: { numer: 4, denom: 6 }, half: true, label: "The dark line is one half." } } },
          { text: "Check 3/8. Half of 8 parts is 4 parts. Only 3 are shaded, so 3/8 is less than 1/2.",
            viz: { type: "fractionBarPair", params: { top: { numer: 3, denom: 8 }, bottom: { numer: 1, denom: 2 } } },
            equation: "3/8 < 1/2" },
          { text: "Check 4/6. Half of 6 parts is 3 parts. 4 are shaded, so 4/6 is more than 1/2.",
            viz: { type: "fractionBarPair", params: { top: { numer: 4, denom: 6 }, bottom: { numer: 1, denom: 2 } } },
            equation: "4/6 > 1/2" },
          { text: "3/8 is less than half. 4/6 is more than half. So 4/6 is bigger.",
            viz: { type: "fractionBarPair", params: { top: { numer: 3, denom: 8 }, bottom: { numer: 4, denom: 6 }, half: true } },
            equation: "4/6 > 3/8" },
        ],
        practice: [
          {
            prompt: "Is 2/6 more or less than 1/2?",
            viz: { type: "fractionBarPair", params: { top: { numer: 2, denom: 6 }, bottom: { numer: 1, denom: 2 } } },
            options: ["more", "less", "equal"],
            answer: "less",
            hint: "How many parts are half of 6? How many parts are shaded?",
            why: "Half of 6 parts is 3 parts. Only 2 are shaded.",
          },
          {
            prompt: "Use the half test. Which is bigger, 2/6 or 5/8?",
            viz: { type: "fractionBarPair", params: { top: { numer: 2, denom: 6 }, bottom: { numer: 5, denom: 8 }, half: true, label: "Is each bar more than half, or less?" } },
            options: ["2/6", "5/8", "equal"],
            answer: "5/8",
            hint: "Half of 6 is 3. Half of 8 is 4. Which top number is more than half?",
            why: "2/6 is less than half. 5/8 is more than half.",
          },
        ],
      },
      {
        id: "line-them-up",
        title: "Line Them Up",
        subtitle: "When the other rules don't help.",
        emoji: "📐",
        idea: {
          hook: "You can always draw both fractions on bars of the same length. Put one above the other. The longer shaded part is the bigger fraction.",
          viz: { type: "fractionBarPair", params: { top: { numer: 2, denom: 3 }, bottom: { numer: 3, denom: 4 }, label: "Look at where the shading ends." } },
          caption: "Both bars are the same length. 3/4 goes farther.",
        },
        watchMe: [
          { text: "Compare 2/3 and 3/4. Both are more than half, so draw the bars.",
            viz: { type: "fractionBarPair", params: { top: { numer: 2, denom: 3 }, bottom: { numer: 3, denom: 4 } } } },
          { text: "Look at where the shading ends. 3/4 goes farther to the right.",
            equation: "3/4 > 2/3" },
          { text: "Lining up bars works for any two fractions. The longer-shaded one is bigger." },
        ],
        practice: [
          {
            prompt: "Look at both bars. Which is bigger, 3/5 or 2/3?",
            viz: { type: "fractionBarPair", params: { top: { numer: 3, denom: 5 }, bottom: { numer: 2, denom: 3 } } },
            options: ["3/5", "2/3", "equal"],
            answer: "2/3",
            hint: "Look at where each shaded part ends. Which one goes farther to the right?",
          },
          {
            prompt: "Look at both bars. Which is bigger, 5/6 or 4/5?",
            viz: { type: "fractionBarPair", params: { top: { numer: 5, denom: 6 }, bottom: { numer: 4, denom: 5 } } },
            options: ["5/6", "4/5", "equal"],
            answer: "5/6",
            hint: "Both bars are almost full. Which one has the smaller empty piece?",
            why: "5/6 has the smaller empty piece. So more of the bar is shaded.",
          },
        ],
      },
    ],
  });
})();
