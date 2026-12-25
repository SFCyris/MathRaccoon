/*!
 * Teaching op — Phonics & Spelling (reading).
 * Strategies: silent letters, vowel patterns, syllable splits.
 */
(function () {
  MR.Content.registerOp({
    id: "rd-op-phonics",
    moduleId: "reading",
    label: "Phonics & Spelling",
    emoji: "🔤",
    tagline: "Sounds that letters make (and don't make).",
    accent: "#9be8a4",
    strategies: [
      {
        id: "silent-letters",
        title: "Silent Letters",
        subtitle: "Letters that hide.",
        emoji: "🤫",
        idea: {
          hook: "Some letters are in a word but make no sound. We call them silent letters.",
          viz: {
            type: "exampleList",
            params: {
              definition: "Letters that appear but stay silent.",
              examples: [
                { text: "knock",  note: "the K is silent. It starts with an N sound" },
                { text: "write",   note: "the W is silent — 'rite'" },
                { text: "lamb",    note: "the B is silent — 'lam'" },
                { text: "hour",    note: "the H is silent — sounds like 'our'" },
                { text: "island",  note: "the S is silent — 'eye-land'" },
              ],
            },
          },
          caption: "Often silent: k in kn-, w in wr-, g in gn-, b in -mb, and gh at the end.",
        },
        watchMe: [
          { text: "Say <strong>knee</strong> aloud. Do you hear a K? No. The <strong>K is silent</strong>.",
            viz: { type: "sentence", params: { text: "[k|silent]nee" } } },
          { text: "Say this one. There is no W sound. The <strong>W is silent</strong>.",
            viz: { type: "sentence", params: { text: "[w|silent]rite" } } },
          { text: "Pattern tip: if a word starts with <strong>kn-</strong>, <strong>wr-</strong>, or <strong>gn-</strong>, the first letter is silent.",
            viz: { type: "sentence", params: { text: ["[k]nock", "[w]rap", "[g]nat"] } } },
          { text: "And if a word ends in <strong>-mb</strong> the <strong>B is silent</strong>.",
            viz: { type: "sentence", params: { text: ["lam[b]", "clim[b]", "thum[b]"] } } },
        ],
        practice: [
          { prompt: "Which letter is <strong>silent</strong> in <strong>comb</strong>?",
            viz: { type: "sentence", params: { text: "comb" } },
            options: ["c", "o", "m", "b"], answer: "b",
            hint: "Say the word slowly. Which letter do you not hear?",
            why: "At the end of a word, mb sounds like m. The b is silent." },
          { prompt: "Which letter is <strong>silent</strong> in <strong>gnome</strong>?",
            viz: { type: "sentence", params: { text: "gnome" } },
            options: ["g", "n", "o", "m"], answer: "g",
            hint: "Say the word slowly. Which letter do you not hear?",
            why: "At the start of a word, gn sounds like n. The g is silent." },
        ],
      },
      {
        id: "vowel-patterns",
        title: "Vowel Patterns",
        subtitle: "When vowels team up.",
        emoji: "👥",
        idea: {
          hook: "Vowels (a, e, i, o, u) can team up or work alone. Three common patterns: <strong>silent-e</strong>, <strong>vowel teams</strong>, and <strong>r-controlled</strong> vowels.",
          viz: {
            type: "exampleList",
            params: {
              definition: "Three vowel jobs.",
              examples: [
                { text: "cake",  note: "silent-e — the E at the end makes the A long" },
                { text: "rain",  note: "vowel team 'ai'. You hear a long A. The I is quiet" },
                { text: "star",  note: "r-controlled. The R changes the sound of the A" },
              ],
            },
          },
          caption: "In many vowel teams you hear the first vowel. The second one is quiet.",
        },
        watchMe: [
          { text: "The <strong>E</strong> at the end is silent. It makes the <strong>A</strong> say its own name.",
            viz: { type: "sentence", params: { text: "c[a|long a]k[e|silent]" } } },
          { text: "<strong>AI</strong> is a vowel team. You hear the A. The I is quiet.",
            viz: { type: "sentence", params: { text: "r[ai|vowel team]n" } } },
          { text: "The <strong>R</strong> changes the sound of the A. That is called r-controlled.",
            viz: { type: "sentence", params: { text: "st[ar|r-controlled]" } } },
          { text: "In many vowel teams, you hear the first vowel say its name. This is true for many words, but not for all.",
            viz: { type: "sentence", params: { text: ["r[ai]n", "b[oa]t", "s[ea]t"] } } },
        ],
        practice: [
          { prompt: "What vowel pattern is in <strong>tape</strong>?",
            viz: { type: "sentence", params: { text: "tape" } },
            options: ["silent-e (long a)", "vowel team", "r-controlled", "short a"], answer: "silent-e (long a)",
            hint: "Say the word slowly. Do you hear the e at the end?",
            why: "The e at the end is silent. It makes the a long." },
          { prompt: "What vowel pattern is in <strong>boat</strong>?",
            viz: { type: "sentence", params: { text: "boat" } },
            options: ["oa vowel team", "silent-e", "r-controlled", "short o"], answer: "oa vowel team",
            hint: "Look for two vowels next to each other." },
        ],
      },
      {
        id: "syllables",
        title: "Syllable Splits",
        subtitle: "Break big words into beats.",
        emoji: "🥁",
        idea: {
          hook: "A syllable is one beat of a word. Clap as you say a word — each clap is a syllable. Splitting long words into syllables makes them easy to read.",
          viz: {
            type: "exampleList",
            params: {
              definition: "Each vowel sound makes one syllable.",
              examples: [
                { text: "cat",       note: "1 syllable — cat" },
                { text: "pen•cil",   note: "2 syllables — pen + cil" },
                { text: "but•ter•fly", note: "3 syllables — but + ter + fly" },
                { text: "el•e•phant", note: "3 syllables — el + e + phant" },
              ],
            },
          },
          caption: "Every syllable has a vowel sound.",
        },
        watchMe: [
          { text: "Clap once for each beat as you say it. <strong>Three claps</strong>, three syllables.",
            viz: { type: "sentence", params: { text: "[but|clap] [ter|clap] [fly|clap]" } } },
          { text: "We show the splits with dots: <strong>but•ter•fly</strong>.",
            viz: { type: "sentence", params: { text: "but•ter•fly" } } },
          { text: "Tip: when two consonants sit between two vowels, split <strong>between</strong> them.",
            viz: { type: "sentence", params: { text: "na[p]•[k]in" } } },
          { text: "One consonant between two vowels? Try to split <strong>before</strong> it: ro•bot. If the word sounds wrong, split after it: cab•in.",
            viz: { type: "sentence", params: { text: ["r[o]•[b]ot", "ca[b]•[i]n"] } } },
          { text: "Try it on long words. Read one beat at a time, then put the beats together.",
            viz: { type: "sentence", params: { text: "[el] [e] [phant]" } } },
        ],
        practice: [
          { prompt: "How do you split <strong>pencil</strong> into syllables?",
            viz: { type: "sentence", params: { text: "pencil" } },
            options: ["pen•cil", "pe•ncil", "p•encil"], answer: "pen•cil", hint: "Clap the word. Then look at the two letters between the vowels: n and c.",
            why: "Two consonants, n and c. Split between them." },
          { prompt: "How do you split <strong>robot</strong> into syllables?",
            viz: { type: "sentence", params: { text: "robot" } },
            options: ["ro•bot", "rob•ot", "r•obot"], answer: "ro•bot", hint: "Clap the word. Say the first part. Is the o long?",
            why: "One consonant, b. The first o is long, so split before the b." },
        ],
      },
    ],
  });
})();
