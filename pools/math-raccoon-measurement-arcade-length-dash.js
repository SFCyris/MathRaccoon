/*
 * Pool: Ruler Race (Measurement · Arcade)
 * =======================================
 * Drag the round end handle on a ruler to measure each colored ribbon.
 * Uses dragDrop engine, kind: "ruler".
 *
 * CCSS 3.MD.4 / 3.MD.5 (and the general "read a scale" skill).
 *
 * FORMAT:
 *   {
 *     "kind": "ruler",
 *     "prompt": "...",
 *     "scale":   { "min":0, "max":20, "step":1, "unit":"cm" },
 *     "segment": { "start":3, "end":11 },
 *     "answer":  8,
 *     "hint":    "..."
 *   }
 *
 * The child drags the end marker to segment.end, then taps how long it is
 * ("answer"). "thing" names what lies on the ruler; without it: "ribbon".
 */
MR.Pools.register({
  "id": "mea-arcade-length-dash",
  "title": "Ruler Race",
  "askedPerRound": 6,
  "questions": [
    { "kind": "ruler",
      "prompt": "How long is the red ribbon?",
      "color": "red",
      "scale":   { "min": 0, "max": 10, "step": 1, "unit": "cm" },
      "segment": { "start": 0, "end": 4 },
      "answer":  4,
      "hint":    "It starts at 0. So the number at its end tells you how long it is." },

    { "kind": "ruler",
      "prompt": "How long is the blue ribbon?",
      "scale":   { "min": 0, "max": 10, "step": 1, "unit": "cm" },
      "segment": { "start": 0, "end": 7 },
      "answer":  7,
      "hint":    "It starts at 0. So the number at its end tells you how long it is." },

    { "kind": "ruler",
      "prompt": "This ribbon starts at 2, not at 0. How long is it?",
      "scale":   { "min": 0, "max": 12, "step": 1, "unit": "cm" },
      "segment": { "start": 2, "end": 8 },
      "answer":  6,
      "hint":    "Count the spaces from 2 to its end. Do not count the marks." },

    { "kind": "ruler",
      "prompt": "How long is this long ribbon?",
      "scale":   { "min": 0, "max": 20, "step": 1, "unit": "cm" },
      "segment": { "start": 0, "end": 13 },
      "answer":  13,
      "hint":    "It starts at 0. So the number at its end tells you how long it is." },

    { "kind": "ruler",
      "prompt": "This straw starts at 3, not at 0. How long is it?",
      "thing": "straw",
      "scale":   { "min": 0, "max": 20, "step": 1, "unit": "cm" },
      "segment": { "start": 3, "end": 11 },
      "answer":  8,
      "hint":    "Count the spaces from 3 to its end. Do not count the marks." },

    { "kind": "ruler",
      "prompt": "This ribbon starts at 5, not at 0. How long is it?",
      "scale":   { "min": 0, "max": 20, "step": 1, "unit": "cm" },
      "segment": { "start": 5, "end": 17 },
      "answer":  12,
      "hint":    "Count the spaces from 5 to its end. Do not count the marks." },

    { "kind": "ruler",
      "prompt": "How many centimeters long is the ribbon?",
      "scale":   { "min": 0, "max": 15, "step": 1, "unit": "cm" },
      "segment": { "start": 0, "end": 9 },
      "answer":  9,
      "hint":    "It starts at 0. So the number at its end tells you how long it is." },

    { "kind": "ruler",
      "prompt": "This straw starts at 4, not at 0. How long is it?",
      "thing": "straw",
      "scale":   { "min": 0, "max": 20, "step": 1, "unit": "cm" },
      "segment": { "start": 4, "end": 19 },
      "answer":  15,
      "hint":    "Count the spaces from 4 to its end. Do not count the marks." },

    { "kind": "ruler",
      "prompt": "This string starts at 1, not at 0. How long is it?",
      "thing": "string",
      "scale":   { "min": 0, "max": 10, "step": 1, "unit": "cm" },
      "segment": { "start": 1, "end": 4 },
      "answer":  3,
      "hint":    "Count the spaces from 1 to its end. Do not count the marks." },

    { "kind": "ruler",
      "prompt": "This tape starts at 2, not at 0. How long is it?",
      "thing": "tape",
      "scale":   { "min": 0, "max": 20, "step": 1, "unit": "cm" },
      "segment": { "start": 2, "end": 16 },
      "answer":  14,
      "hint":    "Count the spaces from 2 to its end. Do not count the marks." },

    { "kind": "ruler",
      "prompt": "How many inches long is the ribbon?",
      "scale":   { "min": 0, "max": 12, "step": 1, "unit": "in" },
      "segment": { "start": 0, "end": 5 },
      "answer":  5,
      "hint":    "It starts at 0. So the number at its end tells you how long it is." },

    { "kind": "ruler",
      "prompt": "This stick starts at 1, not at 0. How many inches long is it?",
      "thing": "stick",
      "scale":   { "min": 0, "max": 12, "step": 1, "unit": "in" },
      "segment": { "start": 1, "end": 7 },
      "answer":  6,
      "hint":    "Count the spaces from 1 to its end. Do not count the marks." },
  ],
});
