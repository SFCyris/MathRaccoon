/*
 * Pool: Word Builder (Reading Raccoon · Arcade)
 * =============================================
 * Drag word blocks into order to assemble a sentence. Uses the dragDrop
 * engine. No typing — just drag & drop (or tap to cycle a word into the
 * next empty slot).
 *
 * FORMAT — each question is a JSON object:
 *   {
 *     "kind":   "arrange",         // always "arrange" for this arcade
 *     "prompt": "Build the sentence.",
 *     "tokens": ["a","fox","is","fast"],  // shown shuffled in the bank
 *     "answer": ["a","fox","is","fast"],  // exact target order
 *     "hint":   "Tip shown pre-answer."
 *   }
 *
 * Good sentences for 3rd-grade practice:
 *  - Simple subject + verb + object ("The raccoon hides acorns.")
 *  - Adjective + noun phrases ("The brave little fox slept.")
 *  - Question form ("Where did the bunny go?")
 *  - Compound using 'and'/'but' ("I like apples and pears.")
 *
 * Teachers & parents: 18+ recommended so each round feels fresh.
 */
MR.Pools.register({
  "id": "reading-arcade-word-builder",
  "title": "Word Builder",
  "askedPerRound": 6,
  "questions": [
    { "kind": "arrange", "pics": ["🦝", "🌰"], "prompt": "Build the sentence.",
      "tokens": ["The", "raccoon", "hides", "acorns."],
      "answer": ["The", "raccoon", "hides", "acorns."],
      "hint":   "Start with the capital word. End with the period." },

    { "kind": "arrange", "pics": ["🦊"], "prompt": "Build the sentence.",
      "tokens": ["fox", "quick", "jumps.", "The"],
      "answer": ["The", "quick", "fox", "jumps."],
      "hint":   "'Quick' tells about the fox. Put it right before 'fox'." },

    { "kind": "arrange", "pics": ["🐿️", "📖"], "prompt": "Build the sentence.",
      "tokens": ["a", "book.", "Pip", "reads"],
      "answer": ["Pip", "reads", "a", "book."],
      "hint":   "First who. Then what Pip does. Then what Pip reads." },

    { "kind": "arrange", "pics": ["🐰", "💤"], "prompt": "Build the sentence.",
      "tokens": ["little", "slept.", "bunny", "The"],
      "answer": ["The", "little", "bunny", "slept."],
      "hint":   "Start with the word that has a capital letter. End with the word that has the period." },

    { "kind": "arrange", "pics": ["🦉", "🤫"], "prompt": "Build the sentence.",
      "tokens": ["are", "Owls", "quiet.", "very"],
      "answer": ["Owls", "are", "very", "quiet."],
      "hint":   "\"Very quiet\" describes the owls." },

    { "kind": "arrange", "pics": ["🐿️", "🌳"], "prompt": "Build the sentence.",
      "tokens": ["the", "climbs", "tree.", "squirrel", "The"],
      "answer": ["The", "squirrel", "climbs", "the", "tree."],
      "hint":   "Two 'the's: one for the squirrel, one for the tree." },

    { "kind": "arrange", "pics": ["🐰", "❓"], "prompt": "Build the question.",
      "tokens": ["Where", "the", "go?", "bunny", "did"],
      "answer": ["Where", "did", "the", "bunny", "go?"],
      "hint":   "Starts with Where. Ends with a question mark." },

    { "kind": "arrange", "pics": ["🍎", "🍐"], "prompt": "Build the sentence.",
      "tokens": ["like", "apples", "and", "pears.", "I"],
      "answer": ["I", "like", "apples", "and", "pears."],
      "hint":   "\"I like __ and __.\" — list two things with 'and'." },

    { "kind": "arrange", "pics": ["⭐", "✨"], "prompt": "Build the sentence.",
      "tokens": ["stars", "shine", "brightly.", "The"],
      "answer": ["The", "stars", "shine", "brightly."],
      "hint":   "'Brightly' tells HOW the stars shine. Put it last." },

    { "kind": "arrange", "pics": ["🐭", "🌳"], "prompt": "Build the sentence.",
      "tokens": ["under", "slept", "tree.", "a", "Mouse"],
      "answer": ["Mouse", "slept", "under", "a", "tree."],
      "hint":   "First who slept. Then where: under something." },

    { "kind": "arrange", "pics": ["🦊", "river"], "prompt": "Build the sentence.",
      "tokens": ["to", "ran", "the", "Fox", "brook."],
      "answer": ["Fox", "ran", "to", "the", "brook."],
      "hint":   "\"to the __\" points toward a place." },

    { "kind": "arrange", "pics": ["☀️"], "prompt": "Build the sentence.",
      "tokens": ["sunny", "day.", "a", "It", "is"],
      "answer": ["It", "is", "a", "sunny", "day."],
      "hint":   "\"It is a __ __.\" — two words describe the day." },

    { "kind": "arrange", "pics": ["🐭", "🧀"], "prompt": "Build the sentence.",
      "tokens": ["love", "cheese.", "Mice"],
      "answer": ["Mice", "love", "cheese."],
      "hint":   "First who. Then 'love'. Then what they love." },

    { "kind": "arrange", "pics": ["🏁"], "prompt": "Build the question.",
      "tokens": ["you", "Are", "ready?"],
      "answer": ["Are", "you", "ready?"],
      "hint":   "This question starts with the word that has a capital letter." },

    { "kind": "arrange", "pics": ["🦝", "🌉"], "prompt": "Build the sentence.",
      "tokens": ["bridge.", "built", "a", "raccoons", "The"],
      "answer": ["The", "raccoons", "built", "a", "bridge."],
      "hint":   "Who built it? Start with The. What did they build? End with the period." },

    { "kind": "arrange", "pics": ["🦦", "river"], "prompt": "Build the sentence.",
      "tokens": ["swim", "Otters", "in", "river.", "the"],
      "answer": ["Otters", "swim", "in", "the", "river."],
      "hint":   "Who? What do they do? Where?" },

    { "kind": "arrange", "pics": ["🐱", "🐭"], "prompt": "Build the sentence.",
      "tokens": ["but", "cat", "sleep.", "The", "hunts,", "mice"],
      "answer": ["The", "cat", "hunts,", "but", "mice", "sleep."],
      "hint":   "First tell about the cat. Then 'but'. Then tell about the mice." },

    { "kind": "arrange", "pics": ["🌳", "🍃"], "prompt": "Build the sentence.",
      "tokens": ["tree", "has", "The", "leaves.", "five"],
      "answer": ["The", "tree", "has", "five", "leaves."],
      "hint":   "'Five' tells how many leaves. It goes right before 'leaves'." },

    { "kind": "arrange", "pics": ["🌙"], "prompt": "Build the sentence.",
      "tokens": ["moon", "rose", "slowly.", "The"],
      "answer": ["The", "moon", "rose", "slowly."],
      "hint":   "'Slowly' tells HOW the moon rose. Put it last." },

    { "kind": "arrange", "pics": ["🌧️"], "prompt": "Build the sentence.",
      "tokens": ["all", "day.", "It", "rained"],
      "answer": ["It", "rained", "all", "day."],
      "hint":   "\"It rained __ __.\" — tell how long." },

    { "kind": "arrange", "pics": ["🐻", "🫐"], "prompt": "Build the sentence.",
      "tokens": ["berries,", "picked", "Bear", "he", "and", "swam."],
      "answer": ["Bear", "picked", "berries,", "and", "he", "swam."],
      "hint":   "Bear did two things. Join them with 'and'. The comma goes before 'and'." }
  ]
});
