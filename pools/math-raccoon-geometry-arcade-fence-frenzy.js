/*
 * Pool: Fence Frenzy (Math Raccoon · Geometry · Arcade)
 * =====================================================
 * Perimeter word problems — sum every side of a shape (CCSS 3.MD.8).
 *
 * VIZ STRATEGY:
 *   - Rectangle items → perimeterShape showing the rectangle with dimensions
 *   - Square items → perimeterShape with w=h (a square is still a rectangle)
 *   - Triangle/pentagon/hexagon items → shapeGrid showing the shape (kid
 *     counts/sums sides from the visible shape)
 *   - Detective items where viz would leak the answer → no viz (thought-bubble)
 */
MR.Pools.register({
  "id": "geo-arcade-fence-frenzy",
  "title": "Fence Frenzy",
  "askedPerRound": 6,
  "questions": [
    { "prompt": "🚧 A square pen has sides of 6 m each. How long is the fence around it?",
      "viz": { "type": "perimeterShape", "params": { "unit": " m", "w": 6, "h": 6 } },
      "answer": 24, "likely": [12, 36], "suffix": "m", "hint": "All sides are the same. Add one side four times." },
    { "prompt": "🚧 A garden is 8 m long and 5 m wide. How long is the fence around it?",
      "viz": { "type": "perimeterShape", "params": { "unit": " m", "w": 8, "h": 5 } },
      "answer": 26, "likely": [13, 40], "suffix": "m", "hint": "Add all four sides. Two long, two short." },
    { "prompt": "🚧 A triangle has 3 equal sides. Each side is 7 cm. What is the perimeter?",
      "viz": { "type": "polygonSides", "params": { "unit": " cm", "sides": [7, 7, 7] } },
      "answer": 21, "suffix": "cm", "hint": "All three sides are the same. Add 7 three times." },
    { "prompt": "🚧 A square picture is 9 cm on each side. What is the perimeter?",
      "viz": { "type": "perimeterShape", "params": { "unit": " cm", "w": 9, "h": 9 } },
      "answer": 36, "likely": [18, 81], "suffix": "cm", "hint": "All sides are the same. Add 9 four times." },
    { "prompt": "🚧 A ribbon goes around a card. The card is 12 cm by 4 cm. How long is the ribbon?",
      "viz": { "type": "perimeterShape", "params": { "unit": " cm", "w": 12, "h": 4 } },
      "answer": 32, "likely": [16, 48], "suffix": "cm", "hint": "Add all four sides. Two long, two short." },
    { "prompt": "🚧 A garden has 5 sides: 4 m, 4 m, 6 m, 6 m, and 5 m. How long is the fence around it?",
      "viz": { "type": "polygonSides", "params": { "unit": " m", "sides": [4, 4, 6, 6, 5] } },
      "answer": 25, "suffix": "m", "hint": "Add up every side once." },
    { "prompt": "🚧 A square yard is 11 m on each side. How long is the fence around it?",
      "viz": { "type": "perimeterShape", "params": { "unit": " m", "w": 11, "h": 11 } },
      "answer": 44, "likely": [22, 121], "suffix": "m", "hint": "All sides are the same. Add 11 four times." },
    { "prompt": "🚧 A triangle has sides 5 cm, 8 cm, and 9 cm. What is the perimeter?",
      "viz": { "type": "polygonSides", "params": { "unit": " cm", "sides": [5, 8, 9] } },
      "answer": 22, "suffix": "cm", "hint": "Add all three sides once." },
    { "prompt": "🚧 A rectangle is 15 cm long and 7 cm wide. What is the perimeter?",
      "viz": { "type": "perimeterShape", "params": { "unit": " cm", "w": 15, "h": 7 } },
      "answer": 44, "likely": [22, 105], "suffix": "cm", "hint": "Add all four sides. Two long, two short." },
    { "prompt": "🚧 A hexagon has 6 equal sides. Each side is 4 cm. What is the perimeter?",
      "viz": { "type": "polygonSides", "params": { "unit": " cm", "sides": [4, 4, 4, 4, 4, 4] } },
      "answer": 24, "suffix": "cm", "hint": "All six sides are the same. Add 4 six times." },
    { "prompt": "🚧 A mat is 10 cm by 3 cm. How much tape goes all the way around it?",
      "viz": { "type": "perimeterShape", "params": { "unit": " cm", "w": 10, "h": 3 } },
      "answer": 26, "likely": [13, 30], "suffix": "cm", "hint": "Add all four sides. Two long, two short." },
    { "prompt": "🚧 A square tile has a perimeter of 28 cm. How long is one side?",
      "viz": { "type": "perimeterShape", "params": { "unit": " cm", "w": 7, "h": 7, "hide": "both", "label": "Perimeter: 28 cm" } },
      "answer": 7, "likely": [14], "suffix": "cm", "hint": "All four sides are the same. Which number times 4 makes 28?" },
    { "prompt": "🚧 A rectangle is 9 cm by 4 cm. What is the perimeter?",
      "viz": { "type": "perimeterShape", "params": { "unit": " cm", "w": 9, "h": 4 } },
      "answer": 26, "likely": [13, 36], "suffix": "cm", "hint": "Add all four sides. Two long, two short." },
    { "prompt": "🚧 A triangle has sides 6 cm, 7 cm, and 8 cm. What is the perimeter?",
      "viz": { "type": "polygonSides", "params": { "unit": " cm", "sides": [6, 7, 8] } },
      "answer": 21, "suffix": "cm", "hint": "Add all three sides once." },
    { "prompt": "🚧 A square is 13 cm on each side. What is the perimeter?",
      "viz": { "type": "perimeterShape", "params": { "unit": " cm", "w": 13, "h": 13 } },
      "answer": 52, "likely": [26, 169], "suffix": "cm", "hint": "All sides are the same. Add 13 four times." },
    { "prompt": "🚧 A rectangle is 11 cm long and 6 cm wide. What is the perimeter?",
      "viz": { "type": "perimeterShape", "params": { "unit": " cm", "w": 11, "h": 6 } },
      "answer": 34, "likely": [17, 66], "suffix": "cm", "hint": "Add all four sides. Two long, two short." },
    { "prompt": "🚧 A shape has 5 sides: 3 cm, 4 cm, 5 cm, 6 cm, and 7 cm. What is the perimeter?",
      "viz": { "type": "polygonSides", "params": { "unit": " cm", "sides": [3, 4, 5, 6, 7] } },
      "answer": 25, "suffix": "cm", "hint": "Add up every side once." },
    { "prompt": "🚧 The fence around a square garden is 40 m long. How long is one side?",
      "viz": { "type": "perimeterShape", "params": { "unit": " m", "w": 10, "h": 10, "hide": "both", "label": "Perimeter: 40 m" } },
      "answer": 10, "likely": [20], "suffix": "m", "hint": "All four sides are the same. Which number times 4 makes 40?" },

    // ---- Reverse: the perimeter is given, the side to find is "?" ----
    { "prompt": "🔍 A rectangle has a perimeter of 30 cm. One side is 9 cm. How long is the other side?",
      "viz": { "type": "perimeterShape", "params": { "unit": " cm", "w": 9, "h": 6, "hide": "h", "label": "Perimeter: 30 cm" } },
      "answer": 6, "suffix": "cm",
      "hint": "Two long sides add to 18. The two short sides share what's left." },
    { "prompt": "🔍 A square has a perimeter of 24 m. How long is one side?",
      "viz": { "type": "perimeterShape", "params": { "unit": " m", "w": 6, "h": 6, "hide": "both", "label": "Perimeter: 24 m" } },
      "answer": 6, "likely": [12], "suffix": "m", "hint": "All four sides are the same. Which number times 4 makes 24?" },
    { "prompt": "🔍 Detective: a pentagon has 5 equal sides. Its perimeter is 35 cm. How long is each side?",
      "viz": { "type": "polygonSides", "params": { "unit": " cm", "sides": ["?", "?", "?", "?", "?"], "label": "Perimeter: 35 cm" } },
      "answer": 7, "suffix": "cm",
      "hint": "All five sides are equal. Which number times 5 makes 35?" },
    { "prompt": "🔍 Detective: a hexagon has 6 equal sides. Its perimeter is 24 m. How long is each side?",
      "viz": { "type": "polygonSides", "params": { "unit": " m", "sides": ["?", "?", "?", "?", "?", "?"], "label": "Perimeter: 24 m" } },
      "answer": 4, "suffix": "m",
      "hint": "All six sides are equal. Which number times 6 makes 24?" }
  ]
});
