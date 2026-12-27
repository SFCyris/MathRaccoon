/*!
 * Teaching op — Comprehension (reading).
 * Strategies: main idea, inference, sequencing, fact vs. opinion.
 */
(function () {
  MR.Content.registerOp({
    id: "rd-op-comprehension",
    moduleId: "reading",
    label: "Comprehension",
    emoji: "reading-raccoon",
    tagline: "Understanding what you read.",
    accent: "#ffd93d",
    strategies: [
      {
        id: "main-idea",
        title: "Main Idea",
        subtitle: "What's it mostly about?",
        emoji: "🎯",
        idea: {
          hook: "The <strong>main idea</strong> is what a passage is MOSTLY about. It's the big picture — not every little detail, but the point that holds the paragraph together.",
          viz: {
            type: "exampleList",
            params: {
              definition: "main idea — the central point of a passage.",
              examples: [
                { text: "All the sentences add up to ONE idea.", note: "like branches on one tree" },
                { text: "The title often hints at the main idea.", note: "" },
                { text: "Tip: ask 'what is the author teaching me?'", note: "" },
              ],
            },
          },
          caption: "Not every detail — just the big picture.",
        },
        watchMe: [
          { text: "Read the three sentences. What is the same thing they all help to tell?",
            viz: { type: "sentence", params: { text: ["Pip the squirrel woke up early.", "She had twenty acorns to hide.", "She dug holes and buried each acorn before winter came."] } } },
          { text: "It is not mostly about the holes or the morning. It is mostly about <strong>Pip hiding acorns for winter</strong>.",
            viz: { type: "sentence", params: { text: ["Pip the squirrel woke up early.", "She had twenty [acorns to hide].", "She dug holes and [buried each acorn] before winter came."], note: "Main idea: Pip hides acorns for winter." } } },
          { text: "Trick: if you could only tell one thing about the paragraph, what would you say? That's the main idea." },
        ],
        practice: [
          {
            prompt: "What is this MOSTLY about?",
            viz: { type: "sentence", params: { text: ["Reading Raccoon dusts the library books every day.", "He cleans every bookshelf.", "Each morning he sweeps the library floor."], pics: ["🧹", "📚"] } },
            options: ["How Reading Raccoon keeps the library tidy.", "The color of the books.", "How to sweep floors."],
            answer: "How Reading Raccoon keeps the library tidy.",
            hint: "What do all three sentences have in common?",
            why: "Dust, shelves, floor: all three are about keeping the library tidy.",
          },
        ],
      },
      {
        id: "inference",
        title: "Making Inferences",
        subtitle: "Reading between the lines.",
        emoji: "🔮",
        idea: {
          hook: "An <strong>inference</strong> is a smart guess using clues from the text PLUS what you already know. The writer doesn't say everything — sometimes you have to piece it together.",
          viz: {
            type: "exampleList",
            params: {
              definition: "inference — a smart guess you make from clues and from what you already know.",
              examples: [
                { text: "Clue: Sam zipped up his jacket and rubbed his hands together.", note: "Inference: it was cold outside." },
                { text: "Clue: Mia's eyes were red and she was holding a tissue.",       note: "Inference: Mia had been crying or has a cold." },
              ],
            },
          },
          caption: "Clues in the text and what you know help you make an inference.",
        },
        watchMe: [
          { text: "How does Pip feel? The sentence does not tell us. Look for clues.",
            viz: { type: "sentence", params: { text: "Pip stared at the empty cupboard and her shoulders drooped." } } },
          { text: "An <strong>empty cupboard</strong> and <strong>drooping shoulders</strong> are clues. We can infer that Pip is sad.",
            viz: { type: "sentence", params: { text: "Pip stared at the [empty cupboard|clue] and her [shoulders drooped|clue].", note: "Inference: Pip is sad." } } },
          { text: "Ask yourself: what would make a person act this way? Your answer is the inference." },
        ],
        practice: [
          {
            prompt: "What can we INFER?",
            viz: { type: "sentence", params: { text: ["The acorn pile was gone.", "Tiny paw prints led to the oak tree."], pics: ["🐾", "🌳"] } },
            options: ["A squirrel took the acorns to the oak.", "The acorns fell from the sky.", "The pile was never there."],
            answer: "A squirrel took the acorns to the oak.",
            hint: "Who leaves tiny paw prints and likes acorns?",
          },
        ],
      },
      {
        id: "sequence-cause",
        title: "Sequence & Cause",
        subtitle: "What happened, and why.",
        emoji: "🔗",
        idea: {
          hook: "Stories have an <strong>order</strong> (sequence) and reasons (<strong>cause</strong> and <strong>effect</strong>). Watch for time words — <em>first, next, then, finally</em> — and cause words — <em>because, so, since</em>.",
          viz: {
            type: "exampleList",
            params: {
              definition: "Sequence: the order of events. Cause: why something happened.",
              examples: [
                { text: "First → Next → Then → Finally",  note: "sequence signals" },
                { text: "'The wind blew hard, so pages scattered.'", note: "cause: wind, effect: scattered pages" },
                { text: "'She slipped because the path was icy.'",   note: "cause: icy path, effect: slipping" },
              ],
            },
          },
          caption: "Look for time words and 'because / so'.",
        },
        watchMe: [
          { text: "Read what Pip did. Which words tell you the order?",
            viz: { type: "sentence", params: { text: ["First, Pip dug a hole.", "Next, she buried an acorn.", "Finally, she covered it with leaves."] } } },
          { text: "<strong>First</strong>, <strong>next</strong>, and <strong>finally</strong> show the order: dig → bury → cover.",
            viz: { type: "sentence", params: { text: ["[First], Pip dug a hole.", "[Next], she buried an acorn.", "[Finally], she covered it with leaves."] } } },
          { text: "The word <strong>so</strong> joins the cause to the effect. The wind is why the pages scattered.",
            viz: { type: "sentence", params: { text: "[The wind rushed in|cause], so [all the pages scattered|effect]." } } },
        ],
        practice: [
          {
            prompt: "What did Pip do FIRST?",
            viz: { type: "sentence", params: { text: "Pip woke up early, dug a hole, and then buried acorns.", pics: ["🐿️", "🌰"] } },
            options: ["Buried acorns.", "Woke up early.", "Dug a hole."],
            answer: "Woke up early.",
            hint: "Read from the start. Which action comes first?",
          },
          {
            prompt: "Why did Reading Raccoon sigh?",
            viz: { type: "sentence", params: { text: "Reading Raccoon sighed because pages were everywhere.", pics: ["🦝", "📄", "📄"] } },
            options: ["He was tired.", "The pages were everywhere.", "He was hungry."],
            answer: "The pages were everywhere.",
            hint: "The word 'because' signals the cause.",
          },
        ],
      },
      {
        id: "fact-opinion",
        title: "Fact vs. Opinion",
        subtitle: "True for everyone, or just one view?",
        emoji: "⚖️",
        idea: {
          hook: "A <strong>fact</strong> can be proven true. An <strong>opinion</strong> is what someone thinks or feels — others may disagree.",
          viz: {
            type: "exampleList",
            params: {
              definition: "Fact: you can check it. Opinion: what someone thinks or feels.",
              examples: [
                { text: "The brook is in Hidden Valley.",     note: "fact — you could check" },
                { text: "The brook is the best spot ever!",   note: "opinion — feelings" },
                { text: "Water sparkles when sunlight hits it.", note: "fact — observable" },
                { text: "Everyone should visit the brook.",   note: "opinion — a recommendation" },
              ],
            },
          },
          caption: "Opinion words: best, worst, should, beautiful, amazing.",
        },
        watchMe: [
          { text: "Can we check it? Yes, we can look. That makes it a <strong>fact</strong>.",
            viz: { type: "sentence", params: { text: "A square has four sides." } } },
          { text: "Does everyone agree? No. That makes it an <strong>opinion</strong>.",
            viz: { type: "sentence", params: { text: "Blue is the prettiest color." } } },
          { text: "Some words are signals for an opinion: <strong>best</strong>, <strong>worst</strong>, <strong>should</strong>, <strong>prettiest</strong>.",
            viz: { type: "sentence", params: { text: "Blue is the [prettiest|signal word] color." } } },
        ],
        practice: [
          {
            prompt: "Which sentence is an OPINION?",
            viz: { type: "sentence", params: { text: ["[Fact]: you can check it.", "[Opinion]: what someone thinks or feels."] } },
            options: ["Reading Raccoon wears round glasses.", "Raccoon's library is the best in the valley.", "The library has many books."],
            answer: "Raccoon's library is the best in the valley.",
            hint: "Which sentence can nobody check?",
            why: "'Best' tells what someone thinks. Nobody can check it.",
          },
          {
            prompt: "Which sentence is a FACT?",
            viz: { type: "sentence", params: { text: ["[Fact]: you can check it.", "[Opinion]: what someone thinks or feels."] } },
            options: ["Blue is the prettiest color.", "The sky is blue on a clear day.", "Everyone should like blue."],
            answer: "The sky is blue on a clear day.",
            hint: "Which sentence could you check?",
            why: "You can look up on a clear day and check it.",
          },
        ],
      },
    ],
  });
})();
