/*!
 * Angle Canyon · question pools (California grade 4: 4.G, 4.MD.1–3, 4.MD.5–7).
 *
 * One line = one question. Answers, pictures and wrong choices are worked out
 * from the numbers in the line. The shapes are drawn from exact corners
 * (viz/solid.js), so "has a right angle" can be seen and is always true.
 * To add a question, add a line.
 */
(function () {
  const { v, q, near, choose, comma } = MR.Author;
  const pool = (id, title, askedPerRound, questions) => MR.Pools.register({ id, title, askedPerRound, questions });

  // ==== Line Lookout — lines, rays, parallel, perpendicular (4.G.1, 4.G.2) =
  const figs = (...kinds) => v("lineFigs", { figs: kinds.map((kind, i) => ({ kind, name: kinds.length > 1 ? "ABC"[i] : "" })) });
  const NAMES = ["line", "line segment", "point", "ray"];
  const what = ([kind, name, hint, why]) => q("What is this?", figs(kind), NAMES, name, hint, why);
  const find = ([word, right, a, b, c, hint, why]) => q(`Which picture shows <strong>${word}</strong>?`, figs(a, b, c), ["A", "B", "C"], right, hint, why);
  const count = ([shape, marks, ask, n, hint, why]) => q(ask, v("figures", { figs: [{ shape }], marks: marks ? [marks] : [] }), ["0", "1", "2", "3", "4"].filter((x) => x === String(n) || Math.abs(x - n) < 3).slice(0, 4), n, hint, why);
  const PAR = "The same distance apart everywhere. They never meet.", PER = "Look for a square corner where the lines cross.";
  pool("ca-geo-lines", "Line Lookout", 6, [
    ...[["ray", "ray", "How many ends have an arrow? One of them, or both?", "A ray has one starting point. It goes on forever in one direction."],
      ["segment", "line segment", "Does it stop at both ends, or does it go on?", "A line segment has two end points. It stops at both ends."],
      ["line", "line", "Look at the ends. Are there arrows?", "A line has an arrow at both ends. It goes on forever in both directions."],
      ["point", "point", "It has no length at all.", "A point is one exact spot. We give it a letter."]].map(what),
    ...[["parallel lines", "B", "crossing", "parallel", "perpendicular", PAR, "In picture B the lines are always the same distance apart."],
      ["parallel lines", "A", "parallelUp", "leaning", "crossing", PAR, "In picture A the lines are always the same distance apart."],
      ["perpendicular lines", "C", "parallel", "crossing", "perpendicular", PER, "In picture C the lines make square corners. Each one is a right angle."],
      ["perpendicular lines", "A", "perpendicularTilted", "crossing", "leaning", PER, "The lines in picture A are tilted, but they still make square corners."]].map(find),
    q("The two lines go on forever. Will they ever <strong>meet</strong>?", figs("leaning"), choose("Yes. They come closer and closer.", "No. They are parallel."), "Yes. They come closer and closer.", "Is the space between the lines the same on the left and on the right?", "On the right the lines are closer together. So they will meet. They are not parallel."),
    q("Oak Street and Pine Street are <strong>parallel</strong>. What is true?", figs("parallel"), choose("They never meet.", "They cross once.", "They make a square corner."), "They never meet.", "Look at the two lines in the picture.", "Parallel lines are always the same distance apart. They never meet.", { know: false }),
    q("First Street crosses Main Street at a <strong>right angle</strong>. What do we call the two streets?", figs("perpendicular"), choose("perpendicular", "parallel", "equal"), "perpendicular", "Lines that make square corners have a special name.", "Lines that cross at a right angle are perpendicular."),
    ...[["parallelogram", "parallel", "How many <strong>pairs</strong> of parallel sides does this shape have?", 2, "Sides with the same color and the same arrows are one pair.", "The two blue sides are one pair. The two red sides are the other pair."],
      ["trapezoid", "parallel", "How many <strong>pairs</strong> of parallel sides does this shape have?", 1, "Sides with the same color and the same arrows are one pair.", "Only the top and the bottom are parallel. That is 1 pair."],
      ["right-trapezoid", null, "How many <strong>right angles</strong> does this shape have?", 2, "Hold the corner of a sheet of paper against each corner. Where does it fit exactly?", "There are 2 square corners, both on the left side."],
      ["right-scalene", null, "How many <strong>right angles</strong> does this shape have?", 1, "Hold the corner of a sheet of paper against each corner. Where does it fit exactly?", "There is 1 square corner. This is a right triangle."]].map(count),
  ]);

  // ==== Angle Reader — kinds, degrees, adding (4.G.1, 4.MD.5–7) ============
  const deg = (n) => `${n}°`, degs = (a, ...w) => near(a, ...w).map(deg);
  const angle = (params) => v("angle", params);
  const KIND = ["acute", "right", "obtuse", "straight"];
  const kind = ([d, from]) => { const k = d < 90 ? 0 : d === 90 ? 1 : d < 180 ? 2 : 3; return q("What kind of angle is this?", angle({ deg: d, from, square: true }), KIND, KIND[k], k === 3 ? "Compare it with a square corner. How many square corners fit into it?" : "Compare it with a square corner. Is it smaller, the same, or bigger?",
    ["It is smaller than a square corner. That is an acute angle.", "It is exactly a square corner. That is a right angle: 90°.", "It is bigger than a square corner, but not yet straight. That is an obtuse angle.", "Both rays make one straight line. That is a straight angle: 180°."][k]); };
  // left: the flat ray points to the left, so the inner row of numbers starts with 0
  const read = ([d, both, left]) => q("How big is the angle?", angle({ deg: d, from: left ? 180 - d : 0, protractor: true, both }), degs(d, 180 - d, d + 10, d - 10), deg(d),
    both ? "Find the 0 at the end of the flat ray. Use the row of numbers that starts with this 0." : "Follow the ray to the numbers. Where does it point?", `${left ? "The flat ray points left. There the inner row starts with 0. On the inner row the other" : both ? "On the outer row of numbers, the" : "The"} ray points to ${d}. So the angle is ${d}°.${both ? "" : ` It is ${d < 90 ? "smaller" : "bigger"} than 90°.`}`);
  const part = ([a, b, whole]) => q(`The two angles together make ${whole}°. How big is the angle with the <strong>?</strong>`, angle({ parts: [{ deg: a, text: deg(a) }, { deg: b, text: "?" }], whole: deg(whole) }), degs(b, whole, b + 10, b - 10, whole + a), deg(b),
    `Take ${a}° away from ${whole}°.`, `${whole}° − ${a}° = ${b}°`);
  const both = ([a, b]) => q("How big is the <strong>whole</strong> angle?", angle({ parts: [{ deg: a, text: deg(a) }, { deg: b, text: deg(b) }], whole: "?" }), degs(a + b, Math.abs(a - b), a + b + 10, a + b - 10), deg(a + b), "Put the two parts together.", `${a}° + ${b}° = ${a + b}°`);
  const turn = ([d, text, ...wrong]) => q(text, angle({ deg: d, circle: true, ...(/slices/.test(text) && { cuts: 360 / d }) }), degs(d, ...wrong), deg(d), "How many equal parts make the full turn? Divide 360° by that number.", `360° ÷ ${360 / d} = ${d}°`, { fact: "A full turn is 360 degrees." });
  pool("ca-geo-angles", "Angle Reader", 6, [
    ...[[40, 0], [90, 0], [125, 0], [180, 0], [65, 30], [150, 15]].map(kind),
    ...[[40], [110], [70], [135], [60, true], [120, true], [70, true, true], [140, true, true]].map(read),
    ...[[35, 55, 90], [60, 120, 180], [25, 60, 85]].map(part),
    ...[[40, 30], [90, 45]].map(both),
    ...[[90, "This is <strong>one fourth</strong> of a full turn. How many degrees is that?", 45, 100, 180], [180, "This is <strong>half</strong> of a full turn. How many degrees is that?", 90, 100, 360], [60, "A pizza is cut into <strong>6 equal slices</strong>. How big is the angle of one slice?", 6, 36, 90]].map(turn),
  ]);

  // ==== Angle Aces — open the ray (4.MD.6) =================================
  const open = ([target, prompt, more]) => ({ kind: "angle", prompt: prompt || `Make an angle of <strong>${target}°</strong>.`, target,
    hint: target === 180 ? "Two square corners side by side: 90 and 90 more." : target < 90 ? "It is smaller than a square corner. Look between 0 and 90." : target === 90 ? "A right angle is a square corner. One ray points straight up." : "It is bigger than a square corner. Look between 90 and 180.", ...more });
  pool("ca-geo-angle-aces", "Angle Aces", 5, [
    [30], [60], [120], [45], [150], [75], [100], [135], [160],
    [90, "Make a <strong>right angle</strong>."], [180, "Make a <strong>straight angle</strong>."], [45, "Make an angle that is <strong>half of a right angle</strong>.", { hint: "A right angle is 90°. What is half of 90?" }],
    [50, null, { both: true }], [130, null, { both: true }],
  ].map(open));

  // ==== Shape Sorter — by sides and angles (4.G.2) =========================
  const MARKS = "The same small marks mean: the same length.";   // draws the marks on the cards, too
  const sorted = ([prompt, hint, labels, ...groups]) => { let n = 0; const all = groups.flatMap((g, i) => g.map((shape) => ({ shape, bucket: `b${i}`, equal: prompt.includes(MARKS) })));
    return { kind: "categorize", prompt, hint, buckets: labels.map((label, i) => ({ id: `b${i}`, label })), tokens: all.sort((a, b) => (a.shape.length * 7 % 5) - (b.shape.length * 7 % 5)).map((t) => ({ ...t, text: "ABCDEFG"[n++] })) }; };
  const CORNER = "Hold the corner of a sheet of paper against each corner of the shape.";
  const SIDES = "Count the sides that have the same marks.";
  const BIG = "Look at the biggest corner. Is it smaller than a square corner, the same, or bigger?";
  pool("ca-geo-shape-sorter", "Shape Sorter", 4, [
    ["Sort the shapes. Does the shape have a <strong>right angle</strong>?", CORNER, ["Has a right angle", "No right angle"], ["square", "right-scalene", "right-trapezoid"], ["equilateral", "parallelogram", "hexagon"]],
    ["Sort the shapes. Does the shape have <strong>perpendicular</strong> sides?", "Perpendicular sides make a square corner.", ["Has perpendicular sides", "No perpendicular sides"], ["rectangle", "right-isosceles", "square"], ["rhombus", "isosceles", "trapezoid"]],
    ["Sort the shapes. Does the shape have <strong>parallel</strong> sides?", "Parallel sides never meet, no matter how long you draw them.", ["Has parallel sides", "No parallel sides"], ["parallelogram", "trapezoid", "rectangle"], ["kite", "equilateral", "pentagon"]],
    ["Sort the shapes. Does the shape have <strong>parallel</strong> sides?", "Parallel sides never meet, no matter how long you draw them.", ["Has parallel sides", "No parallel sides"], ["rhombus", "hexagon", "right-trapezoid"], ["scalene", "kite", "right-scalene"]],
    ["Sort the triangles by their <strong>biggest angle</strong>.", BIG, ["Right triangle", "Obtuse triangle"], ["right-scalene", "right-isosceles"], ["obtuse-scalene", "obtuse-isosceles"]],
    ["Sort the triangles by their <strong>biggest angle</strong>.", BIG, ["Acute triangle", "Right triangle", "Obtuse triangle"], ["equilateral", "isosceles"], ["right-isosceles", "right-scalene"], ["obtuse-isosceles", "obtuse-scalene"]],
    [`Sort the triangles by their <strong>sides</strong>. ${MARKS}`, SIDES, ["Equilateral: 3 equal", "Isosceles: only 2 equal", "Scalene: 0 equal"], ["equilateral", "triangle-down"], ["isosceles", "obtuse-isosceles"], ["right-scalene", "obtuse-scalene"]],
    [`Sort the shapes. Are <strong>all sides</strong> the same length? ${MARKS}`, SIDES, ["All sides are the same", "Not all the same"], ["square", "rhombus", "equilateral"], ["rectangle", "parallelogram", "isosceles"]],
    ["Sort the shapes. Does the shape have an <strong>obtuse angle</strong>?", "An obtuse angle is bigger than a square corner.", ["Has an obtuse angle", "No obtuse angle"], ["obtuse-scalene", "hexagon", "parallelogram"], ["square", "equilateral", "right-scalene"]],
    ["Sort the shapes. How many <strong>pairs</strong> of parallel sides are there?", "Start with the top and the bottom. Then look at the left and the right.", ["None", "1 pair", "2 pairs"], ["kite", "scalene"], ["trapezoid", "right-trapezoid"], ["rectangle", "rhombus"]],
    ["What is the shape called? Count the pairs of <strong>parallel</strong> sides.", "Start with the top and the bottom. Then look at the left and the right.", ["Trapezoid: only 1 pair", "Parallelogram: 2 pairs"], ["trapezoid", "right-trapezoid"], ["parallelogram", "rectangle", "rhombus"]],
    [`A <strong>rhombus</strong> has 4 equal sides. Which shapes are a rhombus? ${MARKS}`, SIDES, ["Rhombus", "Not a rhombus"], ["rhombus", "square"], ["parallelogram", "trapezoid", "rectangle"]],
    ["A <strong>rectangle</strong> has 4 right angles. Which shapes are rectangles?", CORNER, ["Rectangle", "Not a rectangle"], ["rectangle", "square"], ["parallelogram", "right-trapezoid", "rhombus"]],
  ].map(sorted));

  // ==== Mirror Match — line symmetry (4.G.3) ===============================
  const DIAGONAL = 28.5;   // from corner to corner of the rectangle in viz/solid.js
  const YES = "Yes. Both halves match.", NO = "No. The halves do not match.";
  const fold = ([shape, a, ok, why]) => q("You fold along the dashed line. Do both halves <strong>match</strong>?", v("mirror", { shape, lines: [a] }), [YES, NO], ok ? YES : NO,
    "Think of folding paper. Does every edge land on an edge?", why);
  const lines = ([shape, n, what, why, ...opts]) => q(`How many <strong>lines of symmetry</strong> does ${what} have?`, v("mirror", { shape }), opts.map(String), n, "Try a line down the middle. Then a line across the middle. Then a slanted line.", why);
  pool("ca-geo-mirror", "Mirror Match", 6, [
    ...[["heart", 90, true, "The left half and the right half of a heart are the same. This is a line of symmetry."], ["heart", 0, false, "The top of a heart is round and the bottom has a point. They do not match."],
      ["rectangle", DIAGONAL, false, "From corner to corner a rectangle does not match. Fold a sheet of paper and try it!"], ["square", 45, true, "All sides of a square are the same. So it matches from corner to corner, too."],
      ["fish", 0, true, "The top half and the bottom half of this fish are the same."], ["parallelogram", 90, false, "The slanted sides point the wrong way. The halves do not match."],
      ["butterfly", 90, true, "The left wing and the right wing are the same."]].map(fold),
    ...[["rectangle", 2, "this rectangle", "A line down the middle and a line across the middle work. From corner to corner it does not match.", 0, 1, 2, 4], ["square", 4, "a square", "One line down, one across, and two from corner to corner: 4 lines.", 1, 2, 3, 4],
      ["isosceles", 1, "this triangle", "Only the line from the top to the middle of the bottom side.", 0, 1, 2, 3], ["scalene", 0, "this triangle", "All three sides are different. No fold makes the halves match.", 0, 1, 2, 3],
      ["H", 2, "the letter H", "A line down the middle and a line across the middle work.", 0, 1, 2, 4]].map(lines),
    q("Which letter has a <strong>line of symmetry</strong>?", v("mirror", { figs: [{ shape: "F", name: "F" }, { shape: "A", name: "A" }, { shape: "N", name: "N" }] }), ["F", "A", "N"], "A", "Fold each letter in the middle. Which one matches?", "The left half and the right half of the A are the same. F and N do not match in any fold."),
    q("Which letter has <strong>no</strong> line of symmetry?", v("mirror", { figs: [{ shape: "T", name: "T" }, { shape: "E", name: "E" }, { shape: "Z", name: "Z" }] }), ["T", "E", "Z"], "Z", "Try a line down the middle of each letter. Then a line across the middle.", "The left half and the right half of the T match. The top half and the bottom half of the E match. The Z does not match in any fold."),
  ]);

  // ==== Island Plans — area and perimeter (4.MD.3) =========================
  const plan = (w, h, unit, more) => v("plan", { w, h, unit, ...more });
  const SQ = { ft: "square feet", m: "square meters", in: "square inches", yd: "square yards" }, WORD = { ft: "feet", m: "meters", in: "inches", yd: "yards" };
  const units = (list, u) => list.map((x) => `${x} ${u}`);
  const area = ([w, h, u, text]) => q(text, plan(w, h, u, { inside: "area: ?" }), units(near(w * h, 2 * (w + h), w + h, w * h + w, w * h - h), SQ[u]), `${comma(w * h)} ${SQ[u]}`, "Area is the space inside: length × width.", `${w} × ${h} = ${w * h}. The space inside is ${w * h} ${SQ[u]}.`);
  const around = ([w, h, u, text]) => q(text, plan(w, h, u, { edge: true, inside: "around: ?" }), units(near(2 * (w + h), w + h, w * h, 2 * w + h, 2 * (w + h) + 2), WORD[u]), `${2 * (w + h)} ${WORD[u]}`, "Go once around. How many sides do you walk along?", `2 × ${w} + 2 × ${h} = ${2 * w} + ${2 * h} = ${2 * (w + h)} ${WORD[u]}`);
  const fromArea = ([w, h, u, text]) => q(text, plan(w, h, u, { inside: `area: ${w * h} square ${WORD[u]}`, hide: "h" }), units(near(h, w * h - w, h + 1, h - 1, h + 2), WORD[u]), `${h} ${WORD[u]}`, `${w} times what is ${w * h}?`, `${w * h} ÷ ${w} = ${h}. Check: ${w} × ${h} = ${w * h}.`);
  const fromAround = ([w, h, u, text]) => q(text, plan(w, h, u, { edge: true, inside: `around: ${2 * (w + h)} ${u}`, hide: "h" }), units(near(h, 2 * (w + h) - w, w + h, h + 2, h * 2), WORD[u]), `${h} ${WORD[u]}`, `The two long sides are ${w} + ${w}. How much is left for the two short sides?`, `${2 * (w + h)} − ${2 * w} = ${2 * h}. Two sides share it: ${2 * h} ÷ 2 = ${h}.`);
  pool("ca-geo-plans", "Island Plans", 6, [
    ...[[12, 8, "ft", "A tent is 12 feet long and 8 feet wide. How much ground does it cover?"], [15, 6, "m", "A garden is 15 meters long and 6 meters wide. What is its <strong>area</strong>?"], [20, 9, "ft", "A dock is 20 feet long and 9 feet wide. What is its <strong>area</strong>?"], [24, 11, "in", "A map is 24 inches long and 11 inches wide. What is its <strong>area</strong>?"]].map(area),
    ...[[12, 7, "ft", "A camp is 12 feet long and 7 feet wide. How long is the rope <strong>around</strong> it?"], [30, 20, "m", "A field is 30 meters long and 20 meters wide. You walk <strong>once around</strong> it. How far is that?"], [16, 9, "in", "A picture is 16 inches long and 9 inches wide. How long is the frame <strong>around</strong> it?"], [25, 10, "yd", "A pool is 25 yards long and 10 yards wide. What is its <strong>perimeter</strong>?"]].map(around),
    ...[[9, 7, "ft", "A rug covers 63 square feet. It is 9 feet long. How <strong>wide</strong> is it?"], [12, 5, "m", "A garden has an area of 60 square meters. It is 12 meters long. How <strong>wide</strong> is it?"]].map(fromArea),
    ...[[10, 5, "ft", "A fence around a small yard is 30 feet long. The yard is 10 feet long. How <strong>wide</strong> is the yard?"], [14, 6, "m", "The perimeter of a boat dock is 40 meters. The dock is 14 meters long. How <strong>wide</strong> is the dock?"]].map(fromAround),
    q("You want to put a <strong>fence</strong> around a garden. What do you need to know?", plan(12, 8, "ft", { edge: true }), choose("the perimeter", "the area"), "the perimeter", "Does the fence go around the garden, or does it cover the ground?", "A fence goes around the edge. The way around is the perimeter."),
    q("You want to cover a floor with <strong>carpet</strong>. What do you need to know?", plan(12, 8, "ft"), choose("the area", "the perimeter"), "the area", "Does the carpet go around the floor, or does it cover it?", "Carpet covers the space inside. That is the area."),
  ]);

  // ==== Unit Table — bigger units into smaller ones (4.MD.1, 4.MD.2) =======
  const table = (from, to, k, rows, sum) => v("unitTable", { from, to, rows, rule: `× ${comma(k)}`, ...(sum && { sum: [...sum, to] }) });
  const convert = ([from, to, k, n]) => q(`How many ${to} are in <strong>${n} ${from}</strong>?`, table(from, to, k, [[1, k], [2, 2 * k], [n, "?"]]), near(n * k, k + n, (n + 1) * k, (n - 1) * k, n * k * 10), comma(n * k),
    `1 ${ONE[from]} is ${comma(k)} ${to}. Take that ${n} times.`, `${n} × ${comma(k)} = ${comma(n * k)}`);
  const ONE = { feet: "foot", yards: "yard", meters: "meter", kilometers: "kilometer", pounds: "pound", kilograms: "kilogram", hours: "hour", minutes: "minute", liters: "liter" };
  const plus = ([from, to, k, n, m, text]) => q(text, table(from, to, k, [[1, k]], [`${n} ${from}`, "+", `${m} ${to}`]), near(n * k + m, n * k, k + n + m, (n + 1) * k + m, n * k * 10 + m), comma(n * k + m),
    `First turn the ${from} into ${to}. Then add ${m}.`, `${n} × ${comma(k)} = ${comma(n * k)}. Then ${comma(n * k)} + ${m} = ${comma(n * k + m)}.`);
  const which = ([ask, from, to, k, n, m]) => { const a = `${n} ${from}`, b = `${comma(m)} ${to}`; return q(`Which is <strong>${ask}</strong>?`, table(from, to, k, [[1, k], [n, "?"]]), [a, b], n * k > m ? a : b, `First turn ${a} into ${to}.`, `${n} × ${comma(k)} = ${comma(n * k)}. So ${a} is ${comma(n * k)} ${to}, and that is ${n * k > m ? "more" : "less"} than ${comma(m)}.`); };
  pool("ca-geo-units", "Unit Table", 6, [
    ...[["feet", "inches", 12, 5], ["yards", "feet", 3, 8], ["meters", "centimeters", 100, 7], ["kilometers", "meters", 1000, 4], ["pounds", "ounces", 16, 3], ["kilograms", "grams", 1000, 6], ["hours", "minutes", 60, 5], ["minutes", "seconds", 60, 4], ["liters", "milliliters", 1000, 3]].map(convert),
    ...[["pounds", "ounces", 16, 4, 8, "An island fox weighs 4 pounds and 8 ounces. How many <strong>ounces</strong> is that?"], ["feet", "inches", 12, 6, 2, "A ranger is 6 feet and 2 inches tall. How many <strong>inches</strong> is that?"], ["hours", "minutes", 60, 2, 25, "A hike takes 2 hours and 25 minutes. How many <strong>minutes</strong> is that?"], ["meters", "centimeters", 100, 3, 45, "A small boat is 3 meters and 45 centimeters long. How many <strong>centimeters</strong> is that?"]].map(plus),
    ...[["longer", "meters", "centimeters", 100, 3, 250], ["heavier", "pounds", "ounces", 16, 2, 40], ["longer", "minutes", "seconds", 60, 3, 150]].map(which),
    // Problems with time and measures (4.MD.2)
    q("A boat leaves at <strong>9:40</strong>. The trip takes <strong>45 minutes</strong>. When does the boat arrive?", v("timeline", { start: "9:40", end: "10:25", hops: [{ from: "9:40", to: "10:00", text: "20 min" }, { from: "10:00", to: "10:25", text: "? min" }] }), ["9:55", "10:15", "10:25", "11:25"], "10:25",
      "First go to 10:00. How many of the 45 minutes are left?", "From 9:40 to 10:00 is 20 minutes. 45 − 20 = 25. So the boat arrives 25 minutes after 10:00, at 10:25."),
    q("A hike starts at <strong>1:15</strong> and ends at <strong>3:00</strong>. How long does it take?", v("clockPair", { start: { hour: 1, minute: 15 }, end: { hour: 3, minute: 0 }, arrowText: "?" }), ["1 hour 15 minutes", "1 hour 45 minutes", "2 hours 15 minutes", "2 hours 45 minutes"], "1 hour 45 minutes",
      "First go from 1:15 to 2:00. Then go on to 3:00.", "From 1:15 to 2:00 is 45 minutes. From 2:00 to 3:00 is 1 hour. Together: 1 hour 45 minutes."),
    q("A jug holds <strong>2 liters</strong> of water. Raccoon pours out <strong>750 milliliters</strong>. How many milliliters are left?", table("liters", "milliliters", 1000, [[1, 1000]], ["2 liters", "−", "750 milliliters"]), near(1250, 2750, 1350, 250, 748), "1,250",
      "First turn the 2 liters into milliliters.", "2 × 1,000 = 2,000. Then 2,000 − 750 = 1,250.", { suffix: "mL" }),
    q("A sack holds <strong>3 kilograms</strong> of walnuts. The cooks use <strong>1,200 grams</strong>. How many grams are left?", table("kilograms", "grams", 1000, [[1, 1000]], ["3 kilograms", "−", "1,200 grams"]), near(1800, 4200, 2800, 900, 1197), "1,800",
      "First turn the 3 kilograms into grams.", "3 × 1,000 = 3,000. Then 3,000 − 1,200 = 1,800.", { suffix: "g" }),
  ]);
})();
