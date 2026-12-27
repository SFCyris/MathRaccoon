/*
 * Pool: Treasure Trail (Math Raccoon · Arithmetic · Arcade)
 * =========================================================
 * FORMAT — each question is a JSON object:
 *   {
 *     "a": 54,                // the starting amount (minuend)
 *     "b": 28,                // the amount taken away (subtrahend)
 *     "hint": "optional tip"
 *   }
 * The engine computes answer (a − b) and auto-builds options.
 * IMPORTANT: keep a ≥ b so the answer stays non-negative.
 *
 * Teachers & parents: add more questions freely. 24+ keeps rounds varied.
 */
MR.Pools.register({
  "id": "arith-arcade-treasure-trail",
  "title": "Treasure Trail",
  "op": "-",
  "askedPerRound": 8,
  "questions": [
    { "a": 20, "b": 7,  "hint": "Count back from 20." },
    { "a": 23, "b": 9,  "hint": "Look at the ones: 3 is less than 9. Trade 1 ten for 10 ones. Now you have 13 ones." },
    { "a": 31, "b": 18, "hint": "Look at the ones: 1 is less than 8. Trade 1 ten for 10 ones. Now you have 11 ones." },
    { "a": 34, "b": 19, "hint": "Look at the ones: 4 is less than 9. Trade 1 ten for 10 ones. Now you have 14 ones." },
    { "a": 42, "b": 17, "hint": "Look at the ones: 2 is less than 7. Trade 1 ten for 10 ones. Now you have 12 ones." },
    { "a": 45, "b": 28, "hint": "Look at the ones: 5 is less than 8. Trade 1 ten for 10 ones. Now you have 15 ones." },
    { "a": 48, "b": 13, "hint": "Start with the ones: 8 − 3. Then take away the tens." },
    { "a": 52, "b": 19, "hint": "Look at the ones: 2 is less than 9. Trade 1 ten for 10 ones. Now you have 12 ones." },
    { "a": 55, "b": 26, "hint": "Look at the ones: 5 is less than 6. Trade 1 ten for 10 ones. Now you have 15 ones." },
    { "a": 58, "b": 23, "hint": "Start with the ones: 8 − 3. Then take away the tens." },
    { "a": 61, "b": 27, "hint": "Look at the ones: 1 is less than 7. Trade 1 ten for 10 ones. Now you have 11 ones." },
    { "a": 64, "b": 38, "hint": "Look at the ones: 4 is less than 8. Trade 1 ten for 10 ones. Now you have 14 ones." },
    { "a": 67, "b": 19, "hint": "Look at the ones: 7 is less than 9. Trade 1 ten for 10 ones. Now you have 17 ones." },
    { "a": 72, "b": 35, "hint": "Look at the ones: 2 is less than 5. Trade 1 ten for 10 ones. Now you have 12 ones." },
    { "a": 75, "b": 48, "hint": "Look at the ones: 5 is less than 8. Trade 1 ten for 10 ones. Now you have 15 ones." },
    { "a": 78, "b": 23, "hint": "Start with the ones: 8 − 3. Then take away the tens." },
    { "a": 80, "b": 37, "hint": "Look at the ones: 0 is less than 7. Trade 1 ten for 10 ones. Now you have 10 ones." },
    { "a": 83, "b": 29, "hint": "Look at the ones: 3 is less than 9. Trade 1 ten for 10 ones. Now you have 13 ones." },
    { "a": 85, "b": 46, "hint": "Look at the ones: 5 is less than 6. Trade 1 ten for 10 ones. Now you have 15 ones." },
    { "a": 87, "b": 19, "hint": "Look at the ones: 7 is less than 9. Trade 1 ten for 10 ones. Now you have 17 ones." },
    { "a": 91, "b": 25, "hint": "Look at the ones: 1 is less than 5. Trade 1 ten for 10 ones. Now you have 11 ones." },
    { "a": 93, "b": 47, "hint": "Look at the ones: 3 is less than 7. Trade 1 ten for 10 ones. Now you have 13 ones." },
    { "a": 95, "b": 38, "hint": "Look at the ones: 5 is less than 8. Trade 1 ten for 10 ones. Now you have 15 ones." },
    { "a": 98, "b": 29, "hint": "Look at the ones: 8 is less than 9. Trade 1 ten for 10 ones. Now you have 18 ones." }
  ]
});
