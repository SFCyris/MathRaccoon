/*!
 * Fraction Coast · Chapters. Down the coast from San Francisco to Pacific Grove.
 * The facts in the stories were checked (see docs/standards-grade-4.md).
 */
(function () {
  const M = "ca-fractions";
  const say = (speaker, text) => ({ speaker, text });
  let before = null;   // a chapter opens when the one before it is done
  const chapter = (id, order, title, description, emoji, accent, engine, engineConfig, learnOp, journalEntry, intro, outro) => {
    MR.Content.registerChapter({
      id, moduleId: M, order, title: `Ch. ${order} — ${title}`, description, emoji, accent, requires: before,
      narrative: { intro, outro }, engine, engineConfig, learnOp, rewards: { critterOnPass: null, journalEntry },
    });
    before = id;
  };

  chapter("ch-caf-01-bakery", 1, "The Sourdough Bakery", "Cut bread into equal parts in San Francisco.", "🥖", "#f4c77a",
    "wordProblem", { poolId: "ca-frac-twins", problemsPerRound: 5 }, "ca-frac-op-same", "caf-ch-01",
    [say("narrator", "It is early morning in San Francisco. A warm smell comes from a small bakery."),
      say("gull", "Bread! Sourdough bread! It tastes a little sour, {NAME}. People here have baked it since the Gold Rush."),
      say("raccoon", "The baker cuts one loaf into 4 parts and one loaf into 8 parts. Can two different cuts make the same amount?"),
      say("gull", "Find out, please. I will take care of the crumbs.")],
    [say("gull", "2 fourths, 4 eighths, one half: all the same amount of bread. And all delicious."), say("narrator", "The raccoon packs a warm loaf. The trail goes south.")]);

  chapter("ch-caf-02-berries", 2, "Strawberry Fields", "Fill baskets with parts of a pound.", "🍓", "#ff9bb3",
    "wordProblem", { poolId: "ca-frac-sums", problemsPerRound: 5 }, "ca-frac-op-add", "caf-ch-02",
    [say("narrator", "Near the town of Watsonville the fields smell sweet. Most strawberries in the United States grow in California."),
      say("ladybug", "I work here, {NAME}. I eat the tiny bugs that eat the plants. The farmers like me a lot."),
      say("raccoon", "The berries go into baskets. A basket is often not full. So we count parts of a basket."),
      say("ladybug", "Add them up! I have spots, but I cannot count that far.")],
    [say("ladybug", "Every part is in its basket. Good work!"), say("raccoon", "I only ate one eighth of them. Maybe two eighths.")]);

  chapter("ch-caf-03-kelp", 3, "Kelp Forest", "Hop from kelp to kelp in Monterey Bay.", "🦦", "#7dd3fc",
    "wordProblem", { poolId: "ca-frac-hops", problemsPerRound: 5 }, "ca-frac-op-times", "caf-ch-03",
    [say("narrator", "Under the water of Monterey Bay stands a forest. The trees are made of kelp, a giant seaweed."),
      say("sea-otter", "I roll myself in kelp when I sleep, {NAME}. Then the sea cannot carry me away."),
      say("raccoon", "Sea otters eat a lot of sea urchins. Too many urchins would eat up the whole kelp forest."),
      say("sea-otter", "I swim in hops. Each hop is the same part of a mile. How far do I get?")],
    [say("sea-otter", "Exactly right! Now it is time for lunch. I eat about one fourth of my own weight every day."), say("raccoon", "One fourth! That is a very big lunch.")]);

  chapter("ch-caf-04-boardwalk", 4, "The Boardwalk", "Read decimals and prices in Santa Cruz.", "🎢", "#8fd8f0",
    "wordProblem", { poolId: "ca-frac-decimal-duel", problemsPerRound: 5 }, "ca-frac-op-decimals", "caf-ch-04",
    [say("narrator", "Music, lights and the sea: this is the Santa Cruz Beach Boardwalk."),
      say("pelican", "See the big wooden roller coaster? It is called the Giant Dipper. It has been here since 1924."),
      say("raccoon", "Everything here has a price with a point in it. A point splits the wholes from the parts."),
      say("pelican", "I dive from high up in the air into the sea, {NAME}. You can stay dry. I have questions about decimals for you.")],
    [say("pelican", "You read every number. My pouch can hold more than 2 gallons, but your head holds more!"), say("narrator", "The last lights of the boardwalk go out.")]);

  chapter("ch-caf-05-monarchs", 5, "Butterfly Town", "Use everything you know in Pacific Grove.", "🦋", "#ffb077",
    "mixed", { sources: [
      { engine: "wordProblem", poolId: "ca-frac-duel", learnOp: "ca-frac-op-compare" },
      { engine: "wordProblem", poolId: "ca-frac-sums", learnOp: "ca-frac-op-add" },
      { engine: "wordProblem", poolId: "ca-frac-decimal-duel", learnOp: "ca-frac-op-compare-decimals" },
    ], problemsPerRound: 6 }, "ca-frac-op-compare", "caf-ch-05",
    [say("narrator", "Autumn in Pacific Grove. The sun shines on the tall trees. Look, some of the leaves can fly!"),
      say("monarch", "We are monarch butterflies, {NAME}. We come in October and stay for the winter. Once we were many thousands here. Now we are only about two hundred."),
      say("raccoon", "They sit close together, so that they stay warm. People plant flowers to help them. Be very quiet."),
      say("monarch", "We whisper the last questions of the coast. Can you whisper the answers?")],
    [say("monarch", "You know the whole Fraction Coast now."), say("raccoon", "And I know who wants to nap in a tree next to a butterfly.")]);
})();
