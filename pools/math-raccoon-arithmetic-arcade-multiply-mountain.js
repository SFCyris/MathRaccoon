/*
 * Pool: Multiply Mountain (Math Raccoon · Arithmetic · Arcade)
 * ============================================================
 * FORMAT — each question is a JSON object:
 *   {
 *     "a": 4,   // first factor
 *     "b": 7,   // second factor
 *     "hint": "optional tip"
 *   }
 * The engine computes a × b and auto-builds options.
 *
 * Teachers & parents: add more questions freely. Aim for factor pairs across
 * the 2–10 tables. Keep at least 24 to make rounds feel fresh.
 */
MR.Pools.register({
  "id": "arith-arcade-multiply-mountain",
  "title": "Multiply Mountain",
  "op": "×",
  "askedPerRound": 8,
  "questions": [
    { "a": 2, "b": 3,  "hint": "2 groups of 3. Add 3 + 3." },
    { "a": 2, "b": 7,  "hint": "Double 7. Add 7 + 7." },
    { "a": 3, "b": 4,  "hint": "3 groups of 4. Add 4 + 4 + 4." },
    { "a": 3, "b": 6,  "hint": "2 groups of 6 make 12. Add one more group of 6." },
    { "a": 3, "b": 8,  "hint": "2 groups of 8 make 16. Add one more group of 8." },
    { "a": 4, "b": 5,  "hint": "4 groups of 5. Count by 5s, four times." },
    { "a": 4, "b": 7,  "hint": "2 groups of 7 make 14. 4 groups are double that." },
    { "a": 4, "b": 9,  "hint": "4 groups of 10 make 40. Then take 1 away from each group." },
    { "a": 5, "b": 5,  "hint": "Count by 5s, five times." },
    { "a": 5, "b": 6,  "hint": "5 groups of 6. 2 groups make 12, and 4 groups make 24. Add one more group." },
    { "a": 5, "b": 8,  "hint": "5 groups of 8. 2 groups make 16, and 4 groups make 32. Add one more group." },
    { "a": 6, "b": 4,  "hint": "3 groups of 4 make 12. 6 groups are double that." },
    { "a": 6, "b": 6,  "hint": "5 groups of 6 make 30. Add one more group of 6." },
    { "a": 6, "b": 7,  "hint": "5 groups of 7 make 35. Add one more group of 7." },
    { "a": 6, "b": 9,  "hint": "3 groups of 9 make 27. 6 groups are double that." },
    { "a": 7, "b": 3,  "hint": "5 groups of 3 make 15. Add two more groups of 3." },
    { "a": 7, "b": 7,  "hint": "5 groups of 7 make 35. Add two more groups of 7." },
    { "a": 7, "b": 8,  "hint": "5 groups of 8 make 40. Add two more groups of 8." },
    { "a": 8, "b": 4,  "hint": "4 groups of 4 make 16. 8 groups are double that." },
    { "a": 8, "b": 6,  "hint": "4 groups of 6 make 24. 8 groups are double that." },
    { "a": 8, "b": 8,  "hint": "4 groups of 8 make 32. 8 groups are double that." },
    { "a": 9, "b": 3,  "hint": "10 groups of 3 make 30. Take away one group of 3." },
    { "a": 9, "b": 5,  "hint": "9 groups of 5. Count by 5s, nine times." },
    { "a": 9, "b": 9,  "hint": "10 groups of 9 make 90. Take away one group of 9." },
    { "a": 10, "b": 7, "hint": "10 groups of 7. 5 groups make 35. 10 groups are double that." }
  ]
});
