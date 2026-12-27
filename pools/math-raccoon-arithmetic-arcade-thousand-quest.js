/*
 * Pool: Thousand Quest (Arithmetic · Arcade)
 * ==========================================
 * Fluency within 1000 — 3-digit + / 3-digit − (3.NBT.2).
 * Uses the `arithmetic` engine. Each entry: { op, a, b, hint? }.
 */
MR.Pools.register({
  "id": "ari-arcade-thousand-quest",
  "title": "Thousand Quest",
  "askedPerRound": 6,
  "questions": [
    { "op": "+", "a": 234, "b": 152, "hint": "Add hundreds, then tens, then ones. 200+100, 30+50, 4+2." },
    { "op": "+", "a": 418, "b": 276, "hint": "Ones first: 8 + 6 makes more than ten. Take the new ten over to the tens." },
    { "op": "+", "a": 325, "b": 467, "hint": "Ones first: 5 + 7 makes more than ten. Take the new ten over to the tens." },
    { "op": "+", "a": 509, "b": 381, "hint": "Ones first: 9 + 1 makes a new ten. Take it over to the tens." },
    { "op": "+", "a": 612, "b": 298, "hint": "298 is almost 300. Add 300. Then take 2 away." },
    { "op": "+", "a": 147, "b": 256, "hint": "Ones first: 7 + 6 makes more than ten. Take the new ten over. Then look at the tens: they make a new hundred." },
    { "op": "+", "a": 705, "b": 195, "hint": "Ones first: 5 + 5 makes a new ten. Take it over. Then look at the tens: they make a new hundred." },

    { "op": "-", "a": 456, "b": 123, "hint": "Ones first, then tens, then hundreds. You do not need to trade." },
    { "op": "-", "a": 542, "b": 218, "hint": "2 ones are not enough to take 8 away. Trade one ten for 10 ones." },
    { "op": "-", "a": 700, "b": 245, "hint": "There are no tens and no ones to take from. Trade one hundred for 10 tens first." },
    { "op": "-", "a": 834, "b": 567, "hint": "4 ones are not enough to take 7 away. Trade one ten for 10 ones. Then the tens need a trade too." },
    { "op": "-", "a": 910, "b": 485, "hint": "0 ones are not enough to take 5 away. Trade one ten for 10 ones. Then the tens need a trade too." },
    { "op": "-", "a": 623, "b": 189, "hint": "3 ones are not enough to take 9 away. Trade one ten for 10 ones. Then the tens need a trade too." },
    { "op": "-", "a": 800, "b": 399, "hint": "399 is almost 400. Take 400 away. Then add 1 back." },
  ],
});
