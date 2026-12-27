/*!
 * Angle Canyon · Chapters. Southern California and up to Yosemite.
 * The facts in the stories were checked (see docs/standards-grade-4.md).
 */
(function () {
  const M = "ca-shapes";
  const say = (speaker, text) => ({ speaker, text });
  let before = null;   // a chapter opens when the one before it is done
  const chapter = (id, order, title, description, emoji, accent, engine, engineConfig, learnOp, journalEntry, intro, outro) => {
    MR.Content.registerChapter({
      id, moduleId: M, order, title: `Ch. ${order} — ${title}`, description, emoji, accent, requires: before,
      narrative: { intro, outro }, engine, engineConfig, learnOp, rewards: { critterOnPass: null, journalEntry },
    });
    before = id;
  };

  chapter("ch-cas-01-streets", 1, "City of Lines", "Look down on the streets of Los Angeles.", "🛣️", "#7dd3fc",
    "wordProblem", { poolId: "ca-geo-lines", problemsPerRound: 5 }, "ca-geo-op-lines", "cas-ch-01",
    [say("narrator", "Night in Los Angeles. From the hills you see lights in long, straight lines."),
      say("mountain-lion", "Psst, {NAME}. Up here. I am a mountain lion. I live right next to the big city."),
      say("raccoon", "Some streets run side by side and never meet. Some streets cross each other. Every kind has a name."),
      say("mountain-lion", "Streets are hard to cross for me. So people built a bridge only for animals. Now look at the lines!")],
    [say("mountain-lion", "Sharp eyes! Almost as sharp as mine."), say("narrator", "Without a sound the lion is gone.")]);

  chapter("ch-cas-02-desert", 2, "Joshua Tree", "Name the angles of the strangest trees.", "🌵", "#f4c77a",
    "wordProblem", { poolId: "ca-geo-angles", problemsPerRound: 5 }, "ca-geo-op-angles", "cas-ch-02",
    [say("narrator", "The Mojave Desert. The trees here hold up their arms like people who wave."),
      say("tortoise", "Hello … {NAME} … I am … a desert tortoise. I spend almost all my time in a cool burrow under the ground."),
      say("raccoon", "These are Joshua trees. Every branch makes an angle. Some are narrow and some are wide."),
      say("tortoise", "Take … your … time. Looking closely … takes time.")],
    [say("tortoise", "Well … done. And … not … too … fast."), say("raccoon", "We said thank you. The tortoise is still saying goodbye.")]);

  chapter("ch-cas-03-lighthouse", 3, "The Lighthouse", "Turn the beam of light in San Diego.", "🔦", "#ffd93d",
    "dragDrop", { poolId: "ca-geo-angle-aces", problemsPerRound: 4 }, "ca-geo-op-protractor", "cas-ch-03",
    [say("narrator", "On a high hill in San Diego stands an old lighthouse. Its lamp was first lit in 1855."),
      say("gray-whale", "Whoosh! I am a gray whale. In winter I swim past here on my way to the warm water of Mexico."),
      say("raccoon", "A beam of light turns around the tower. How far it turns is an angle. We measure it in degrees."),
      say("gray-whale", "Turn the light for me, {NAME}. Then I can see the way.")],
    [say("gray-whale", "What a clear light! Thank you. I still have a long way to go."), say("narrator", "A last big whoosh, and a tail waves goodbye.")]);

  chapter("ch-cas-04-islands", 4, "Channel Islands", "Plan a camp on the islands of the fox.", "🏝️", "#86efac",
    "wordProblem", { poolId: "ca-geo-plans", problemsPerRound: 5 }, "ca-geo-op-area", "cas-ch-04",
    [say("narrator", "A boat takes the raccoon to the Channel Islands. No bridge goes there."),
      say("island-fox", "Welcome, {NAME}! I am an island fox. I am only as big as a cat. My family lives here and nowhere else in the world."),
      say("raccoon", "The Chumash people have crossed this water for thousands of years. Their boat is called a tomol. It is made of wooden planks."),
      say("island-fox", "We are building a small camp. How much ground does it need? And how long is the rope around it?")],
    [say("island-fox", "The camp fits perfectly. And there is room for my nap."), say("raccoon", "Small fox. Big plans.")]);

  chapter("ch-cas-05-yosemite", 5, "Yosemite Valley", "Use everything you know between giant rocks.", "🏞️", "#c4b5fd",
    "mixed", { sources: [
      { engine: "wordProblem", poolId: "ca-geo-units", learnOp: "ca-geo-op-units" },
      { engine: "wordProblem", poolId: "ca-geo-mirror", learnOp: "ca-geo-op-symmetry" },
      { engine: "wordProblem", poolId: "ca-geo-angles", learnOp: "ca-geo-op-protractor" },
    ], problemsPerRound: 6 }, "ca-geo-op-units", "cas-ch-05",
    [say("narrator", "Yosemite. Walls of gray stone stand on both sides of the valley. A waterfall roars."),
      say("bighorn", "Up here, {NAME}! I am a bighorn sheep. I jump from rock to rock high up in the Sierra Nevada."),
      say("raccoon", "Yosemite Falls is 2,425 feet high. In a quiet pool you can see the mountains upside down, like in a mirror."),
      say("bighorn", "Climb with me to the last questions. One step after the other.")],
    [say("bighorn", "You are at the top! Look how far you can see."), say("raccoon", "I can see all of Angle Canyon. And my lunch, very far down there.")]);
})();
