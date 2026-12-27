/*!
 * Angle Canyon · Teaching Corner (California grade 4: 4.G, 4.MD.1–3, 4.MD.5–7).
 * Written with the short forms of core/author.js.
 */
(function () {
  const { v, q, lesson } = MR.Author;
  const op = (id, label, emoji, tagline, accent, strategies) => MR.Content.registerOp({ id, moduleId: "ca-shapes", label, emoji, tagline, accent, strategies });
  const figs = (...list) => v("lineFigs", { figs: list.map((f) => Array.isArray(f) ? { kind: f[0], name: f[1] } : { kind: f }) });
  const angle = (deg, more) => v("angle", { deg, ...more });
  const parts = (list, whole) => v("angle", { parts: list.map(([deg, text]) => ({ deg, text: text || `${deg}°` })), whole });
  const shapes = (marks, ...list) => v("figures", { marks: marks ? [marks] : [], figs: list.map((f) => Array.isArray(f) ? { shape: f[0], name: f[1] } : { shape: f }) });
  const mirror = (shape, lines, fold) => v("mirror", { shape, lines, fold });
  const plan = (w, h, unit, more) => v("plan", { w, h, unit, ...more });
  const table = (from, to, rows, rule, sum) => v("unitTable", { from, to, rows, rule, sum });

  // ==== Lines (4.G.1) ======================================================
  op("ca-geo-op-lines", "Lines and Rays", "🛣️", "Look at the ends. Look where they meet.", "#7dd3fc", [
    lesson("ends", "Look at the Ends", "Line, ray or line segment.", "➡️",
      ["The <strong>ends</strong> tell you the name. An arrow means: it goes on forever.", figs(["segment", "line segment"], ["ray", "ray"], ["line", "line"]), "No arrows, one arrow, two arrows."],
      [["A <strong>point</strong> is one exact spot. We give it a letter.", figs(["point", "point A"])],
        ["A <strong>line segment</strong> goes from one point to another point. Then it stops.", figs(["segment", "line segment AB"])],
        ["A <strong>ray</strong> starts at a point and goes on forever on one side. Think of a flashlight.", figs(["ray", "ray AB"])],
        ["A <strong>line</strong> goes on forever on both sides.", figs(["line", "line AB"])]],
      [q("What is this?", figs("ray"), ["line", "ray", "line segment"], "ray", "How many ends have an arrow?", "It has one starting point and one arrow. That is a ray."),
        q("Which one <strong>stops</strong> at both ends?", figs(["line", "1"], ["segment", "2"], ["ray", "3"]), ["1", "2", "3"], "2", "Look for the picture with no arrows.", "Picture 2 has two end points and no arrows. It is a line segment."),
        q("A beam of light starts at a lamp and goes on and on. What is it like?", figs(["segment", "line segment"], ["ray", "ray"], ["line", "line"]), ["line segment", "ray", "line"], "ray", "It has a start. Does it have an end?", "It starts at one point and does not stop. That is like a ray.")]),
    lesson("meet", "Do They Meet?", "Parallel and perpendicular.", "✳️",
      ["Two lines can <strong>never meet</strong>, or they can <strong>cross</strong>.", figs(["parallel", "parallel"], ["perpendicular", "perpendicular"]), "Parallel lines never meet. Perpendicular lines cross in a square corner."],
      [["These lines are the same distance apart everywhere. They never meet. They are <strong>parallel</strong>.", figs(["parallel", "parallel"])],
        ["These lines cross in <strong>square corners</strong>. They are <strong>perpendicular</strong>.", figs(["perpendicular", "perpendicular"])],
        ["These lines cross too. But there is no square corner. They are <strong>not</strong> perpendicular.", figs(["crossing", "they only cross"])],
        ["And these? They do not touch yet. But they come closer and closer. They are <strong>not</strong> parallel.", figs(["leaning", "not parallel"])]],
      [q("Which lines are <strong>parallel</strong>?", figs(["crossing", "A"], ["perpendicular", "B"], ["parallelUp", "C"]), ["A", "B", "C"], "C", "Which two lines never meet?", "The lines in picture C are the same distance apart everywhere."),
        q("Which lines are <strong>perpendicular</strong>?", figs(["parallel", "A"], ["perpendicularTilted", "B"], ["leaning", "C"]), ["A", "B", "C"], "B", "Look for a square corner. It can be tilted.", "The lines in picture B cross in a square corner."),
        q("What are the two long rails of a train track like?", figs("parallel"), ["perpendicular", "parallel", "crossing"], "parallel", "Do the two rails ever meet?", "The rails are the same distance apart everywhere. They are parallel.")]),
  ]);

  // ==== Kinds of angles (4.G.1, 4.MD.5) ====================================
  op("ca-geo-op-angles", "Kinds of Angles", "📐", "Narrow, square or wide.", "#c4b5fd", [
    lesson("square-corner", "Use a Square Corner", "Compare every angle with it.", "📄",
      ["The corner of a sheet of paper is a <strong>right angle</strong>. Use it to check every other angle.", figs(["acute", "acute"], ["right", "right"], ["obtuse", "obtuse"]), "Smaller, the same, or bigger."],
      [["Two rays start at the same point. The opening between them is the <strong>angle</strong>.", angle(50)],
        ["A <strong>right angle</strong> is a square corner. We draw a small square in it.", angle(90, { square: true })],
        ["An <strong>acute</strong> angle is <strong>smaller</strong> than a square corner.", angle(35)],
        ["An <strong>obtuse</strong> angle is <strong>bigger</strong> than a square corner, but not straight yet.", angle(130)],
        ["A <strong>straight</strong> angle looks like one straight line.", angle(180)]],
      [q("What kind of angle is this?", angle(140), ["acute", "right", "obtuse"], "obtuse", "Is it smaller or bigger than a square corner?", "It is bigger than a square corner. That is an obtuse angle."),
        q("Which angle is <strong>acute</strong>?", figs(["obtuse", "A"], ["right", "B"], ["acuteNarrow", "C"]), ["A", "B", "C"], "C", "Which one is smaller than a square corner?", "Angle C is smaller than a square corner."),
        q("What kind of angle is in the corner of a book page?", shapes(null, "rectangle"), ["acute", "right", "obtuse"], "right", "Look at the corner of a real page.", "The corner of a page is a square corner. That is a right angle.")]),
    lesson("rays-do-not-matter", "Long Rays, Same Angle", "Only the opening counts.", "↔️",
      ["Long rays do <strong>not</strong> make a bigger angle. Only the <strong>opening</strong> counts.", figs(["acuteShort", "short rays"], ["acute", "long rays"]), "Both angles are the same size."],
      [["Open a pair of scissors a little. The opening is <strong>small</strong>.", angle(25)],
        ["Open them more. The blades are still just as long, but the angle is <strong>bigger</strong>.", angle(75)],
        ["So look at the colored opening. Do not look at how long the rays are.", angle(120)]],
      [q("Which angle is the <strong>biggest</strong>?", figs(["acute", "A"], ["obtuseWide", "B"], ["right", "C"]), ["A", "B", "C"], "B", "Which one has the widest opening?", "Angle B has the widest opening."),
        q("Ben draws the rays of an angle <strong>longer</strong>. What happens to the angle?", angle(50), ["It gets bigger.", "It stays the same.", "It gets smaller."], "It stays the same.", "Does the opening change?", "The opening does not change. So the angle stays the same."),
        q("Put them in order from <strong>small</strong> to <strong>big</strong>.", figs(["obtuse", "A"], ["acute", "B"], ["right", "C"]), ["A, B, C", "B, C, A", "C, B, A"], "B, C, A", "Start with the narrowest opening.", "B is acute, C is a right angle and A is obtuse.")]),
  ]);

  // ==== Degrees and the protractor (4.MD.5, 4.MD.6) ========================
  op("ca-geo-op-protractor", "Measure Angles", "🧭", "Degrees tell how far it turns.", "#ffd93d", [
    lesson("full-turn", "A Full Turn Is 360", "Degrees are small steps of a turn.", "🎡",
      ["Turn all the way around. That is <strong>360 degrees</strong>. We write it with a small circle: 360°.", angle(360, { circle: true, text: "360°" }), "Once around and back to the start: 360°."],
      [["Cut a full turn into 360 tiny equal steps. One step is <strong>1 degree</strong>: 1°. It is so thin that you need a magnifying glass.", v("oneDegree", {})],
        ["<strong>Half</strong> a turn is 180°. That is a straight angle.", angle(180, { circle: true, text: "180°" }), "360° ÷ 2 = 180°"],
        ["<strong>One fourth</strong> of a turn is 90°. That is a right angle.", angle(90, { circle: true, text: "90°" }), "360° ÷ 4 = 90°"]],
      [q("How many degrees is a <strong>right angle</strong>?", angle(90, { circle: true }), ["45°", "90°", "180°"], "90°", "It is one fourth of 360°.", "360° ÷ 4 = 90°"),
        q("How many degrees is a <strong>straight angle</strong>?", angle(180, { circle: true }), ["90°", "180°", "360°"], "180°", "It is half of 360°.", "360° ÷ 2 = 180°"),
        q("An angle is made of <strong>25</strong> small steps of 1°. How big is it?", angle(25, { circle: true }), ["1°", "25°", "250°"], "25°", "Count the steps of 1 degree.", "25 steps of 1° are 25°.")]),
    lesson("read-it", "Read the Protractor", "Start at 0.", "🔍",
      ["A <strong>protractor</strong> is a ruler for angles. One ray points to <strong>0</strong>. The other ray points to the answer.", angle(50, { protractor: true }), "This angle is 50°."],
      [["Put the middle of the protractor on the <strong>corner</strong> of the angle.", angle(70, { protractor: true })],
        ["One ray must point to <strong>0</strong>. Start counting there.", angle(70, { protractor: true })],
        ["Follow the other ray to the numbers. It points to <strong>70</strong>.", angle(70, { protractor: true, text: "70°" })],
        ["Check it: the angle is smaller than a square corner. So <strong>70°</strong> makes sense.", angle(70, { text: "70°" })]],
      [q("How big is the angle?", angle(30, { protractor: true }), ["30°", "40°", "150°"], "30°", "Follow the ray to the numbers.", "The ray points to 30."),
        q("How big is the angle?", angle(120, { protractor: true }), ["60°", "110°", "120°"], "120°", "Follow the ray to the numbers.", "The ray points to 120. The angle is wide, so it is more than 90°."),
        q("How big is the angle?", angle(85, { protractor: true }), ["80°", "85°", "95°"], "85°", "The ray points between two numbers. Count the small marks.", "The ray points to the middle between 80 and 90. That is 85.")]),
    lesson("two-rows", "Two Rows of Numbers", "Which row do I read?", "↕️",
      ["A real protractor has <strong>two rows</strong> of numbers. Use the row that starts with <strong>0</strong> at your first ray.", angle(40, { protractor: true, both: true }), "Outer row: 0, 10, 20, 30, 40."],
      [["The ray points to <strong>two</strong> numbers: 130 and 50. Which one is right?", angle(130, { protractor: true, both: true })],
        ["Look at the bottom ray. It points to 0 on the <strong>outer row</strong>. So read the outer row.", angle(130, { protractor: true, both: true })],
        ["The outer number is <strong>130</strong>. Check: the angle is wide, more than 90°. So 130° fits and 50° does not.", angle(130, { protractor: true, both: true, text: "130°" })],
        ["Here the flat ray points to the <strong>left</strong>. On this side the <strong>inner row</strong> starts with 0. So read the inner row: <strong>60</strong>.", angle(60, { from: 120, protractor: true, both: true, text: "60°" })]],
      [q("The ray points to 30 and to 150. How big is the angle?", angle(30, { protractor: true, both: true }), ["30°", "150°"], "30°", "Is the angle narrow or wide?", "The angle is narrow, less than 90°. So it is 30°."),
        q("The ray points to 110 and to 70. How big is the angle?", angle(110, { protractor: true, both: true }), ["70°", "110°"], "110°", "Is the angle smaller or bigger than a square corner?", "It is bigger than a square corner. So it is 110°."),
        q("Ana reads <strong>40°</strong> for this angle. What went wrong?", angle(140, { protractor: true, both: true }), ["Nothing. It is 40°.", "Ana used the wrong row.", "The rays are too short."], "Ana used the wrong row.", "Can a wide angle be 40°?", "The angle is wide. On the outer row the ray points to 140."),
        q("The ray points to 130 and to 50. How big is the angle?", angle(50, { from: 130, protractor: true, both: true }), ["50°", "130°"], "50°", "Find the 0 at the end of the flat ray. Which row does it belong to?", "The flat ray points to the left. There the inner row starts with 0. On the inner row the other ray points to 50.")]),
  ]);

  // ==== Adding angles (4.MD.7) =============================================
  op("ca-geo-op-angle-sums", "Add Angles", "➕", "Two small angles make a big one.", "#86efac", [
    lesson("add-parts", "Put Angles Together", "Add the parts.", "🧩",
      ["Two angles side by side make one <strong>bigger angle</strong>. Add their degrees.", parts([[40], [25]], "65°"), "40° + 25° = 65°"],
      [["Here are two angles: <strong>50°</strong> and <strong>30°</strong>. They share one ray.", parts([[50], [30]])],
        ["Together they make one big angle.", parts([[50], [30]], "?")],
        ["Add the parts.", parts([[50], [30]], "80°"), "50° + 30° = 80°"]],
      [q("How big is the whole angle?", parts([[60], [20]], "?"), ["40°", "80°", "90°"], "80°", "Put the two parts together.", "60° + 20° = 80°"),
        q("How big is the whole angle?", parts([[90], [35]], "?"), ["55°", "115°", "125°"], "125°", "Put the two parts together.", "90° + 35° = 125°"),
        q("How big is the whole angle?", parts([[30], [30], [30]], "?"), ["60°", "90°", "120°"], "90°", "Add all three parts.", "30° + 30° + 30° = 90°")]),
    lesson("find-part", "Find the Missing Part", "Take away what you know.", "🔎",
      ["You know the <strong>whole</strong> and one <strong>part</strong>. Take the part away. The rest is the missing angle.", parts([[65], [25, "?"]], "90°"), "90° − 65° = 25°"],
      [["A right angle is <strong>90°</strong>. One part is <strong>50°</strong>.", parts([[50], [40, "?"]], "90°")],
        ["What must be added to 50 to make 90?", null, "50° + ? = 90°"],
        ["Take 50 away from 90. The missing part is <strong>40°</strong>.", parts([[50], [40]], "90°"), "90° − 50° = 40°"],
        ["On a straight line the whole is <strong>180°</strong>. Here it is 180° − 110° = 70°.", parts([[110], [70]], "180°"), "180° − 110° = 70°"]],
      [q("How big is the angle with the <strong>?</strong>", parts([[30], [60, "?"]], "90°"), ["30°", "60°", "70°"], "60°", "Both parts make 90° together.", "90° − 30° = 60°"),
        q("How big is the angle with the <strong>?</strong>", parts([[130], [50, "?"]], "180°"), ["50°", "60°", "130°"], "50°", "Both parts make 180° together.", "180° − 130° = 50°"),
        q("Which number sentence finds the missing angle?", parts([[45], [55, "?"]], "100°"), ["100 + 45 = ?", "100 − 45 = ?", "45 − 100 = ?"], "100 − 45 = ?", "You know the whole and one part.", "Whole minus part: 100 − 45 = 55. The missing angle is 55°.",
          { after: parts([[45], [55]], "100°") })]),
  ]);

  // ==== Sort shapes (4.G.2) ================================================
  op("ca-geo-op-sort-shapes", "Sort the Shapes", "🔷", "Check corners and sides.", "#6ee7b7", [
    lesson("triangles", "Kinds of Triangles", "By angles and by sides.", "🔺",
      ["A triangle has <strong>two names</strong>: one for its biggest angle and one for its sides.", shapes("right", ["equilateral", "acute"], ["right-scalene", "right"], ["obtuse-scalene", "obtuse"]), "Look at the biggest angle first."],
      [["Is there a <strong>square corner</strong>? Then it is a <strong>right triangle</strong>.", shapes("right", ["right-scalene", "right triangle"])],
        ["Is one angle <strong>bigger</strong> than a square corner? Then it is an <strong>obtuse triangle</strong>.", shapes("right", ["obtuse-scalene", "obtuse triangle"])],
        ["Are all three angles <strong>smaller</strong> than a square corner? Then it is an <strong>acute triangle</strong>.", shapes("right", ["isosceles", "acute triangle"])],
        ["Now the <strong>sides</strong>. The same small marks mean: the same length.", shapes("equal", ["equilateral", "equilateral"], ["isosceles", "isosceles"], ["scalene", "scalene"])],
        ["<strong>Equilateral</strong>: 3 equal sides. <strong>Isosceles</strong>: 2 equal sides. <strong>Scalene</strong>: no equal sides.", shapes("equal", ["equilateral", "3 equal"], ["isosceles", "2 equal"], ["scalene", "0 equal"])]],
      [q("What kind of triangle is this?", shapes("right", "right-isosceles"), ["acute", "right", "obtuse"], "right", "Look for a square corner.", "It has a square corner. So it is a right triangle."),
        q("Which triangle is <strong>scalene</strong>?", shapes("equal", ["isosceles", "A"], ["scalene", "B"], ["equilateral", "C"]), ["A", "B", "C"], "B", "Scalene means: no equal sides.", "Triangle B has no equal sides."),
        q("All 3 sides of a triangle are 5 inches long. What is it called?", shapes("equal", "equilateral"), ["scalene", "obtuse", "equilateral"], "equilateral", "How many sides are equal?", "All 3 sides are equal. So it is equilateral."),
        q("This triangle has <strong>2 equal sides</strong>. The third side is different. What is it called?", shapes("equal", "isosceles"), ["scalene", "isosceles", "equilateral"], "isosceles", "The same small marks mean: the same length.", "2 sides are equal and one is different. So it is isosceles.")]),
    lesson("quads", "Shapes with 4 Sides", "Parallel sides, square corners.", "🟦",
      ["Many shapes have <strong>4 sides</strong>. Check three things: parallel sides, square corners, equal sides.", shapes("parallel", ["trapezoid", "trapezoid"], ["parallelogram", "parallelogram"], ["rectangle", "rectangle"]), "Sides with the same color are parallel."],
      [["This shape has <strong>only 1 pair</strong> of parallel sides. It is a <strong>trapezoid</strong>.", shapes("parallel", ["trapezoid", "trapezoid"])],
        ["A <strong>parallelogram</strong> has <strong>2 pairs</strong> of parallel sides.", shapes("parallel", ["parallelogram", "parallelogram"])],
        ["A <strong>rectangle</strong> has 2 pairs of parallel sides <strong>and</strong> 4 square corners.", shapes("right", ["rectangle", "rectangle"])],
        ["A <strong>rhombus</strong> has <strong>4 equal sides</strong>. It does not need square corners.", shapes("equal", ["rhombus", "rhombus"])],
        ["A <strong>square</strong> has everything: 4 equal sides and 4 square corners. So it is a rectangle <strong>and</strong> a rhombus.", v("figures", { figs: [{ shape: "square", name: "square" }], marks: ["right", "equal"] })]],
      [q("What do we call this shape?", shapes("equal", "rhombus"), ["trapezoid", "rhombus", "rectangle"], "rhombus", "All 4 sides are equal. Are there square corners?", "It has 4 equal sides and no square corners. It is a rhombus."),
        q("Which shape has <strong>only 1 pair</strong> of parallel sides?", shapes("parallel", ["parallelogram", "A"], ["trapezoid", "B"], ["rectangle", "C"]), ["A", "B", "C"], "B", "Sides with the same color are one pair.", "Shape B has one pair of parallel sides, the top and the bottom."),
        q("Is a square also a <strong>rectangle</strong>?", v("figures", { figs: [{ shape: "square" }], marks: ["right"] }), ["No. A rectangle must be long.", "Yes. It has 4 square corners.", "No. All its sides are equal."], "Yes. It has 4 square corners.", "What does every rectangle have?", "A rectangle has 4 sides and 4 square corners. A square has them, too."),
        q("This shape has <strong>only 1 pair</strong> of parallel sides. What is it called?", shapes("parallel", "right-trapezoid"), ["parallelogram", "trapezoid", "rhombus"], "trapezoid", "How many pairs of parallel sides does a parallelogram have? And a rhombus?", "4 sides and only 1 pair of parallel sides: that is a trapezoid.")]),
  ]);

  // ==== Symmetry (4.G.3) ===================================================
  op("ca-geo-op-symmetry", "Fold and Match", "🦋", "Both halves are the same.", "#ff9bb3", [
    lesson("fold-it", "Fold It", "Does every edge land on an edge?", "📄",
      ["Fold a shape along a line. Do both halves <strong>match</strong>? Then the line is a <strong>line of symmetry</strong>.", mirror("butterfly", [90]), "The left wing and the right wing are the same."],
      [["Here is a heart with a dashed line in the middle.", mirror("heart", [90])],
        ["Fold the right half over. Every edge lands on an edge. It <strong>matches</strong>.", mirror("heart", [90], true)],
        ["Now try a line that goes across.", mirror("heart", [0])],
        ["Fold it. The red part sticks out. It does <strong>not</strong> match. So this is not a line of symmetry.", mirror("heart", [0], true)]],
      [q("Is the dashed line a <strong>line of symmetry</strong>?", mirror("leaf", [90]), ["Yes", "No"], "Yes", "Fold it in your mind. Do both halves match?", "The left half and the right half are the same."),
        q("Is the dashed line a <strong>line of symmetry</strong>?", mirror("boot", [90]), ["Yes", "No"], "No", "Look at the left and at the right. Are they the same?", "The toe of the boot is only on one side."),
        q("Half of a shape is folded over. The red part <strong>sticks out</strong>. What does that tell you?", mirror("parallelogram", [90], true), ["It is a line of symmetry.", "It is not a line of symmetry."], "It is not a line of symmetry.", "Did every edge land on an edge?", "The halves do not match. So it is not a line of symmetry.")]),
    lesson("count-lines", "Count the Lines", "Some shapes have more than one.", "🔢",
      ["Some shapes have <strong>many</strong> lines of symmetry. Some have <strong>none</strong>.", v("mirror", { figs: [{ shape: "square", lines: [0, 45, 90, 135], name: "4 lines" }, { shape: "isosceles", lines: [90], name: "1 line" }, { shape: "scalene", name: "0 lines" }] }), "A square has 4."],
      [["Take a <strong>rectangle</strong>. Try a line <strong>down</strong> the middle. It matches: 1 line.", mirror("rectangle", [90])],
        ["Try a line <strong>across</strong> the middle. It matches too: 2 lines.", mirror("rectangle", [90, 0])],
        ["Try from corner to corner. The red part sticks out. This one does <strong>not</strong> count.", mirror("rectangle", [28.5], true)],
        ["So a rectangle that is not a square has <strong>2</strong> lines of symmetry.", mirror("rectangle", [90, 0])]],
      [q("How many lines of symmetry does the letter <strong>X</strong> have?", mirror("X"), ["0", "1", "2"], "2", "Try a line down the middle. Then a line across the middle.", "Both lines work: down the middle and across the middle. That is 2 lines.", { after: mirror("X", [90, 0]) }),
        q("How many lines of symmetry does this <strong>arrow</strong> have?", mirror("arrow"), ["0", "1", "2"], "1", "Try a line down the middle. Then a line across the middle.", "Only the line down the middle works. The top and the bottom do not match.", { after: mirror("arrow", [90]) }),
        q("All 3 sides of this triangle are equal. How many lines of symmetry does it have?", mirror("equilateral"), ["1", "2", "3"], "3", "Try a line from the top corner. Can you do the same from the other corners?", "Every corner has its own line. That is 3 lines.", { after: mirror("equilateral", [90, 30, 150]) })]),
  ]);

  // ==== Area and perimeter (4.MD.3) ========================================
  op("ca-geo-op-area", "Inside and Around", "🏝️", "Area is inside. Perimeter is around.", "#86efac", [
    lesson("inside-around", "Inside or Around?", "Two different questions.", "🟩",
      ["<strong>Area</strong> is the space <strong>inside</strong>. <strong>Perimeter</strong> is the way <strong>around</strong>.", plan(6, 4, "ft", { inside: "area", edge: false }), "Grass covers the inside. A fence goes around."],
      [["A garden is <strong>10 feet</strong> long and <strong>6 feet</strong> wide.", plan(10, 6, "ft")],
        ["<strong>Area</strong>: multiply length and width. We count it in <strong>square feet</strong>.", plan(10, 6, "ft", { inside: "60 square feet" }), "10 × 6 = 60"],
        ["<strong>Perimeter</strong>: walk once around, along all 4 sides. We count it in <strong>feet</strong>.", plan(10, 6, "ft", { edge: true, inside: "32 feet around" }), "10 + 6 + 10 + 6 = 32"],
        ["There is a faster way: two long sides and two short sides.", null, "2 × 10 + 2 × 6 = 32"]],
      [q("What is the <strong>area</strong>?", plan(8, 5, "m", { inside: "area: ?" }), ["26 square meters", "40 square meters", "13 square meters"], "40 square meters", "Multiply length and width.", "8 × 5 = 40", { after: plan(8, 5, "m", { inside: "area: 40 square meters" }) }),
        q("What is the <strong>perimeter</strong>?", plan(8, 5, "m", { edge: true, inside: "around: ?" }), ["13 meters", "26 meters", "40 meters"], "26 meters", "Walk along all 4 sides.", "2 × 8 + 2 × 5 = 16 + 10 = 26", { after: plan(8, 5, "m", { edge: true, inside: "around: 26 m" }) }),
        q("You paint a wall. Do you need the area or the perimeter?", plan(8, 5, "m"), ["the perimeter", "the area"], "the area", "Does paint go around the wall or cover it?", "Paint covers the space inside the edges. That is the area.")]),
    lesson("missing-side", "Find the Missing Side", "Work backward.", "🔙",
      ["You know the <strong>area</strong> and one side. <strong>Divide</strong> to find the other side.", plan(9, 4, "ft", { inside: "area: 36 square feet", hide: "h" }), "9 × 4 = 36, so 36 ÷ 9 = 4."],
      [["A rug covers <strong>56 square feet</strong>. It is <strong>8 feet</strong> long. How wide is it?", plan(8, 7, "ft", { inside: "area: 56 square feet", hide: "h" })],
        ["Length times width is the area.", null, "8 × ? = 56"],
        ["8 times 7 is 56. So the rug is <strong>7 feet</strong> wide.", plan(8, 7, "ft", { inside: "area: 56 square feet" }), "56 ÷ 8 = 7"],
        ["Another rug is 8 feet long. Its <strong>perimeter</strong> is 30 feet. Take away the two long sides first: 8 + 8 = <strong>16</strong>.", plan(8, 7, "ft", { edge: true, inside: "around: 30 ft", hide: "h" }), "30 − 16 = 14"],
        ["14 feet are left for the <strong>two</strong> short sides. Share them by 2.", plan(8, 7, "ft", { edge: true, inside: "around: 30 ft" }), "14 ÷ 2 = 7"]],
      [q("How wide is the rectangle?", plan(7, 6, "in", { inside: "area: 42 square inches", hide: "h" }), ["6 inches", "7 inches", "35 inches"], "6 inches", "7 times what is 42?", "42 ÷ 7 = 6", { after: plan(7, 6, "in", { inside: "area: 42 square inches" }) }),
        q("How wide is the rectangle?", plan(10, 4, "ft", { edge: true, inside: "around: 28 ft", hide: "h" }), ["4 feet", "8 feet", "18 feet"], "4 feet", "Take away the two long sides first: 10 + 10.", "28 − 20 = 8. Two sides share it: 8 ÷ 2 = 4.",
          { after: plan(10, 4, "ft", { edge: true, inside: "around: 28 ft" }) }),
        q("The area is 50 square meters. The length is 10 meters. Which number sentence finds the <strong>width</strong>?", plan(10, 5, "m", { inside: "area: 50 square meters", hide: "h" }), ["50 − 10 = 40", "50 ÷ 10 = 5", "50 × 10 = 500"], "50 ÷ 10 = 5", "Length times width is the area.", "10 × 5 = 50, so 50 ÷ 10 = 5.",
          { after: plan(10, 5, "m", { inside: "area: 50 square meters" }) })]),
  ]);

  // ==== Units (4.MD.1, 4.MD.2) =============================================
  op("ca-geo-op-units", "Change the Unit", "⚖️", "Smaller units, more of them.", "#f4c77a", [
    lesson("two-column", "Make a Table", "1 foot, 2 feet, 3 feet …", "📋",
      ["A <strong>small</strong> unit needs a <strong>big</strong> number. 1 foot is 12 inches. The length is the same.", table("feet", "inches", [[1, 12], [2, 24], [3, 36]], "× 12"), "Every row says the same length in two ways."],
      [["How many inches are in <strong>4 feet</strong>? Start with 1 foot.", table("feet", "inches", [[1, 12]])],
        ["2 feet are <strong>2 × 12</strong> inches. 3 feet are <strong>3 × 12</strong> inches.", table("feet", "inches", [[1, 12], [2, 24], [3, 36]], "× 12")],
        ["So 4 feet are <strong>4 × 12</strong> inches.", table("feet", "inches", [[1, 12], [2, 24], [3, 36], [4, 48]], "× 12"), "4 × 12 = 48"]],
      [q("How many minutes are in <strong>3 hours</strong>?", table("hours", "minutes", [[1, 60], [2, 120], [3, "?"]], "× 60"), ["63", "160", "180"], "180", "Every hour has 60 minutes.", "3 × 60 = 180"),
        q("How many ounces are in <strong>2 pounds</strong>?", table("pounds", "ounces", [[1, 16], [2, "?"]], "× 16"), ["18", "32", "160"], "32", "Every pound has 16 ounces.", "2 × 16 = 32"),
        q("How many centimeters are in <strong>5 meters</strong>?", table("meters", "centimeters", [[1, 100], [2, 200], [5, "?"]], "× 100"), ["105", "500", "5,000"], "500", "Every meter has 100 centimeters.", "5 × 100 = 500")]),
    lesson("same-unit", "Same Unit First", "Then add or compare.", "🤝",
      ["You can only add or compare when the <strong>unit is the same</strong>. So change the unit first.", table("feet", "inches", [[1, 12], [2, 24]], "× 12"), "2 feet and 5 inches: 24 + 5 = 29 inches."],
      [["Which is longer, <strong>2 meters</strong> or <strong>180 centimeters</strong>? 180 looks bigger. But the units are different.", table("meters", "centimeters", [[1, 100], [2, "?"]], "× 100")],
        ["Change the meters into centimeters.", table("meters", "centimeters", [[1, 100], [2, 200]], "× 100"), "2 × 100 = 200"],
        ["Now compare: 200 centimeters are more than 180 centimeters. <strong>2 meters</strong> is longer.", null, "200 &gt; 180"]],
      [q("How many inches are <strong>3 feet and 4 inches</strong>?", table("feet", "inches", [[1, 12], [3, 36]], "× 12", ["3 feet", "+", "4 inches", "inches"]), ["34", "36", "40"], "40", "3 feet are 36 inches. Now add the 4 inches.", "36 + 4 = 40"),
        q("Which is <strong>heavier</strong>?", table("kilograms", "grams", [[1, 1000], [2, "?"]], "× 1,000"), ["2 kilograms", "1,500 grams"], "2 kilograms", "Change 2 kilograms into grams first.", "2 kilograms are 2,000 grams. That is more than 1,500.",
          { after: table("kilograms", "grams", [[1, 1000], [2, 2000]], "× 1,000") }),
        q("A movie takes <strong>1 hour and 40 minutes</strong>. How many minutes is that?", table("hours", "minutes", [[1, 60]], "× 60", ["1 hour", "+", "40 minutes", "minutes"]), ["41", "100", "140"], "100", "1 hour is 60 minutes. Now add 40.", "60 + 40 = 100")]),
  ]);
})();
