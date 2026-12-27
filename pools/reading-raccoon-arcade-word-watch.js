/*
 * Pool: Word Watch (Reading Raccoon · Arcade — vocabulary)
 * =========================================================
 * Mixed vocabulary round: prefixes, suffixes, synonyms, antonyms,
 * homophones, and context clues.  8 questions per round, drawn at
 * random (no duplicates).
 *
 * FORMAT — each entry is a JSON object:
 *   {
 *     "prompt":  "Question text (HTML allowed).",
 *     "options": ["A", "B", "C", ...],
 *     "answer":  "must EXACTLY equal one of options",
 *     "hint":    "optional hint"
 *   }
 *
 * Teachers & parents: add more questions any time. Keep 3× the asked
 * count (24+) so variety stays high.
 */
MR.Pools.register({
  "id": "reading-arcade-word-watch",
  "title": "Word Watch",
  "mode": "vocabulary",
  "askedPerRound": 8,
  "questions": [
    // --- prefixes ---
    { "prompt": "What does <strong>unhappy</strong> mean?",
      "viz": {"type": "wordBreak", "params": {"parts": [{"text": "un", "role": "prefix"}, {"text": "happy", "role": "root"}]}},
      "options": ["not happy", "very happy", "happy again", "happy before"],
      "answer":  "not happy",
      "hint":    "The prefix <em>un-</em> usually means 'not'." },

    { "prompt": "What does <strong>redo</strong> mean?",
      "viz": {"type": "wordBreak", "params": {"parts": [{"text": "re", "role": "prefix"}, {"text": "do", "role": "root"}]}},
      "options": ["do again", "do not", "finish doing", "stop doing"],
      "answer":  "do again",
      "hint":    "The prefix <em>re-</em> means 'again'." },

    { "prompt": "What does <strong>preview</strong> mean?",
      "viz": {"type": "wordBreak", "params": {"parts": [{"text": "pre", "role": "prefix"}, {"text": "view", "role": "root"}]}},
      "options": ["view before", "view again", "do not view", "view carefully"],
      "answer":  "view before",
      "hint":    "The prefix <em>pre-</em> means 'before'." },

    { "prompt": "What does <strong>dislike</strong> mean?",
      "viz": {"type": "wordBreak", "params": {"parts": [{"text": "dis", "role": "prefix"}, {"text": "like", "role": "root"}]}},
      "options": ["not like", "like a lot", "like again", "kind of like"],
      "answer":  "not like",
      "hint":    "The prefix <em>dis-</em> means 'not' or 'opposite of'." },

    { "prompt": "What does <strong>unlock</strong> mean?",
      "viz": {"type": "wordBreak", "params": {"parts": [{"text": "un", "role": "prefix"}, {"text": "lock", "role": "root"}]}},
      "options": ["open what is locked", "lock again", "lock tightly", "not a lock"],
      "answer":  "open what is locked",
      "hint":    "<em>un-</em> undoes the action." },

    // --- suffixes ---
    { "prompt": "What does <strong>hopeful</strong> mean?",
      "viz": {"type": "wordBreak", "params": {"parts": [{"text": "hope", "role": "root"}, {"text": "ful", "role": "suffix"}]}},
      "options": ["full of hope", "without hope", "hope again", "tiny hope"],
      "answer":  "full of hope",
      "hint":    "The suffix <em>-ful</em> means 'full of'." },

    { "prompt": "What does <strong>careless</strong> mean?",
      "viz": {"type": "wordBreak", "params": {"parts": [{"text": "care", "role": "root"}, {"text": "less", "role": "suffix"}]}},
      "options": ["without care", "full of care", "care a lot", "careful"],
      "answer":  "without care",
      "hint":    "The suffix <em>-less</em> means 'without'." },

    { "prompt": "What does <strong>painter</strong> mean?",
      "viz": {"type": "wordBreak", "params": {"parts": [{"text": "paint", "role": "root"}, {"text": "er", "role": "suffix"}]}},
      "options": ["one who paints", "full of paint", "without paint", "paint again"],
      "answer":  "one who paints",
      "hint":    "The suffix <em>-er</em> often means 'a person who does it'." },

    { "prompt": "What does <strong>fearless</strong> mean?",
      "viz": {"type": "wordBreak", "params": {"parts": [{"text": "fear", "role": "root"}, {"text": "less", "role": "suffix"}]}},
      "options": ["without fear", "full of fear", "fear again", "fear a lot"],
      "answer":  "without fear",
      "hint":    "<em>-less</em> means 'without'." },

    { "prompt": "What does <strong>playful</strong> mean?",
      "viz": {"type": "wordBreak", "params": {"parts": [{"text": "play", "role": "root"}, {"text": "ful", "role": "suffix"}]}},
      "options": ["full of play", "cannot play", "play again", "without play"],
      "answer":  "full of play",
      "hint":    "<em>-ful</em> means 'full of'." },

    // --- synonyms ---
    { "prompt": "Which word means the SAME as <strong>happy</strong>?",
      "viz": {"type": "wordPair", "params": {"word": "happy", "rel": "same"}},
      "options": ["glad", "sad", "angry", "tired"],
      "answer":  "glad",
      "hint":    "Synonyms share a meaning." },

    { "prompt": "Which word means the SAME as <strong>big</strong>?",
      "viz": {"type": "wordPair", "params": {"word": "big", "rel": "same"}},
      "options": ["large", "tiny", "short", "quiet"],
      "answer":  "large",
      "hint":    "Think of another word for 'really big'." },

    { "prompt": "Which word means the SAME as <strong>fast</strong>?",
      "viz": {"type": "wordPair", "params": {"word": "fast", "rel": "same"}},
      "options": ["quick", "slow", "heavy", "late"],
      "answer":  "quick",
      "hint":    "Both describe high speed." },

    { "prompt": "Which word means the SAME as <strong>smart</strong>?",
      "viz": {"type": "wordPair", "params": {"word": "smart", "rel": "same"}},
      "options": ["clever", "silly", "slow", "plain"],
      "answer":  "clever",
      "hint":    "Another word for someone who thinks quickly." },

    { "prompt": "Which word means the SAME as <strong>begin</strong>?",
      "viz": {"type": "wordPair", "params": {"word": "begin", "rel": "same"}},
      "options": ["start", "end", "stop", "finish"],
      "answer":  "start",
      "hint":    "Both mean to get going." },

    // --- antonyms ---
    { "prompt": "Which word means the OPPOSITE of <strong>hot</strong>?",
      "viz": {"type": "wordPair", "params": {"word": "hot", "rel": "opposite"}},
      "options": ["cold", "warm", "sunny", "steam"],
      "answer":  "cold",
      "hint":    "Think of ice. How does it feel?" },

    { "prompt": "Which word means the OPPOSITE of <strong>up</strong>?",
      "viz": {"type": "wordPair", "params": {"word": "up", "rel": "opposite"}},
      "options": ["down", "over", "beside", "around"],
      "answer":  "down",
      "hint":    "Up and ___ are opposite directions." },

    { "prompt": "Which word means the OPPOSITE of <strong>night</strong>?",
      "viz": {"type": "wordPair", "params": {"word": "night", "rel": "opposite"}},
      "options": ["day", "moon", "dark", "evening"],
      "answer":  "day",
      "hint":    "The bright time is the opposite of the dark time." },

    { "prompt": "Which word means the OPPOSITE of <strong>full</strong>?",
      "viz": {"type": "wordPair", "params": {"word": "full", "rel": "opposite"}},
      "options": ["empty", "heavy", "whole", "tight"],
      "answer":  "empty",
      "hint":    "Full means completely filled. The opposite has nothing inside." },

    { "prompt": "Which word means the OPPOSITE of <strong>early</strong>?",
      "viz": {"type": "wordPair", "params": {"word": "early", "rel": "opposite"}},
      "options": ["late", "soon", "first", "now"],
      "answer":  "late",
      "hint":    "Arriving before time vs. arriving after time." },

    // --- homophones ---
    { "prompt": "Fill the blank: <em>I put ___ book on the shelf.</em>",
      "viz": {"type": "scene", "params": {"pics": ["📚"]}},
      "options": ["their", "there", "they're"],
      "answer":  "their",
      "hint":    "The book belongs to them. Which word shows who owns it?" },

    { "prompt": "Fill the blank: <em>Look, ___ are acorns under the oak!</em>",
      "viz": {"type": "scene", "params": {"pics": ["🌳", "🌰"]}},
      "options": ["their", "there", "they're"],
      "answer":  "there",
      "hint":    "Try 'they are' in the gap: 'they are are' does not work. And nobody owns anything here. Which word is left?" },

    { "prompt": "Fill the blank: <em>The foxes say ___ ready to play.</em>",
      "viz": {"type": "scene", "params": {"pics": ["🦊", "🦊", "⚽"]}},
      "options": ["their", "there", "they're"],
      "answer":  "they're",
      "hint":    "Say it with two words: they are. Which word is the short form?" },

    { "prompt": "Fill the blank: <em>We went ___ the library together.</em>",
      "viz": {"type": "scene", "params": {"pics": ["🐻", "📚"]}},
      "options": ["to", "too", "two"],
      "answer":  "to",
      "hint":    "This little word comes before a place: ___ school, ___ the park." },

    { "prompt": "Fill the blank: <em>I want to come, ___!</em>",
      "viz": {"type": "scene", "params": {"pics": ["🐭", "👋"]}},
      "options": ["to", "too", "two"],
      "answer":  "too",
      "hint":    "This word means 'also'." },

    { "prompt": "Fill the blank: <em>She saw ___ raccoons by the brook.</em>",
      "viz": {"type": "scene", "params": {"pics": ["🦝", "🦝"]}},
      "options": ["to", "too", "two"],
      "answer":  "two",
      "hint":    "Count the raccoons. This word is a number." },

    { "prompt": "Fill the blank: <em>He ___ the ball to me.</em>",
      "viz": {"type": "scene", "params": {"pics": ["🐶", "⚾"]}},
      "options": ["threw", "through"],
      "answer":  "threw",
      "hint":    "The throwing is over. Which word is the past of 'throw'?" },

    // --- context clues ---
    { "prompt": "<em>The soup was bland — no salt, no herbs, no flavor at all.</em><br>What does <strong>bland</strong> mean?",
      "viz": {"type": "scene", "params": {"pics": ["🥣"]}},
      "options": ["tasteless", "spicy", "sweet", "salty"],
      "answer":  "tasteless",
      "hint":    "The soup has no salt, no herbs, and no flavor. How does it taste?" },

    { "prompt": "<em>Sam felt elated when he found his puppy — he couldn't stop smiling.</em><br>What does <strong>elated</strong> mean?",
      "viz": {"type": "scene", "params": {"pics": ["🐶", "💜"]}},
      "options": ["very happy", "angry", "sleepy", "afraid"],
      "answer":  "very happy",
      "hint":    "He could not stop smiling. How does he feel?" },

    { "prompt": "<em>The old cottage was dilapidated — the roof sagged and the porch had gaping holes.</em><br>What does <strong>dilapidated</strong> mean?",
      "viz": {"type": "scene", "params": {"pics": ["🏚️"]}},
      "options": ["falling apart", "brand new", "very clean", "freshly painted"],
      "answer":  "falling apart",
      "hint":    "The roof hangs down. The porch has holes. Is the cottage new, or is it breaking?" },

    { "prompt": "<em>After the storm the sky was serene — still, bright, and calm.</em><br>What does <strong>serene</strong> mean?",
      "viz": {"type": "scene", "params": {"pics": ["☀️"]}},
      "options": ["calm and peaceful", "stormy", "cloudy", "crowded"],
      "answer":  "calm and peaceful",
      "hint":    "The sky is still, bright, and calm. Which answer says the same?" }
  ]
});
