/*!
 * engines/wordProblem.js — templated story problems across topics.
 *
 * engineConfig:
 *   topics: ["join","separate","compare","equal-groups","share","two-step",
 *            "money","length","time","capacity",
 *            "tally","bar-compare","area"]         // subset to rotate through
 *   poolId: "geo-arcade-fence-frenzy"             // instead of topics: ready-made questions
 *   problemsPerRound: 8
 *
 * Problem shape: { topic, story, answer, options, viz, suffix?, hint? }
 */
(function () {
  const { randInt, pick, shuffle, buildOptions } = window.MR.Engines.Util;

  // ---- Pictures ---------------------------------------------------------
  // Every story is drawn from its own numbers. What the child has to find is
  // left as an empty "?" — the picture shows the question, never the answer.
  const part = (value, unit = "") => ({ value, label: `${value}${unit && unit !== "¢" ? " " : ""}${unit}` });
  // Two (or more) parts, total unknown.
  const joinBar = (values, unit) => ({ type: "barModel", params: { parts: values.map((v) => part(v, unit)) } });
  // The whole and one part known; the gap is the answer.
  const gapBar = (whole, known, unit, label) => ({ type: "barModel", params: { whole, parts: [part(known, unit)], label } });
  // A whole cut into equal unknown parts.
  const shareBar = (whole, groups, per) => ({ type: "barModel", params: {
    whole, parts: Array.from({ length: groups }, () => ({ value: per, label: "?" })), label: `${groups} equal parts` } });
  const sideBySide = (n1, v1, n2, v2) => ({ type: "compareBars", params: { a: { name: n1, value: v1 }, b: { name: n2, value: v2 } } });
  const plates = (groups, size, emoji) => ({ type: "equalGroups", params: { groups, size, emoji } });
  const stepsOf = (start, ...steps) => ({ type: "steps", params: { start, steps: steps.map(([d, why]) => ({ do: d, why })) } });

  // ---- Template bank ----------------------------------------------------
  // Each template returns { story, answer, viz, suffix?, options?, hint? }.
  //   suffix:  unit label shown after each choice ("cm", "min")
  //   options: only when the choices are not plain numbers
  //   hint:    only when the topic's own hint does not fit the story
  // Numbers stay inside grade 3: sums within 1000, facts within 10 × 10.

  const BANK = {
    "join": [
      () => {
        const a = randInt(12, 45), b = randInt(8, 40);
        return {
          story: `🐿️ Squirrel buries ${a} acorns in the oak. Later, she hides ${b} more in the pine. How many acorns did she hide in all?`,
          answer: a + b, viz: joinBar([a, b]),
        };
      },
      () => {
        const a = randInt(20, 60), b = randInt(15, 50);
        return {
          story: `🦊 Fox counts ${a} pawprints on the left trail and ${b} on the right. How many pawprints together?`,
          answer: a + b, viz: joinBar([a, b]),
        };
      },
      () => {
        const a = randInt(25, 75), b = randInt(10, 40);
        return {
          story: `🐻 Bear picks ${a} blueberries before lunch and ${b} after. How many blueberries altogether?`,
          answer: a + b, viz: joinBar([a, b]),
        };
      },
    ],

    "separate": [
      () => {
        const start = randInt(40, 90), gone = randInt(10, 35);
        return {
          story: `🐰 Bunny had ${start} carrots in the basket. He gave ${gone} to friends. How many carrots are left?`,
          answer: start - gone, viz: gapBar(start, gone, "", `${gone} given away. ? left.`),
        };
      },
      () => {
        const start = randInt(50, 95), gone = randInt(15, 40);
        return {
          story: `🦝 Raccoon had ${start} shiny pebbles. She dropped ${gone} in the brook. How many pebbles does she still have?`,
          answer: start - gone, viz: gapBar(start, gone, "", `${gone} dropped. ? left.`),
        };
      },
      () => {
        const start = randInt(30, 80), gone = randInt(8, 25);
        return {
          story: `🦔 Hedgehog packed ${start} mushrooms. He ate ${gone} on the walk home. How many are left in the bag?`,
          answer: start - gone, viz: gapBar(start, gone, "", `${gone} eaten. ? left.`),
        };
      },
    ],

    "compare": [
      () => {
        const small = randInt(12, 35), extra = randInt(5, 20);
        const big = small + extra;
        return {
          story: `🦉 Owl spotted ${big} fireflies. Mouse spotted ${small}. How many more fireflies did Owl see?`,
          answer: extra, viz: sideBySide("Owl", big, "Mouse", small),
        };
      },
      () => {
        const small = randInt(20, 45), extra = randInt(10, 25);
        const big = small + extra;
        return {
          story: `🐼 Panda ate ${big} bamboo shoots. Otter ate ${small}. How many more did Panda eat?`,
          answer: extra, viz: sideBySide("Panda", big, "Otter", small),
        };
      },
    ],

    "equal-groups": [
      () => {
        const g = randInt(3, 7), per = randInt(3, 8);
        return {
          story: `🐥 Duckling lines up ${g} nests with ${per} eggs in each. How many eggs in total?`,
          answer: g * per, viz: plates(g, per, "🥚"),
        };
      },
      () => {
        const g = randInt(4, 8), per = randInt(2, 6);
        return {
          story: `🐝 The bee keeper has ${g} shelves. Each shelf holds ${per} jars of honey. How many jars altogether?`,
          answer: g * per, viz: plates(g, per, "🍯"),
        };
      },
      () => {
        const g = randInt(2, 6), per = randInt(4, 9);
        return {
          story: `🦝 Raccoon fills ${g} picnic baskets with ${per} strawberries each. How many strawberries did she pack?`,
          answer: g * per, viz: plates(g, per, "🍓"),
        };
      },
    ],

    "share": [
      () => {
        const per = randInt(3, 8), groups = randInt(2, 6);
        const total = per * groups;
        return {
          story: `🐿️ Squirrel shares ${total} acorns equally into ${groups} piles. How many acorns in each pile?`,
          answer: per, viz: shareBar(total, groups, per),
        };
      },
      () => {
        const per = randInt(4, 9), groups = randInt(2, 5);
        const total = per * groups;
        return {
          story: `🦊 Fox shares ${total} berries equally among ${groups} friends. How many berries does each friend get?`,
          answer: per, viz: shareBar(total, groups, per),
        };
      },
    ],

    "two-step": [
      () => {
        const per = randInt(3, 6), groups = randInt(2, 4), give = randInt(2, 5);
        return {
          story: `🐻 Bear bakes ${groups} trays of ${per} muffins each, then gives ${give} to Owl. How many muffins are left?`,
          answer: per * groups - give, viz: stepsOf(`${groups} trays`, [`× ${per}`, `${per} on each`], [`− ${give}`, "to Owl"]),
        };
      },
      () => {
        const box = randInt(6, 10), boxes = randInt(2, 4), eat = randInt(3, 7);
        return {
          story: `🦝 Raccoon picks ${boxes} boxes of ${box} plums, then eats ${eat} on the walk. How many plums does she bring home?`,
          answer: box * boxes - eat, viz: stepsOf(`${boxes} boxes`, [`× ${box}`, `${box} in each`], [`− ${eat}`, "eaten"]),
        };
      },
      () => {
        const start = randInt(30, 60), lost = randInt(5, 12), add = randInt(8, 20);
        return {
          story: `🐰 Bunny had ${start} carrots. He lost ${lost} and then pulled ${add} more from the garden. How many now?`,
          answer: start - lost + add, viz: stepsOf(`${start} carrots`, [`− ${lost}`, "lost"], [`+ ${add}`, "pulled up"]),
        };
      },
    ],

    "money": [
      () => {
        const a = randInt(15, 45), b = randInt(10, 40);
        return {
          story: `🪙 Mouse pays ${a}¢ for string and ${b}¢ for cheese. How much did she spend in all?`,
          answer: a + b, suffix: "¢", viz: joinBar([a, b], "¢"), hint: "Two prices together — add.",
        };
      },
      () => {
        const paid = randInt(50, 95), cost = randInt(15, 45);
        return {
          story: `💵 Fox gave the shopkeeper ${paid}¢ for a treat that cost ${cost}¢. How much change should he get?`,
          answer: paid - cost, suffix: "¢", viz: gapBar(paid, cost, "¢", `Paid ${paid}¢. The treat costs ${cost}¢.`),
          hint: "Change is what is left after paying — subtract.",
        };
      },
      () => {
        const quarters = randInt(2, 4), dimes = randInt(2, 6);
        return {
          story: `💰 Hedgehog has ${quarters} quarters and ${dimes} dimes. How many cents total?`,
          answer: quarters * 25 + dimes * 10, suffix: "¢",
          viz: { type: "coinSet", params: { coins: [...Array(quarters).fill("quarter"), ...Array(dimes).fill("dime")] } },
          hint: "Count the quarters by 25s. Then keep counting by 10s.",
        };
      },
    ],

    "length": [
      () => {
        const a = randInt(12, 55), b = randInt(10, 50);
        return {
          story: `📏 The tailor-mouse sews two ribbons end to end. One is ${a} cm. One is ${b} cm. How long is the new ribbon?`,
          answer: a + b, suffix: "cm", viz: joinBar([a, b], "cm"),
        };
      },
      () => {
        const full = randInt(60, 120), used = randInt(15, 50);
        return {
          story: `🧵 Raccoon has a ${full} cm string. She cuts off ${used} cm for a kite. How many cm are left?`,
          answer: full - used, suffix: "cm", viz: gapBar(full, used, "cm", `${used} cm cut off. ? left.`),
          hint: "Cutting some off — subtract.",
        };
      },
      () => {
        const pieces = randInt(3, 6), each = randInt(4, 10);
        return {
          story: `🪢 There are ${pieces} ropes. Each rope is ${each} cm long. How long are they all together?`,
          answer: pieces * each, suffix: "cm", viz: joinBar(Array(pieces).fill(each), "cm"),
          hint: "Equal lengths — multiply.",
        };
      },
    ],

    "time": [
      () => {
        const hours = randInt(2, 5), start = randInt(1, 9);
        const clock = (n) => `${n > 12 ? n - 12 : n}:00`;
        return {
          story: `⏰ The picnic starts at ${clock(start)} and ends at ${clock(start + hours)}. How many hours is the picnic?`,
          answer: hours, suffix: "hours",
          viz: { type: "timeline", params: { start: clock(start), end: clock(start + hours),
            ticks: Array.from({ length: hours - 1 }, (_, i) => clock(start + i + 1)) } },
          hint: "Hop from hour to hour. Count the hops.",
        };
      },
      () => {
        const mins = pick([15, 20, 25, 30, 40, 45]), start = randInt(1, 10);
        const end = `${start}:${mins}`;
        return {
          story: `🕰️ The movie starts at ${start}:00 and lasts ${mins} minutes. What time does it end?`,
          answer: end, options: [end, `${start}:${mins + 10}`, `${start}:${mins - 5}`, `${start + 1}:${mins}`],
          viz: { type: "clock", params: { hour: start, sweep: mins, fromStart: true, label: `Starts at ${start}:00. ${mins} minutes go by.` } },
          hint: "Count by 5s around the clock to where the yellow ends.",
        };
      },
      () => {
        const s1 = randInt(10, 30), s2 = randInt(10, 30);
        return {
          story: `⌛ Otter reads for ${s1} minutes, then plays for ${s2} minutes. How long in total?`,
          answer: s1 + s2, suffix: "min", viz: joinBar([s1, s2], "min"), hint: "Two times, one after the other — add.",
        };
      },
    ],

    "capacity": [
      () => {
        const a = randInt(20, 50) * 10, b = randInt(15, 40) * 10;
        return {
          story: `🥛 A jug has ${a} mL of juice. Raccoon pours in ${b} mL more. How many mL now?`,
          answer: a + b, suffix: "mL", viz: joinBar([a, b], "mL"),
        };
      },
      () => {
        const full = randInt(70, 100) * 10, drank = randInt(15, 40) * 10;
        return {
          story: `🍵 The teapot held ${full} mL. Owl drank ${drank} mL. How much is left?`,
          answer: full - drank, suffix: "mL", viz: gapBar(full, drank, "mL", `${drank} mL gone. ? left.`),
          hint: "Some is gone — subtract.",
        };
      },
      () => {
        const cups = randInt(3, 6), each = randInt(4, 9) * 10;
        return {
          story: `☕ There are ${cups} little cups. Each cup holds ${each} mL. How many mL is that altogether?`,
          answer: cups * each, suffix: "mL", viz: joinBar(Array(cups).fill(each), "mL"),
          hint: `Every cup is the same — multiply. ${each} is ${each / 10} tens.`,
        };
      },
    ],

    // Two rows of tally marks on the bat's chalkboard.
    "tally": [
      () => {
        const [one, two] = pick([["Foxes", "Owls"], ["Bunnies", "Mice"], ["Otters", "Deer"], ["Frogs", "Bees"]]);
        const a = randInt(6, 17), b = randInt(4, 14);
        return {
          story: `📊 The chalkboard shows who came today. How many ${one.toLowerCase()} and ${two.toLowerCase()} came in all?`,
          answer: a + b, viz: { type: "tallyChart", params: { rows: [{ label: one, count: a }, { label: two, count: b }] } },
        };
      },
    ],

    // Read two bars off the scale, then find the difference (3.MD.B.3).
    "bar-compare": [
      () => {
        const names = pick([["Dogs", "Cats", "Birds", "Fish"], ["Apples", "Pears", "Plums", "Grapes"], ["Soccer", "Tennis", "Chess", "Dance"]]);
        const values = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 4);
        const i = values.indexOf(Math.max(...values)), j = values.indexOf(Math.min(...values));
        return {
          story: `📊 Look at the graph. How many more votes did <strong>${names[i]}</strong> get than <strong>${names[j]}</strong>?`,
          answer: values[i] - values[j],
          viz: { type: "barChart", params: { yMax: 10, bars: names.map((label, k) => ({ label, value: values[k] })) } },
          hint: "Read the tall bar. Read the short bar. Then subtract.",
        };
      },
      () => {
        const names = pick([["Red", "Blue", "Green"], ["Apples", "Pears", "Plums"], ["Dogs", "Cats", "Fish"]]);
        const values = shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), [i, j] = shuffle([0, 1, 2]);
        return {
          story: `📊 Look at the graph. How many votes did <strong>${names[i]}</strong> and <strong>${names[j]}</strong> get in all?`,
          answer: values[i] + values[j],
          viz: { type: "barChart", params: { yMax: 10, bars: names.map((label, k) => ({ label, value: values[k] })) } },
          hint: "Read both bars on the scale. Then add.",
        };
      },
    ],

    // Rows and columns of square tiles (3.MD.C.7).
    "area": [
      () => {
        const rows = randInt(2, 6), cols = randInt(3, 8);
        return {
          story: `🟨 The floor has ${rows} rows of ${cols} square tiles. How many tiles cover the floor?`,
          answer: rows * cols, viz: { type: "areaGrid", params: { rows, cols } },
        };
      },
      () => {
        const rows = randInt(2, 6), cols = randInt(3, 8);
        return {
          story: `🧱 Badger tiles a path. It is ${cols} tiles across and ${rows} tiles down. What is its area in square tiles?`,
          answer: rows * cols, viz: { type: "areaGrid", params: { rows, cols } },
        };
      },
    ],
  };

  const HINTS = {
    "join":         "Put the two amounts together — add.",
    "separate":     "Start big, take some away — subtract.",
    "compare":      "Bigger minus smaller tells you how many more.",
    "equal-groups": "Groups × how many in each group.",
    "share":        "Divide the total by the number of groups.",
    "two-step":     "Solve the first part, then the second. Two steps!",
    "money":        "Read it like an addition or subtraction story.",
    "length":       "Centimeters add just like regular numbers.",
    "time":         "Count the hours (or minutes) between the two times.",
    "capacity":     "Milliliters add and subtract like regular numbers.",
    "tally":        "Each bundle is 5. Count by fives, then add the extra marks.",
    "bar-compare":  "Go from the top of the bar across to the number.",
    "area":         "Rows × how many tiles in each row.",
  };

  // ---- Engine API -------------------------------------------------------

  // planRound: draw from a pool. Pool question shape (teacher-friendly):
  //   { prompt: "Story text…",       // HTML allowed (e.g. <em>, <strong>)
  //     answer: 42,                  // number — the correct numeric answer
  //     options?: [42, 40, 51, 37],  // optional — engine builds options if missing
  //     suffix?: "cm" | "¢" | ...,   // optional unit label
  //     hint?: "Add both amounts.",  // a first step, shown when the child asks
  //     why?: "15 + 20 = 35.",       // the explanation, shown after a wrong answer
  //     learn?: "ari-op-addition" }  // its lesson, if not the game's own
  function planRound(cfg = {}, total = 0) {
    if (!cfg.poolId || !window.MR.Pools || !window.MR.Pools.has(cfg.poolId)) return null;
    const drawn = window.MR.Pools.sample(cfg.poolId, total);
    return drawn.map((q) => buildWPFromPool(q));
  }

  // Worded choices are shuffled so the right one has no favourite place. Numbers
  // ("7", "4,500", "$3.05", "1 3/8", "5/8 inch", "between 1 and 2") stay in
  // counting order, and < > = and True / False stay where the child expects them.
  const NUMBER = /^\$?(\d[\d,]*(\.\d+)?|(\d+ )?\d+\/\d+|\d+ and \d+)( ?[a-z°]+)*$/;
  const LETTER = /^[A-Z]$/;   // names of pictures: the choices stand in the order of the pictures
  const SIGNS = /^(&lt;|&gt;|[<>=])$/;
  function orderOptions(opts) {
    const fixed = opts.every((o) => NUMBER.test(o)) || opts.every((o) => SIGNS.test(o)) || opts.every((o) => LETTER.test(o)) || opts.map(String).join() === "True,False";
    return fixed ? opts : shuffle(opts);
  }

  function buildWPFromPool(q) {
    // Allow numeric answers (auto-builds options) or explicit string/mixed
    // answers when options[] is supplied (e.g. True/False, named choices).
    const rawAnswer = q.answer;
    const isNumeric = typeof rawAnswer === "number"
      || (typeof rawAnswer === "string" && rawAnswer.trim() !== "" && !isNaN(Number(rawAnswer)));
    // An answer that stands among the choices exactly as written ("4", "0.40") stays as it is.
    const answer = isNumeric && !(q.options || []).includes(rawAnswer) ? Number(rawAnswer) : rawAnswer;
    const options = (q.options && q.options.length)
      ? orderOptions(q.options.slice())
      : (isNumeric
          ? buildOptions(
              answer,
              [1, -1, 2, -2, 5, -5, 10, -10, answer > 20 ? -20 : 3, answer > 20 ? 20 : -3],
              q.likely || []   // typical mistakes, named in the pool
            )
          : [answer]);
    return {
      topic: q.topic || "pool",
      story: q.prompt,
      answer,
      options,
      suffix: q.suffix || "",
      fact: q.fact || "", know: q.know,
      why: q.why || "",         // shown after a wrong answer
      _hint: q.hint || "",
      _learnOp: q.learn || null,
      // Preserve the viz spec so renderVisual() can show a per-question
      // visualization. Without this passthrough, the pool's viz field
      // would be silently dropped at round-build time.
      viz: q.viz || null,
    };
  }

  function generate(cfg = {}, qIndex = 0) {
    const topics = (cfg.topics && cfg.topics.length) ? cfg.topics : ["join", "separate", "compare", "equal-groups"];
    const topic = topics[qIndex % topics.length];
    if (!BANK[topic]) console.warn(`wordProblem: unknown topic "${topic}"`);
    const bank = BANK[topic] || BANK["join"];
    const make = pick(bank);
    const base = make();

    const options = base.options ? shuffle(base.options) : buildOptions(
      base.answer,
      [1, -1, 2, -2, 5, -5, 10, -10, base.answer > 20 ? -20 : 3, base.answer > 20 ? 20 : -3]
    );

    return {
      topic, story: base.story, answer: base.answer, options,
      suffix: base.suffix || "", viz: base.viz || null, _hint: base.hint || "",
    };
  }

  function renderPrompt(p) {
    return `<div class="wp-story">${p.story}</div>`;
  }

  function renderVisual(p) {
    // Render an explicit viz when the pool item authors one — this is the
    // only path that adds pedagogical value. Earlier iterations had a
    // "fallback" that auto-built a storyProblem viz from any emoji in the
    // prompt, but the result was noise: a decorative emoji + abstract
    // operation chips that didn't show THIS question's quantities or
    // relationships. The user correctly called that out — a viz must be ON
    // TARGET for the specific question (15¢ + 20¢ → barModel of those two
    // amounts; jug at half full → capacityJug; not a generic coin emoji).
    //
    // Items without an explicit viz fall back to the thought-bubble, which
    // honestly signals "no on-target visualization, take a moment to read"
    // rather than pretending to teach with irrelevant chrome.
    if (p && p.viz && window.MR && window.MR.Viz && window.MR.Viz.render) {
      const node = window.MR.Viz.render(p.viz, { practice: true, ask: p.answer });
      if (node) {
        // The labels inside a picture can say too much ("8 rows of 6"). A screen
        // reader gets the kind of picture only, so that a child can ask about it.
        return `<div class="wp-visual wp-visual-viz" role="img" aria-label="${pictureName(p.viz)}"><div class="wp-visual-inner" aria-hidden="true">${node.outerHTML}</div></div>`;
      }
    }
    return `
      <div class="wp-visual" aria-hidden="true">
        <div class="wp-emoji">💭</div>
        <div class="wp-hint-bar">Think it through slowly — read it twice.</div>
      </div>`;
  }

  const PICTURE = {
    numberLine: "a number line", trailLine: "a number line", fractionNumline: "a number line", clock: "a clock", digitalClock: "a clock", clockPair: "two clocks", timeline: "a time line",
    coinSet: "coins", barChart: "a bar graph", linePlot: "a line plot", pictograph: "a picture graph", tally: "tally marks", tallyChart: "a tally chart", array: "rows of dots", equalGroups: "equal groups",
    barModel: "a bar with its parts", timesBars: "two bars", compareBars: "two bars", fractionBar: "a fraction bar", fractionBarPair: "two fraction bars", fractionPairs: "fraction bars", fractionTape: "fraction bars", mixedBars: "fraction bars",
    decimalGrid: "a square cut into equal parts", shapeGrid: "shapes", quadShape: "a shape", figures: "shapes", lineFigs: "lines and angles", angle: "an angle", mirror: "a shape", plan: "a rectangle with its sides", areaGrid: "a grid of squares", perimeterShape: "a shape with its sides",
    placeChart: "a place value chart", placeValue: "place value blocks", columnSum: "numbers in columns", areaModel: "a box model", factorRects: "rectangles of tiles", factorRainbow: "factor pairs", multipleStrip: "a counting row", functionTable: "a table", unitTable: "a table", caMap: "a map of California", amounts: "the numbers of the story",
  };
  const pictureName = (viz) => `Picture: ${PICTURE[viz.type] || "it belongs to the question"}`;

  function hintFor(p) {
    if (p && p._hint) return p._hint;
    return HINTS[p.topic] || "Read slowly — what is the story asking?";
  }

  // formatOption delegates to MR.AnswerChips so wordProblem and teach lessons
  // share the exact same chip rendering. See shared/js/viz/answerChips.js.
  function formatOption(opt, p) {
    if (window.MR && window.MR.AnswerChips && window.MR.AnswerChips.format) {
      return window.MR.AnswerChips.format(opt, p);
    }
    // Fallback if chips module didn't load — plain text only.
    const suf = p && p.suffix ? p.suffix : "";
    if (suf === "$") return `$${opt}`;
    return suf ? `${opt} ${suf}` : `${opt}`;
  }

  window.MR = window.MR || {};
  window.MR.Engines = window.MR.Engines || {};
  window.MR.Engines.wordProblem = {
    generate, planRound, renderPrompt, renderVisual, hintFor, formatOption,
  };
})();
