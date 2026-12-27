/*
 * Pool: Simile Sprint (Reading Raccoon · Arcade)
 * ================================================
 * One round asks 8 questions, drawn at random from the list below (no
 * duplicates). Missed questions can be revisited at the end of the round.
 *
 * FORMAT — each question is a JSON object:
 *   {
 *     "prompt":  "The sentence shown to the player (HTML allowed).",
 *     "options": ["choice A", "choice B", "choice C", ...],
 *     "answer":  "the choice that matches — must EXACTLY equal one of options",
 *     "hint":    "optional — shown if they ask for a hint"
 *   }
 *
 * Teachers & parents: you can safely add more questions to the array below.
 * Keep at least 3× askedPerRound (so 24+ for 8 per round) to keep rounds varied.
 * Save the file, reload the page, and the new questions are live.
 */
MR.Pools.register({
  "id": "reading-arcade-simile",
  "title": "Simile Sprint",
  "mode": "figurative",
  "askedPerRound": 8,
  "questions": [
    { "prompt": "<em>Her smile was as bright as the sun.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "😊", "text": "her smile"}, "b": {"icon": "☀️", "text": "the sun"}}},
      "options": ["Her smile was very bright.", "Her smile was yellow.", "Her smile was hot.", "Her smile was round."],
      "answer":  "Her smile was very bright.",
      "hint":    "Look at the word between “as” and “as”. How do you feel when the sun shines?" },

    { "prompt": "<em>The runner moved like a cheetah.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "🏃", "text": "the runner"}, "b": {"icon": "🐆", "text": "a cheetah"}}},
      "options": ["The runner moved very fast.", "The runner had spots.", "The runner had fur.", "The runner ate meat."],
      "answer":  "The runner moved very fast.",
      "hint":    "Think of a cheetah. What can it do better than other animals?" },

    { "prompt": "<em>The library was as quiet as a mouse.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "📚", "text": "the library"}, "b": {"icon": "🐭", "text": "a mouse"}}},
      "options": ["The library was very quiet.", "The library had mice.", "The library was small.", "The library was gray."],
      "answer":  "The library was very quiet.",
      "hint":    "Look at the word between “as” and “as”. What do you hear when a mouse walks by?" },

    { "prompt": "<em>The blanket felt as soft as a cloud.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "pink-blanket", "text": "the blanket"}, "b": {"icon": "☁️", "text": "a cloud"}}},
      "options": ["The blanket was very soft.", "The blanket was white.", "The blanket was up high.", "The blanket was wet."],
      "answer":  "The blanket was very soft.",
      "hint":    "Look at the word between “as” and “as”. Think of a cloud. It looks soft and fluffy." },

    { "prompt": "<em>The baby slept like a log.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "👶", "text": "the baby"}, "b": {"icon": "🪵", "text": "a log"}}},
      "options": ["The baby slept deeply.", "The baby was made of wood.", "The baby slept on a log.", "The baby was heavy."],
      "answer":  "The baby slept deeply.",
      "hint":    "A log does not move. What does a baby do when it does not move at all?" },

    { "prompt": "<em>Her hair shone like gold.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "💇", "text": "her hair"}, "b": {"icon": "gold", "text": "gold"}}},
      "options": ["Her hair was bright and beautiful.", "Her hair was yellow metal.", "Her hair cost a lot.", "Her hair was hard."],
      "answer":  "Her hair was bright and beautiful.",
      "hint":    "Look at the word “shone”. What does gold do in the light?" },

    { "prompt": "<em>He eats like a bird.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "🍽️", "text": "how he eats"}, "b": {"icon": "🐦", "text": "a bird"}}},
      "options": ["He eats very little.", "He eats seeds.", "He flies while eating.", "He eats noisily."],
      "answer":  "He eats very little.",
      "hint":    "Think of a small bird. How big are its bites?" },

    { "prompt": "<em>The snow was like a soft white carpet.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "❄️", "text": "the snow"}, "b": {"icon": "rug", "text": "a white carpet"}}},
      "options": ["The snow covered everything softly.", "The snow was a rug.", "The snow was woven.", "The snow was indoors."],
      "answer":  "The snow covered everything softly.",
      "hint":    "A carpet covers the whole floor. What does snow cover?" },

    { "prompt": "<em>The teacher's voice was like music.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "🧑‍🏫", "text": "the teacher's voice"}, "b": {"icon": "🎵", "text": "music"}}},
      "options": ["The teacher's voice was nice to hear.", "The teacher sang every word.", "The teacher played an instrument.", "The teacher was loud."],
      "answer":  "The teacher's voice was nice to hear.",
      "hint":    "How do you feel when you hear music you like?" },

    { "prompt": "<em>His hands were as cold as ice.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "🖐️", "text": "his hands", "many": true}, "b": {"icon": "🧊", "text": "ice"}}},
      "options": ["His hands were very cold.", "His hands were frozen water.", "His hands were slippery.", "His hands were white."],
      "answer":  "His hands were very cold.",
      "hint":    "Look at the word between “as” and “as”." },

    { "prompt": "<em>The room was like an oven.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "room", "text": "the room"}, "b": {"icon": "oven", "text": "an oven"}}},
      "options": ["The room was very hot.", "The room had bread inside.", "The room smelled like food.", "The room was made of metal."],
      "answer":  "The room was very hot.",
      "hint":    "What do you feel when you stand next to an oven that is on?" },

    { "prompt": "<em>She was as busy as a bee.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "👧", "text": "she"}, "b": {"icon": "🐝", "text": "a bee"}}},
      "options": ["She was working very hard.", "She had stripes.", "She flew around.", "She made honey."],
      "answer":  "She was working very hard.",
      "hint":    "Think of a bee. It flies from flower to flower all day." },

    { "prompt": "<em>The lake was like a mirror.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "lake", "text": "the lake"}, "b": {"icon": "🪞", "text": "a mirror"}}},
      "options": ["The lake was very still and shiny.", "The lake was made of glass.", "The lake was on a wall.", "The lake was small."],
      "answer":  "The lake was very still and shiny.",
      "hint":    "What do you see when you look into a mirror?" },

    { "prompt": "<em>His voice boomed like thunder.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "🗣️", "text": "his voice"}, "b": {"icon": "⛈️", "text": "thunder"}}},
      "options": ["His voice was very loud.", "His voice was very quiet.", "His voice was dark.", "His voice was funny."],
      "answer":  "His voice was very loud.",
      "hint":    "Look at the word “boomed”. What do you hear in a storm?" },

    { "prompt": "<em>The dancer moved like a feather.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "💃", "text": "the dancer"}, "b": {"icon": "🪶", "text": "a feather"}}},
      "options": ["The dancer moved lightly and gracefully.", "The dancer was small.", "The dancer flew away.", "The dancer was made of feathers."],
      "answer":  "The dancer moved lightly and gracefully.",
      "hint":    "Drop a feather. How does it fall?" },

    { "prompt": "<em>The water was as clear as glass.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "💧", "text": "the water"}, "b": {"icon": "drinking-glass", "text": "glass"}}},
      "options": ["You could see right through the water.", "The water was breakable.", "The water was very deep.", "The water was hard."],
      "answer":  "You could see right through the water.",
      "hint":    "What can you see when you look through clean glass?" },

    { "prompt": "<em>She was as brave as a lion.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "👧", "text": "she"}, "b": {"icon": "🦁", "text": "a lion"}}},
      "options": ["She was very brave.", "She had a mane.", "She roared loudly.", "She ate meat."],
      "answer":  "She was very brave.",
      "hint":    "Look at the word between “as” and “as”. In stories, a lion is not afraid." },

    { "prompt": "<em>The pillow was like a rock.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "pillow", "text": "the pillow"}, "b": {"icon": "🪨", "text": "a rock"}}},
      "options": ["The pillow was very hard.", "The pillow weighed a ton.", "The pillow was outside.", "The pillow was gray."],
      "answer":  "The pillow was very hard.",
      "hint":    "How does it feel to lay your head on a rock?" },

    { "prompt": "<em>The river ran like a ribbon through the valley.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "river", "text": "the river"}, "b": {"icon": "ribbon", "text": "a ribbon"}}},
      "options": ["The river was long and winding.", "The river was made of fabric.", "The river was a decoration.", "The river was very short."],
      "answer":  "The river was long and winding.",
      "hint":    "Look at the ribbon. What shape does it make?" },

    { "prompt": "<em>The stars were like diamonds.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "✨", "text": "the stars", "many": true}, "b": {"icon": "💎", "text": "diamonds"}}},
      "options": ["The stars were sparkling brightly.", "The stars could be sold.", "The stars were square.", "The stars were expensive."],
      "answer":  "The stars were sparkling brightly.",
      "hint":    "What does a diamond do in the light?" },

    { "prompt": "<em>He is as strong as an ox.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "👦", "text": "he"}, "b": {"icon": "🐂", "text": "an ox"}}},
      "options": ["He is very strong.", "He has horns.", "He pulls a plow.", "He is slow."],
      "answer":  "He is very strong.",
      "hint":    "Look at the word between “as” and “as”. An ox can pull a heavy wagon." },

    { "prompt": "<em>The kitten's fur was like silk.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "🐱", "text": "the kitten's fur"}, "b": {"icon": "silk", "text": "silk"}}},
      "options": ["The fur was very smooth.", "The fur was made of thread.", "The fur was very long.", "The fur was shiny metal."],
      "answer":  "The fur was very smooth.",
      "hint":    "Silk is a cloth. Your hand slides over it. How does it feel?" },

    { "prompt": "<em>My sister is as sweet as honey.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "👧", "text": "my sister"}, "b": {"icon": "🍯", "text": "honey"}}},
      "options": ["She is very kind and lovable.", "She tastes sugary.", "She came from a bee.", "She is sticky."],
      "answer":  "She is very kind and lovable.",
      "hint":    "We call a person sweet when that person is good to others." },

    { "prompt": "<em>The old truck roared like a monster.</em><br>What does this simile mean?",
      "viz": {"type": "likePair", "params": {"a": {"icon": "🚚", "text": "the old truck"}, "b": {"icon": "👹", "text": "a monster"}}},
      "options": ["The truck was very loud.", "The truck was scary looking.", "The truck had teeth.", "The truck was alive."],
      "answer":  "The truck was very loud.",
      "hint":    "Look at the word “roared”. What do you hear when a monster roars?" }
  ]
});
