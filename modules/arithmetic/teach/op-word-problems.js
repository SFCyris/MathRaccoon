/*!
 * Teaching op — Word problems (arithmetic).
 *
 * Distinct pedagogy: this op does NOT teach any computation. It teaches
 * how to READ a story and decide WHICH operation to use. That skill is
 * the single biggest blocker for neurodiverse learners on word problems,
 * because the mental leap from narrative to symbols is the hard part.
 *
 * Strategies walk through the four major problem structures:
 *   - join / separate (add / subtract)
 *   - compare (subtract)
 *   - equal groups (multiply / divide)
 *   - identify the question (what is ACTUALLY being asked)
 *
 * Uses storyProblem viz: the story, a picture of its amounts, operation chips.
 */
(function () {
  MR.Content.registerOp({
    id: "ari-op-word-problems",
    moduleId: "arithmetic",
    label: "Word Problems",
    emoji: "📖",
    tagline: "Turn a story into math.",
    accent: "#c4b5fd",
    strategies: [
      {
        id: "join-separate",
        title: "Joining and Parting",
        subtitle: "Things together? Or going away?",
        emoji: "🤝",
        idea: {
          hook: "Some stories bring things together. Some take things away. Picture the story first. Are things coming together? Add. Are things going away? Subtract. One word alone can trick you, so look at the whole story.",
          viz: { type: "storyProblem", params: {
            scene: "🐿️",
            story: "Squirrel had 6 acorns. Friend gave her 4 more. How many now?",
            chips: ["+", "−", "×", "÷"],
            picture: { type: "barModel", params: { whole: "?", parts: [{ value: 6, label: "had 6" }, { value: 4, label: "got 4" }] } },
            highlight: "+",
          } },
          caption: "The friend's acorns join her acorns. This is an add story.",
        },
        watchMe: [
          { text: "Story 1: 'Bunny had 9 carrots. He ate 3. How many left?'",
            viz: { type: "storyProblem", params: {
              scene: "🐰", story: "Bunny had 9 carrots. He ate 3. How many left?",
              chips: ["+", "−", "×", "÷"],
              picture: { type: "barModel", params: { whole: 9, parts: [{ value: 3, label: "ate 3" }] } },
            } } },
          { text: "He ate some, so carrots go away. We want to know what is left. So we subtract.",
            viz: { type: "storyProblem", params: {
              scene: "🐰", story: "Bunny had 9 carrots. He ate 3. How many left?",
              chips: ["+", "−", "×", "÷"], highlight: "−",
              picture: { type: "barModel", params: { whole: 9, parts: [{ value: 3, label: "ate 3" }] } },
            } } },
          { text: "So we do 9 − 3 = 6. Bunny has 6 carrots.",
            viz: { type: "storyProblem", params: {
              scene: "🐰", story: "Bunny had 9 carrots. He ate 3. Now 6 are left.", chips: ["+", "−", "×", "÷"], highlight: "−",
              picture: { type: "barModel", params: { whole: 9, parts: [{ value: 3, label: "ate 3" }, { value: 6, label: "6 left" }] } },
            } },
            equation: "9 − 3 = 6" },
          { text: "In a story like this, ask: Do things come together? Then add. Do things go away? Then subtract. Read the whole story, not one word." },
        ],
        practice: [
          {
            prompt: "'Fox spotted 8 leaves, then 5 MORE leaves fluttered down.' Which operation?",
            viz: { type: "storyProblem", params: {
              scene: "🦊", story: "Fox spotted 8 leaves, then 5 MORE leaves fluttered down.",
              chips: ["+", "−", "×", "÷"],
              picture: { type: "barModel", params: { whole: "?", parts: [{ value: 8, label: "8 leaves" }, { value: 5, label: "5 more" }] } },
            } },
            options: ["+", "−", "×"],
            answer: "+",
            hint: "Look at the picture. 5 more leaves are next to the 8 leaves. Does Fox see more leaves now, or fewer?",
            why: "The 5 leaves join the 8 leaves. Things come together, so we add.",
          },
          {
            prompt: "'Otter had 12 shells. She gave 7 AWAY.' Which operation?",
            viz: { type: "barModel", params: { whole: 12, parts: [{ value: 7, label: "gave 7" }, { value: 5, label: "?" }] } },
            options: ["+", "−", "×"],
            answer: "−",
            hint: "Look at the picture. Does Otter have more shells now, or fewer?",
            why: "She gave 7 shells away. Things go away, so we subtract.",
          },
        ],
      },
      {
        id: "compare",
        title: "Comparing",
        subtitle: "'How many more?' is still subtract.",
        emoji: "👯",
        idea: {
          hook: "Some stories don't join or part — they compare two amounts. 'How many MORE?' or 'How many FEWER?' Both of those are subtract stories, even though they don't take anything away.",
          viz: { type: "storyProblem", params: {
            scene: "🦝",
            story: "Raccoon has 12 stars. Owl has 7 stars. How many more does Raccoon have?",
            chips: ["+", "−", "×", "÷"],
            picture: { type: "compareBars", params: { a: { name: "Raccoon", value: 12 }, b: { name: "Owl", value: 7 } } },
            highlight: "−",
          } },
          caption: "Nothing is lost. 'How many more' asks for the difference, so subtract.",
        },
        watchMe: [
          { text: "Story: 'Duck has 15 pebbles. Frog has 9. How many fewer does Frog have?'",
            viz: { type: "storyProblem", params: {
              scene: "🦆", story: "Duck has 15 pebbles. Frog has 9. How many fewer does Frog have?",
              chips: ["+", "−"],
              picture: { type: "compareBars", params: { a: { name: "Duck", value: 15 }, b: { name: "Frog", value: 9 } } },
            } } },
          { text: "Both animals keep their pebbles. But we're asked about the DIFFERENCE.",
            viz: { type: "storyProblem", params: {
              scene: "🦆", story: "Duck has 15 pebbles. Frog has 9. How many fewer does Frog have?",
              chips: ["+", "−"], highlight: "−",
              picture: { type: "compareBars", params: { a: { name: "Duck", value: 15 }, b: { name: "Frog", value: 9 } } },
            } } },
          { text: "Subtract to find the gap: 15 − 9 = 6. Frog has 6 fewer.",
            viz: { type: "storyProblem", params: {
              scene: "🦆", story: "Duck has 15 pebbles. Frog has 9. Frog has 6 fewer.", chips: ["+", "−"], highlight: "−",
              picture: { type: "compareBars", params: { a: { name: "Duck", value: 15 }, b: { name: "Frog", value: 9 }, gap: 6 } },
            } },
            equation: "15 − 9 = 6" },
          { text: "We want to know how many more. So we subtract. The empty part next to the shorter bar is the answer." },
        ],
        practice: [
          {
            prompt: "Koala has 20 leaves, Bunny has 14. How many MORE does Koala have?",
            viz: { type: "storyProblem", params: {
              scene: "🐨", story: "Koala has 20, Bunny has 14. How many more does Koala have?",
              chips: ["+", "−"], solved: "−",
              picture: { type: "compareBars", params: { a: { name: "Koala", value: 20 }, b: { name: "Bunny", value: 14 } } },
            } },
            options: [4, 6, 34],
            answer: 6,
            hint: "Look at the empty part next to Bunny's bar. How many leaves would fill it?",
            why: "20 − 14 = 6. Koala has 6 more leaves.",
          },
          {
            prompt: "Mouse is 7 cm tall. Hedgehog is 10 cm tall. How much TALLER is hedgehog?",
            viz: { type: "compareBars", params: { a: { name: "Hedgehog", value: 10 }, b: { name: "Mouse", value: 7 }, unit: "cm" } },
            options: [3, 7, 17],
            answer: 3,
            hint: "Look at the empty part next to Mouse's bar. How many cm is it?",
            why: "10 − 7 = 3. Hedgehog is 3 cm taller.",
          },
        ],
      },
      {
        id: "equal-groups-problem",
        title: "Equal Groups Stories",
        subtitle: "The same number in every group.",
        emoji: "🎁",
        idea: {
          hook: "Look for equal groups: the same number in every group. 4 baskets with 5 berries in each? We want the total, so multiply. 20 berries shared equally into 4 baskets? We know the total, so divide.",
          viz: { type: "storyProblem", params: {
            scene: "🍓",
            story: "Raccoon fills 4 baskets. Each basket holds 5 berries. How many berries in all?",
            chips: ["+", "−", "×", "÷"],
            picture: { type: "equalGroups", params: { groups: 4, size: 5, emoji: "🍓" } },
            highlight: "×",
          } },
          caption: "4 groups with 5 in every group. We want the total, so multiply.",
        },
        watchMe: [
          { text: "Story: 'Bear baked 24 muffins. He put them into 6 boxes, same number in each. How many per box?'",
            viz: { type: "storyProblem", params: {
              scene: "🐻", story: "Bear baked 24 muffins. 6 boxes, same number in each. How many per box?",
              chips: ["×", "÷"],
              picture: { type: "barModel", params: { whole: 24, parts: [{ value: 4, label: "?" }, { value: 4, label: "?" }, { value: 4, label: "?" }, { value: 4, label: "?" }, { value: 4, label: "?" }, { value: 4, label: "?" }] } },
            } } },
          { text: "The total (24) is known. The groups (6) are known. We want how many PER GROUP.",
            viz: { type: "storyProblem", params: {
              scene: "🐻", story: "Bear baked 24 muffins. 6 boxes, same number in each. How many per box?",
              chips: ["×", "÷"], highlight: "÷",
              picture: { type: "barModel", params: { whole: 24, parts: [{ value: 4, label: "?" }, { value: 4, label: "?" }, { value: 4, label: "?" }, { value: 4, label: "?" }, { value: 4, label: "?" }, { value: 4, label: "?" }] } },
            } } },
          { text: "Divide: 24 ÷ 6 = 4. Four muffins per box.",
            viz: { type: "storyProblem", params: {
              scene: "🐻", story: "Bear baked 24 muffins. 6 boxes. 4 muffins in each box.", chips: ["×", "÷"], highlight: "÷",
              picture: { type: "barModel", params: { whole: 24, parts: [{ value: 4, label: "4" }, { value: 4, label: "4" }, { value: 4, label: "4" }, { value: 4, label: "4" }, { value: 4, label: "4" }, { value: 4, label: "4" }] } },
            } },
            equation: "24 ÷ 6 = 4" },
          { text: "In an equal-groups story: if you know the total, divide. If you do not know the total, multiply." },
        ],
        practice: [
          {
            prompt: "Fawn sees 3 rows of flowers. Each row has 7 flowers. How many flowers are there in all?",
            viz: { type: "storyProblem", params: {
              scene: "🦌", story: "3 rows of flowers. 7 flowers in each row. How many in all?",
              chips: ["×", "÷"], solved: "×",
              picture: { type: "array", params: { rows: 3, cols: 7, color: "#ff7a93" } },
            } },
            options: [10, 14, 21],
            answer: 21,
            hint: "3 rows, and 7 in each row. The groups are equal. How do you find them all?",
            why: "3 groups of 7: 3 × 7 = 21.",
          },
          {
            prompt: "Skunk has 18 leaves to share EQUALLY among 3 friends. How many each?",
            viz: { type: "barModel", params: { whole: 18, parts: [{ value: 6, label: "?" }, { value: 6, label: "?" }, { value: 6, label: "?" }] } },
            options: [3, 6, 21],
            answer: 6,
            hint: "The 18 leaves are shared by 3 friends. Everybody gets the same.",
            why: "18 ÷ 3 = 6.",
          },
        ],
      },
      {
        id: "find-the-question",
        title: "Find the Real Question",
        subtitle: "What is the story actually asking?",
        emoji: "🔍",
        idea: {
          hook: "Stories give lots of numbers. But only the LAST sentence — usually ending with a question mark — tells you what to solve. Read that line twice. Ignore what isn't asked.",
          viz: { type: "storyProblem", params: {
            scene: "🦉",
            story: "Owl found 9 feathers on Monday, 4 on Tuesday, and 6 on Wednesday. How many feathers on Monday and Tuesday?",
            chips: ["+", "−"],
            picture: { type: "barChart", params: { yMax: 10, bars: [{ label: "Mon", value: 9 }, { label: "Tue", value: 4 }, { label: "Wed", value: 6, color: "#d6cfe6" }] } },
          } },
          caption: "The question asks about Monday and Tuesday. We do not need Wednesday.",
        },
        watchMe: [
          { text: "Read carefully: 'Owl found 9 on Monday, 4 on Tuesday, 6 on Wednesday. How many on MON and TUE?'",
            viz: { type: "storyProblem", params: {
              scene: "🦉", story: "9 on Mon, 4 on Tue, 6 on Wed. How many on MON and TUE?",
              chips: ["+", "−"],
              picture: { type: "barChart", params: { yMax: 10, bars: [{ label: "Mon", value: 9 }, { label: "Tue", value: 4 }, { label: "Wed", value: 6 }] } },
            } } },
          { text: "Underline the question. What days does it ask about?",
            viz: { type: "storyProblem", params: {
              scene: "🦉", story: "9 on Mon, 4 on Tue, 6 on Wed. How many on MON and TUE?",
              chips: ["+", "−"], highlight: "+",
              picture: { type: "barChart", params: { yMax: 10, bars: [{ label: "Mon", value: 9 }, { label: "Tue", value: 4 }, { label: "Wed", value: 6, color: "#d6cfe6" }] } },
            } } },
          { text: "It asks about Monday and Tuesday. So we do not need Wednesday.",
            equation: "9 + 4 = 13" },
          { text: "Cross out a number only if you do not need it for the question." },
        ],
        practice: [
          {
            prompt: "Panda has 12 bamboo shoots. He gives 3 to a friend and eats 2. How many did he give away?",
            viz: { type: "storyProblem", params: {
              scene: "🐼", story: "Panda had 12 shoots. He gave 3 away. He ate 2.",
              picture: { type: "barChart", params: { yMax: 12, bars: [{ label: "had", value: 12 }, { label: "gave", value: 3 }, { label: "ate", value: 2 }] } },
            } },
            options: [2, 3, 5],
            answer: 3,
            hint: "Read the question again. Which number does it ask about?",
            why: "He gave 3 away. The other numbers are extra.",
          },
          {
            prompt: "Bunny had 10 carrots. He ate 4 and found 2 more. How many did he eat?",
            viz: { type: "storyProblem", params: {
              scene: "🐰", story: "Bunny had 10 carrots. He ate 4. He found 2 more.",
              picture: { type: "barChart", params: { yMax: 10, bars: [{ label: "had", value: 10 }, { label: "ate", value: 4 }, { label: "found", value: 2 }] } },
            } },
            options: [4, 6, 8],
            answer: 4,
            hint: "Read the question again. Which number does it ask about?",
            why: "He ate 4. The other numbers are extra.",
          },
        ],
      },
      {
        id: "two-step",
        title: "Two-Step Stories",
        subtitle: "Two operations, in order.",
        emoji: "🪜",
        idea: {
          hook: "Some stories need TWO math steps. Do the first step. Hold the answer in your head. Then do the second step on that answer. Read the story TWICE if you need to find both questions.",
          viz: { type: "storyProblem", params: {
            scene: "🐻",
            story: "Bear baked 3 trays of 4 muffins each. Then he ate 2. How many left?",
            chips: ["× then −", "+ then ×", "÷ then +"],
            picture: { type: "steps", params: { start: "3 trays", steps: [{ do: "× 4", why: "4 on each", now: 12 }, { do: "− 2", why: "ate", now: 10 }] } },
            highlight: "× then −",
          } },
          caption: "Step 1: 3 × 4 = 12 muffins. Step 2: 12 − 2 = 10. Always: step 1 first, then use that answer in step 2.",
        },
        watchMe: [
          { text: "Story: 'Fox had 5 stamps. He got 3 more, then gave half to a friend.' What's the FIRST step?",
            viz: { type: "storyProblem", params: {
              scene: "🦊", story: "Fox had 5 stamps. He got 3 more, then gave half to a friend.",
              chips: ["+", "÷"],
              picture: { type: "steps", params: { start: "5 stamps", steps: [{ do: "+ 3", why: "got more" }, { do: "÷ 2", why: "gave half" }] } },
            } } },
          { text: "First, find how many he had after getting more: 5 + 3 = 8.",
            viz: { type: "storyProblem", params: {
              scene: "🦊", story: "Step 1: 5 + 3 = 8 stamps.",
              chips: ["+", "÷"], highlight: "+",
              picture: { type: "steps", params: { start: "5 stamps", steps: [{ do: "+ 3", why: "got more", now: 8 }, { do: "÷ 2", why: "gave half" }] } },
            } },
            equation: "5 + 3 = 8" },
          { text: "Now use that 8. Half of 8 is 4. He gave 4 stamps away.",
            viz: { type: "storyProblem", params: {
              scene: "🦊", story: "Step 2: half of 8 is 4. He gave 4 away.",
              chips: ["+", "÷"], highlight: "÷",
              picture: { type: "steps", params: { start: "5 stamps", steps: [{ do: "+ 3", why: "got more", now: 8 }, { do: "÷ 2", why: "gave half", now: 4 }] } },
            } },
            equation: "8 ÷ 2 = 4" },
          { text: "TWO steps: first add, then divide. Each step uses the answer from before." },
          { text: "Trick: underline each step's question. 'GOT MORE' is step 1: add. 'GAVE HALF' is step 2: divide." },
        ],
        practice: [
          {
            prompt: "Bear had 4 honeycombs. He found 3 more. Then he ate 2. How many are left?",
            viz: { type: "steps", params: { start: "4 honeycombs", steps: [{ do: "+ 3", why: "found" }, { do: "− 2", why: "ate" }] } },
            options: [5, 7, 9],
            answer: 5,
            hint: "Step 1: add the ones he found. Step 2: take away the ones he ate.",
            why: "4 + 3 = 7. 7 − 2 = 5.",
          },
          {
            prompt: "Owl caught 2 fish each night for 4 nights. Then she ate 3. How many are left?",
            viz: { type: "steps", params: { start: "4 nights", steps: [{ do: "× 2", why: "2 each night" }, { do: "− 3", why: "ate" }] } },
            options: [3, 5, 8],
            answer: 5,
            hint: "Step 1: find all the fish she caught. Step 2: take away the ones she ate.",
            why: "4 × 2 = 8. 8 − 3 = 5.",
          },
          {
            prompt: "Squirrel found 12 nuts and split them into 3 equal piles. Then she added 2 to one pile. How many are in that pile now?",
            viz: { type: "steps", params: { start: "12 nuts", steps: [{ do: "÷ 3", why: "3 piles" }, { do: "+ 2", why: "added" }] } },
            options: [4, 6, 14],
            answer: 6,
            hint: "Step 1: find how many are in each pile. Step 2: add 2 to one pile.",
            why: "12 ÷ 3 = 4. 4 + 2 = 6.",
          },
        ],
      },
    ],
  });
})();
