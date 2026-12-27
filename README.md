# Math Raccoon

Designed around US Grades 3–5 math with neurodiverse children in mind.<br>
A gentle, offline-friendly learning app for kids. Four math books — Arithmetic, Measurement, Geometry, Data — plus a Reading Raccoon module for vocabulary, grammar, phonics, figurative language, and comprehension. The **California Trail** adds four grade 4 books that follow the California standards. Each module has story chapters, arcade games, and a Teaching Corner. No ads. No tracking. No accounts.

<p align="center">
  <a href="https://github.com/SFCyris/MathRaccoon/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue.svg" alt="License: Apache 2.0"></a>
  <a href="https://github.com/SFCyris/MathRaccoon/releases/latest"><img src="https://img.shields.io/github/v/release/SFCyris/MathRaccoon?include_prereleases&sort=semver" alt="Latest release"></a>
  <a href="https://github.com/SFCyris/MathRaccoon/releases/latest/download/math-raccoon-latest.zip"><img src="https://img.shields.io/github/downloads/SFCyris/MathRaccoon/total?label=downloads&color=success" alt="Total downloads"></a>
</p>

<p align="center">
  <strong><a href="https://github.com/SFCyris/MathRaccoon/releases/latest/download/math-raccoon-latest.zip">⬇&nbsp; Download the latest release</a></strong>
  &nbsp;·&nbsp; <a href="https://github.com/SFCyris/MathRaccoon/releases/latest">release notes</a>
</p>

**Repository:** <https://github.com/SFCyris/MathRaccoon>
**License:** [Apache 2.0](LICENSE) (source code) · [trademarks reserved](NOTICE.md)

---

## Screenshots

A quick tour of the app. All screens shown with a mid-journey demo profile.

### Hub

![Math Raccoon hub](docs/screenshots/hub.png)

The hub: a greeting, the Daily Visit (one quick question), the Daily Challenge (one full round of a chosen game), and the books: four math modules, Reading Raccoon, and the four grade 4 books of the California Trail. The pill bar at the top is always there for Music, Read aloud, Calm mode, Friends, Journal, Critters, and Trophies.

### Inside a module

![Arithmetic module](docs/screenshots/module-arithmetic.png)

Each module has three tabs: **Learn** (Teaching Corner, open at first), **Adventure** (story chapters), and **Arcade** (quick question rounds). Cards show what is done and the best-round score. In a round the hint stays closed, so children try first: it opens with **💡 Need a hint?**. After a wrong answer it is shown next to the right answer.

![Reading Raccoon module](docs/screenshots/module-reading.png)

Reading Raccoon uses the same shape for vocabulary, grammar, phonics, similes, and comprehension.

### Teaching Corner

![Teaching Corner for Addition](docs/screenshots/teach.png)

Each operation breaks down into multiple strategies — here, Addition splits into Count On, Make a Ten, Use Doubles, Number Bonds, and Trade Ten Ones.

![A lesson screen: comparing two amounts](docs/screenshots/lesson.png)

Each strategy has three screens: **The Idea** (the why, with one picture), **Watch Me** (a step-by-step worked example with animations — the raccoon hops along the number line, fraction bars fill in, place-value blocks count up), and **Your Turn** (practice with the same strategy). During a lesson the background fades and the math picture is the brightest thing on the screen. The **🎓 Learn more** button next to the hint in every round links straight back to the Teaching Corner page for that topic, so kids can revisit the strategy mid-round without losing their progress.

### California Trail (grade 4)

![Angle Canyon, one of the four grade 4 books](docs/screenshots/module-california.png)

Four books with their own games, chapters, friends and trophies: Big Number Trail, Fraction Coast, Angle Canyon, and Golden State Reader. They stand apart on the hub, and the Daily Challenge picks a grade 4 game only after a child has passed it once.

![A grade 4 lesson: reading a protractor](docs/screenshots/lesson-california.png)

The stories visit real places, from Coloma to Yosemite. [Standards and sources](docs/standards-grade-4.md).

### Rewards gallery

![Journal gallery](docs/screenshots/gallery-journal.png)

**Journal** — story pages unlock chapter by chapter. Entries are grouped by module so the shelf stays tidy as it fills.

![Critters gallery](docs/screenshots/gallery-critters.png)

**Critters** — one more baby animal for every five correct answers. Earned critters show in colour; the rest wait as grey shadows.

![Friends gallery](docs/screenshots/gallery-friends.png)

**Friends** — one valley friend per completed chapter, grouped by module.

![Trophies gallery](docs/screenshots/gallery-trophies.png)

