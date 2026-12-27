/*!
 * engines/reading.js — reading & ELA problem generators.
 *
 * Modes (choose via cfg.mode, or cfg.modes for a mixed pool):
 *   "vocabulary"    — prefixes/suffixes, synonyms/antonyms, homophones, context clues
 *   "grammar"       — parts of speech, verb tense, subject-verb agreement, punctuation
 *   "phonics"       — silent letters, patterns, syllable splits
 *   "figurative"    — simile / metaphor / idiom meanings
 *   "comprehension" — main idea, inference, sequencing, fact vs. opinion
 *
 * Exposes the standard engine interface:
 *   generate(cfg, qIndex) → { mode, prompt, options, answer, ... }
 *   renderPrompt(p) → HTML
 *   renderVisual(p) → HTML (may be "")
 *   hintFor(p) → string
 *   formatOption(opt, p) → HTML
 *   optionsEqual(a, b, p) → boolean
 */
(function () {
  const { pick, shuffle } = window.MR.Engines.Util;
  // `pics` of a sentence or passage: what it is about, as pictures.
  const scene = (x) => x.pics ? { type: "scene", params: { pics: x.pics } } : null;
  // `like` of a simile or metaphor: the two things it compares, [picture, words].
  const likePair = ([a, b], metaphor = false) => ({ type: "likePair", params: { a: { icon: a[0], text: a[1] }, b: { icon: b[0], text: b[1] }, metaphor } });

  // ---------- BANKS ----------

  // Vocabulary — each entry has a correct answer + three distractors.
  const PREFIXES = [
    { word: "unhappy",    root: "happy",  pre: "un-",  meaning: "not happy",       distractors: ["very happy", "happy again", "the opposite of sad"] },
    { word: "redo",       root: "do",     pre: "re-",  meaning: "do again",        distractors: ["do not", "finish doing", "stop doing"] },
    { word: "preview",    root: "view",   pre: "pre-", meaning: "view before",     distractors: ["view again", "do not view", "view carefully"] },
    { word: "unkind",     root: "kind",   pre: "un-",  meaning: "not kind",        distractors: ["very kind", "kind again", "kind of"] },
    { word: "rebuild",    root: "build",  pre: "re-",  meaning: "build again",     distractors: ["not build", "build first", "stop building"] },
    { word: "dislike",    root: "like",   pre: "dis-", meaning: "not like",        distractors: ["like very much", "like again", "kind of like"] },
    { word: "preheat",    root: "heat",   pre: "pre-", meaning: "heat beforehand", distractors: ["cool down", "heat again", "stop heating"] },
    { word: "unlock",     root: "lock",   pre: "un-",  meaning: "open what is locked", distractors: ["lock again", "lock tightly", "not a lock"] },
  ];

  const SUFFIXES = [
    { word: "hopeful",   root: "hope",   suf: "-ful",  meaning: "full of hope",      distractors: ["without hope", "hope again", "tiny hope"] },
    { word: "hopeless",  root: "hope",   suf: "-less", meaning: "without hope",      distractors: ["full of hope", "a little hope", "hope again"] },
    { word: "careful",   root: "care",   suf: "-ful",  meaning: "full of care",      distractors: ["without care", "care again", "small care"] },
    { word: "careless",  root: "care",   suf: "-less", meaning: "without care",      distractors: ["full of care", "care a lot", "careful"] },
    { word: "painter",   root: "paint",  suf: "-er",   meaning: "one who paints",    distractors: ["full of paint", "without paint", "paint again"] },
    { word: "teacher",   root: "teach",  suf: "-er",   meaning: "one who teaches",   distractors: ["without teaching", "teach again", "full of teaching"] },
    { word: "fearless",  root: "fear",   suf: "-less", meaning: "without fear",      distractors: ["full of fear", "fear again", "fear a lot"] },
    { word: "playful",   root: "play",   suf: "-ful",  meaning: "full of play",      distractors: ["cannot play", "play again", "without play"] },
  ];

  const SYNONYMS = [
    { word: "happy",  answer: "glad",      distractors: ["sad", "angry", "tired"] },
    { word: "big",    answer: "large",     distractors: ["tiny", "short", "quiet"] },
    { word: "fast",   answer: "quick",     distractors: ["slow", "heavy", "late"] },
    { word: "small",  answer: "tiny",      distractors: ["huge", "long", "loud"] },
    { word: "smart",  answer: "clever",    distractors: ["silly", "slow", "plain"] },
    { word: "begin",  answer: "start",     distractors: ["end", "stop", "finish"] },
    { word: "shout",  answer: "yell",      distractors: ["whisper", "sing", "sigh"] },
    { word: "tired",  answer: "sleepy",    distractors: ["awake", "hungry", "lively"] },
  ];

  const ANTONYMS = [
    { word: "hot",    answer: "cold",      distractors: ["warm", "sunny", "steam"] },
    { word: "up",     answer: "down",      distractors: ["over", "beside", "around"] },
    { word: "big",    answer: "small",     distractors: ["wide", "tall", "heavy"] },
    { word: "night",  answer: "day",       distractors: ["moon", "dark", "evening"] },
    { word: "fast",   answer: "slow",      distractors: ["quick", "hurry", "speed"] },
    { word: "sharp",  answer: "dull",      distractors: ["pointed", "edge", "shiny"] },
    { word: "full",   answer: "empty",     distractors: ["heavy", "whole", "tight"] },
    { word: "early",  answer: "late",      distractors: ["first", "soon", "now"] },
  ];

  const HOMOPHONES = [
    { sentence: "I put ___ book on the shelf.", pics: ["📚"],            choices: ["their", "there", "they're"], answer: "their",  hint: "The book belongs to them. Which word shows who owns it?" },
    { sentence: "Look, ___ are acorns under the oak!", pics: ["🌳", "🌰"],     choices: ["their", "there", "they're"], answer: "there",  hint: "Try 'they are' in the gap: 'they are are' does not work. And nobody owns anything here. Which word is left?" },
    { sentence: "The foxes say ___ ready to play.", pics: ["🦊", "🦊", "⚽"],        choices: ["their", "there", "they're"], answer: "they're",hint: "Say it with two words: they are. Which word is the short form?" },
    { sentence: "We went ___ the library together.", pics: ["🐻", "📚"],       choices: ["to", "too", "two"],          answer: "to",     hint: "This little word comes before a place: ___ school, ___ the park." },
    { sentence: "I want to come, ___!", pics: ["🐭", "👋"],                    choices: ["to", "too", "two"],          answer: "too",    hint: "This word means 'also'." },
    { sentence: "She saw ___ raccoons by the brook.", pics: ["🦝", "🦝"],      choices: ["to", "too", "two"],          answer: "two",    hint: "Count the raccoons. This word is a number." },
    { sentence: "The wind blew ___ the valley.", pics: ["🍃", "⛰️"],           choices: ["through", "threw"],          answer: "through",hint: "This word means: in on one side and out on the other." },
    { sentence: "He ___ the ball to me.", pics: ["🐶", "⚾"],                  choices: ["through", "threw"],          answer: "threw",  hint: "The throwing is over. Which word is the past of 'throw'?" },
  ];

  const CONTEXT_CLUES = [
    {
      sentence: "The old cottage was dilapidated — the roof sagged and the porch had gaping holes.", pics: ["🏚️"],
      target: "dilapidated",
      answer: "falling apart",
      distractors: ["brand new", "very clean", "freshly painted"],
      hint: "The roof hangs down. The porch has holes. Is the cottage new, or is it breaking?"
    },
    {
      sentence: "Sam felt elated when he found his lost puppy — he couldn't stop smiling.", pics: ["🐶", "💜"],
      target: "elated",
      answer: "very happy",
      distractors: ["angry", "sleepy", "afraid"],
      hint: "He could not stop smiling. How does he feel?"
    },
    {
      sentence: "The soup was bland; it had no salt, no herbs, no flavor at all.", pics: ["🥣"],
      target: "bland",
      answer: "tasteless",
      distractors: ["spicy", "sweet", "salty"],
      hint: "The soup has no salt, no herbs, and no flavor. How does it taste?"
    },
    {
      sentence: "After the storm the sky was serene — still, bright, and calm.", pics: ["☀️"],
      target: "serene",
      answer: "calm and peaceful",
      distractors: ["stormy", "cloudy", "crowded"],
      hint: "The sky is still, bright, and calm. Which answer says the same?"
    },
  ];

  // Grammar
  const PARTS_OF_SPEECH = [
    { sentence: "The acorn fell quickly.", pics: ["🌳", "🌰"],        target: "quickly", type: "adverb",    distractors: ["noun", "verb", "adjective"], hint: "It tells HOW the acorn fell." },
    { sentence: "Raccoon reads a book.", pics: ["🦝"],          target: "reads",   type: "verb",      distractors: ["noun", "adjective", "adverb"], hint: "This word tells what Raccoon does." },
    { sentence: "The shiny river glistens.", pics: ["river", "✨"],      target: "shiny",   type: "adjective", distractors: ["noun", "verb", "adverb"], hint: "It describes the river." },
    { sentence: "Pip picks berries all day.", pics: ["🐿️", "🫐"],     target: "berries", type: "noun",      distractors: ["verb", "adjective", "adverb"], hint: "A thing that you can pick and eat." },
    { sentence: "She sings loudly in the woods.", pics: ["🐻", "🎵", "🌲"], target: "loudly",  type: "adverb",    distractors: ["adjective", "noun", "verb"], hint: "It tells HOW she sings." },
    { sentence: "The clever fox hid the key.", pics: ["🦊", "🔑"],    target: "clever",  type: "adjective", distractors: ["noun", "verb", "adverb"], hint: "It describes the fox." },
    { sentence: "Owls hoot at midnight.", pics: ["🦉", "🌙"],         target: "hoot",    type: "verb",      distractors: ["noun", "adjective", "adverb"], hint: "The action the owls do." },
    { sentence: "A tiny mouse scurried past.", pics: ["🐭"],    target: "mouse",   type: "noun",      distractors: ["verb", "adjective", "adverb"], hint: "This word names an animal." },
  ];

  const VERB_TENSE = [
    { stem: "Yesterday I ___ a book.", pics: ["📖"],        options: ["read", "reads", "reading"],      answer: "read",    hint: "Yesterday is over: past tense." },
    { stem: "Right now she ___ very fast.", pics: ["🐰", "💨"],   options: ["run", "runs", "ran"],             answer: "runs",    hint: "It happens right now: present. With 'she', add 's'." },
    { stem: "Tomorrow we ___ the museum.", pics: ["🏛️"],    options: ["visited", "visiting", "will visit"], answer: "will visit", hint: "Tomorrow has not come yet: future." },
    { stem: "Last week they ___ to the pond.", pics: ["🐻", "🥾", "🐸"],options: ["hike", "hiked", "hiking"],        answer: "hiked",   hint: "Last week is over: past tense." },
    { stem: "Every day he ___ his bike.", pics: ["🚲"],     options: ["ride", "rides", "riding"],        answer: "rides",   hint: "He does it every day: present. With 'he', add 's'." },
    { stem: "Every day after school we ___ snacks.", pics: ["🎒", "🍎"], options: ["eat", "eats", "eating"],   answer: "eat",     hint: "It happens every day. Which word goes with 'we'?" },
  ];

  const SUBJ_VERB = [
    { sentence: "The raccoons ___ in the tree.", pics: ["🌳", "🌙"], options: ["sleep", "sleeps"], answer: "sleep",  hint: "More than one raccoon. You can say 'they'. Which word goes with 'they'?" },
    { sentence: "My brother ___ to school.", pics: ["👦", "🏫"],     options: ["walk", "walks"],   answer: "walks",  hint: "One brother. You can say 'he'. Which word goes with 'he'?" },
    { sentence: "Those birds ___ very loud.", pics: ["🐦", "🐦", "🐦"],    options: ["is", "are"],       answer: "are",    hint: "More than one bird. You can say 'they'. Which word goes with 'they'?" },
    { sentence: "That puppy ___ small.", pics: ["🐶"],         options: ["is", "are"],       answer: "is",     hint: "One puppy. You can say 'it'. Which word goes with 'it'?" },
    { sentence: "The kids ___ the book.", pics: ["👧", "👦", "📖"],        options: ["read", "reads"],   answer: "read",   hint: "More than one kid. You can say 'they'. Which word goes with 'they'?" },
    { sentence: "Mom ___ dinner every night.", pics: ["👩", "🍲"],   options: ["cook", "cooks"],   answer: "cooks",  hint: "One person: Mom. You can say 'she'. Which word goes with 'she'?" },
  ];

  const PUNCTUATION = [
    { who: "Squirrel cheers loudly", sentence: "What a beautiful day", pics: ["🐿️", "☀️", "🌷"],        options: ["!", ".", "?"], answer: "!", hint: "Squirrel has a strong feeling and says it loudly." },
    { who: "Bear asks", sentence: "Where is the library", pics: ["🐻", "📚"],        options: [".", "!", "?"], answer: "?", hint: "Bear wants an answer. Which mark goes after a question?" },
    { who: "Bunny says calmly", sentence: "I like apples", pics: ["🐰", "🍎"],               options: [".", "?", "!"], answer: ".", hint: "Bunny just tells us something. It is not a question, and it is not loud." },
    { who: "Mouse shouts", sentence: "Look out", pics: ["🐭", "🚲"],                    options: ["!", ".", "?"], answer: "!", hint: "Mouse shouts a warning. Which mark shows a loud voice?" },
    { who: "Koala asks", sentence: "Can you help me", pics: ["🐨", "🧩"],             options: ["?", ".", "!"], answer: "?", hint: "Koala wants an answer. Which mark goes after a question?" },
    { who: "Owl says calmly", sentence: "The sky is blue", pics: ["🦉", "☀️"],             options: [".", "!", "?"], answer: ".", hint: "Owl tells a fact in a calm voice. Which mark ends a calm sentence?" },
  ];

  // Phonics / Spelling
  const SILENT_LETTERS = [
    { word: "knight", silent: "k", choices: ["k", "n", "i", "t"], hint: "Say the word slowly. Which letter do you not hear?" },
    { word: "write",  silent: "w", choices: ["w", "r", "i", "t"], hint: "Say the word slowly. Which letter do you not hear?" },
    { word: "lamb",   silent: "b", choices: ["l", "a", "m", "b"], hint: "Say the word slowly. Which letter do you not hear?" },
    { word: "hour",   silent: "h", choices: ["h", "o", "u", "r"], hint: "Say the word slowly. Which letter do you not hear?" },
    { word: "comb",   silent: "b", choices: ["c", "o", "m", "b"], hint: "Say the word slowly. Which letter do you not hear?" },
    { word: "gnome",  silent: "g", choices: ["g", "n", "o", "m"], hint: "Say the word slowly. Which letter do you not hear?" },
    { word: "island", silent: "s", choices: ["i", "s", "l", "n"], hint: "It sounds like 'eye-land'. Which letter do you not hear?" },
    { word: "wrist",  silent: "w", choices: ["w", "r", "i", "t"], hint: "Say the word slowly. Which letter do you not hear?" },
  ];

  const VOWEL_PATTERN = [
    { word: "cake", pattern: "silent-e (long a)",  choices: ["silent-e (long a)", "short a", "double vowel", "r-controlled"], hint: "Look at the last letter. Do you hear it?" },
    { word: "tape", pattern: "silent-e (long a)",  choices: ["silent-e (long a)", "short a", "r-controlled", "double vowel"], hint: "Look at the last letter. Do you hear it?" },
    { word: "rain", pattern: "ai vowel team",      choices: ["ai vowel team", "silent-e", "short a", "r-controlled"], hint: "Find the vowels. How many stand side by side?" },
    { word: "boat", pattern: "oa vowel team",      choices: ["oa vowel team", "short o", "silent-e", "r-controlled"], hint: "Find the vowels. How many stand side by side?" },
    { word: "star", pattern: "r-controlled (ar)",  choices: ["r-controlled (ar)", "silent-e", "short a", "vowel team"], hint: "Find the vowel. Which letter comes right after it? It changes the sound." },
    { word: "bird", pattern: "r-controlled (ir)",  choices: ["r-controlled (ir)", "short i", "silent-e", "vowel team"], hint: "Find the vowel. Which letter comes right after it? It changes the sound." },
  ];

  const SYLLABLES = [
    { word: "butterfly", split: "but•ter•fly",   choices: ["but•ter•fly", "butt•erfly", "bu•tter•fly", "butter•fly"], count: 3, hint: "Say the word slowly. Clap once for each beat." },
    { word: "elephant",  split: "el•e•phant",    choices: ["el•e•phant", "ele•phant", "elep•hant", "e•le•ph•ant"], count: 3, hint: "Say the word slowly. Clap once for each beat." },
    { word: "pencil",    split: "pen•cil",       choices: ["pen•cil", "pe•ncil", "penc•il", "p•encil"], count: 2, hint: "Find the two middle letters that are not vowels. Split between them." },
    { word: "magnet",    split: "mag•net",       choices: ["mag•net", "ma•gnet", "magn•et", "m•agnet"], count: 2, hint: "Find the two middle letters that are not vowels. Split between them." },
    { word: "robot",     split: "ro•bot",        choices: ["ro•bot", "rob•ot", "r•obot", "rob•o•t"], count: 2, hint: "Say the word slowly. Do you hear a long O in the first beat?" },
    { word: "napkin",    split: "nap•kin",       choices: ["nap•kin", "na•pkin", "napk•in", "n•apkin"], count: 2, hint: "Find the two middle letters that are not vowels. Split between them." },
  ];

  // Figurative language
  const SIMILES = [
    { sentence: "Her smile was as bright as the sun.", like: [["😊", "her smile"], ["☀️", "the sun"]], hint: "Look at the word between 'as' and 'as'. It tells how her smile was.",    meaning: "Her smile was very bright.",     distractors: ["Her smile was yellow.", "Her smile was hot.", "Her smile was round."] },
    { sentence: "The runner moved like a cheetah.", like: [["🏃", "the runner"], ["🐆", "a cheetah"]], hint: "Think about how a cheetah moves. The runner moves the same way.",        meaning: "The runner moved very fast.",    distractors: ["The runner had spots.", "The runner had fur.", "The runner ate meat."] },
    { sentence: "The library was as quiet as a mouse.", like: [["📚", "the library"], ["🐭", "a mouse"]], hint: "Look at the word between 'as' and 'as'. It tells how the library was.",    meaning: "The library was very quiet.",    distractors: ["The library had mice.", "The library was small.", "The library was gray."] },
    { sentence: "The blanket felt as soft as a cloud.", like: [["pink-blanket", "the blanket"], ["☁️", "a cloud"]], hint: "Look at the word between 'as' and 'as'. It tells how the blanket felt.",    meaning: "The blanket was very soft.",     distractors: ["The blanket was white.", "The blanket was up high.", "The blanket was wet."] },
  ];

  const METAPHORS = [
    { sentence: "Pip is a shining star on stage.", like: [["🐿️", "Pip on stage"], ["⭐", "a shining star"]], hint: "Pip is a squirrel, not a star in the sky. We also call someone a star who does something very well. What is Pip doing on the stage?",         meaning: "Pip is excellent at performing.", distractors: ["Pip lives in the sky.", "Pip glows at night.", "Pip is far away."] },
    { sentence: "The classroom was a zoo.", like: [["🏫", "the classroom"], ["🐘", "a zoo"]], hint: "It is not a real zoo. What does it sound like when many animals are together?",                meaning: "The classroom was noisy and wild.",distractors: ["The classroom had lions.", "The classroom was green.", "The classroom was outside."] },
    { sentence: "Grandpa's voice is music to my ears.", like: [["👴", "Grandpa's voice"], ["🎵", "music"]], hint: "Grandpa is talking, not singing. How do you feel when you hear nice music?",    meaning: "Grandpa's voice is very pleasant.",distractors: ["Grandpa sings songs.", "Grandpa plays an instrument.", "Grandpa is loud."] },
    { sentence: "The snow was a soft white blanket.", like: [["❄️", "the snow"], ["blanket", "a soft white blanket"]], hint: "It is not a real blanket. Put a blanket over a toy. Can you still see the toy? Now think of snow on the ground.",      meaning: "The snow covered everything gently.",distractors: ["The snow was a real blanket.", "The snow was warm.", "The snow was on a bed."] },
  ];

  const IDIOMS = [
    { phrase: "Break a leg!", use: "Pip walks onto the stage. Fox whispers, 'Break a leg!'", pics: ["🦵"], hint: "Fox is a kind friend. What would a friend wish you before a show?",              meaning: "Good luck!",                 distractors: ["Be careful!", "Run away!", "Hurt your leg!"] },
    { phrase: "It's raining cats and dogs.", use: "Take your big umbrella! It's raining cats and dogs.", pics: ["🌧️", "🐱", "🐶"], hint: "Real cats and dogs do not fall from the sky. What kind of rain needs a BIG umbrella?",meaning: "It's raining very hard.",    distractors: ["Pets are falling.", "The weather is dry.", "Animals are wet."] },
    { phrase: "Hit the books.", use: "The test is tomorrow. It is time to hit the books.", pics: ["📚"], hint: "What do you do on the day before a test?",            meaning: "Start studying hard.",       distractors: ["Punch a book.", "Drop a book.", "Close the library."] },
    { phrase: "Piece of cake.", use: "Pip finished the puzzle in one minute. 'That was a piece of cake!'", pics: ["🍰"], hint: "Pip needed only one minute. Was the puzzle hard?",            meaning: "Something very easy.",       distractors: ["A dessert.", "A birthday party.", "A sweet treat."] },
    { phrase: "Spill the beans.", use: "The party is a surprise for Otter. Please don't spill the beans!", pics: ["🫘"], hint: "Otter does not know about the party. What would spoil the surprise?",          meaning: "Tell a secret.",             distractors: ["Make a mess.", "Drop beans.", "Cook dinner."] },
    { phrase: "Under the weather.", use: "Otter stays in bed today. She feels under the weather.", pics: ["🌧️"], hint: "Why would Otter stay in bed all day?",        meaning: "Feeling sick.",              distractors: ["Outside in the rain.", "Looking at clouds.", "In a storm."] },
  ];

  // Comprehension — each passage has multiple question types.
  const PASSAGES = [
    {
      id: "pass-acorns", pics: ["🐿️", "🌰", "🌳"],
      text: "Pip the squirrel woke up early. She had twenty acorns to hide before winter. She dug a hole by the oak. Then she buried five acorns there. She kept digging until every acorn had a safe spot.",
      questions: [
        { kind: "mainIdea",  prompt: "What is this passage mostly about?", hint: "Which answer fits the whole story, not only one sentence?",
          answer: "A squirrel hiding acorns for winter.",
          distractors: ["How to dig a deep hole.", "Why squirrels sleep late.", "The colors of the oak tree."] },
        { kind: "sequence",  prompt: "What did Pip do FIRST?", hint: "Read the first sentence again.",
          answer: "She woke up early.",
          distractors: ["She buried five acorns.", "She dug a hole by the oak.", "She went back to sleep."] },
        { kind: "inference", prompt: "Why is Pip hiding acorns?", hint: "Find the word 'before'. What time of year is coming?",
          answer: "So she has food for winter.",
          distractors: ["To plant a new tree.", "To give them to friends.", "To count them later."] },
      ],
    },
    {
      id: "pass-library", pics: ["📄", "📚"],
      text: "Reading Raccoon took off his glasses and sighed. Pages from every book lay scattered on the floor. 'The wind must have rushed in,' he said. He wiped his glasses, picked up a page, and began to sort them back into their books.",
      questions: [
        { kind: "mainIdea",  prompt: "What is this paragraph mostly about?", hint: "Which answer fits the whole story, not only one sentence?",
          answer: "Reading Raccoon sorting pages after a big mess.",
          distractors: ["Why glasses are useful.", "How wind is made.", "A new book being written."] },
        { kind: "cause",     prompt: "What caused the pages to scatter?", hint: "Read the words that Reading Raccoon says.",
          answer: "The wind rushed in.",
          distractors: ["Reading Raccoon threw them.", "A mouse knocked them.", "They fell off a shelf by themselves."] },
        { kind: "traits",    prompt: "Which word best describes Reading Raccoon?", hint: "He does not shout. He picks up one page and starts to sort.",
          answer: "Patient",
          distractors: ["Angry", "Silly", "Lazy"] },
      ],
    },
    {
      id: "pass-brook", pics: ["river", "🐟", "🪨"],
      text: "The brook in Hidden Valley is my favorite place. The water sparkles, and tiny fish dart between the stones. Everyone should visit at least once. It's the best spot in the whole valley.",
      questions: [
        { kind: "factOpinion", prompt: "Which sentence is an OPINION?", hint: "An opinion is what someone thinks. Another person may think something else.",
          answer: "It's the best spot in the whole valley.",
          distractors: ["The water sparkles.", "Tiny fish dart between the stones.", "The brook is in Hidden Valley."] },
        { kind: "factOpinion", prompt: "Which sentence is a FACT?", hint: "A fact is something you can go and check.",
          answer: "Tiny fish dart between the stones.",
          distractors: ["It's the best spot in the whole valley.", "Everyone should visit at least once.", "The brook is my favorite place."] },
        { kind: "mainIdea",    prompt: "What is the author's main purpose?", hint: "Read the third sentence. What does the author want you to do?",
          answer: "To convince readers the brook is a great place.",
          distractors: ["To explain how fish swim.", "To describe how to build a bridge.", "To teach about rocks."] },
      ],
    },
  ];

  // ---------- GENERATORS ----------

  function genPrefix() {
    const x = pick(PREFIXES);
    const options = shuffle([x.meaning, ...x.distractors]);
    return {
      mode: "vocabulary", sub: "prefix",
      prompt: `What does <strong>${x.word}</strong> mean?`,
      options, answer: x.meaning,
      hint: `The prefix "${x.pre}" attaches to "${x.root}".`,
      viz: { type: "wordBreak", params: { parts: [{ text: x.pre.replace("-", ""), role: "prefix" }, { text: x.root, role: "root" }] } },
    };
  }

  function genSuffix() {
    const x = pick(SUFFIXES);
    const options = shuffle([x.meaning, ...x.distractors]);
    return {
      mode: "vocabulary", sub: "suffix",
      prompt: `What does <strong>${x.word}</strong> mean?`,
      options, answer: x.meaning,
      hint: `The suffix "${x.suf}" changes "${x.root}".`,
      viz: { type: "wordBreak", params: { parts: [{ text: x.root, role: "root" }, { text: x.suf.replace("-", ""), role: "suffix" }] } },
    };
  }

  function genSynonym() {
    const x = pick(SYNONYMS);
    const options = shuffle([x.answer, ...x.distractors]);
    return {
      mode: "vocabulary", sub: "synonym",
      prompt: `Which word means the SAME as <strong>${x.word}</strong>?`,
      options, answer: x.answer,
      hint: "Synonyms have similar meanings.",
      viz: { type: "wordPair", params: { word: x.word, rel: "same" } },
    };
  }

  function genAntonym() {
    const x = pick(ANTONYMS);
    const options = shuffle([x.answer, ...x.distractors]);
    return {
      mode: "vocabulary", sub: "antonym",
      prompt: `Which word means the OPPOSITE of <strong>${x.word}</strong>?`,
      options, answer: x.answer,
      hint: "Antonyms mean the opposite.",
      viz: { type: "wordPair", params: { word: x.word, rel: "opposite" } },
    };
  }

  function genHomophone() {
    const x = pick(HOMOPHONES);
    return {
      mode: "vocabulary", sub: "homophone",
      prompt: `Fill the blank: <em>${x.sentence}</em>`,
      options: shuffle(x.choices.slice()), answer: x.answer,
      hint: x.hint,
      viz: scene(x),
    };
  }

  function genContextClue() {
    const x = pick(CONTEXT_CLUES);
    const options = shuffle([x.answer, ...x.distractors]);
    return {
      mode: "vocabulary", sub: "context",
      prompt: `<em>${x.sentence}</em><br>What does <strong>${x.target}</strong> mean?`,
      options, answer: x.answer,
      hint: x.hint,
      viz: scene(x),
    };
  }

  function genPartsOfSpeech() {
    const x = pick(PARTS_OF_SPEECH);
    const options = shuffle([x.type, ...x.distractors]);
    return {
      mode: "grammar", sub: "pos",
      prompt: `<em>${x.sentence}</em><br>What part of speech is <strong>${x.target}</strong>?`,
      options, answer: x.type,
      hint: x.hint,
      viz: scene(x),
    };
  }

  function genVerbTense() {
    const x = pick(VERB_TENSE);
    return {
      mode: "grammar", sub: "tense",
      prompt: `Fill the blank: <em>${x.stem}</em>`,
      options: shuffle(x.options.slice()), answer: x.answer,
      hint: x.hint,
      viz: scene(x),
    };
  }

  function genSubjVerb() {
    const x = pick(SUBJ_VERB);
    return {
      mode: "grammar", sub: "subject-verb",
      prompt: `Pick the right verb: <em>${x.sentence}</em>`,
      options: shuffle(x.options.slice()), answer: x.answer,
      hint: x.hint,
      viz: scene(x),
    };
  }

  function genPunctuation() {
    const x = pick(PUNCTUATION);
    return {
      mode: "grammar", sub: "punctuation",
      prompt: `Which mark ends this sentence?<br><em>${x.who}: ${x.sentence} __</em>`,
      options: shuffle(x.options.slice()), answer: x.answer,
      hint: x.hint,
      viz: scene(x),
    };
  }

  function genSilentLetter() {
    const x = pick(SILENT_LETTERS);
    return {
      mode: "phonics", sub: "silent",
      prompt: `Which letter is <strong>silent</strong> in <strong>${x.word}</strong>?`,
      options: shuffle(x.choices.slice()), answer: x.silent,
      hint: x.hint, viz: { type: "letterTiles", params: { word: x.word } },
    };
  }

  function genVowelPattern() {
    const x = pick(VOWEL_PATTERN);
    return {
      mode: "phonics", sub: "pattern",
      prompt: `What vowel pattern is in <strong>${x.word}</strong>?`,
      options: shuffle(x.choices.slice()), answer: x.pattern,
      hint: x.hint, viz: { type: "letterTiles", params: { word: x.word } },
    };
  }

  function genSyllables() {
    const x = pick(SYLLABLES);
    return {
      mode: "phonics", sub: "syllables",
      prompt: `How do you split <strong>${x.word}</strong> into syllables?`,
      options: shuffle(x.choices.slice()), answer: x.split,
      hint: x.hint, viz: { type: "letterTiles", params: { word: x.word } },
    };
  }

  function genSimile() {
    const x = pick(SIMILES);
    const options = shuffle([x.meaning, ...x.distractors]);
    return {
      mode: "figurative", sub: "simile",
      prompt: `<em>${x.sentence}</em><br>What does this simile mean?`,
      options, answer: x.meaning,
      hint: x.hint,
      viz: likePair(x.like),
    };
  }

  function genMetaphor() {
    const x = pick(METAPHORS);
    const options = shuffle([x.meaning, ...x.distractors]);
    return {
      mode: "figurative", sub: "metaphor",
      prompt: `<em>${x.sentence}</em><br>What does this metaphor mean?`,
      options, answer: x.meaning,
      hint: x.hint,
      viz: likePair(x.like, true),
    };
  }

  function genIdiom() {
    const x = pick(IDIOMS);
    const options = shuffle([x.meaning, ...x.distractors]);
    return {
      mode: "figurative", sub: "idiom",
      prompt: `<em>${x.use}</em><br>What does the saying <strong>"${x.phrase.replace(/\.$/, "")}"</strong> mean?`,
      options, answer: x.meaning,
      hint: x.hint,
      viz: { type: "saying", params: { pics: x.pics } },
    };
  }

  function genComprehension() {
    const passage = pick(PASSAGES);
    const q = pick(passage.questions);
    const options = shuffle([q.answer, ...q.distractors]);
    return {
      mode: "comprehension", sub: q.kind,
      passage: passage.text,
      prompt: q.prompt,
      options, answer: q.answer,
      hint: q.hint,
      viz: scene(passage),
    };
  }

  // ---------- DISPATCH ----------

  const MODE_GENERATORS = {
    vocabulary:   [genPrefix, genSuffix, genSynonym, genAntonym, genHomophone, genContextClue],
    grammar:      [genPartsOfSpeech, genVerbTense, genSubjVerb, genPunctuation],
    phonics:      [genSilentLetter, genVowelPattern, genSyllables],
    figurative:   [genSimile, genMetaphor, genIdiom],
    comprehension:[genComprehension],
  };

  // planRound: if a pool is configured, pre-draw N unique questions so the
  // round has no duplicates. Runner picks these up via engine.planRound.
  // Falls back to procedural generate() when no pool is configured.
  function planRound(cfg = {}, total = 0) {
    if (cfg.poolId && window.MR.Pools && window.MR.Pools.has(cfg.poolId)) {
      const drawn = window.MR.Pools.sample(cfg.poolId, total);
      return drawn.map((q) => ({
        mode: cfg.mode || "pool",
        sub:  "pool",
        passage: q.passage || null,
        prompt:  q.prompt,
        options: shuffle(q.options.slice()),   // pools list the right answer first
        answer:  q.answer,
        hint:    q.hint || "",
        why:     q.why || "",
        viz:     q.viz || null,
        _learnOp: q.learn || null,
      }));
    }
    return null;
  }

  function generate(cfg = {}, qIndex = 0) {
    const modes = cfg.modes && cfg.modes.length ? cfg.modes : [cfg.mode || "vocabulary"];
    const mode = modes[qIndex % modes.length];
    const gens = MODE_GENERATORS[mode];
    if (!gens || !gens.length) throw new Error(`Unknown reading mode: ${mode}`);
    // If cfg.sub is specified and valid for this mode, try to pick that specific generator.
    if (cfg.sub) {
      const match = gens.find((g) => {
        try { return g().sub === cfg.sub; } catch (e) { return false; }
      });
      if (match) return match();
    }
    return pick(gens)();
  }

  function renderPrompt(p) {
    const passage = p.passage
      ? `<div class="reading-passage">${escapeForPassage(p.passage)}</div>`
      : "";
    return `${passage}<div class="reading-prompt">${p.prompt}</div>`;
  }

  // Only pictures written for this exact question are shown (see wordProblem.js).
  function renderVisual(p) {
    const node = p && p.viz ? window.MR.Viz.render(p.viz, { practice: true, ask: p.answer }) : null;
    return node ? `<div class="wp-visual wp-visual-viz">${node.outerHTML}</div>` : "";
  }

  function escapeForPassage(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function hintFor(p) { return p.hint || ""; }

  // An end mark alone is hard to see on a button: it is drawn large, with its name.
  function formatOption(opt) {
    return /^[.!?]$/.test(opt) && window.MR.AnswerChips ? window.MR.AnswerChips.format(opt, {}) : String(opt);
  }

  function optionsEqual(a, b) {
    return String(a) === String(b);
  }

  window.MR = window.MR || {};
  window.MR.Engines = window.MR.Engines || {};
  window.MR.Engines.reading = {
    generate, planRound, renderPrompt, renderVisual, hintFor, formatOption, optionsEqual,
  };
})();
