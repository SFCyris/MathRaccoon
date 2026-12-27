/*!
 * ui/art.js — loads the rendered 3D characters in assets/art/.
 *
 * The sprites are plain .webp files, so the app stays offline-friendly and
 * works from file://. They are produced by tools/art-studio (a build-time
 * tool that the app itself never loads).
 *
 *   MR.Art.url("baby-fox")                       → "assets/art/baby-fox.webp"
 *   MR.Art.img("baby-fox", { size: 96, alt })    → "<img …>" string
 *   MR.Art.forEmoji("🦊")                        → "baby-fox" | null
 *   MR.Art.glyph("🦊")                           → sprite HTML, or the emoji itself
 *   MR.Art.picture("🧱")                         → "tile-bricks" | "baby-…" | null (animals and things)
 *   MR.Art.moduleIcon(module)                    → 3D book icon HTML
 *   MR.Art.forFriend(friend)                     → sprite id | null
 */
(function () {
  const DIR = "assets/art/";
  const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

  function url(id) { return `${DIR}${id}.webp`; }

  // Decorative by default (alt=""): next to a visible name, a second
  // announcement of the same animal is noise for screen-reader users.
  function img(id, { size = 0, alt = "", cls = "" } = {}) {
    const dim = size ? ` width="${size}" height="${size}"` : "";
    return `<img class="mr-art${cls ? " " + cls : ""}" src="${url(id)}" alt="${esc(alt)}"${dim} decoding="async" draggable="false"/>`;
  }

  // Variation selectors are stripped first, so "🐿️" and "🐿" both match.
  const EMOJI = {
    "🦝": "raccoon-happy", "🦦": "baby-otter", "🐿": "baby-squirrel", "🐭": "baby-mouse", "🐨": "baby-koala",
    "🐰": "baby-bunny", "🦉": "baby-owl", "🦔": "baby-hedgehog", "🐶": "baby-puppy", "🐱": "baby-kitten",
    "😺": "baby-kitten", "🦊": "baby-fox", "🦌": "baby-fawn", "🐻": "baby-bear-cub", "🦆": "baby-duckling",
    "🐼": "baby-panda", "🐸": "baby-frog", "🐢": "baby-turtle", "🐧": "baby-penguin", "🦫": "baby-beaver",
    "🐹": "baby-hamster", "🦨": "baby-skunk", "🐐": "friend-goat", "🐝": "baby-bee", "🐞": "baby-ladybug",
    "🦋": "baby-butterfly", "🐴": "ca-horse", "🐇": "ca-jackrabbit", "🐦": "baby-pigeon",
  };
  const bare = (e) => String(e || "").replace(/\uFE0F/g, "");
  function forEmoji(e) { return EMOJI[bare(e)] || null; }

  // Things: "tile-<name>.webp" (tools/art-studio/models/tiles.js), or a full sprite id.
  const THING = {
    "➕": "plus", "➖": "minus", "✖": "times", "➗": "divide", "🟰": "equals", "🔢": "numbers", "🔤": "letters", "💯": "hundred",
    "0\u20E3": "zero", "1\u20E3": "one", "4\u20E3": "four", "🔟": "ten", "🆚": "versus", "❓": "question", "❗": "exclaim",
    "🔄": "swap", "🔁": "loop", "⬅": "arrow-left", "↕": "arrow-updown", "↩": "arrow-back", "⤵": "arrow-down", "⤴": "arrow-up",
    "🟦": "tiles-blue", "🟨": "tiles-yellow", "🟩": "tiles-green", "🟪": "tiles-purple", "🔲": "frame-square",
    "📐": "set-square", "📉": "chart-down",
    "🥧": "pie", "🍕": "pizza", "🍰": "cake", "🍪": "cookie", "🧀": "cheese", "🍯": "honey", "🧺": "basket", "🥤": "cup", "🥛": "milk",
    "⏰": "clock", "🕒": "clock-3", "🕖": "clock-7", "🕧": "clock-1230", "🕰": "mantel-clock", "⏳": "hourglass", "📏": "ruler", "⚖": "scale",
    "🪙": "coin", "💰": "money-bag", "🧾": "receipt", "📖": "book", "📔": "notebook", "📝": "memo", "📋": "clipboard", "🗂": "card-file",
    "🗺": "map", "🖼": "picture", "🔎": "magnifier", "🔍": "magnifier-left", "✏": "pencil", "🖍": "crayon", "🎨": "palette", "✂": "scissors",
    "🪡": "thread", "🔑": "key", "🏷": "tag", "🔒": "lock", "🚪": "door", "🪟": "window", "🧱": "bricks", "🧩": "puzzle", "🎯": "target",
    "⚠": "warning",
    "line-plot": "line-plot", "blocks": "blocks", "perimeter": "perimeter", "pattern": "pattern", "pictograph": "pictograph", "sentence": "sentence",
    "reading-raccoon": "raccoon-reading", "shapes": "shapes", "quads": "quads", "tally": "tally", "🏔": "mountain", "🌲": "tree", "🌳": "leafy-tree", "🪨": "rocks", "🫐": "berries", "🌻": "sunflower", "🌼": "blossom", "🌱": "seedling",
    "💧": "drop", "🌈": "rainbow", "🌙": "moon", "🌌": "night", "✨": "sparkles", "⚡": "bolt", "🔥": "flame", "🪶": "feather",
    "🌞": "sun", "☀": "sun", "🌤": "sun", "🐾": "paw", "💜": "heart", "🎪": "tent", "🎡": "wheel", "🏛": "temple", "🚧": "barrier",
    "🥾": "boot", "🎀": "bow", "🎁": "gift", "🏆": "trophy", "👑": "crown", "🚀": "rocket", "🌟": "star-shine", "💫": "star-orbit",
    "🌠": "comet", "🎮": "controller", "🧮": "abacus", "🎵": "note", "🔊": "speaker", "🥁": "drum", "🎭": "masks", "🪞": "mirror", "🪜": "ladder",
    "🪄": "wand", "🔚": "flag", "🔮": "ball", "🔗": "links", "🚶": "walker", "👥": "two-people", "👯": "twins",
    "🤗": "hug", "🤫": "hush", "✋": "hand", "👆": "point", "🤝": "handshake", "🦘": "kangaroo", "🙈": "monkey",
    "⭐": "icon-star", "📊": "icon-data", "📚": "icon-reading", "🤔": "raccoon-think",
    // California Trail
    "🌉": "bridge", "👣": "footprints", "🌊": "wave", "🥖": "bread", "🍓": "strawberry", "🎢": "coaster", "🌗": "half", "🐚": "shell", "💵": "bill",
    "🧲": "links", "🧇": "waffle", "📦": "box", "🥇": "medal", "✕": "times", "🛣": "road", "🌵": "joshua", "🔦": "lighthouse", "🏝": "island",
    "🏞": "valley", "🔷": "rhombus", "➡": "arrow-right", "✳": "lines-cross", "📄": "memo", "↔": "arrow-both", "🧭": "compass", "🔺": "triangle", "🔙": "arrow-back",
    "🦴": "bone", "🚂": "train", "🚃": "train", "🌋": "volcano", "🔧": "wrench", "🌫": "fog", "🐌": "snail", "🦶": "foot", "🧊": "ice",
    "🐣": "chick", "🤠": "hat", "🚌": "bus", "⛵": "boat", "🌧": "rain", "❄": "snowflake", "✉": "envelope", "💌": "envelope", "🌰": "acorn",
    "🪺": "nest", "👪": "two-people", "👀": "magnifier", "✌": "twins", "💬": "bubble", "🪁": "kite", "⏱": "clock", "🚦": "traffic", "✅": "target",
    "🖋": "feather", "🏠": "house", "💛": "heart", "🙂": "masks",
    lake: "lake", lighthouse: "lighthouse", "ca-numbers": "icon-ca-numbers", "ca-fractions": "icon-ca-fractions", "ca-shapes": "icon-ca-shapes", "ca-reading": "icon-ca-reading",
  };
  function picture(e) {
    if (/^(ca|raccoon)-/.test(e) && !THING[e]) return e;   // a character by its own name
    const t = THING[bare(e)];
    return forEmoji(e) || (t ? (/^(icon|raccoon|ca)-/.test(t) ? t : `tile-${t}`) : null);
  }

  const FRIEND = {
    "rocky-raccoon": "baby-raccoon", "ollie-otter": "baby-otter", "sammy-squirrel": "baby-squirrel",
    "minty-mouse": "baby-mouse", "kiki-koala": "baby-koala", "biscuit-bunny": "baby-bunny",
    "hootie-owl": "baby-owl", "hazel-hedgehog": "baby-hedgehog", "flicker-firefly": "baby-lantern-bug",
    "scout-puppy": "baby-puppy", "clover-kitten": "baby-kitten", "fable-fox": "baby-fox",
    "willow-fawn": "baby-fawn", "mochi-bear-cub": "baby-bear-cub", "pip-duckling": "baby-duckling",
    "bamboo-panda": "baby-panda", "math-raccoon-mascot": "raccoon-happy",
    "ruler-mouse": "baby-mouse", "chime-owl": "baby-owl", "hiker-hedgehog": "baby-hedgehog",
    "ribbon-rabbit": "baby-bunny", "jug-otter": "baby-otter", "measure-maven": "raccoon-wave",
    "shape-scout-fox": "baby-fox", "tile-beaver": "baby-beaver", "garden-gopher": "friend-gopher",
    "quilt-koala": "baby-koala", "geo-raccoon": "raccoon-think",
    "tally-twin": "baby-raccoon", "graph-grove-squirrel": "baby-squirrel", "picnic-panda": "baby-panda",
    "survey-owl": "baby-owl", "data-detective": "raccoon-think",
    "paige-sparrow": "friend-sparrow", "grammy-gate-goat": "friend-goat", "whisper-tree-deer": "baby-fawn",
    "mist-otter-bard": "baby-otter", "chapters-the-cat": "baby-kitten", "reading-raccoon-mascot": "raccoon-reading",
    // California Trail
    "sunny-slug": "ca-slug", "goldie-grizzly": "ca-grizzly", "jojo-jackrabbit": "ca-jackrabbit", "archie-sea-lion": "ca-sea-lion",
    "poppy-quail": "ca-quail", "trail-ranger": "raccoon-ranger", "salty-gull": "ca-gull", "ruby-ladybug": "ca-ladybug",
    "kelpie-otter": "ca-sea-otter", "penny-pelican": "ca-pelican", "amber-monarch": "ca-monarch", "coast-ranger": "raccoon-ranger-cheer",
    "leo-mountain-lion": "ca-mountain-lion", "dusty-tortoise": "ca-tortoise", "wanda-whale": "ca-gray-whale", "finn-island-fox": "ca-island-fox",
    "boulder-bighorn": "ca-bighorn", "canyon-ranger": "raccoon-ranger-think", "sabby-saber-tooth": "ca-saber-cub", "springy-frog": "ca-frog",
    "casey-kitten": "ca-rail-kitten", "ash-owl": "ca-lassen-owl", "skye-condor": "ca-condor", "golden-reader": "raccoon-ranger-read",
  };
  function forFriend(f) { return (f && FRIEND[f.id]) || null; }

  // An emoji as its 3D picture; one without a picture stays as it is. For titles
  // and cards only. Inside a maths picture the glyph must match the question text.
  // `bookId`: in the reading book the raccoon is Reading Raccoon, with his glasses.
  function glyph(emoji, cls, bookId) {
    const own = picture(emoji), id = own === "raccoon-happy" && /reading$/.test(bookId) ? "raccoon-reading" : own;
    return id ? img(id, { cls }) : esc(emoji);
  }

  const MODULES = ["arithmetic", "measurement", "geometry", "data", "reading", "ca-numbers", "ca-fractions", "ca-shapes", "ca-reading"];
  function moduleIcon(m) {
    return MODULES.includes(m.id) ? img(`icon-${m.id}`) : esc(m.emoji);
  }

  // Friends whose emoji is a *prop* (📏, 🥾, 🎀 …) keep it as a small badge, so
  // Ruler Mouse and Minty Mouse are still told apart at a glance.
  function friendBadge(f) { return f && forFriend(f) && !forEmoji(f.emoji) ? f.emoji : ""; }

  window.MR = window.MR || {};
  window.MR.Art = { url, img, glyph, picture, moduleIcon, forEmoji, forFriend, friendBadge };
})();
