/*!
 * Teaching op — Figurative Language (reading).
 * Strategies: similes, metaphors, idioms.
 */
(function () {
  MR.Content.registerOp({
    id: "rd-op-figurative",
    moduleId: "reading",
    label: "Figurative Language",
    emoji: "🎨",
    tagline: "When words say one thing and mean another.",
    accent: "#ffb37a",
    strategies: [
      {
        id: "simile",
        title: "Similes",
        subtitle: "Comparing with 'like' or 'as'.",
        emoji: "🌈",
        idea: {
          hook: "A <strong>simile</strong> compares two things using the words <strong>'like'</strong> or <strong>'as'</strong>. It makes writing vivid.",
          viz: {
            type: "exampleList",
            params: {
              definition: "simile — a comparison using 'like' or 'as'.",
              examples: [
                { text: "fast as a cheetah",       note: "very fast" },
                { text: "quiet like a mouse",      note: "very quiet" },
                { text: "bright as the sun",       note: "very bright" },
                { text: "brave like a lion",       note: "very brave" },
              ],
            },
          },
          caption: "Spot the 'like' or 'as' — that's your signal.",
        },
        watchMe: [
          { text: "See the pair <strong>as … as</strong>? It compares two things: her smile and the sun.",
            viz: { type: "sentence", params: { text: "Her smile was [as] bright [as] the sun." } } },
          { text: "That is a <strong>simile</strong>. It means her smile was VERY bright.",
            viz: { type: "sentence", params: { text: "Her smile was [as] bright [as] the sun.", note: "It means: her smile was very bright." } } },
          { text: "This one uses <strong>like</strong>. Cheetahs are famous for speed.",
            viz: { type: "sentence", params: { text: "The runner moved [like] a cheetah.", note: "It means: the runner was very fast." } } },
          { text: "When you read a simile, ask: what are both things like?" },
        ],
        practice: [
          {
            prompt: "What does this simile mean?",
            viz: { type: "sentence", params: { text: "The library was as quiet as a mouse.", pics: ["📚"] } },
            options: ["The library was very quiet.", "The library had mice.", "The library was small."],
            answer: "The library was very quiet.",
            hint: "Think of a mouse. How much noise does it make?",
            why: "A mouse makes almost no noise. The library was that quiet.",
          },
          {
            prompt: "What does this simile mean?",
            viz: { type: "sentence", params: { text: "The blanket felt as soft as a cloud.", pics: ["pink-blanket", "☁️"] } },
            options: ["The blanket was very soft.", "The blanket was white.", "The blanket was in the sky."],
            answer: "The blanket was very soft.",
            hint: "Think of a cloud. How do you think it would feel?",
            why: "Clouds look soft and fluffy. The blanket felt that soft.",
          },
        ],
      },
      {
        id: "metaphor",
        title: "Metaphors",
        subtitle: "Calling one thing another.",
        emoji: "🌟",
        idea: {
          hook: "A <strong>metaphor</strong> says one thing IS another — without 'like' or 'as'. It's a bolder comparison than a simile.",
          viz: {
            type: "exampleList",
            params: {
              definition: "metaphor — a direct comparison; one thing IS another.",
              examples: [
                { text: "Pip is a shining star on stage.", note: "Pip performs wonderfully — she shines" },
                { text: "The classroom was a zoo.",         note: "The classroom was noisy and wild" },
                { text: "The snow was a white blanket.",    note: "The snow covered everything gently" },
                { text: "His words were music to her ears.", note: "His words sounded pleasant" },
              ],
            },
          },
          caption: "No 'like' or 'as' — just IS.",
        },
        watchMe: [
          { text: "Is Pip really a star in the sky? No. She is a squirrel on a stage.",
            viz: { type: "sentence", params: { text: "Pip [is] a shining star on stage." } } },
          { text: "That is a <strong>metaphor</strong>. It calls her a star to say she performs very well.",
            viz: { type: "sentence", params: { text: "Pip [is] a shining star on stage.", note: "It means: Pip performs very well." } } },
          { text: "Were there real zoo animals in the room? No. The class was wild and noisy.",
            viz: { type: "sentence", params: { text: "The classroom [was] a zoo.", note: "It means: the classroom was wild and noisy." } } },
          { text: "A <strong>simile</strong> uses <strong>like</strong> or <strong>as</strong>. A <strong>metaphor</strong> says one thing <strong>is</strong> another.",
            viz: { type: "sentence", params: { text: ["Pip shines [like|simile] a star.", "Pip [is|metaphor] a star."] } } },
        ],
        practice: [
          {
            prompt: "What does this metaphor mean?",
            viz: { type: "sentence", params: { text: "The snow was a soft white blanket.", pics: ["❄️", "blanket"] } },
            options: ["The snow was a real blanket.", "The snow covered everything gently.", "The snow was in bed."],
            answer: "The snow covered everything gently.",
            hint: "Think of a blanket on a bed. What does it do?",
            why: "A blanket covers a bed softly. The snow covered the ground like that.",
          },
          {
            prompt: "What does this metaphor mean?",
            viz: { type: "sentence", params: { text: "Grandpa's voice is music to my ears.", pics: ["👴"] } },
            options: ["Grandpa sings all day.", "Grandpa is very loud.", "Grandpa's voice is very pleasant."],
            answer: "Grandpa's voice is very pleasant.",
            hint: "How do you feel when you hear music that you like?",
            why: "Music is pleasant to hear. So is Grandpa's voice.",
          },
        ],
      },
      {
        id: "idiom",
        title: "Idioms",
        subtitle: "Sayings that don't mean what they say.",
        emoji: "🎭",
        idea: {
          hook: "An <strong>idiom</strong> is a common phrase whose meaning is totally different from its words. They're playful shortcuts language lovers use.",
          viz: {
            type: "exampleList",
            params: {
              definition: "idiom — a phrase whose meaning isn't literal.",
              examples: [
                { text: "Break a leg!",              note: "Good luck! (NOT 'hurt your leg')" },
                { text: "It's raining cats and dogs.", note: "It's raining very hard" },
                { text: "Hit the books.",            note: "Start studying hard" },
                { text: "Piece of cake.",            note: "Something very easy" },
                { text: "Spill the beans.",          note: "Tell a secret" },
              ],
            },
          },
          caption: "Memorize idioms like new vocabulary words.",
        },
        watchMe: [
          { text: "Nobody gets hurt! People say this to an actor before a show.",
            viz: { type: "sentence", params: { text: "Break a leg!", note: "It means: good luck!", pics: ["🎭"] } } },
          { text: "There is no real cake here.",
            viz: { type: "sentence", params: { text: "Piece of cake.", note: "It means: very easy.", pics: ["🍰"] } } },
          { text: "There are no real beans here.",
            viz: { type: "sentence", params: { text: "Spill the beans.", note: "It means: tell a secret.", pics: ["🫘"] } } },
          { text: "When a phrase seems to make no sense literally, it's probably an idiom. Look for the hidden meaning." },
        ],
        practice: [
          {
            prompt: "What does this idiom mean?",
            viz: { type: "sentence", params: { text: ["Otter stays in bed today.", "She feels [under the weather]."], pics: ["🦦"] } },
            options: ["Outside in the rain.", "Feeling sick.", "In a storm."],
            answer: "Feeling sick.",
            hint: "Why would Otter stay in bed all day?",
            why: "It is about how Otter feels, not about the weather.",
          },
          {
            prompt: "What does this idiom mean?",
            viz: { type: "sentence", params: { text: ["The test is tomorrow.", "It is time to [hit the books]."], pics: ["📚"] } },
            options: ["Punch a book.", "Start studying hard.", "Close the library."],
            answer: "Start studying hard.",
            hint: "What do you do on the day before a test?",
            why: "Nothing really gets hit. You read your books and study.",
          },
        ],
      },
    ],
  });
})();
