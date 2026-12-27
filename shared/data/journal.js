/*!
 * journal.js — unlockable journal pages. Each chapter has a matching entry
 * that appears in the Journal gallery once the chapter is cleared.
 *
 * Body is an array of short paragraphs written in the player's voice — a
 * "what I learned" keepsake rather than a lesson summary.
 */
(function () {
  const C = MR.Content;

  const ENTRIES = [
    // ---- Arithmetic (16) ----
    { id: "ari-ch-01", moduleId: "arithmetic", chapterId: "ch-ari-01-forest",          title: "Into the Forest",         emoji: "🌲", accent: "#c4b5fd",
      body: ["Math Raccoon met me at the edge of the forest.", "We counted acorns together and I learned how adding feels like gathering — one pile, plus another, makes more."] },
    { id: "ari-ch-02", moduleId: "arithmetic", chapterId: "ch-ari-02-brook",           title: "At the Brook",            emoji: "🪨", accent: "#7dd3fc",
      body: ["The brook babbled while Ollie Otter showed me taking-away.", "When some acorns floated off downstream, I took away the ones that were gone."] },
    { id: "ari-ch-03", moduleId: "arithmetic", chapterId: "ch-ari-03-berries",         title: "Berry Bush Hop",          emoji: "🫐", accent: "#ff7a93",
      body: ["Sammy Squirrel taught me how to count by 3s, 4s, and 5s.", "Skip-counting is just fast adding — and it makes multiplying so much quicker."] },
    { id: "ari-ch-04", moduleId: "arithmetic", chapterId: "ch-ari-04-mouse-market",    title: "The Mouse Market",        emoji: "🐭", accent: "#ffd93d",
      body: ["Minty Mouse runs the smallest, busiest stall.", "I shared the cheese. Every mouse got the same amount. That is dividing."] },
    { id: "ari-ch-05", moduleId: "arithmetic", chapterId: "ch-ari-05-library",         title: "Quiet Library",           emoji: "📚", accent: "#ffb077",
      body: ["Kiki Koala helped me put the books in order by their numbers.", "I learned what each digit in a number is worth."] },
    { id: "ari-ch-06", moduleId: "arithmetic", chapterId: "ch-ari-06-bakery",          title: "Bakery Morning",          emoji: "🥧", accent: "#c4b5fd",
      body: ["The oven was warm and Biscuit Bunny rolled out the dough.", "I named the part of each pie: one half, one third, one fourth."] },
    { id: "ari-ch-07", moduleId: "arithmetic", chapterId: "ch-ari-07-night-sky",       title: "Under the Night Sky",     emoji: "🌙", accent: "#a78bfa",
      body: ["Hootie Owl and I counted all the stars in the sky pictures.", "I added big numbers: first the ones, then the tens, then the hundreds."] },
    { id: "ari-ch-08", moduleId: "arithmetic", chapterId: "ch-ari-08-hedgehog-heist",  title: "The Hedgehog Heist",      emoji: "🦔", accent: "#7dd3fc",
      body: ["Some of the hedgehog's acorn coins were missing, but we found them.", "I subtracted to find out how many coins were gone."] },
    { id: "ari-ch-09", moduleId: "arithmetic", chapterId: "ch-ari-09-fireflies",       title: "Firefly Meadow",          emoji: "✨", accent: "#ff7a93",
      body: ["Flicker led the dance when it got dark. All the groups had the same number.", "I multiplied to find out how many fireflies were in the show."] },
    { id: "ari-ch-10", moduleId: "arithmetic", chapterId: "ch-ari-10-puppy-picnic",    title: "Puppy Picnic",            emoji: "🐶", accent: "#ffd93d",
      body: ["Scout sniffed out the perfect picnic spot.", "I shared the sandwiches, and every puppy got the same number."] },
    { id: "ari-ch-11", moduleId: "arithmetic", chapterId: "ch-ari-11-kitten-quilt",    title: "Kitten Quilt",            emoji: "🐱", accent: "#c4b5fd",
      body: ["Clover Kitten stitched equal pieces into a cozy quilt.", "Equivalent fractions are different cuts of the same patch."] },
    { id: "ari-ch-12", moduleId: "arithmetic", chapterId: "ch-ari-12-fox-fair",        title: "Fair Day",                emoji: "🎡", accent: "#ffb077",
      body: ["Fable Fox showed me all the prices at the fair.", "I rounded each price to the nearest 10."] },
    { id: "ari-ch-13", moduleId: "arithmetic", chapterId: "ch-ari-13-deer-dale",       title: "Deer Dale",               emoji: "🦌", accent: "#6ee7b7",
      body: ["Willow Fawn showed me two big herds of deer.", "I added the herds: ones with ones, tens with tens, hundreds with hundreds."] },
    { id: "ari-ch-14", moduleId: "arithmetic", chapterId: "ch-ari-14-honey-hunt",      title: "Honey Hunt",              emoji: "🍯", accent: "#ffd93d",
      body: ["Mochi Bear and I looked at two pieces of honeycomb.", "I compared the fractions to find the bigger piece."] },
    { id: "ari-ch-15", moduleId: "arithmetic", chapterId: "ch-ari-15-thousand-stars",  title: "A Thousand Stars",        emoji: "🌟", accent: "#a78bfa",
      body: ["Pip Duckling taught me to read four-digit numbers like stories.", "Thousands, hundreds, tens, ones — each place has a voice."] },
    { id: "ari-ch-16", moduleId: "arithmetic", chapterId: "ch-ari-16-grand-revue",     title: "The Grand Revue",         emoji: "🎭", accent: "#ffd6a5",
      body: ["Bamboo Panda hosted a revue of every skill I learned.", "I took a bow with Math Raccoon — the whole arithmetic book, done."] },

    // ---- Measurement (5) ----
    { id: "mea-ch-01", moduleId: "measurement", chapterId: "ch-mea-01-ruler",          title: "The First Ruler",         emoji: "📏", accent: "#7dd3fc",
      body: ["Ruler Mouse showed me the notches that mean centimeters and inches.", "I measured ribbon, twigs, pawprints — length is just counting steps."] },
    { id: "mea-ch-02", moduleId: "measurement", chapterId: "ch-mea-02-clock",          title: "Clock Face Secrets",      emoji: "🕰️", accent: "#a78bfa",
      body: ["Chime Owl's clock has a short hand and a long hand.", "Each number is five minutes — and the hour hand moves sneaky-slow."] },
    { id: "mea-ch-03", moduleId: "measurement", chapterId: "ch-mea-03-hour-hike",      title: "Hour Hike",               emoji: "🥾", accent: "#6ee7b7",
      body: ["Hiker Hedgehog and I left at 9:15 and got back at 10:45.", "Elapsed time is just counting the minutes between two moments."] },
    { id: "mea-ch-04", moduleId: "measurement", chapterId: "ch-mea-04-ribbon-market",  title: "Ribbon Market",           emoji: "🎀", accent: "#ff7a93",
      body: ["Ribbon Rabbit taught me to measure with centimeters and count cents.", "Money math and length math both fit on a number line."] },
    { id: "mea-ch-05", moduleId: "measurement", chapterId: "ch-mea-05-pond-picnic",    title: "Pond Picnic",             emoji: "🥤", accent: "#7dd3fc",
      body: ["Jug Otter poured 250 mL into every cup at the picnic.", "Capacity is how much a container can hold — bigger jugs hold more."] },
    { id: "mea-ch-06", moduleId: "measurement", chapterId: "ch-mea-06-swap-shop",      title: "The Swap Shop",           emoji: "🔄", accent: "#6ee7b7",
      body: ["Swap the Chipmunk taught me to flip units without changing the amount.", "Big to small: multiply. Small to big: divide. Same stuff, new number."] },

    // ---- Geometry (4) ----
    { id: "geo-ch-01", moduleId: "geometry", chapterId: "ch-geo-01-shape-scout",       title: "Shape Scout",             emoji: "shapes", accent: "#6ee7b7",
      body: ["Scout Fox pointed out every angle and side in the meadow.", "Triangles have 3 sides. Quadrilaterals have 4. Pentagons have 5."] },
    { id: "geo-ch-02", moduleId: "geometry", chapterId: "ch-geo-02-tile-town",         title: "Tile Town",               emoji: "🧱", accent: "#f4c77a",
      body: ["Tile Beaver laid out grids and showed me how rows × columns = area.", "Tiling turns multiplication into something I can see."] },
    { id: "geo-ch-03", moduleId: "geometry", chapterId: "ch-geo-03-garden-gala",       title: "Garden Gala",             emoji: "🌼", accent: "#ffd93d",
      body: ["Garden Gopher laid out beds for perimeter and plots for area.", "Perimeter is the fence around. Area is the dirt inside."] },
    { id: "geo-ch-04", moduleId: "geometry", chapterId: "ch-geo-04-quilt-fair",        title: "Quilt Fair",              emoji: "🪡", accent: "#c4b5fd",
      body: ["Quilt Koala fit shapes into a patchwork prize.", "Every square and rectangle tells you both its perimeter and its area."] },
    { id: "geo-ch-05", moduleId: "geometry", chapterId: "ch-geo-05-quadrilateral-quest", title: "Quadrilateral Quest",   emoji: "quads", accent: "#a78bfa",
      body: ["King Quilly the Hedgehog showed me how shapes share families.", "A square is also a rectangle AND a rhombus — the fanciest member of its whole family tree."] },

    // ---- Data (4) ----
    { id: "dat-ch-01", moduleId: "data", chapterId: "ch-dat-01-tally-twinkle",         title: "Tally Twinkle",           emoji: "tally", accent: "#c4b5fd",
      body: ["Tally Twin taught me the four-and-a-slash counting trick.", "Every five tallies get a diagonal — now I can count by 5s forever."] },
    { id: "dat-ch-02", moduleId: "data", chapterId: "ch-dat-02-graph-grove",           title: "Graph Grove",             emoji: "📊", accent: "#f4c77a",
      body: ["Graph Grove Squirrel showed me bars that grow with numbers.", "Look at the top of a bar. Then read the number next to it."] },
    { id: "dat-ch-03", moduleId: "data", chapterId: "ch-dat-03-picnic-pictograph",     title: "Picnic Pictograph",       emoji: "🖼️", accent: "#a78bfa",
      body: ["Picnic Panda made each icon stand for two friends.", "Pictographs are bar graphs with cuter bars."] },
    { id: "dat-ch-04", moduleId: "data", chapterId: "ch-dat-04-survey-summit",         title: "Survey Summit",           emoji: "📋", accent: "#6ee7b7",
      body: ["Survey Owl asked everyone their favorite snack and we counted.", "A survey turns questions into data — data turns into graphs."] },
    { id: "dat-ch-05", moduleId: "data", chapterId: "ch-dat-05-plot-lab",              title: "The Plot Lab",            emoji: "line-plot", accent: "#ff7a93",
      body: ["Lark the Song-Lark measured every acorn that fell and stacked them on a line plot.", "The tallest stack is the most common length — and I can read it at a glance."] },

    // ---- Reading (5) ----
    { id: "rd-ch-01", moduleId: "reading", chapterId: "ch-rd-01-arrival",              title: "Uncle Reader Arrives",     emoji: "📖", accent: "#b78af0",
      body: ["Reading Raccoon showed up at the hollow with a torn page in his paw.", "He told us his library had scattered — and that we'd help him put the words back in their books."] },
    { id: "rd-ch-02", moduleId: "reading", chapterId: "ch-rd-02-grammar-gate",         title: "The Grammar Gate",         emoji: "🚪", accent: "#fbcfe8",
      body: ["At the gate the words were jumbled — nouns in verb slots, verbs where adverbs belonged.", "I learned every word has a job, and the sentence clicks open once each word is doing its own."] },
    { id: "rd-ch-03", moduleId: "reading", chapterId: "ch-rd-03-phonics-forest",       title: "Phonics Forest",           emoji: "🌲", accent: "#86efac",
      body: ["The trees whispered letters you don't hear — the silent K, the hidden B, the quiet W.", "Words look one way and sound another, and learning the patterns turns spelling into a game."] },
    { id: "rd-ch-04", moduleId: "reading", chapterId: "ch-rd-04-figurative-falls",     title: "Figurative Falls",         emoji: "🌈", accent: "#7dd3fc",
      body: ["The waterfall spoke in similes — 'soft as a cloud', 'bright as the sun'.", "Metaphors and idioms followed, reminding me that words can mean much more than what they literally say."] },
    { id: "rd-ch-05", moduleId: "reading", chapterId: "ch-rd-05-final-chapter",        title: "The Last Page",         emoji: "🏛️", accent: "#ffd6a5",
      body: ["Back at the library every page was home.", "Reading Raccoon opened the secret story and I read it beside him — the whole Scrambled Library, mended."] },
    { id: "rd-ch-06", moduleId: "reading", chapterId: "ch-rd-06-word-workshop",        title: "The Word Workshop",        emoji: "🧩", accent: "#7dd3fc",
      body: ["Cricket Quill handed me a feather and a pile of scrambled words.", "I learned that every sentence has a shape — subject, action, period — and once you see the shape, the words fall into place."] },

    // ---- Module finales (unlock when all chapters of that module are cleared) ----
    { id: "ari-finale", moduleId: "arithmetic", finale: true, title: "Number Forest Complete", emoji: "🌟", accent: "#ffd6a5",
      body: [
        "I walked the whole Number Forest — every brook, every bakery, every starlit meadow.",
        "Adding, subtracting, multiplying, dividing, fractions, place value, rounding: the forest is mine now, and numbers feel like friends instead of strangers."
      ] },
    { id: "mea-finale", moduleId: "measurement", finale: true, title: "Measured Every Corner", emoji: "📐", accent: "#7dd3fc",
      body: [
        "Ruler, clock, scale, ribbon, jug — I tried every tool in the Measure Meadow.",
        "Length, time, money, capacity, and unit swaps all make sense now. I can read the world in centimeters, minutes, and cups."
      ] },
    { id: "geo-finale", moduleId: "geometry", finale: true, title: "Shapes of the Valley", emoji: "shapes", accent: "#6ee7b7",
      body: [
        "Every quadrilateral has a home — square, rectangle, rhombus, trapezoid, all found their spot.",
        "Perimeter walks the edge, area fills the inside, and a fraction is just a shape fairly sliced. The valley has all its shapes back."
      ] },
    { id: "dat-finale", moduleId: "data", finale: true, title: "Every Graph Home", emoji: "📊", accent: "#c4b5fd",
      body: [
        "Tally marks, bar graphs, pictographs, line plots — I filled the whole Graph Grove with clear stories.",
        "Data is just friends showing up and standing in lines. The tallest column shows which group has the most."
      ] },
    { id: "rd-finale", moduleId: "reading", finale: true, title: "The Scrambled Library, Mended", emoji: "📚", accent: "#ffd6a5",
      body: [
        "Every book is back on its shelf — vocabulary, grammar, phonics, figurative, comprehension.",
        "Reading Raccoon tipped his hat and said the library is open again, thanks to me. I know how words work, and I know how stories breathe."
      ] },

    // ---- California Trail: Big Number Trail (5) ----
    { id: "can-ch-01", moduleId: "ca-numbers", chapterId: "ch-can-01-redwoods", title: "Redwood Giants", emoji: "🌲", accent: "#86efac",
      body: ["I stood under the tallest trees in the world. My neck still hurts from looking up.", "Sunny Slug showed me how to read big numbers. First I read the part before the comma. Then I read the part after it."] },
    { id: "can-ch-02", moduleId: "ca-numbers", chapterId: "ch-can-02-gold", title: "Gold Country", emoji: "🪙", accent: "#ffd93d",
      body: ["In 1848 gold was found in the river at Coloma. Gold-seekers took land from the Nisenan people. The Nisenan are still here today.", "I added and subtracted big numbers. I put ones under ones and tens under tens. That is worth more than gold."] },
    { id: "can-ch-03", moduleId: "ca-numbers", chapterId: "ch-can-03-valley", title: "The Big Orchard", emoji: "🧺", accent: "#ffb077",
      body: ["The Central Valley is full of rows and rows of trees.", "I do not have to count them one by one. I cut a big number into easy parts, multiply each part and add it all up."] },
    { id: "can-ch-04", moduleId: "ca-numbers", chapterId: "ch-can-04-bridge", title: "Across the Golden Gate", emoji: "🌉", accent: "#fda4af",
      body: ["The Golden Gate Bridge is orange-red, and very often you cannot see it, because of the fog.", "I shared people between boats. When some people are left over, I have to think: do we need one more boat?"] },
    { id: "can-ch-05", moduleId: "ca-numbers", chapterId: "ch-can-05-capitol", title: "The Capitol in Sacramento", emoji: "🏛️", accent: "#c4b5fd",
      body: ["I walked up the steps of the Capitol. Poppy Quail went first.", "Some problems have two steps. I ask myself: what do I need to know first? Then the rest is easy."] },

    // ---- California Trail: Fraction Coast (5) ----
    { id: "caf-ch-01", moduleId: "ca-fractions", chapterId: "ch-caf-01-bakery", title: "The Sourdough Bakery", emoji: "🥖", accent: "#f4c77a",
      body: ["Sourdough bread tastes a little sour. I like it.", "I cut one half into two pieces. Now I have two fourths. It has more pieces, but it is still the same amount of bread."] },
    { id: "caf-ch-02", moduleId: "ca-fractions", chapterId: "ch-caf-02-berries", title: "Strawberry Fields", emoji: "🍓", accent: "#ff9bb3",
      body: ["Ruby Ladybug and I filled baskets all morning.", "Two eighths and three eighths make five eighths. The pieces stay the same size, so I only count how many there are."] },
    { id: "caf-ch-03", moduleId: "ca-fractions", chapterId: "ch-caf-03-kelp", title: "Kelp Forest", emoji: "🦦", accent: "#7dd3fc",
      body: ["There is a whole forest under the sea. An otter waved at me with its lunch.", "Four hops of two thirds are eight thirds. I multiply the number of pieces. The size of a piece stays."] },
    { id: "caf-ch-04", moduleId: "ca-fractions", chapterId: "ch-caf-04-boardwalk", title: "The Boardwalk", emoji: "🎢", accent: "#8fd8f0",
      body: ["I went on the Giant Dipper. I screamed the whole time.", "The first place after the point tells the tenths. The second place tells the hundredths. So 0.5 is more than 0.45."] },
    { id: "caf-ch-05", moduleId: "ca-fractions", chapterId: "ch-caf-05-monarchs", title: "Butterfly Town", emoji: "🦋", accent: "#ffb077",
      body: ["Some of the leaves were not leaves. They were butterflies! There are not many left. I want to plant flowers for them.", "To compare two fractions I ask: is it more or less than one half? Often I know the answer right away."] },

    // ---- California Trail: Angle Canyon (5) ----
    { id: "cas-ch-01", moduleId: "ca-shapes", chapterId: "ch-cas-01-streets", title: "City of Lines", emoji: "🛣️", accent: "#7dd3fc",
      body: ["From the hills, Los Angeles looks like a drawing made of lights.", "Parallel lines never meet. Perpendicular lines cross and make square corners. Now I see them everywhere."] },
    { id: "cas-ch-02", moduleId: "ca-shapes", chapterId: "ch-cas-02-desert", title: "Joshua Tree", emoji: "🌵", accent: "#f4c77a",
      body: ["Dusty Tortoise talks very slowly. We were there all afternoon.", "I use the corner of a page to check an angle. Smaller than the corner is acute. Bigger than the corner, but not a straight line, is obtuse."] },
    { id: "cas-ch-03", moduleId: "ca-shapes", chapterId: "ch-cas-03-lighthouse", title: "The Lighthouse", emoji: "🔦", accent: "#ffd93d",
      body: ["I turned the light, and a gray whale said thank you.", "An angle tells how far something turns. A full turn is 360 degrees. A square corner is 90."] },
    { id: "cas-ch-04", moduleId: "ca-shapes", chapterId: "ch-cas-04-islands", title: "Channel Islands", emoji: "🏝️", accent: "#86efac",
      body: ["Island foxes are only as big as a cat. Finn slept in my hat.", "For the floor of our camp I multiply: that is the area. For the rope around it I add all the sides: that is the perimeter."] },
    { id: "cas-ch-05", moduleId: "ca-shapes", chapterId: "ch-cas-05-yosemite", title: "Yosemite Valley", emoji: "🏞️", accent: "#c4b5fd",
      body: ["The waterfall was so loud that I had to shout my answers.", "A quiet pool shows the mountains upside down. That is symmetry: both halves match."] },

    // ---- California Trail: Golden State Reader (5) ----
    { id: "car-ch-01", moduleId: "ca-reading", chapterId: "ch-car-01-tar-pits", title: "The Tar Pits", emoji: "🦴", accent: "#c4b5fd",
      body: ["Scientists in Los Angeles dig bones out of the tar. Some are from saber-toothed cats.", "Long words have old pieces inside. Tele means far and scope means look. So a telescope looks at things far away."] },
    { id: "car-ch-02", moduleId: "ca-reading", chapterId: "ch-car-02-angels-camp", title: "The Jumping Frog", emoji: "🐸", accent: "#86efac",
      body: ["Frogs really have a jumping contest in Angels Camp. I came in last.", "A saying means something different from what its words say. When I do not know one, I ask: “What do you mean?”"] },
    { id: "car-ch-03", moduleId: "ca-reading", chapterId: "ch-car-03-railroad", title: "The Railroad", emoji: "🚂", accent: "#ffb077",
      body: ["Thousands of workers from China built the railroad over the mountains. It was dangerous, and they were paid less than others. I want to remember that.", "I fixed the signs at the station. A sentence needs somebody, and it needs something that happens."] },
    { id: "car-ch-04", moduleId: "ca-reading", chapterId: "ch-car-04-lassen", title: "Lassen Peak", emoji: "🌋", accent: "#ff9bb3",
      body: ["I climbed on a volcano. It was very polite and stayed quiet.", "When I do not know a word, I do not stop. I read the words around it. They are my clues."] },
    { id: "car-ch-05", moduleId: "ca-reading", chapterId: "ch-car-05-pinnacles", title: "The Condors", emoji: "🪶", accent: "#7dd3fc",
      body: ["Once there were only 27 condors left. Now there are hundreds, because people helped.", "Every text has a main idea, and the details hold it up, like posts hold up a roof. I read all of Golden State Reader!"] },
    // California Trail
    { id: "can-finale", moduleId: "ca-numbers", finale: true, title: "The Whole Number Trail", emoji: "🥾", accent: "#7dd3fc",
      body: ["From the redwoods to the Capitol: I walked the whole Big Number Trail.", "I can read a million, share between boats and find factors in a forest. Ranger Raccoon says that I can lead the way next time."] },
    { id: "caf-finale", moduleId: "ca-fractions", finale: true, title: "From Bakery to Butterflies", emoji: "🌊", accent: "#6ee7b7",
      body: ["Bread, berries, kelp, roller coaster, butterflies. The whole coast is in my book now.", "A fraction and a decimal can name the same amount. They are two ways to write it."] },
    { id: "cas-finale", moduleId: "ca-shapes", finale: true, title: "Every Angle of California", emoji: "📐", accent: "#ffb077",
      body: ["City, desert, lighthouse, islands, waterfall. There are angles in every one of them.", "I can measure how far things turn and how much ground they need."] },
    { id: "car-finale", moduleId: "ca-reading", finale: true, title: "The Last Page of the Trail", emoji: "📖", accent: "#ffd93d",
      body: ["I read signs, stories, sayings and one very old bone.", "Every place in California has a story. Some are funny and some are sad. I know how to find out what they tell me."] },
  ];

  ENTRIES.forEach((e) => C.registerJournalEntry(e));
})();
