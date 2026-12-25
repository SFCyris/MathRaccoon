/*
 * Pool: Fraction Match (Arithmetic · Arcade)
 * ==========================================
 * Drag each fraction into a bucket labeled by its simplified value
 * (1/2, 1/3, 1/4 …). Also includes compare-fraction sort tasks.
 * Uses `categorize` kind of dragDrop engine.
 *
 * CCSS 3.NF.3.
 */
MR.Pools.register({
  "id": "ari-arcade-fraction-match",
  "title": "Fraction Match",
  "askedPerRound": 5,
  "questions": [
    { "kind": "categorize",
      "prompt": "Put each fraction with the one it equals.",
      "buckets": [
        { "id": "half",    "label": "= 1/2" },
        { "id": "third",   "label": "= 1/3" },
        { "id": "quarter", "label": "= 1/4" }
      ],
      "tokens": [
        { "text": "2/4", "bucket": "half" },
        { "text": "3/6", "bucket": "half" },
        { "text": "4/8", "bucket": "half" },
        { "text": "2/6", "bucket": "third" },
        { "text": "2/8", "bucket": "quarter" }
      ],
      "hint": "Equal fractions fill the same length of the bar." },

    { "kind": "categorize",
      "prompt": "Put each fraction with the one it equals.",
      "buckets": [
        { "id": "half",   "label": "= 1/2" },
        { "id": "whole",  "label": "= 1 (whole)" },
        { "id": "fourth", "label": "= 1/4" }
      ],
      "tokens": [
        { "text": "4/8", "bucket": "half" },
        { "text": "3/6", "bucket": "half" },
        { "text": "3/3", "bucket": "whole" },
        { "text": "6/6", "bucket": "whole" },
        { "text": "2/8", "bucket": "fourth" }
      ],
      "hint": "Equal fractions fill the same length of the bar." },

    { "kind": "categorize",
      "prompt": "Bigger, smaller, or the same size as 1/2?",
      "buckets": [
        { "id": "less",  "label": "Smaller than 1/2" },
        { "id": "equal", "label": "Same size as 1/2" },
        { "id": "more",  "label": "Bigger than 1/2" }
      ],
      "tokens": [
        { "text": "2/5", "bucket": "less" },
        { "text": "1/4", "bucket": "less" },
        { "text": "3/6", "bucket": "equal" },
        { "text": "4/8", "bucket": "equal" },
        { "text": "5/8", "bucket": "more" },
        { "text": "3/4", "bucket": "more" }
      ],
      "hint": "Find the middle of each bar. Does the pink stop before it, on it, or after it?" },

    { "kind": "categorize",
      "prompt": "Put each fraction with the one it equals.",
      "buckets": [
        { "id": "third",   "label": "= 1/3" },
        { "id": "twothird","label": "= 2/3" },
        { "id": "whole",   "label": "= 1" }
      ],
      "tokens": [
        { "text": "2/6",  "bucket": "third" },
        { "text": "4/6",  "bucket": "twothird" },
        { "text": "4/4",  "bucket": "whole" },
        { "text": "3/3",  "bucket": "whole" },
        { "text": "6/6",  "bucket": "whole" }
      ],
      "hint": "Equal fractions fill the same length of the bar." },

    { "kind": "categorize",
      "prompt": "Compare each to 3/4. Bigger, smaller, or the same size?",
      "buckets": [
        { "id": "less",  "label": "Smaller than 3/4" },
        { "id": "equal", "label": "Same size as 3/4" },
        { "id": "more",  "label": "Bigger than 3/4" }
      ],
      "tokens": [
        { "text": "1/2", "bucket": "less" },
        { "text": "5/8", "bucket": "less" },
        { "text": "2/4", "bucket": "less" },
        { "text": "6/8", "bucket": "equal" },
        { "text": "7/8", "bucket": "more" },
        { "text": "4/4", "bucket": "more" }
      ],
      "hint": "Compare each bar with the 3/4 bar." },

    { "kind": "categorize",
      "prompt": "Put each fraction with the one it equals.",
      "buckets": [
        { "id": "q1", "label": "= 1/4" },
        { "id": "q2", "label": "= 1/2" },
        { "id": "q3", "label": "= 3/4" }
      ],
      "tokens": [
        { "text": "2/8", "bucket": "q1" },
        { "text": "4/8", "bucket": "q2" },
        { "text": "2/4", "bucket": "q2" },
        { "text": "3/6", "bucket": "q2" },
        { "text": "6/8", "bucket": "q3" }
      ],
      "hint": "Equal fractions fill the same length of the bar." },

    { "kind": "categorize",
      "prompt": "Every top number is 1. Is the piece bigger or smaller than 1/4?",
      "buckets": [
        { "id": "big",   "label": "Bigger than 1/4" },
        { "id": "small", "label": "Smaller than 1/4" }
      ],
      "tokens": [
        { "text": "1/2", "bucket": "big" },
        { "text": "1/3", "bucket": "big" },
        { "text": "1/6", "bucket": "small" },
        { "text": "1/8", "bucket": "small" }
      ],
      "hint": "The more pieces you cut, the smaller each piece is." },

    { "kind": "categorize",
      "prompt": "Is each fraction bigger or smaller than 3/6?",
      "buckets": [
        { "id": "small", "label": "Smaller than 3/6" },
        { "id": "big",   "label": "Bigger than 3/6" }
      ],
      "tokens": [
        { "text": "1/6", "bucket": "small" },
        { "text": "2/6", "bucket": "small" },
        { "text": "4/6", "bucket": "big" },
        { "text": "5/6", "bucket": "big" }
      ],
      "hint": "All the pieces are the same size here. Count the pink pieces." },

    { "kind": "categorize",
      "prompt": "Is each fraction smaller than 1 whole, or the same size as 1 whole?",
      "buckets": [
        { "id": "less", "label": "Smaller than 1 whole" },
        { "id": "one",  "label": "Same size as 1 whole" }
      ],
      "tokens": [
        { "text": "3/4", "bucket": "less" },
        { "text": "5/6", "bucket": "less" },
        { "text": "7/8", "bucket": "less" },
        { "text": "4/4", "bucket": "one" },
        { "text": "8/8", "bucket": "one" },
        { "text": "2/2", "bucket": "one" }
      ],
      "hint": "Look for bars that are full to the end." },

    { "kind": "categorize",
      "prompt": "Every top number is 2. Is it bigger or smaller than 2/4?",
      "buckets": [
        { "id": "big",   "label": "Bigger than 2/4" },
        { "id": "small", "label": "Smaller than 2/4" }
      ],
      "tokens": [
        { "text": "2/2", "bucket": "big" },
        { "text": "2/3", "bucket": "big" },
        { "text": "2/6", "bucket": "small" },
        { "text": "2/8", "bucket": "small" }
      ],
      "hint": "The more pieces you cut, the smaller each piece is." },

    { "kind": "categorize",
      "prompt": "Is each fraction bigger or smaller than 1/2?",
      "buckets": [
        { "id": "small", "label": "Smaller than 1/2" },
        { "id": "big",   "label": "Bigger than 1/2" }
      ],
      "tokens": [
        { "text": "1/3", "bucket": "small" },
        { "text": "3/8", "bucket": "small" },
        { "text": "2/6", "bucket": "small" },
        { "text": "2/3", "bucket": "big" },
        { "text": "5/8", "bucket": "big" },
        { "text": "5/6", "bucket": "big" }
      ],
      "hint": "Find the middle of each bar. Does the pink stop before it or after it?" },

    { "kind": "categorize",
      "prompt": "Put each fraction with the one it equals.",
      "buckets": [
        { "id": "half",     "label": "= 1/2" },
        { "id": "twothird", "label": "= 2/3" }
      ],
      "tokens": [
        { "text": "2/4", "bucket": "half" },
        { "text": "3/6", "bucket": "half" },
        { "text": "4/8", "bucket": "half" },
        { "text": "4/6", "bucket": "twothird" }
      ],
      "hint": "Equal fractions fill the same length of the bar." },

    { "kind": "categorize",
      "prompt": "Compare each to 2/3. Bigger, smaller, or the same size?",
      "buckets": [
        { "id": "less",  "label": "Smaller than 2/3" },
        { "id": "equal", "label": "Same size as 2/3" },
        { "id": "more",  "label": "Bigger than 2/3" }
      ],
      "tokens": [
        { "text": "1/3", "bucket": "less" },
        { "text": "1/2", "bucket": "less" },
        { "text": "4/6", "bucket": "equal" },
        { "text": "5/6", "bucket": "more" },
        { "text": "3/3", "bucket": "more" }
      ],
      "hint": "Compare each bar with the 2/3 bar." },
  ],
});