**Trophies** — milestone badges for firsts, streaks, and module completions.

### Parent Admin

![Parent Admin dashboard](docs/screenshots/admin.png)

The Parent Admin dashboard: at-a-glance progress, then tabs for Settings, Games (enable/disable/force-unlock), Chapters, printable Worksheets, and Advanced (full reset).

---

## Who it's for

- **Age / grade:** designed around US Grades 3–5. Earlier and later grades can still play at their own pace.
- **Learning styles:** built with neurodiverse players in mind. One question at a time, soft palette, no timers, no failure penalties, optional read-aloud, one-click **Calm mode** that dims animations, and **High-contrast** mode for low-vision players. Both off by default. The Teaching Corner uses gentle, **CPA-aligned** animations (concrete → pictorial → abstract): the raccoon visibly "hops" along a number line for skip-counting, fraction bars fill cell by cell, arrays appear dot by dot. All motion respects `prefers-reduced-motion` and Calm mode automatically.
- **Topics:** multi-digit addition/subtraction, multiplication, division, fractions, place value, patterns, rounding (Arithmetic); length, time, money, capacity, unit conversion (Measurement); shapes, perimeter, area, quadrilaterals, fraction partitioning (Geometry); bar graphs, pictographs, line plots (Data); vocabulary, grammar, phonics, similes/metaphors, reading comprehension (Reading Raccoon).
- **Grade 4 topics (California Trail):** numbers to one million, big multiplication and division, factors and primes, patterns (Big Number Trail); equivalent fractions, adding fractions, mixed numbers, decimals (Fraction Coast); lines, angles, the protractor, symmetry, area, units, elapsed time (Angle Canyon); word parts, sayings, sentences, main idea, summaries, cause and effect, charts (Golden State Reader). [Which lesson and game covers which California standard](docs/standards-grade-4.md).

## Audio

The **🎵 Music** toggle in the top bar runs a small procedural lofi study-beat generated entirely in the browser via the Web Audio API — no audio files in the repo, nothing to download. 

If you ever want a real recorded loop instead, drop an `mp3` into `assets/audio/` and call `MR.Audio.setMusicSrc("…")` during boot — it takes priority over the procedural fallback.

## Quick start

This is a plain static site — no build step, no Node, no npm.

**Option 1 — Just open the file.** Double-click `index.html`. Works in any modern browser.

**Option 2 — Static server.** From the project root:

```bash
python3 -m http.server 8123
```

Then open <http://localhost:8123>.

Saved progress lives in the browser's `localStorage` under `mathRaccoon::v2:*`.

## Administering

There are two ways into the Parent Admin:

- **Dedicated page:** open `admin.html` in the same folder (e.g. `http://localhost:8123/admin.html`). Bookmark it — kids shouldn't need it, so it isn't linked from the main UI.
- **Hidden hash route:** append `#/admin` to the app URL (e.g. `http://localhost:8123/#/admin`). Works the same, no password — just tucked away.

The admin view is tab-based: **Overview** (stats snapshot + quick toggles) · **Settings** (name, accessibility, audio) · **Games** (enable/disable, force-unlock, reset per game) · **Chapters** (force-unlock, reset per chapter) · **Worksheets** (print a paper worksheet with answer key for any arcade game) · **Advanced** (reset all progress). Games, Chapters, and Worksheets can be filtered by module with the chip row at the top.

### Save & Load (profile backup)

The sticky header has **💾 Save** and **📂 Load** buttons. Save downloads a JSON file bundling every `mathRaccoon::v2:*` key (settings, progress, achievements, chapters, journal, critters, friends, finished lessons, daily streak, daily challenge, admin flags). Load reads that file and replaces the current browser's data after a confirmation. Use it to move a profile between browsers or devices, or as a safety backup before a reset.

## Structure

```
index.html            Hub — shows the module tiles
admin.html            Parent-only dashboard (tabbed settings, Save/Load, worksheets)
shared/               Shared CSS (incl. admin.css), core JS, engines, viz, UI, critters
modules/
  arithmetic/         Numbers and operations
  measurement/        Units, time, money
  geometry/           Shapes, perimeter, area
  data/               Graphs, tallies, line plots
  reading/            Reading Raccoon — vocab, grammar, phonics, comprehension
  ca-numbers/         California Trail, grade 4: Big Number Trail
  ca-fractions/       California Trail, grade 4: Fraction Coast
  ca-shapes/          California Trail, grade 4: Angle Canyon
  ca-reading/         California Trail, grade 4: Golden State Reader
pools/                Arcade question pools — safe for teachers to edit
docs/                 Screenshots, grade 4 standards overview
assets/               3D pictures (art/) and audio
tools/art-studio/     Optional: renders the pictures in assets/art/ — the app never loads it
```

