/*!
 * Teaching op — Naming shapes (geometry).
 */
(function () {
  MR.Content.registerOp({
    id: "geo-op-shapes",
    moduleId: "geometry",
    label: "Naming Shapes",
    emoji: "shapes",
    tagline: "Sides, corners, families.",
    accent: "#6ee7b7",
    strategies: [
      {
        id: "count-sides",
        title: "Count the Sides",
        subtitle: "Every polygon has a number.",
        emoji: "🔢",
        idea: {
          hook: "A polygon is a closed shape with straight sides. Closed means there are no gaps. Count the sides to find its name.",
          viz: { type: "shapeGrid", params: { shapes: [
            { kind: "triangle", name: "3 sides" },
            { kind: "square", name: "4 sides" },
            { kind: "pentagon", name: "5 sides" },
            { kind: "hexagon", name: "6 sides" },
          ] } },
          caption: "Tri means 3. Quad means 4. Penta means 5. Hexa means 6."
        },
        watchMe: [
          { text: "Let's look at a triangle. How many sides?",
            viz: { type: "shapeGrid", params: { shapes: [{ kind: "triangle", name: "How many sides?" }] } } },
          { text: "Three sides. The name tri-angle means three angles.",
            viz: { type: "shapeGrid", params: { shapes: [{ kind: "triangle", name: "3 sides" }] } },
            equation: "Triangle: 3 sides" },
          { text: "A pentagon has 5 sides.",
            viz: { type: "shapeGrid", params: { shapes: [{ kind: "pentagon", name: "5 sides" }] } } },
          { text: "This shape has 6 sides. Hexa means 6. So it is a hexagon.",
            viz: { type: "shapeGrid", params: { shapes: [{ kind: "hexagon", name: "6 sides → hexagon" }] } } },
          { text: "The start of the name tells you the number of sides.",
            viz: { type: "shapeGrid", params: { shapes: [
              { kind: "triangle", name: "Tri-" },
              { kind: "square", name: "Quad-" },
              { kind: "pentagon", name: "Penta-" },
              { kind: "hexagon", name: "Hexa-" },
            ] } } },
        ],
        practice: [
          {
            prompt: "Which shape has 6 sides?",
            viz: { type: "shapeGrid", params: { shapes: [
              { kind: "triangle", name: "?" }, { kind: "pentagon", name: "?" }, { kind: "hexagon", name: "?" }
            ] } },
            options: ["triangle", "pentagon", "hexagon"],
            answer: "hexagon",
            hint: "Count the sides of each shape. Which one has 6?", why: "A triangle has 3 sides, a pentagon has 5, and a hexagon has 6.",
          },
          {
            prompt: "A shape with 4 straight sides is a…",
            viz: { type: "shapeGrid", params: { shapes: [{ kind: "square", name: "4 sides" }] } },
            options: ["triangle", "quadrilateral", "pentagon"],
            answer: "quadrilateral",
            hint: "Quad means 4."
          },
          {
            prompt: "This shape has 5 sides. What is its name?",
            viz: { type: "shapeGrid", params: { shapes: [{ kind: "pentagon", name: "?" }] } },
            options: ["pentagon", "hexagon", "square"],
            answer: "pentagon",
            hint: "Penta means 5.",
          },
        ],
      },
      {
        id: "special-quads",
        title: "Special Quadrilaterals",
        subtitle: "Four sides come in families.",
        emoji: "quads",
        idea: {
          hook: "All four-sided shapes are quadrilaterals, but some have special names: square, rectangle, rhombus, trapezoid.",
          viz: { type: "shapeGrid", params: { shapes: [
            { kind: "square", name: "Square" },
            { kind: "rectangle", name: "Rectangle" },
            { kind: "rhombus", name: "Rhombus" },
            { kind: "trapezoid", name: "Trapezoid" },
          ] } },
        },
        watchMe: [
          { text: "A square has 4 equal sides and 4 right angles.",
            viz: { type: "shapeGrid", params: { shapes: [{ kind: "square", name: "Square" }] } } },
          { text: "A rectangle has 4 right angles too. This one has 2 long sides and 2 short sides.",
            viz: { type: "shapeGrid", params: { shapes: [{ kind: "rectangle", name: "Rectangle" }] } } },
          { text: "A rhombus has 4 equal sides but not always right angles.",
            viz: { type: "shapeGrid", params: { shapes: [{ kind: "rhombus", name: "Rhombus" }] } } },
        ],
        practice: [
          {
            prompt: "Which shape has 4 equal sides AND 4 right angles?",
            viz: { type: "shapeGrid", params: { shapes: [{ kind: "rectangle", name: "rectangle" }, { kind: "square", name: "square" }, { kind: "trapezoid", name: "trapezoid" }] } },
            options: ["rectangle", "square", "trapezoid"],
            answer: "square",
            hint: "First find the shapes with 4 right angles. Which of them has 4 sides of the same length?", why: "A square has 4 right angles, and all 4 sides are equal.",
          },
          {
            prompt: "This shape has 4 equal sides, but no right angles. What is it?",
            viz: { type: "shapeGrid", params: { shapes: [{ kind: "rhombus", name: "?" }] } },
            options: ["rhombus", "trapezoid", "rectangle"],
            answer: "rhombus",
            hint: "A rectangle has right angles. A trapezoid does not have 4 equal sides.",
          },
        ],
      },
    ],
  });
})();
