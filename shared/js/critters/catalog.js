/*!
 * critters/catalog.js — registers all seed critters with MR.Content.
 * `art` is the sprite id in assets/art/ (see ui/art.js).
 */
(function () {
  const C = MR.Content;
  const CATALOG = [
    { id: "baby-raccoon",  name: "Baby Raccoon",  caption: "Bandit in training",    moduleHint: "arithmetic", art: "baby-raccoon" },
    { id: "baby-otter",    name: "Baby Otter",    caption: "Floating snack time",   moduleHint: "arithmetic", art: "baby-otter" },
    { id: "baby-squirrel", name: "Baby Squirrel", caption: "Acorn hoarder",         moduleHint: "arithmetic", art: "baby-squirrel" },
    { id: "baby-mouse",    name: "Baby Mouse",    caption: "Teeny squeaker",        moduleHint: "arithmetic", art: "baby-mouse" },
    { id: "baby-koala",    name: "Baby Koala",    caption: "Sleepy tree hug",       moduleHint: "arithmetic", art: "baby-koala" },
    { id: "baby-bunny",    name: "Baby Bunny",    caption: "Hop-along pal",         moduleHint: "arithmetic", art: "baby-bunny" },
    { id: "baby-owl",      name: "Baby Owl",      caption: "Who? Me!",              moduleHint: "arithmetic", art: "baby-owl" },
    { id: "baby-hedgehog", name: "Baby Hedgehog", caption: "Prickly napper",        moduleHint: "arithmetic", art: "baby-hedgehog" },
    { id: "baby-skunk",    name: "Baby Skunk",    caption: "Stripe sensation",      moduleHint: "arithmetic", art: "baby-skunk" },
    { id: "baby-puppy",    name: "Baby Puppy",    caption: "Zoomie unlocked",       moduleHint: "arithmetic", art: "baby-puppy" },
    { id: "baby-kitten",   name: "Baby Kitten",   caption: "Purr machine",          moduleHint: "arithmetic", art: "baby-kitten" },
    { id: "baby-fox",      name: "Baby Fox",      caption: "Sleepy fox pup",        moduleHint: "arithmetic", art: "baby-fox" },
    { id: "baby-fawn",     name: "Baby Fawn",     caption: "Speckled stargazer",    moduleHint: "arithmetic", art: "baby-fawn" },
    { id: "baby-bear-cub", name: "Bear Cub",      caption: "Tummy roly-poly",       moduleHint: "arithmetic", art: "baby-bear-cub" },
    { id: "baby-duckling", name: "Baby Duckling", caption: "First-pond paddle",     moduleHint: "arithmetic", art: "baby-duckling" },
    { id: "baby-panda",    name: "Baby Panda",    caption: "Bamboo chunk fan",      moduleHint: "arithmetic", art: "baby-panda" },
    // Reading Raccoon companions
    { id: "baby-bookworm",    name: "Baby Bookworm",    caption: "Reader of the margins",  moduleHint: "reading", art: "baby-bookworm" },
    { id: "baby-quill-mouse", name: "Baby Quill Mouse", caption: "Ink-stained tiny scribe", moduleHint: "reading", art: "baby-quill-mouse" },
    { id: "baby-lantern-bug", name: "Baby Lantern Bug", caption: "Night-reading glow-pal",  moduleHint: "reading", art: "baby-lantern-bug" },
    { id: "baby-paper-crane", name: "Baby Paper Crane", caption: "Folded from a poem",     moduleHint: "reading", art: "baby-paper-crane" },
    // Measurement companions
    { id: "baby-turtle",      name: "Baby Turtle",      caption: "Slow, steady clock-shell", moduleHint: "measurement", art: "baby-turtle" },
    { id: "baby-beaver",      name: "Baby Beaver",      caption: "Tiny architect",           moduleHint: "measurement", art: "baby-beaver" },
    { id: "baby-hamster",     name: "Baby Hamster",     caption: "Pocket-sized measurer",    moduleHint: "measurement", art: "baby-hamster" },
    // Geometry companions
    { id: "baby-ladybug",     name: "Baby Ladybug",     caption: "Spot-pattern pro",         moduleHint: "geometry",    art: "baby-ladybug" },
    { id: "baby-bee",         name: "Baby Bee",         caption: "Hexagon enthusiast",       moduleHint: "geometry",    art: "baby-bee" },
    { id: "baby-butterfly",   name: "Baby Butterfly",   caption: "Mirror-wing friend",       moduleHint: "geometry",    art: "baby-butterfly" },
    // Data companions
    { id: "baby-penguin",     name: "Baby Penguin",     caption: "Lines up in neat rows",    moduleHint: "data",        art: "baby-penguin" },
    { id: "baby-pigeon",      name: "Baby Pigeon",      caption: "Counts the flock",         moduleHint: "data",        art: "baby-pigeon" },
    { id: "baby-frog",        name: "Baby Frog",        caption: "Lily-pad plotter",         moduleHint: "data",        art: "baby-frog" },
    // California Trail (grade 4)
    { id: "ca-slug", name: "Banana Slug", caption: "Yellow and never in a hurry", moduleHint: "ca-numbers", art: "ca-slug" },
    { id: "ca-grizzly", name: "Golden Grizzly", caption: "Smells every poppy", moduleHint: "ca-numbers", art: "ca-grizzly" },
    { id: "ca-jackrabbit", name: "Jackrabbit", caption: "All ears, all the time", moduleHint: "ca-numbers", art: "ca-jackrabbit" },
    { id: "ca-sea-lion", name: "Sea Lion Pup", caption: "Naps on the dock", moduleHint: "ca-numbers", art: "ca-sea-lion" },
    { id: "ca-quail", name: "California Quail", caption: "The best hair in the state", moduleHint: "ca-numbers", art: "ca-quail" },
    { id: "ca-gull", name: "Western Gull", caption: "Where is the bread?", moduleHint: "ca-fractions", art: "ca-gull" },
    { id: "ca-sea-otter", name: "Sea Otter", caption: "Eats lunch lying down", moduleHint: "ca-fractions", art: "ca-sea-otter" },
    { id: "ca-ladybug", name: "Berry Ladybug", caption: "Farm helper with spots", moduleHint: "ca-fractions", art: "ca-ladybug" },
    { id: "ca-pelican", name: "Brown Pelican", caption: "Dives from high up", moduleHint: "ca-fractions", art: "ca-pelican" },
    { id: "ca-monarch", name: "Monarch", caption: "Likes flowers and warm trees", moduleHint: "ca-fractions", art: "ca-monarch" },
    { id: "ca-mountain-lion", name: "Mountain Lion Cub", caption: "Quiet paws", moduleHint: "ca-shapes", art: "ca-mountain-lion" },
    { id: "ca-tortoise", name: "Desert Tortoise", caption: "Loves a cool burrow", moduleHint: "ca-shapes", art: "ca-tortoise" },
    { id: "ca-gray-whale", name: "Gray Whale Calf", caption: "Whoosh!", moduleHint: "ca-shapes", art: "ca-gray-whale" },
    { id: "ca-island-fox", name: "Island Fox", caption: "As small as a cat", moduleHint: "ca-shapes", art: "ca-island-fox" },
    { id: "ca-bighorn", name: "Bighorn Lamb", caption: "Not afraid of heights", moduleHint: "ca-shapes", art: "ca-bighorn" },
    { id: "ca-saber-cub", name: "Saber-Tooth Cub", caption: "From very long ago", moduleHint: "ca-reading", art: "ca-saber-cub" },
    { id: "ca-frog", name: "Red-Legged Frog", caption: "Jumps first, thinks later", moduleHint: "ca-reading", art: "ca-frog" },
    { id: "ca-rail-kitten", name: "Conductor Kitten", caption: "All aboard!", moduleHint: "ca-reading", art: "ca-rail-kitten" },
    { id: "ca-lassen-owl", name: "Mountain Owl", caption: "Reads by moonlight", moduleHint: "ca-reading", art: "ca-lassen-owl" },
    { id: "ca-condor", name: "California Condor", caption: "Saved, and flying again", moduleHint: "ca-reading", art: "ca-condor" },
  ];
  CATALOG.forEach((c) => C.registerCritter(c));
})();
