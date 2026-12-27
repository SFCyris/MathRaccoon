/*!
 * Teaching op — Fractions on a number line (arithmetic).
 *
 * CCSS 3.NF.2 anchor. Distinct pedagogy: fractions as NUMBERS (points on
 * a line), not slices of a circle. Many kids can shade 3/4 of a pie but
 * can't place 3/4 on 0–1. That gap is what this op fixes.
 *
 * Uses the fractionNumline viz exclusively — no pies, no bars. That
 * visual separation reinforces "a fraction is a number."
 */
(function () {
  MR.Content.registerOp({
    id: "ari-op-fractions-numberline",
    moduleId: "arithmetic",
    label: "Fractions on a Number Line",
    emoji: "📏",
    tagline: "Fractions are numbers too.",
    accent: "#7dd3fc",
    strategies: [
      {
        id: "split-the-line",
        title: "Splitting 0 to 1",
        subtitle: "Fourths, eighths — all between 0 and 1.",
        emoji: "✂️",
        idea: {
          hook: "Between 0 and 1 there's a LOT of room. Fractions live there. To find fourths, split the stretch from 0 to 1 into four equal jumps.",
          viz: { type: "fractionNumline", params: { denom: 4, labelEvery: true } },
          caption: "Four equal gaps means each tick is 1/4 farther from zero.",
        },
        watchMe: [
          { text: "Here's the line from 0 to 1. We'll find thirds.",
            viz: { type: "fractionNumline", params: { denom: 3, labelEvery: false } } },
          { text: "Split it into 3 equal parts. It takes 3 equal jumps to get to 1.",
            viz: { type: "fractionNumline", params: { denom: 3, labelEvery: false, jumps: 3 } } },
          { text: "Each tick mark is a fraction. First jump: 1/3. Second: 2/3. Third: 3/3, and that is 1.",
            viz: { type: "fractionNumline", params: { denom: 3, markAt: 2, labelEvery: true, label: "Raccoon stands on 2/3" } } },
          { text: "A fraction can also be a place on a line. 2/3 is 2 jumps of one third from 0." },
        ],
        practice: [
          {
            prompt: "The line from 0 to 1 is split into 5 equal parts. Raccoon starts at 0 and makes 3 jumps. Where does raccoon land?",
            viz: { type: "fractionNumline", params: { denom: 5, markAt: 3, labelEvery: true, jumps: 3 } },
            options: ["1/5", "3/5", "5/3"],
            answer: "3/5",
            hint: "Each jump is 1/5. Count the jumps.",
          },
          {
            prompt: "The line is split into 8 equal parts. Raccoon makes 1 jump from 0. Where does raccoon land?",
            viz: { type: "fractionNumline", params: { denom: 8, markAt: 1, labelEvery: true, jumps: 1 } },
            options: ["0/8", "1/8", "8/1"],
            answer: "1/8",
            hint: "Count the equal parts of the line. How long is one jump?",
            why: "There are 8 equal parts. One jump is one eighth.",
          },
        ],
      },
      {
        id: "equivalent-stops",
        title: "Same Spot, Different Names",
        subtitle: "2/4 and 1/2 are at the same place.",
        emoji: "🪞",
        idea: {
          hook: "Two fractions can name the exact same point on the line. 1/2 and 2/4 both land at the middle of the line. They are equal — just written differently.",
          viz: { type: "fractionNumline", params: { denom: 4, markAt: 2, labelEvery: true, above: 2 } },
          caption: "The top line is cut into halves. The bottom line is cut into fourths. 1/2 and 2/4 line up.",
        },
        watchMe: [
          { text: "Split 0 to 1 into halves. Raccoon stops at 1/2 — the middle.",
            viz: { type: "fractionNumline", params: { denom: 2, markAt: 1, labelEvery: true } } },
          { text: "Now split into fourths. Each jump is smaller, but the MIDDLE is still the middle.",
            viz: { type: "fractionNumline", params: { denom: 4, markAt: 2, labelEvery: true, above: 2 } } },
          { text: "The middle is the 2nd tick of 4. That's 2/4. So 1/2 = 2/4.",
            equation: "1/2 = 2/4" },
          { text: "Split again into eighths — same middle. 4/8 is also 1/2.",
            viz: { type: "fractionNumline", params: { denom: 8, markAt: 4, labelEvery: true, above: 2 } },
            equation: "4/8 = 2/4 = 1/2" },
        ],
        practice: [
          {
            prompt: "Which fraction is at the same spot as 1/2?",
            viz: { type: "fractionNumline", params: { denom: 6, markAt: 3, labelEvery: true, above: 2 } },
            options: ["1/3", "3/6", "2/3"],
            answer: "3/6",
            hint: "Find 1/2 on the top line. Look straight down. Count the sixths.",
          },
          {
            prompt: "Which fraction is at the same spot as 1/4?",
            viz: { type: "fractionNumline", params: { denom: 8, markAt: 2, labelEvery: true, above: 4 } },
            options: ["2/8", "3/8", "4/8"],
            answer: "2/8",
            hint: "Find 1/4 on the top line. Look straight down. Count the eighths.",
          },
        ],
      },
      {
        id: "past-one",
        title: "Going Past 1",
        subtitle: "5/4 is one whole plus a fourth.",
        emoji: "🚶",
        idea: {
          hook: "Fractions don't stop at 1. If you keep walking, 5/4 is one whole step PLUS one more fourth. It's bigger than 1.",
          viz: { type: "fractionNumline", params: { denom: 4, max: 2, markAt: 5, labelEvery: true, label: "5/4 lands just past 1" } },
          caption: "The ticks keep the same size after 1. 5/4 is one full step plus one more fourth.",
        },
        watchMe: [
          { text: "We will find 5/4. That means 5 jumps, and each jump is 1/4.",
            viz: { type: "fractionNumline", params: { denom: 4, max: 2, labelEvery: true } } },
          { text: "Jump 1, 2, 3, 4 — now we're at 1. Still one jump to go.",
            viz: { type: "fractionNumline", params: { denom: 4, max: 2, markAt: 4, labelEvery: true, jumps: 4 } },
            equation: "4/4 = 1" },
          { text: "Keep the same tick-size going past 1. One more jump lands us at 5/4.",
            viz: { type: "fractionNumline", params: { denom: 4, max: 2, markAt: 5, labelEvery: true, jumps: 5 } },
            equation: "5/4 = 1 and 1/4" },
          { text: "So 5/4 is one whole plus a fourth. It's more than 1 but less than 2." },
        ],
        practice: [
          {
            prompt: "Is 7/4 bigger or smaller than 1?",
            viz: { type: "fractionNumline", params: { denom: 4, max: 2, markAt: 7, labelEvery: true } },
            options: ["bigger", "smaller", "equal"],
            answer: "bigger",
            hint: "Look at where 7/4 lands. Is it before, at, or past the 1?",
          },
          {
            prompt: "Which whole number is 5/4 closest to?",
            viz: { type: "fractionNumline", params: { denom: 4, max: 2, markAt: 5, labelEvery: true } },
            options: ["0", "1", "2"],
            answer: "1",
            hint: "Look where 5/4 lands. Which whole number — 0, 1, or 2 — is it closest to?",
          },
        ],
      },
    ],
  });
})();
