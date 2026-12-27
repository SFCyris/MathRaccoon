/*
 * Pool: Pie Pals (Math Raccoon · Arithmetic · Arcade)
 * ===================================================
 * FORMAT — each question is one of three shapes:
 *
 * 1) NAME the shaded fraction:
 *    { "mode": "name", "f": { "n": 3, "d": 4 }, "hint": "…" }
 *    Renders a pie with n of d slices shaded. Learner picks the fraction.
 *
 * 2) EQUIVALENT fraction (pick the one equal to f):
 *    { "mode": "equivalent", "f": { "n": 1, "d": 2 }, "mult": 3, "hint": "…" }
 *    The answer is f scaled by mult (so 1/2 × 3 = 3/6).
 *    You can also set "equiv" explicitly: { ..., "equiv": { "n": 4, "d": 8 } }
 *
 * 3) COMPARE two fractions (pick the larger):
 *    { "mode": "compare", "f": { "n": 3, "d": 4 }, "other": { "n": 1, "d": 2 }, "hint": "…" }
 *
 * Fractions are written as { "n": numerator, "d": denominator } objects.
 *
 * Teachers & parents: add more questions freely. 24+ recommended.
 */
MR.Pools.register({
  "id": "arith-arcade-pie-pals",
  "title": "Pie Pals",
  "askedPerRound": 8,
  "questions": [
    { "mode": "name", "f": { "n": 1, "d": 2 }, "hint": "Count all the parts. That is the bottom number. Now count the pink parts. That is the top number." },
    { "mode": "name", "f": { "n": 1, "d": 3 }, "hint": "Count all the parts. That is the bottom number. Now count the pink parts. That is the top number." },
    { "mode": "name", "f": { "n": 2, "d": 3 }, "hint": "Count all the parts. That is the bottom number. Now count the pink parts. That is the top number." },
    { "mode": "name", "f": { "n": 1, "d": 4 }, "hint": "Count all the parts. That is the bottom number. Now count the pink parts. That is the top number." },
    { "mode": "name", "f": { "n": 3, "d": 4 }, "hint": "Count all the parts. That is the bottom number. Now count the pink parts. That is the top number." },
    { "mode": "name", "f": { "n": 2, "d": 6 }, "hint": "Count all the parts. That is the bottom number. Now count the pink parts. That is the top number." },
    { "mode": "name", "f": { "n": 5, "d": 6 }, "hint": "Count all the parts. That is the bottom number. Now count the pink parts. That is the top number." },
    { "mode": "name", "f": { "n": 3, "d": 8 }, "hint": "Count all the parts. That is the bottom number. Now count the pink parts. That is the top number." },
    { "mode": "name", "f": { "n": 5, "d": 8 }, "hint": "Count all the parts. That is the bottom number. Now count the pink parts. That is the top number." },
    { "mode": "name", "f": { "n": 7, "d": 8 }, "hint": "Count all the parts. That is the bottom number. Now count the pink parts. That is the top number." },

    { "mode": "equivalent", "f": { "n": 1, "d": 2 }, "mult": 2, "hint": "Half of the bar is shaded. If you cut each part in 2, how many parts are shaded?" },
    { "mode": "equivalent", "f": { "n": 1, "d": 2 }, "mult": 3, "hint": "Half of the bar is shaded. If you cut each part in 3, how many parts are shaded?" },
    { "mode": "equivalent", "f": { "n": 1, "d": 2 }, "mult": 4, "hint": "Half of the bar is shaded. If you cut each part in 4, how many parts are shaded?" },
    { "mode": "equivalent", "f": { "n": 1, "d": 3 }, "mult": 2, "hint": "Cut each part in 2. Now how many parts are shaded? How many parts in all?" },
    { "mode": "equivalent", "f": { "n": 2, "d": 3 }, "mult": 2, "hint": "Cut each part in 2. Now how many parts are shaded? How many parts in all?" },
    { "mode": "equivalent", "f": { "n": 1, "d": 4 }, "mult": 2, "hint": "Cut each part in 2. Now how many parts are shaded? How many parts in all?" },
    { "mode": "equivalent", "f": { "n": 3, "d": 4 }, "mult": 2, "hint": "Cut each part in 2. Now how many parts are shaded? How many parts in all?" },

    { "mode": "compare", "f": { "n": 1, "d": 2 }, "other": { "n": 1, "d": 4 }, "hint": "Both have 1 part shaded. Which bar has bigger parts?" },
    { "mode": "compare", "f": { "n": 3, "d": 4 }, "other": { "n": 1, "d": 4 }, "hint": "The parts are the same size. Which bar has more parts shaded?" },
    { "mode": "compare", "f": { "n": 1, "d": 3 }, "other": { "n": 1, "d": 6 }, "hint": "Both have 1 part shaded. Which bar has bigger parts?" },
    { "mode": "compare", "f": { "n": 2, "d": 3 }, "other": { "n": 2, "d": 6 }, "hint": "Both have 2 parts shaded. Which bar has bigger parts?" },
    { "mode": "compare", "f": { "n": 5, "d": 8 }, "other": { "n": 3, "d": 8 }, "hint": "The parts are the same size. Which bar has more parts shaded?" },
    { "mode": "compare", "f": { "n": 3, "d": 4 }, "other": { "n": 3, "d": 8 }, "hint": "Both have 3 parts shaded. Which bar has bigger parts?" },
    { "mode": "compare", "f": { "n": 7, "d": 8 }, "other": { "n": 5, "d": 8 }, "hint": "The parts are the same size. Which bar has more parts shaded?" },

    // ---- Extra equivalence practice (CCSS 3.NF.A.3.b) ----
    { "mode": "equivalent", "f": { "n": 2, "d": 4 }, "equiv": { "n": 1, "d": 2 }, "hint": "Look where the pink stops. How much of the bar is that?" },
    { "mode": "equivalent", "f": { "n": 4, "d": 8 }, "equiv": { "n": 1, "d": 2 }, "hint": "Look where the pink stops. How much of the bar is that?" },
    { "mode": "equivalent", "f": { "n": 3, "d": 6 }, "equiv": { "n": 1, "d": 2 }, "hint": "Look where the pink stops. How much of the bar is that?" },
    { "mode": "equivalent", "f": { "n": 2, "d": 6 }, "equiv": { "n": 1, "d": 3 }, "hint": "Join the parts in pairs. How many pairs are shaded? How many pairs in all?" },
    { "mode": "equivalent", "f": { "n": 2, "d": 8 }, "equiv": { "n": 1, "d": 4 }, "hint": "Join the parts in pairs. How many pairs are shaded? How many pairs in all?" },
    { "mode": "equivalent", "f": { "n": 4, "d": 6 }, "equiv": { "n": 2, "d": 3 }, "hint": "Join the parts in pairs. How many pairs are shaded? How many pairs in all?" },
    { "mode": "equivalent", "f": { "n": 6, "d": 8 }, "equiv": { "n": 3, "d": 4 }, "hint": "Join the parts in pairs. How many pairs are shaded? How many pairs in all?" },

    // ---- More comparisons ----
    { "mode": "compare", "f": { "n": 2, "d": 3 }, "other": { "n": 1, "d": 3 }, "hint": "The parts are the same size. Which bar has more parts shaded?" },
    { "mode": "compare", "f": { "n": 5, "d": 6 }, "other": { "n": 2, "d": 6 }, "hint": "The parts are the same size. Which bar has more parts shaded?" },
    { "mode": "compare", "f": { "n": 1, "d": 2 }, "other": { "n": 1, "d": 8 }, "hint": "Both have 1 part shaded. Which bar has bigger parts?" },
    { "mode": "compare", "f": { "n": 4, "d": 6 }, "other": { "n": 4, "d": 8 }, "hint": "Both have 4 parts shaded. Which bar has bigger parts?" },
    { "mode": "compare", "f": { "n": 5, "d": 6 }, "other": { "n": 5, "d": 8 }, "hint": "Both have 5 parts shaded. Which bar has bigger parts?" }
  ]
});
