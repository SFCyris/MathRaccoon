/*
 * Pool: Unit Match (Measurement · Arcade)
 * ========================================
 * Drag items / amounts into the correct unit family bucket, or match
 * equivalences. No typing. Uses the dragDrop engine (categorize kind).
 *
 * FORMAT — each question is a JSON object:
 *   {
 *     "kind":    "categorize",
 *     "prompt":  "Which unit fits each thing?",
 *     "buckets": [ { "id": "g", "label": "Grams (g)" }, ... ],
 *     "tokens":  [ { "icon": "📎", "text": "paper clip", "bucket": "g" }, ... ],
 *     "hint":    "Heavy things → kg, light things → g."
 *   }
 *
 * CCSS 3.MD.A.1–2 + 4.MD.A.1. Teachers & parents: 12+ recommended.
 */
MR.Pools.register({
  "id": "mea-arcade-unit-match",
  "title": "Unit Match",
  "askedPerRound": 5,
  "questions": [
    { "kind": "categorize",
      "prompt": "Pick the right WEIGHT unit for each thing.",
      "buckets": [
        { "id": "g",  "label": "⚖️ Grams (light)"     },
        { "id": "kg", "label": "🏋️ Kilograms (heavy)" }
      ],
      "tokens": [
        { "icon": "📎", "text": "paper clip",    "bucket": "g"  },
        { "icon": "🍉", "text": "watermelon",    "bucket": "kg" },
        { "icon": "🪶", "text": "feather",       "bucket": "g"  },
        { "icon": "🍎", "text": "bag of apples", "bucket": "kg" },
        { "icon": "🌾", "text": "grain of rice", "bucket": "g"  },
        { "icon": "🎒", "text": "full backpack",      "bucket": "kg" }
      ],
      "hint": "Light → g. Heavy → kg." },

    { "kind": "categorize",
      "prompt": "Pick the right LENGTH unit.",
      "buckets": [
        { "id": "cm", "label": "📏 Centimeters"  },
        { "id": "m",  "label": "🚶 Meters"        },
        { "id": "km", "label": "🏞️ Kilometers"   }
      ],
      "tokens": [
        { "icon": "✏️", "text": "pencil",        "bucket": "cm" },
        { "icon": "⚽", "text": "soccer field",  "bucket": "m"  },
        { "icon": "🏃", "text": "a marathon run",    "bucket": "km" },
        { "icon": "🐞", "text": "ladybug",       "bucket": "cm" },
        { "icon": "🏫", "text": "classroom",     "bucket": "m"  },
        { "icon": "🚌", "text": "trip to the next town","bucket": "km" }
      ],
      "hint": "Small things in cm, rooms in m, long distances in km." },

    { "kind": "categorize",
      "prompt": "Pick the right LIQUID unit.",
      "buckets": [
        { "id": "mL", "label": "💧 Milliliters" },
        { "id": "L",  "label": "🪣 Liters"       }
      ],
      "tokens": [
        { "icon": "💧", "text": "one raindrop",    "bucket": "mL" },
        { "icon": "🛁", "text": "bathtub of water","bucket": "L"  },
        { "icon": "🥄", "text": "spoon of syrup",  "bucket": "mL" },
        { "icon": "🪣", "text": "big bucket of water","bucket": "L"  },
        { "icon": "👁️", "text": "eye drop",        "bucket": "mL" },
        { "icon": "🏊", "text": "swimming pool",   "bucket": "L"  }
      ],
      "hint": "A few drops or a spoonful: mL. A bucket or more: L." },

    { "kind": "categorize",
      "prompt": "Put each amount in the box with the same amount.",
      "fact": "1 kg = 1000 g. 1 m = 100 cm. 1 L = 1000 mL.",
      "buckets": [
        { "id": "1kg",  "label": "= 1 kg"   },
        { "id": "1m",   "label": "= 1 m"    },
        { "id": "1L",   "label": "= 1 L"    }
      ],
      "tokens": [
        { "text": "1000 g",    "bucket": "1kg" },
        { "text": "100 cm",    "bucket": "1m"  },
        { "text": "1000 mL",   "bucket": "1L"  },
        { "text": "500 g + 500 g", "bucket": "1kg" },
        { "text": "50 cm + 50 cm", "bucket": "1m" },
        { "text": "500 mL + 500 mL", "bucket": "1L" }
      ],
      "hint": "Is there a plus sign? Then add the two numbers first." },

    { "kind": "categorize",
      "prompt": "Put each time in the box with the same time.",
      "fact": "1 hour = 60 minutes. 1 day = 24 hours. 1 week = 7 days.",
      "buckets": [
        { "id": "1hr",  "label": "= 1 hour"   },
        { "id": "1day", "label": "= 1 day"    },
        { "id": "1wk",  "label": "= 1 week"   }
      ],
      "tokens": [
        { "text": "60 minutes",  "bucket": "1hr"  },
        { "text": "24 hours",    "bucket": "1day" },
        { "text": "7 days",      "bucket": "1wk"  },
        { "text": "30 min + 30 min","bucket": "1hr"  },
        { "text": "12 hours + 12 hours","bucket": "1day" },
        { "text": "4 days + 3 days",   "bucket": "1wk"  }
      ],
      "hint": "Is there a plus sign? Then add the two numbers first." },

    { "kind": "categorize",
      "prompt": "Look at kilometer and meter. Which one is bigger? Do the same with the other pairs.",
      "fact": "1 kilometer = 1000 meters. 1 kilogram = 1000 grams. 1 liter = 1000 milliliters.",
      "buckets": [
        { "id": "big",   "label": "🔼 Bigger unit"   },
        { "id": "small", "label": "🔽 Smaller unit"  }
      ],
      "tokens": [
        { "text": "kilometer",  "bucket": "big"   },
        { "text": "meter",      "bucket": "small" },
        { "text": "kilogram",   "bucket": "big"   },
        { "text": "gram",       "bucket": "small" },
        { "text": "liter",      "bucket": "big"   },
        { "text": "milliliter", "bucket": "small" }
      ],
      "hint": "One of the bigger things is made of 1000 of the smaller things." },

    { "kind": "categorize",
      "prompt": "How many grams is each one? Put it in the right box.",
      "fact": "1 kg = 1000 g.",
      "buckets": [
        { "id": "1000", "label": "= 1000 g"  },
        { "id": "2000", "label": "= 2000 g"  },
        { "id": "5000", "label": "= 5000 g"  }
      ],
      "tokens": [
        { "text": "1 kg",   "bucket": "1000" },
        { "text": "2 kg",   "bucket": "2000" },
        { "text": "5 kg",   "bucket": "5000" },
        { "text": "1500 g + 500 g", "bucket": "2000" },
        { "text": "half of 10 kg",  "bucket": "5000" },
        { "text": "two 500 g blocks","bucket": "1000" }
      ],
      "hint": "Start with 2 kg. That is 1000 g and 1000 g." },

    { "kind": "categorize",
      "prompt": "How many centimeters is each one? Put it in the right box.",
      "fact": "1 m = 100 cm.",
      "buckets": [
        { "id": "100", "label": "= 100 cm" },
        { "id": "200", "label": "= 200 cm" },
        { "id": "300", "label": "= 300 cm" }
      ],
      "tokens": [
        { "text": "1 m",       "bucket": "100" },
        { "text": "2 m",       "bucket": "200" },
        { "text": "3 m",       "bucket": "300" },
        { "text": "half of 6 m","bucket": "300" },
        { "text": "1 m + 1 m","bucket": "200" },
        { "text": "50 cm + 50 cm", "bucket": "100" }
      ],
      "hint": "Start with 2 m. That is 100 cm and 100 cm." },

    { "kind": "categorize",
      "prompt": "How many minutes is each one? Put it in the right box.",
      "fact": "1 hour = 60 minutes.",
      "buckets": [
        { "id": "60",  "label": "= 60 min"  },
        { "id": "120", "label": "= 120 min" },
        { "id": "180", "label": "= 180 min" }
      ],
      "tokens": [
        { "text": "1 hour",      "bucket": "60"  },
        { "text": "2 hours",     "bucket": "120" },
        { "text": "3 hours",     "bucket": "180" },
        { "text": "half of 6 hours","bucket": "180" },
        { "text": "30 min + 30 min", "bucket": "60"  },
        { "text": "2 × 60 min",  "bucket": "120" }
      ],
      "hint": "Start with 2 hours. That is 60 minutes and 60 minutes." },

    { "kind": "categorize",
      "prompt": "Which family does each unit belong to?",
      "buckets": [
        { "id": "length", "label": "📏 Length (how long or far)"  },
        { "id": "mass",   "label": "⚖️ Mass (how heavy)"     },
        { "id": "vol",    "label": "💧 Volume (how much liquid)"   },
        { "id": "time",   "label": "⏰ Time (clock)"     }
      ],
      "tokens": [
        { "text": "centimeter", "bucket": "length" },
        { "text": "gram",       "bucket": "mass"   },
        { "text": "milliliter", "bucket": "vol"    },
        { "text": "minute",     "bucket": "time"   },
        { "text": "kilometer",  "bucket": "length" },
        { "text": "hour",       "bucket": "time"   }
      ],
      "hint": "Length: distance. Mass: weight. Volume: liquid. Time: clock." },

    { "kind": "categorize",
      "prompt": "Is each amount MORE or LESS than 1 kilogram?",
      "fact": "1 kg = 1000 g.",
      "buckets": [
        { "id": "more", "label": "🔼 More than 1 kg" },
        { "id": "less", "label": "🔽 Less than 1 kg" }
      ],
      "tokens": [
        { "text": "1500 g",     "bucket": "more" },
        { "text": "900 g",      "bucket": "less" },
        { "text": "3 kg",       "bucket": "more" },
        { "text": "500 g",      "bucket": "less" },
        { "text": "2000 g",     "bucket": "more" },
        { "text": "250 g",      "bucket": "less" }
      ],
      "hint": "Which cards have more than 1000 g?" },

    { "kind": "categorize",
      "prompt": "Is each amount MORE or LESS than 1 liter?",
      "fact": "1 L = 1000 mL.",
      "buckets": [
        { "id": "more", "label": "🔼 More than 1 L" },
        { "id": "less", "label": "🔽 Less than 1 L" }
      ],
      "tokens": [
        { "text": "1500 mL",    "bucket": "more" },
        { "text": "250 mL",     "bucket": "less" },
        { "text": "3 L",        "bucket": "more" },
        { "text": "750 mL",     "bucket": "less" },
        { "text": "2 L",        "bucket": "more" },
        { "text": "500 mL",     "bucket": "less" }
      ],
      "hint": "Which cards have more than 1000 mL?" }
  ]
});
