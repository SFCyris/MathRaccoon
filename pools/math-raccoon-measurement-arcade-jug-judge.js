/*
 * Pool: Jug Judge (Math Raccoon · Measurement · Arcade)
 * =====================================================
 * Capacity — milliliters (CCSS 3.MD.2).
 *
 * VIZ STRATEGY:
 *   - Additive (X + Y, find total)   → barModel with parts [X, Y]
 *   - Subtractive (start − Y = ?)    → barModel with whole = start, ONE part = Y
 *                                       (empty space visually = "what's left")
 *   - Multiplicative (N × Y, total)  → barModel with N equal parts of Y
 *   - Detective "half full" / compare → capacityJug showing the actual fill state
 *   - Division (X ÷ N) → no viz: showing N equal parts would leak the answer
 */
MR.Pools.register({
  "id": "mea-arcade-jug-judge",
  "title": "Jug Judge",
  "askedPerRound": 6,
  "questions": [
    { "prompt": "🥤 A jug has 300 mL of juice. Raccoon pours in 200 mL more. How many mL are in the jug now?",
      "viz": { "type": "barModel", "params": { "unit": " mL", "parts": [{ "value": 300, "label": "300 mL" }, { "value": 200, "label": "+ 200 mL" }] } },
      "answer": 500, "suffix": "mL", "hint": "The bar has two parts. Add the two amounts." },
    { "prompt": "🥤 A bottle has 250 mL of milk in it. Add 150 mL. How many mL are in it now?",
      "viz": { "type": "barModel", "params": { "unit": " mL", "parts": [{ "value": 250, "label": "250 mL" }, { "value": 150, "label": "+ 150 mL" }] } },
      "answer": 400, "suffix": "mL", "hint": "The bar has two parts. Add the two amounts." },
    { "prompt": "🍵 Teapot had 800 mL. Owl drank 350 mL. How many mL are left?",
      "viz": { "type": "barModel", "params": { "unit": " mL", "whole": 800, "parts": [{ "value": 350, "label": "drank 350 mL" }] } },
      "answer": 450, "suffix": "mL", "hint": "Start with the whole bar. Take away what was drunk." },
    { "prompt": "🥛 A pitcher has 900 mL of water. Fox pours out 400 mL. How many mL are left?",
      "viz": { "type": "barModel", "params": { "unit": " mL", "whole": 900, "parts": [{ "value": 400, "label": "poured 400 mL" }] } },
      "answer": 500, "suffix": "mL", "hint": "Start with the whole bar. Take away what was poured." },
    { "prompt": "☕ 4 teacups hold 200 mL each. How many mL do they hold in all?",
      "viz": { "type": "barModel", "params": { "unit": " mL", "parts": [{ "value": 200, "label": "200 mL" }, { "value": 200, "label": "200 mL" }, { "value": 200, "label": "200 mL" }, { "value": 200, "label": "200 mL" }] } },
      "answer": 800, "suffix": "mL", "hint": "Each cup holds the same. Add 200 four times." },
    { "prompt": "🍶 5 glasses hold 100 mL each. How many mL do they hold in all?",
      "viz": { "type": "barModel", "params": { "unit": " mL", "parts": [{ "value": 100 }, { "value": 100 }, { "value": 100 }, { "value": 100 }, { "value": 100 }] } },
      "answer": 500, "suffix": "mL", "hint": "Each glass holds the same. Count by 100s, five times." },
    { "prompt": "🥤 3 jugs hold 200 mL each. How many mL do they hold in all?",
      "viz": { "type": "barModel", "params": { "unit": " mL", "parts": [{ "value": 200 }, { "value": 200 }, { "value": 200 }] } },
      "answer": 600, "suffix": "mL", "hint": "Each jug holds the same. Add 200 three times." },
    { "prompt": "🍵 A pot has 1000 mL of tea. Bear pours out 2 cups. Each cup is 250 mL. How many mL are left?",
      "viz": { "type": "barModel", "params": { "unit": " mL", "whole": 1000, "parts": [{ "value": 250, "label": "cup: 250 mL" }, { "value": 250, "label": "cup: 250 mL" }] } },
      "answer": 500, "suffix": "mL", "hint": "First find what 2 cups hold together. Then take that away from 1000." },
    { "prompt": "🥛 A jug has 600 mL of milk. Mouse pours out 180 mL. How many mL are left?",
      "viz": { "type": "barModel", "params": { "unit": " mL", "whole": 600, "parts": [{ "value": 180, "label": "poured 180 mL" }] } },
      "answer": 420, "suffix": "mL", "hint": "Start with the whole bar. Take away what was poured." },
    { "prompt": "🥤 A bottle has 450 mL in it. Add 270 mL. How many mL are in it now?",
      "viz": { "type": "barModel", "params": { "unit": " mL", "parts": [{ "value": 450, "label": "450 mL" }, { "value": 270, "label": "+ 270 mL" }] } },
      "answer": 720, "suffix": "mL", "hint": "The bar has two parts. Add the two amounts." },
    { "prompt": "🍶 2 bottles hold 500 mL each. How many mL do they hold in all?",
      "viz": { "type": "barModel", "params": { "unit": " mL", "parts": [{ "value": 500, "label": "500 mL" }, { "value": 500, "label": "500 mL" }] } },
      "answer": 1000, "suffix": "mL", "hint": "Each bottle holds the same. Add 500 twice." },
    { "prompt": "🥛 One small glass holds 50 mL. Raccoon fills 3 glasses. How many mL is that in all?",
      "viz": { "type": "barModel", "params": { "unit": " mL", "parts": [{ "value": 50 }, { "value": 50 }, { "value": 50 }] } },
      "answer": 150, "suffix": "mL", "hint": "Each glass holds the same. Add 50 three times." },
    { "prompt": "☕ A kettle has 900 mL. Owl fills 2 cups. Each cup is 200 mL. How many mL are left in the kettle?",
      "viz": { "type": "barModel", "params": { "unit": " mL", "whole": 900, "parts": [{ "value": 200, "label": "cup: 200 mL" }, { "value": 200, "label": "cup: 200 mL" }] } },
      "answer": 500, "suffix": "mL", "hint": "First find what 2 cups hold together. Then take that away from 900." },
    { "prompt": "🥤 Fox pours 175 mL and then 225 mL into a jug. How many mL are in the jug?",
      "viz": { "type": "barModel", "params": { "unit": " mL", "parts": [{ "value": 175, "label": "175 mL" }, { "value": 225, "label": "+ 225 mL" }] } },
      "answer": 400, "suffix": "mL", "hint": "The bar has two parts. Add the two amounts." },
    { "prompt": "🍶 A bowl holds 850 mL of soup. Bear eats 370 mL. How many mL are left?",
      "viz": { "type": "barModel", "params": { "unit": " mL", "whole": 850, "parts": [{ "value": 370, "label": "ate 370 mL" }] } },
      "answer": 480, "suffix": "mL", "hint": "Start with the whole bar. Take away what was eaten." },
    { "prompt": "🥛 10 glasses hold 100 mL each. How many mL do they hold in all?",
      "viz": { "type": "barModel", "params": { "unit": " mL", "parts": [{ "value": 100 }, { "value": 100 }, { "value": 100 }, { "value": 100 }, { "value": 100 }, { "value": 100 }, { "value": 100 }, { "value": 100 }, { "value": 100 }, { "value": 100 }] } },
      "answer": 1000, "suffix": "mL", "hint": "Each glass holds the same. Skip-count by 100s, ten times." },
    { "prompt": "🪣 A tub has 24 L of water. Owl shares it equally into 3 pails. How many liters are in each pail?",
      "viz": {"type": "barModel", "params": { "unit": " L", "whole": 24, "parts": [{"value": 8, "label": "?"}, {"value": 8, "label": "?"}, {"value": 8, "label": "?"}]}},
      "answer": 8, "suffix": "L", "hint": "Share 24 equally into 3 pails. 3 times what number makes 24?" },
    { "prompt": "🥄 6 big spoons hold 10 mL each. How many mL do they hold in all?",
      "viz": { "type": "barModel", "params": { "unit": " mL", "parts": [{ "value": 10 }, { "value": 10 }, { "value": 10 }, { "value": 10 }, { "value": 10 }, { "value": 10 }] } },
      "answer": 60, "suffix": "mL", "hint": "Each spoon holds the same. Skip-count by 10s, six times." },

    // ---- Detective: capacityJug shows the actual fill state ----
    { "prompt": "🔍 Detective: a 2 L jug is half full. How many mL are inside?",
      "fact": "1 L = 1000 mL.",
      "viz": { "type": "capacityJug", "params": { "capacity": 2, "fill": 0.5, "unit": "L", "label": "2 L jug, half full" } },
      "answer": 1000, "suffix": "mL", "hint": "Read the number at the water line. Then change liters to milliliters." },
    { "prompt": "🔍 Detective: which holds more, a 2 L bottle or a 1500 mL pitcher?",
      "fact": "1 L = 1000 mL.",
      "viz": { "type": "capacityJugPair", "params": { "left": { "capacity": 2, "fill": 1, "unit": "L", "label": "2 L bottle", "w": 116, "h": 184 }, "right": { "capacity": 1500, "fill": 1, "unit": "mL", "label": "1500 mL pitcher", "w": 116, "h": 138 } } },
      "options": ["the 2 L bottle", "the 1500 mL pitcher", "equal"], "answer": "the 2 L bottle",
      "hint": "Change the 2 L to milliliters first. Then compare." },
    { "prompt": "🔍 Detective: a 1 L jug is half full. How many mL are inside?",
      "fact": "1 L = 1000 mL.",
      "viz": { "type": "capacityJug", "params": { "capacity": 1, "fill": 0.5, "unit": "L", "label": "1 L jug, half full" } },
      "answer": 500, "suffix": "mL",
      "hint": "The whole jug holds 1000 mL. How much is half of that?" }
  ]
});
