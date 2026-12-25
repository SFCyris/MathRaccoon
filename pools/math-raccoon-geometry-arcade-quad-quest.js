/*
 * Pool: Quad Quest (Geometry · Arcade)
 * =====================================
 * Categorize shapes by quadrilateral family. No typing — drag & drop.
 *
 * FORMAT — each question is a JSON object using the categorize kind:
 *   {
 *     "kind":    "categorize",
 *     "prompt":  "Sort by number of sides.",
 *     "buckets": [ { "id": "tri", "label": "Triangle · 3" }, ... ],
 *     "tokens":  [ { "text": "Shape A", "shape": "triangle", "bucket": "tri" }, ... ],
 *     "hint":    "Count sides."
 *   }
 *
 * CCSS 3.G.A.1. Teachers & parents: 12+ recommended.
 */
MR.Pools.register({
  "id": "geo-arcade-quad-quest",
  "title": "Quad Quest",
  "askedPerRound": 5,
  "questions": [
    { "kind": "categorize",
      "prompt": "Count the sides. Put each shape in its box.",
      "buckets": [
        { "id": "tri",  "label": "Triangle (3 sides)" },
        { "id": "quad", "label": "Quadrilateral (4 sides)" },
        { "id": "pent", "label": "Pentagon (5 sides)" }
      ],
      "tokens": [
        { "text": "Shape A", "shape": "triangle", "bucket": "tri" },
        { "text": "Shape B", "shape": "square", "bucket": "quad" },
        { "text": "Shape C", "shape": "rectangle", "bucket": "quad" },
        { "text": "Shape D", "shape": "pentagon", "bucket": "pent" },
        { "text": "Shape E", "shape": "rhombus", "bucket": "quad" },
        { "text": "Shape F", "shape": "right-triangle", "bucket": "tri" }
      ],
      "hint": "Count the straight sides of each shape." },

    { "kind": "categorize",
      "prompt": "Does the shape have 4 right angles?",
      "buckets": [
        { "id": "rt",  "label": "📐 4 right angles"      },
        { "id": "not", "label": "↗️ No right angles"      }
      ],
      "tokens": [
        { "text": "Square", "shape": "square",        "bucket": "rt"  },
        { "text": "Rectangle", "shape": "rectangle",     "bucket": "rt"  },
        { "text": "Rhombus", "shape": "rhombus", "bucket": "not" },
        { "text": "Parallelogram", "shape": "parallelogram", "bucket": "not" },
        { "text": "Trapezoid", "shape": "trapezoid",     "bucket": "not" },
        { "text": "Door", "shape": "rectangle", "bucket": "rt"  }
      ],
      "hint": "Right angles look like the corner of a page." },

    { "kind": "categorize",
      "prompt": "Does the shape have 2 long sides and 2 short sides?",
      "buckets": [
        { "id": "yes", "label": "✅ 2 long, 2 short" },
        { "id": "no",  "label": "❌ No" }
      ],
      "tokens": [
        { "text": "Square", "shape": "square",        "bucket": "no"  },
        { "text": "Rectangle", "shape": "rectangle",     "bucket": "yes" },
        { "text": "Rhombus", "shape": "rhombus",       "bucket": "no"  },
        { "text": "Triangle", "shape": "triangle",      "bucket": "no"  },
        { "text": "Parallelogram", "shape": "parallelogram", "bucket": "yes" },
        { "text": "Kite", "shape": "kite",          "bucket": "yes" }
      ],
      "hint": "Compare the sides of one shape. Can you find two that are longer than the other two?" },

    { "kind": "categorize",
      "prompt": "Is it a quadrilateral?",
      "buckets": [
        { "id": "yes", "label": "✅ Quadrilateral (4 sides)"     },
        { "id": "no",  "label": "❌ Not a quadrilateral"         }
      ],
      "tokens": [
        { "text": "Square", "shape": "square",   "bucket": "yes" },
        { "text": "Triangle", "shape": "triangle", "bucket": "no"  },
        { "text": "Hexagon", "shape": "hexagon",  "bucket": "no"  },
        { "text": "Rhombus", "shape": "rhombus",  "bucket": "yes" },
        { "text": "Circle", "shape": "circle",   "bucket": "no"  },
        { "text": "Kite", "shape": "kite",     "bucket": "yes" }
      ],
      "hint": "Quadrilaterals have exactly 4 straight sides." },

    { "kind": "categorize",
      "prompt": "Which names fit EVERY square?",
      "sceneShape": "square",
      "fact": "Rectangle: 4 right angles. Rhombus: 4 equal sides. Parallelogram: 2 pairs of parallel sides.",
      "buckets": [
        { "id": "yes", "label": "Yes, every square" },
        { "id": "no",  "label": "No, not every square" }
      ],
      "tokens": [
        { "text": "rectangle",    "bucket": "yes" },
        { "text": "rhombus",      "bucket": "yes" },
        { "text": "parallelogram","bucket": "yes" },
        { "text": "triangle",     "bucket": "no"  },
        { "text": "pentagon",     "bucket": "no"  },
        { "text": "quadrilateral","bucket": "yes" }
      ],
      "hint": "A square has 4 equal sides and 4 right angles. Does it have what the name needs?" },

    { "kind": "categorize",
      "prompt": "Which names fit EVERY rectangle?",
      "sceneShape": "rectangle",
      "fact": "Rectangle: 4 right angles. Rhombus: 4 equal sides. Parallelogram: 2 pairs of parallel sides.",
      "buckets": [
        { "id": "yes", "label": "Yes, every rectangle" },
        { "id": "no",  "label": "No, not every rectangle" }
      ],
      "tokens": [
        { "text": "parallelogram",  "bucket": "yes" },
        { "text": "quadrilateral",  "bucket": "yes" },
        { "text": "square",         "bucket": "no"  },
        { "text": "rhombus",        "bucket": "no"  },
        { "text": "triangle",       "bucket": "no"  },
        { "text": "shape with 4 sides",    "bucket": "yes" }
      ],
      "hint": "A rectangle can be long and thin. Then its 4 sides are not all equal." },

    { "kind": "categorize",
      "prompt": "Which name fits best? Put each card in its box.",
      "buckets": [
        { "id": "sq",  "label": "Square"    },
        { "id": "rec", "label": "Rectangle"  },
        { "id": "rh",  "label": "Rhombus"    }
      ],
      "tokens": [
        { "text": "4 equal sides + 4 right angles",   "bucket": "sq"  },
        { "text": "2 long + 2 short + 4 right angles", "bucket": "rec" },
        { "text": "4 equal sides, NO right angles",   "bucket": "rh"  },
        { "text": "Shape A", "shape": "rhombus", "bucket": "rh"  },
        { "text": "Shape B", "shape": "rectangle", "bucket": "rec" },
        { "text": "Shape C", "shape": "square", "bucket": "sq"  }
      ],
      "hint": "First check: are all 4 sides equal? Then check: are there right angles?" },

    { "kind": "categorize",
      "prompt": "Sort shapes by their NUMBER OF SIDES.",
      "buckets": [
        { "id": "3", "label": "3 sides" },
        { "id": "4", "label": "4 sides" },
        { "id": "5", "label": "5 sides" },
        { "id": "6", "label": "6 sides" }
      ],
      "tokens": [
        { "text": "Triangle", "shape": "triangle",      "bucket": "3" },
        { "text": "Quadrilateral", "shape": "quadrilateral", "bucket": "4" },
        { "text": "Pentagon", "shape": "pentagon",      "bucket": "5" },
        { "text": "Hexagon", "shape": "hexagon",       "bucket": "6" },
        { "text": "Rhombus", "shape": "rhombus",       "bucket": "4" },
        { "text": "Honeycomb cell", "shape": "hexagon","bucket": "6" }
      ],
      "hint": "Tri: 3 sides, quad: 4, penta: 5, hexa: 6." },

    { "kind": "categorize",
      "prompt": "Open or closed shapes?",
      "buckets": [
        { "id": "open",   "label": "📂 Open (has a gap)" },
        { "id": "closed", "label": "📦 Closed (no gap)"   }
      ],
      "tokens": [
        { "text": "Letter C", "shape": "c",   "bucket": "open"   },
        { "text": "Square", "shape": "square",     "bucket": "closed" },
        { "text": "Letter U", "shape": "u",   "bucket": "open"   },
        { "text": "Triangle", "shape": "triangle",   "bucket": "closed" },
        { "text": "Rainbow arc", "shape": "arc","bucket": "open"   },
        { "text": "Pentagon", "shape": "pentagon",   "bucket": "closed" }
      ],
      "hint": "In a closed shape every side meets the next one. There are no gaps." },

    { "kind": "categorize",
      "prompt": "Are all the sides the same length?",
      "buckets": [
        { "id": "reg", "label": "All sides equal" },
        { "id": "irr", "label": "Some sides differ"  }
      ],
      "tokens": [
        { "text": "Square", "shape": "square",      "bucket": "reg" },
        { "text": "Rectangle", "shape": "rectangle",   "bucket": "irr" },
        { "text": "Rhombus", "shape": "rhombus",     "bucket": "reg" },
        { "text": "Trapezoid", "shape": "trapezoid",   "bucket": "irr" },
        { "text": "Kite", "shape": "kite",        "bucket": "irr" },
        { "text": "This triangle", "shape": "triangle", "bucket": "reg" }
      ],
      "hint": "Look along each side. Is one longer than another?" },

    { "kind": "categorize",
      "prompt": "Sort these shapes by how many angles (corners).",
      "buckets": [
        { "id": "3", "label": "3 angles" },
        { "id": "4", "label": "4 angles" },
        { "id": "5", "label": "5 angles" }
      ],
      "tokens": [
        { "text": "Triangle", "shape": "triangle",  "bucket": "3" },
        { "text": "Rhombus", "shape": "rhombus",   "bucket": "4" },
        { "text": "Pentagon", "shape": "pentagon",  "bucket": "5" },
        { "text": "Square", "shape": "square",    "bucket": "4" },
        { "text": "Kite", "shape": "kite",      "bucket": "4" },
        { "text": "Yield sign", "shape": "triangle-down","bucket": "3" }
      ],
      "hint": "Number of angles equals number of sides." },

    { "kind": "categorize",
      "prompt": "Does the shape have at least one RIGHT ANGLE?",
      "buckets": [
        { "id": "yes", "label": "📐 Has a right angle" },
        { "id": "no",  "label": "↗️ No right angles"   }
      ],
      "tokens": [
        { "text": "Square", "shape": "square",    "bucket": "yes" },
        { "text": "Rectangle", "shape": "rectangle", "bucket": "yes" },
        { "text": "Rhombus", "shape": "rhombus",   "bucket": "no"  },
        { "text": "Parallelogram", "shape": "parallelogram", "bucket": "no" },
        { "text": "Right triangle", "shape": "right-triangle","bucket": "yes" },
        { "text": "Pentagon", "shape": "pentagon",  "bucket": "no"  }
      ],
      "hint": "Right angles make a perfect L-corner." }
  ]
});
