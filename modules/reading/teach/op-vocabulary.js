/*!
 * Teaching op — Vocabulary (reading).
 * Strategies: prefixes/suffixes, synonyms/antonyms, homophones, context clues.
 */
(function () {
  MR.Content.registerOp({
    id: "rd-op-vocabulary",
    moduleId: "reading",
    label: "Vocabulary",
    emoji: "📖",
    tagline: "Let's build word power!",
    accent: "#b78af0",
    strategies: [
      {
        id: "prefix-suffix",
        title: "Prefixes & Suffixes",
        subtitle: "Small parts, big meaning.",
        emoji: "🧩",
        idea: {
          hook: "A word can have a helper at the front (prefix) or the end (suffix). These little helpers change the whole meaning.",
          viz: {
            type: "wordBreak",
            params: {
              word: "unhappy",
              parts: [
                { text: "un",    role: "prefix" },
                { text: "happy", role: "root"   },
              ],
              gloss: "un- means 'not', so unhappy means not happy",
            },
          },
          caption: "Prefix: a helper at the front. Suffix: a helper at the back.",
        },
        watchMe: [
          {
            text: "Let's try 'redo'. 're-' is a prefix meaning 'again'.",
            viz: { type: "wordBreak", params: { word: "redo", parts: [{ text: "re", role: "prefix" }, { text: "do", role: "root" }], gloss: "re- means 'again', so redo means do again" } },
          },
          {
            text: "Now 'hopeful'. '-ful' is a suffix meaning 'full of'.",
            viz: { type: "wordBreak", params: { word: "hopeful", parts: [{ text: "hope", role: "root" }, { text: "ful", role: "suffix" }], gloss: "-ful means 'full of', so hopeful means full of hope" } },
          },
          {
            text: "And 'hopeless'. '-less' is a suffix meaning 'without'.",
            viz: { type: "wordBreak", params: { word: "hopeless", parts: [{ text: "hope", role: "root" }, { text: "less", role: "suffix" }], gloss: "-less means 'without', so hopeless means without hope" } },
          },
          {
            text: "Common prefixes: un- (not), re- (again), pre- (before), dis- (not). Common suffixes: -ful (full of), -less (without), -er (one who).",
            viz: {
              type: "exampleList",
              params: {
                definition: "Use the helper's meaning plus the root.",
                examples: [
                  { text: "preview",  note: "pre- + view → view BEFORE" },
                  { text: "teacher",  note: "teach + -er → ONE WHO teaches" },
                  { text: "careless", note: "care + -less → WITHOUT care" },
                ],
              },
            },
          },
        ],
        practice: [
          { prompt: "What does <strong>unkind</strong> mean?",
            viz: { type: "wordBreak", params: { word: "unkind", parts: [{ text: "un", role: "prefix" }, { text: "kind", role: "root" }] } },
            options: ["not kind", "very kind", "kind of"], answer: "not kind", hint: "un- means 'not'." },
          { prompt: "What does <strong>fearless</strong> mean?",
            viz: { type: "wordBreak", params: { word: "fearless", parts: [{ text: "fear", role: "root" }, { text: "less", role: "suffix" }] } },
            options: ["full of fear", "without fear", "a little fear"], answer: "without fear", hint: "-less means 'without'." },
        ],
      },
      {
        id: "synonyms-antonyms",
        title: "Synonyms & Antonyms",
        subtitle: "Same-same or total opposites.",
        emoji: "🔄",
        idea: {
          hook: "Synonyms mean almost the SAME. Antonyms mean the OPPOSITE. Knowing these helps you describe things in more colorful ways.",
          viz: {
            type: "exampleList",
            params: {
              definition: "Synonyms: same meaning. Antonyms: opposite meaning.",
              examples: [
                { text: "happy / glad",  note: "synonyms — both mean cheerful" },
                { text: "big / large",   note: "synonyms — both mean large size" },
                { text: "hot / cold",    note: "antonyms — opposites" },
                { text: "up / down",     note: "antonyms — opposites" },
              ],
            },
          },
          caption: "Synonyms pair up. Antonyms face off.",
        },
        watchMe: [
          { text: "'Fast' and 'quick' — both mean moving with speed. Synonyms!",
            viz: { type: "sentence", params: { text: "[fast] means the same as [quick]" } } },
          { text: "'Fast' and 'slow' mean opposite things. They are antonyms.",
            viz: { type: "sentence", params: { text: "[fast] is the opposite of [slow]" } } },
          { text: "Tip: swap one word for the other. If the sentence still means the same, they are <strong>synonyms</strong>. If the meaning flips, they are <strong>antonyms</strong>.",
            viz: { type: "sentence", params: { text: ["The [fast] fox ran.", "The [quick|same meaning] fox ran.", "The [slow|opposite] fox ran."] } } },
        ],
        practice: [
          { prompt: "Which word means the SAME? Pick the synonym.",
            viz: { type: "sentence", params: { text: "[begin] means the same as ___" } },
            options: ["start", "end", "stop"], answer: "start",
            hint: "Put each word into the sentence. Which one says the same?",
            why: "Begin and start mean the same." },
          { prompt: "Which word means the OPPOSITE? Pick the antonym.",
            viz: { type: "sentence", params: { text: "[early] is the opposite of ___" } },
            options: ["soon", "late", "first"], answer: "late", hint: "Early means before the time. Which word means after the time?" },
        ],
      },
      {
        id: "homophones",
        title: "Homophones",
        subtitle: "Sound the same, mean different.",
        emoji: "👯",
        idea: {
          hook: "Some words sound exactly alike but mean totally different things. Pick the right one by checking the meaning of the sentence.",
          viz: {
            type: "exampleList",
            params: {
              definition: "Homophones: sound the same, but have different spellings and meanings.",
              examples: [
                { text: "their",   note: "belongs to them — 'their books'" },
                { text: "there",   note: "a place — 'over there'" },
                { text: "they're", note: "short for 'they are' — 'they're reading'" },
              ],
            },
          },
          caption: "Read the sentence. Which meaning fits?",
        },
        watchMe: [
          { text: "What does the missing word mean here? A place? Belongs to someone? Or 'they are'?",
            viz: { type: "sentence", params: { text: "Look, ___ are the pages!" } } },
          { text: "<strong>There</strong> fits. It points to the place where the pages are.",
            viz: { type: "sentence", params: { text: "Look, [there|a place] are the pages!" } } },
          { text: "Here is another set. <strong>To</strong> shows where you go. <strong>Too</strong> means also. <strong>Two</strong> is the number 2.",
            viz: { type: "sentence", params: { text: ["I walk [to|where] school.", "I want to come, [too|also]!", "I see [two|the number 2] birds."] } } },
          { text: "Tip: If you can say 'they are' in place of the word, use <strong>they're</strong>. If it belongs to them, use <strong>their</strong>. For a place, use <strong>there</strong>.",
            viz: { type: "sentence", params: { text: ["[They're|they are] reading.", "Those are [their|belongs to them] books.", "The books are over [there|a place]."] } } },
        ],
        practice: [
          { prompt: "Which word fills the blank?",
            viz: { type: "sentence", params: { text: "Fox is hungry. Bear is hungry, ___." } },
            options: ["to", "too", "two"], answer: "too",
            hint: "Three words sound the same. Which one means also?",
            why: "Too means also." },
          { prompt: "Which word fills the blank?",
            viz: { type: "sentence", params: { text: "She saw ___ raccoons.", pics: ["🦝", "🦝"] } },
            options: ["to", "too", "two"], answer: "two", hint: "Look at the picture. How many raccoons do you see?",
            why: "Two is the number 2." },
        ],
      },
      {
        id: "context-clues",
        title: "Context Clues",
        subtitle: "Use the sentence to figure it out.",
        emoji: "🔍",
        idea: {
          hook: "Sometimes you find a word you do not know. That is okay. Look at the other words in the sentence. They are clues.",
          viz: {
            type: "sentence",
            params: {
              text: ["The soup was [bland|new word].", "It had [no salt|clue], [no herbs|clue], [no flavor|clue] at all."],
              note: "The clues tell us: bland means it has no taste.",
            },
          },
          caption: "The other words help you find the meaning.",
        },
        watchMe: [
          { text: "Read the sentence. <strong>Serene</strong> is a new word. Which other words can help?",
            viz: { type: "sentence", params: { text: "After the storm, the sky was [serene|new word]: still, bright, and calm." } } },
          { text: "The clues are <strong>still</strong>, <strong>bright</strong>, and <strong>calm</strong>. So serene means calm and peaceful.",
            viz: { type: "sentence", params: { text: "After the storm, the sky was serene: [still|clue], [bright|clue], and [calm|clue]." } } },
          { text: "Look for a word that means the same. Or look for an example that shows the meaning." },
        ],
        practice: [
          {
            prompt: "What does <strong>elated</strong> mean?",
            viz: { type: "sentence", params: { text: ["Sam felt [elated] when he found his puppy.", "He couldn't stop smiling."] } },
            options: ["angry", "very happy", "sleepy"], answer: "very happy",
            hint: "'Couldn't stop smiling' is a clue.",
          },
          {
            prompt: "What does <strong>dilapidated</strong> mean?",
            viz: { type: "sentence", params: { text: ["The old cottage was [dilapidated].", "The roof sagged and the porch had holes."] } },
            options: ["brand new", "falling apart", "freshly painted"], answer: "falling apart",
            hint: "A sagging roof and holes: is that new or broken?",
          },
        ],
      },
    ],
  });
})();