## Editing arcade questions (for teachers & parents)

Every arcade game draws its questions from a plain-text **pool file** in the
`pools/` folder. You can open any file in a text editor, add or edit
questions, save, and reload the page — no code changes, no build step.

### How a round uses the pool

Each round asks a fixed number of questions (usually 6 or 8), drawn at
**random and without duplicates** from the pool. A pool with 24 questions
will feel far more varied than a pool with just 8 — **aim for at least 3×**
the round size so each playthrough feels fresh. Missed questions can be
retried at the end of the round with a "🔁 Try the N you missed" button.

### Where to find the right file

Pool filenames follow this pattern:

```
pools/math-raccoon-<module>-arcade-<game>.js
pools/reading-raccoon-arcade-<game>.js
```

Examples:
- `pools/math-raccoon-arithmetic-arcade-bubble-blocks.js` — Addition sprints
- `pools/math-raccoon-measurement-arcade-coin-cart.js` — Money stories
- `pools/reading-raccoon-arcade-simile.js` — Similes

Open any pool file and the comment at the top explains its exact format.

The four California Trail books keep all their questions in one file per book, `modules/ca-…/pools.js`, written in a shorter form. The comment at the top of `shared/js/core/author.js` explains it.

### The five most common question shapes

**1. Arithmetic (add, subtract, multiply, divide)** — the engine computes
the answer and renders the big equation automatically. You just author the
numbers:

```js
{ "a": 34, "b": 28, "hint": "Start with the ones: 4 + 8. That is 10 or more, so make a new ten." }
```

**2. Word-problem / text question** — teacher writes the full prompt. The
engine builds the multiple-choice options from the correct answer:

```js
{
  "prompt":  "🐿️ Squirrel buries 24 acorns, then hides 13 more. Total?",
  "answer":  37,
  "suffix":  "",
  "hint":    "Put both amounts together — add."
}
```

You can use simple HTML in the `prompt`: `<em>…</em>`, `<strong>…</strong>`,
line breaks (`<br>`), and emoji all work.

**3. Multiple-choice text question** (for reading arcades and similar):

```js
{
  "prompt":  "<em>Her smile was as bright as the sun.</em><br>What does this simile mean?",
  "options": ["Her smile was very bright.", "Her smile was yellow.", "Her smile was hot.", "Her smile was round."],
  "answer":  "Her smile was very bright.",
  "hint":    "The sun is famously bright."
}
```

The `answer` string **must exactly match** one of the `options`.

**4. True / False equation** (tests operation equivalence — CCSS 3.OA.D.9):

```js
{
  "prompt":  "🤔 Is this equation true or false?<br><strong>24 ÷ 8 = 6 ÷ 2</strong>",
  "options": ["True", "False"],
  "answer":  "True",
  "hint":    "24 ÷ 8 = 3, and 6 ÷ 2 = 3."
}
```

**5. Pick-an-item / affordability question:**

```js
{
  "prompt":  "💵 Maria has $11 left. Which ONE item can she afford?",
  "options": ["A shirt for $12", "A book for $13", "A set of markers for $9"],
  "answer":  "A set of markers for $9",
  "hint":    "She needs a price ≤ $11."
}
```

Shapes 3–5 all use the same `options` + exact-match `answer` convention —
choose whichever wording fits the learning goal. These work in any arcade
that uses the **word-problem** engine (word-wander, story-solver, coin-cart,
shape-sleuth, etc.). A game's `engine` is set in its file in `modules/<module>/arcade/`.

### Adding a new question

1. Open the pool file for the arcade you want to extend.
2. Add a new `{ … }` object to the `questions` array. Match the shape shown
   in the file's header comment and the surrounding examples.
3. Put a comma between every question object — the last one has no comma.
4. Save the file. Reload the page.

If the page breaks after editing, the most common cause is a missing comma
or an unmatched quote — open your browser's developer console (F12) and it
will point to the exact line.

### Removing or rewording

Delete the whole `{ … }` object (and the comma that follows it), or change
the text inside the quotes. The pool needs at least as many questions as
`askedPerRound`, but strongly prefers 3× that number.

## License, trademarks, and attribution

Source code under Apache 2.0. Math Raccoon™ and related marks are reserved — see [NOTICE.md](NOTICE.md). Please rename any public fork.

Copyright © 2026 S. F. Cyris.
