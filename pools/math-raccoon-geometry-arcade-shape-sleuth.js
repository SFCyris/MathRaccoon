/*
 * Pool: Shape Sleuth (Math Raccoon · Geometry · Arcade)
 * =====================================================
 * Shape attributes — side counts, vertex counts, quick addition (CCSS 3.G.1).
 * Uses the word-problem engine for prompt-based questions.
 *
 * FORMAT — each question is a JSON object:
 *   {
 *     "prompt":  "Question text (HTML allowed).",
 *     "answer":  6,                   // the correct numeric answer
 *     "options": [3, 4, 5, 6],        // optional — engine auto-builds if omitted
 *     "suffix":  "",                  // usually empty for shape counts
 *     "hint":    "A hexagon has 6 sides.",
 *     "viz":     { type, params }     // optional MR.Viz spec
 *   }
 *
 * VIZ STRATEGY: forward items ("how many sides does a triangle have?") get a
 * shapeGrid viz showing the shape — kid counts sides on the visible polygon.
 * That's the LEARNING task. Detective items ("I have 5 sides, what am I?")
 * get NO viz because showing the shape would leak the answer.
 *
 * Teachers & parents: add more shape-attribute questions freely.
 */
MR.Pools.register({
  "id": "geo-arcade-shape-sleuth",
  "title": "Shape Sleuth",
  "askedPerRound": 6,
  "questions": [
    { "prompt": "🔺 A triangle has how many sides?", "answer": 3, "hint": "Look at the picture. Count the straight edges.",
      "viz": { "type": "shapeGrid", "params": { "shapes": [{ "kind": "triangle", "name": "Count the sides" }] } } },
    { "prompt": "⬜ A square has how many sides?", "answer": 4, "hint": "Look at the picture. Count the straight edges.",
      "viz": { "type": "shapeGrid", "params": { "shapes": [{ "kind": "square", "name": "Count the sides" }] } } },
    { "prompt": "⬟ A pentagon has how many sides?", "answer": 5, "hint": "Look at the picture. Count the straight edges.",
      "viz": { "type": "shapeGrid", "params": { "shapes": [{ "kind": "pentagon", "name": "Count the sides" }] } } },
    { "prompt": "⬢ A hexagon has how many sides?", "answer": 6, "hint": "Look at the picture. Count the straight edges.",
      "viz": { "type": "shapeGrid", "params": { "shapes": [{ "kind": "hexagon", "name": "Count the sides" }] } } },
    { "prompt": "🔷 A rhombus has how many sides?", "answer": 4, "hint": "Look at the picture. Count the straight edges.",
      "viz": { "type": "shapeGrid", "params": { "shapes": [{ "kind": "rhombus", "name": "Count the sides" }] } } },
    { "prompt": "▱ A parallelogram has how many sides?", "answer": 4, "hint": "Look at the picture. Count the straight edges.",
      "viz": { "type": "shapeGrid", "params": { "shapes": [{ "kind": "parallelogram", "name": "Count the sides" }] } } },
    { "prompt": "🔺 A triangle has how many corners (vertices)?", "answer": 3, "hint": "Look at the picture. Count the pointy corners.",
      "viz": { "type": "shapeGrid", "params": { "shapes": [{ "kind": "triangle", "name": "Count the corners" }] } } },
    { "prompt": "A rectangle has how many corners?", "answer": 4, "hint": "Look at the picture. Count the corners.",
      "viz": { "type": "shapeGrid", "params": { "shapes": [{ "kind": "rectangle", "name": "Count the corners" }] } } },
    { "prompt": "⬢ A hexagon has how many corners?", "answer": 6, "hint": "Look at the picture. Count the corners.",
      "viz": { "type": "shapeGrid", "params": { "shapes": [{ "kind": "hexagon", "name": "Count the corners" }] } } },
    { "prompt": "A trapezoid has how many sides?", "answer": 4, "hint": "Look at the picture. Count the straight edges.",
      "viz": { "type": "shapeGrid", "params": { "shapes": [{ "kind": "trapezoid", "name": "Count the sides" }] } } },
    { "prompt": "🟦 How many sides do 2 squares have in total?", "answer": 8, "hint": "Count the sides on one square. Then count the sides on the other square too.",
      "viz": { "type": "shapeGrid", "params": { "shapes": [{ "kind": "square" }, { "kind": "square" }] } } },
    { "prompt": "🔺 How many sides do 3 triangles have in total?", "answer": 9, "hint": "Count the sides on one triangle. There are 3 triangles, so use that number 3 times.",
      "viz": { "type": "shapeGrid", "params": { "shapes": [{ "kind": "triangle" }, { "kind": "triangle" }, { "kind": "triangle" }] } } },
    { "prompt": "⬢ How many sides do 2 hexagons have in total?", "answer": 12, "hint": "Count the sides on one hexagon. Then double that number.",
      "viz": { "type": "shapeGrid", "params": { "shapes": [{ "kind": "hexagon" }, { "kind": "hexagon" }] } } },
    { "prompt": "⬟ How many corners do 2 pentagons have in all?", "answer": 10, "hint": "Count the corners on one pentagon. Then double that number.",
      "viz": { "type": "shapeGrid", "params": { "shapes": [{ "kind": "pentagon" }, { "kind": "pentagon" }] } } },
    { "prompt": "🔷 How many sides of a rhombus have the same length?", "answer": 4, "hint": "Look at the picture. Compare the sides, one after the other.",
      "viz": { "type": "shapeGrid", "params": { "shapes": [{ "kind": "rhombus", "name": "Compare the sides" }] } } },
    { "prompt": "A rectangle has how many right angles?", "answer": 4, "hint": "Look at the picture. Count the square corners.",
      "viz": { "type": "shapeGrid", "params": { "shapes": [{ "kind": "rectangle", "name": "Count right angles" }] } } },
    { "prompt": "🔺 How many sides do 4 triangles have together?", "answer": 12, "hint": "Count the sides on one triangle. There are 4 triangles, so use that number 4 times.",
      "viz": { "type": "shapeGrid", "params": { "shapes": [{ "kind": "triangle" }, { "kind": "triangle" }, { "kind": "triangle" }, { "kind": "triangle" }] } } },
    { "prompt": "⬜ How many corners do 5 squares have together?", "answer": 20, "hint": "Count the corners on one square. There are 5 squares, so use that number 5 times.",
      "viz": { "type": "shapeGrid", "params": { "shapes": [{ "kind": "square" }, { "kind": "square" }, { "kind": "square" }, { "kind": "square" }, { "kind": "square" }] } } },

    // ---- Reverse: given a count, name the shape (3.G.1) ----
    // No viz — showing the shape would leak the answer.
    { "prompt": "🔍 Detective: I have exactly 5 sides. What am I?",
      "viz": {"type": "clues", "params": {"clues": [{"check": "sides", "text": "5 sides"}]}},
      "options": ["triangle", "pentagon", "hexagon"], "answer": "pentagon",
      "hint": "Picture each option in your head. Which one has exactly that many sides?" },
    { "prompt": "🔍 Detective: I have 6 corners and 6 sides. What am I?",
      "viz": {"type": "clues", "params": {"clues": [{"check": "corners", "text": "6 corners"}, {"check": "sides", "text": "6 sides"}]}},
      "options": ["square", "hexagon", "pentagon"], "answer": "hexagon",
      "hint": "Picture each option in your head. Which one has 6 corners and 6 sides?" },
    { "prompt": "🔍 Detective: I'm a quadrilateral with 4 equal sides AND 4 right angles. What am I?",
      "viz": {"type": "clues", "params": {"clues": [{"check": "equal", "text": "4 equal sides"}, {"check": "square", "text": "4 right angles"}]}},
      "options": ["trapezoid", "triangle", "square"], "answer": "square",
      "hint": "Find a shape that has BOTH equal sides AND right-angle corners." },
    { "prompt": "🔍 Detective: I'm a quadrilateral with 4 right angles but NOT all sides equal. What am I?",
      "viz": {"type": "clues", "params": {"clues": [{"check": "square", "text": "4 right angles"}, {"check": "uneven", "text": "sides not all equal"}]}},
      "options": ["rectangle", "square", "rhombus"], "answer": "rectangle",
      "hint": "Find a shape with square corners. Two long sides, two short sides." },
    { "prompt": "🔍 Detective: squares, rectangles, and kites belong together. What are all these shapes called?",
      "viz": {"type": "clues", "params": {"clues": [{"check": "sides", "text": "4 sides"}, {"check": "corners", "text": "4 corners"}]}},
      "options": ["quadrilaterals", "hexagons", "triangles"], "answer": "quadrilaterals",
      "hint": "Count the sides of a square, a rectangle, and a kite. Quad means 4." },
    { "prompt": "🔍 Detective: which shape has 3 corners and 3 sides?",
      "viz": {"type": "clues", "params": {"clues": [{"check": "corners", "text": "3 corners"}, {"check": "sides", "text": "3 sides"}]}},
      "options": ["pentagon", "hexagon", "triangle"], "answer": "triangle",
      "hint": "Tri means 3." },
    { "prompt": "🔍 Detective: I have 4 sides. They are all the same length. I am not a square. What am I?",
      "viz": {"type": "clues", "params": {"clues": [{"check": "sides", "text": "4 sides"}, {"check": "equal", "text": "all the same length"}]}},
      "options": ["triangle", "rhombus", "pentagon"], "answer": "rhombus",
      "hint": "Find a shape with 4 equal sides. It can lean to one side." }
  ]
});
