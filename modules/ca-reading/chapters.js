/*!
 * Golden State Reader · Chapters. From Los Angeles up to a volcano, and to the condors.
 * The facts in the stories were checked (see docs/standards-grade-4.md).
 */
(function () {
  const M = "ca-reading";
  const say = (speaker, text) => ({ speaker, text });
  let before = null;   // a chapter opens when the one before it is done
  const chapter = (id, order, title, description, emoji, accent, engine, engineConfig, learnOp, journalEntry, intro, outro) => {
    MR.Content.registerChapter({
      id, moduleId: M, order, title: `Ch. ${order} — ${title}`, description, emoji, accent, requires: before,
      narrative: { intro, outro }, engine, engineConfig, learnOp, rewards: { critterOnPass: null, journalEntry },
    });
    before = id;
  };

  chapter("ch-car-01-tar-pits", 1, "The Tar Pits", "Dig up old words in Los Angeles.", "🦴", "#c4b5fd",
    "reading", { poolId: "ca-read-roots", problemsPerRound: 5 }, "ca-read-op-roots", "car-ch-01",
    [say("narrator", "In the middle of Los Angeles there is a dark pond. Slow bubbles come up. Plop."),
      say("saber-cub", "Rawr! Do not worry, {NAME}. I am a saber-toothed cat, but only a small one. And only in this story."),
      say("raccoon", "Long ago, animals got stuck in the sticky tar here. Scientists still find their bones today."),
      say("saber-cub", "Scientists dig up bones. You can dig up word parts! A long word is made of small old pieces.")],
    [say("saber-cub", "You dug up every word! Not one piece is broken."), say("raccoon", "Old bones, old words. Both tell a story.")]);

  chapter("ch-car-02-angels-camp", 2, "The Jumping Frog", "Learn sayings in Angels Camp.", "🐸", "#86efac",
    "reading", { poolId: "ca-read-sayings", problemsPerRound: 5 }, "ca-read-op-sayings", "car-ch-02",
    [say("narrator", "Angels Camp is an old gold town. In 1865 the writer Mark Twain made it famous with a story about a jumping frog."),
      say("frog", "Ribbit! People still come here to see frogs jump. One frog jumped more than 21 feet. In three hops!"),
      say("raccoon", "The frog told me: “Look before you leap.” But I was not going to leap. So what did it mean?"),
      say("frog", "That is a saying, {NAME}! The words say one thing. They mean another. Hop along, I will show you.")],
    [say("frog", "Now you know what people really mean. Ribbit!"), say("raccoon", "I looked. Then I leaped. Splash.")]);

  chapter("ch-car-03-railroad", 3, "The Railroad", "Fix the signs in Old Sacramento.", "🚂", "#ffb077",
    "reading", { poolId: "ca-read-fixer", problemsPerRound: 5 }, "ca-read-op-grammar", "car-ch-03",
    [say("narrator", "Old Sacramento. Here the workers started to build a railroad over the high mountains to the east."),
      say("conductor-kitten", "All aboard, {NAME}! The big train is ready. But the signs are a mess. Words are missing!"),
      say("raccoon", "Thousands of workers from China did most of the hard work in the mountains. In 1869 the two ends of the railroad met."),
      say("conductor-kitten", "A train needs good tracks. A sentence needs the right words. Please fix them!")],
    [say("conductor-kitten", "Every sign is right. Tickets, please! For you it is free."), say("narrator", "The whistle blows. Choo choo!")]);

  chapter("ch-car-04-lassen", 4, "Lassen Peak", "Look for clues on a volcano.", "🌋", "#ff9bb3",
    "reading", { poolId: "ca-read-clues", problemsPerRound: 5 }, "ca-read-op-context", "car-ch-04",
    [say("narrator", "Far in the north stands Lassen Peak. It is a volcano. It is quiet now."),
      say("lassen-owl", "Hoo! I am the owl of the mountain. In May 1915 this volcano blew up. Ash went high into the sky."),
      say("raccoon", "I am reading the big sign at the trail. It is full of hard words. I do not know all of them."),
      say("lassen-owl", "Then look around the word, {NAME}. The other words are your clues. Hoo!")],
    [say("lassen-owl", "You used every clue. Very wise. And that comes from an owl!"), say("raccoon", "The mountain stayed quiet. I liked that.")]);

  chapter("ch-car-05-pinnacles", 5, "The Condors", "Read, think and look up in Pinnacles.", "🏞️", "#7dd3fc",
    "mixed", { sources: [
      { engine: "reading", poolId: "ca-read-stories", learnOp: "ca-read-op-main-idea" },
      { engine: "reading", poolId: "ca-read-roots", learnOp: "ca-read-op-roots" },
      { engine: "reading", poolId: "ca-read-fixer", learnOp: "ca-read-op-sentences" },
    ], problemsPerRound: 6 }, "ca-read-op-main-idea", "car-ch-05",
    [say("narrator", "Tall rocks stand like towers in Pinnacles National Park. Something very big flies over them."),
      say("condor", "Hello down there, {NAME}! I am a California condor. My wings are more than 9 feet wide."),
      say("raccoon", "Once there were only 27 condors left in the world. People worked for many years to save them."),
      say("condor", "Now we fly again. Our story has a problem and a solution. Read with me, up to the last page!")],
    [say("condor", "What a reader you are! I will tell all the other condors about you."), say("raccoon", "This is the last page of my book. But there is always a next book.")]);
})();
