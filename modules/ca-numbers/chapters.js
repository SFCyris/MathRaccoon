/*!
 * Big Number Trail · Chapters. Math Raccoon travels through northern and
 * central California. The facts in the stories were checked (see docs/standards-grade-4.md).
 */
(function () {
  const M = "ca-numbers";
  const say = (speaker, text) => ({ speaker, text });
  let before = null;   // a chapter opens when the one before it is done
  const chapter = (id, order, title, description, emoji, accent, engine, engineConfig, learnOp, journalEntry, intro, outro) => {
    MR.Content.registerChapter({
      id, moduleId: M, order, title: `Ch. ${order} — ${title}`, description, emoji, accent, requires: before,
      narrative: { intro, outro }, engine, engineConfig, learnOp, rewards: { critterOnPass: null, journalEntry },
    });
    before = id;
  };

  chapter("ch-can-01-redwoods", 1, "Redwood Giants", "Read big numbers under the tallest trees on Earth.", "🌲", "#86efac",
    "wordProblem", { poolId: "ca-num-million-march", problemsPerRound: 5 }, "ca-num-op-big-numbers", "can-ch-01",
    [say("narrator", "Fog drips from the redwoods of northern California. These are the tallest trees in the world."),
      say("banana-slug", "Hello from down here, {NAME}! I am a banana slug. I am yellow, slow and very good at eating old leaves."),
      say("raccoon", "The tallest tree has a name: Hyperion. It is about 380 feet tall. The people who know where it stands keep it a secret, so that it stays safe."),
      say("banana-slug", "Everything is big here. Can you read big numbers?")],
    [say("banana-slug", "You read them all! I would clap, but I have no hands."), say("narrator", "Far away, something glitters in a river.")]);

  chapter("ch-can-02-gold", 2, "Gold Country", "Add and subtract big numbers where the Gold Rush began.", "🪙", "#ffd93d",
    "wordProblem", { poolId: "ca-num-giant-sums", problemsPerRound: 5 }, "ca-num-op-add-sub-big", "can-ch-02",
    [say("narrator", "The trail leads to Coloma, on the American River."),
      say("raccoon", "In January 1848, James Marshall saw gold in this river. Soon people came from all over the world. That was the Gold Rush."),
      say("grizzly", "The land was not empty, {NAME}. This is Nisenan land. The Nisenan people had lived here for a very long time. Gold-seekers took the land. Nisenan people still live in California today."),
      say("grizzly", "In 1850, California became a state. There were big numbers everywhere. Help me add and subtract them.")],
    [say("grizzly", "Every column is right. That is better than gold."), say("narrator", "The bear waves with a big golden paw.")]);

  chapter("ch-can-03-valley", 3, "The Big Orchard", "Multiply rows of trees in the Central Valley.", "🧺", "#ffb077",
    "wordProblem", { poolId: "ca-num-box-factory", problemsPerRound: 5 }, "ca-num-op-big-multiply", "can-ch-03",
    [say("narrator", "Between the mountains lies the Central Valley. It is long, flat and full of farms."),
      say("jackrabbit", "Rows and rows and rows! I hop past them every morning, {NAME}."),
      say("raccoon", "Many rows with the same number of trees: that is multiplying. We cut the big numbers into easy boxes.")],
    [say("jackrabbit", "So many trees, and you counted none of them one by one!"), say("narrator", "The jackrabbit is gone in three jumps.")]);

  chapter("ch-can-04-bridge", 4, "Across the Golden Gate", "Share people and boats at the big red bridge.", "🌉", "#fda4af",
    "wordProblem", { poolId: "ca-num-share-ship", problemsPerRound: 5 }, "ca-num-op-long-division", "can-ch-04",
    [say("narrator", "San Francisco. The Golden Gate Bridge stands in the fog. It opened in May 1937."),
      say("sea-lion", "Ark! Ark! On the first day only walkers were allowed, {NAME}. The cars came one day later."),
      say("raccoon", "The bridge is 1 mile and 7 tenths of a mile long. We go by boat. How many boats do we need for everybody?"),
      say("sea-lion", "Share the people fairly. And look what is left over!")],
    [say("sea-lion", "Everybody has a seat. Nobody is left over. Ark!"), say("narrator", "A ship's horn answers from the fog.")]);

  chapter("ch-can-05-capitol", 5, "The Capitol in Sacramento", "Use everything you know in the capital city.", "🏛️", "#c4b5fd",
    "mixed", { sources: [
      { engine: "wordProblem", poolId: "ca-num-trail-mix", learnOp: "ca-num-op-multi-step" },
      { engine: "wordProblem", poolId: "ca-num-times-tower", learnOp: "ca-num-op-times-as-many" },
      { engine: "wordProblem", poolId: "ca-num-million-march", learnOp: "ca-num-op-big-numbers" },
    ], problemsPerRound: 6 }, "ca-num-op-multi-step", "can-ch-05",
    [say("narrator", "Sacramento is the capital city of California. Here people make the laws of the state."),
      say("quail", "Ka-ka-kow! I am a California quail, the state bird. Do you like my feather, {NAME}?"),
      say("raccoon", "Our flower is the golden poppy. Our animal is the grizzly bear. For about 100 years no wild grizzly has lived here. But we still see it on our flag."),
      say("quail", "Then come in! The last problems of this trail are waiting.")],
    [say("quail", "You did it! The whole Big Number Trail!"), say("raccoon", "From one slug to one million. I am proud of you, {NAME}.")]);
})();
