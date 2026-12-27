/*
 * Pool: Bubble Blocks (Math Raccoon · Arithmetic · Arcade)
 * ========================================================
 * One round asks 8 questions, drawn at random from the list below (no
 * duplicates). Missed questions can be revisited at the end of the round.
 *
 * FORMAT — each question is a JSON object:
 *   {
 *     "a": 34,                // first addend (number)
 *     "b": 28,                // second addend (number)
 *     "hint": "optional — the tip Math Raccoon whispers"
 *   }
 * The engine computes the answer (a + b) and auto-builds the multiple-choice
 * options. The big "a + b = ?" equation and place-value blocks are rendered
 * automatically — you only author the numbers.
 *
 * Teachers & parents: you can safely add more questions to the array below.
 * Keep at least 3× askedPerRound (so 24+ for 8 per round) to keep rounds
 * varied. Save the file, reload the page, and the new questions are live.
 */
MR.Pools.register({
  "id": "arith-arcade-bubble-blocks",
  "title": "Bubble Blocks",
  "op": "+",
  "askedPerRound": 8,
  "questions": [
    { "a": 12, "b": 7,  "hint": "Count up from 12." },
    { "a": 15, "b": 14, "hint": "Start with the ones: 5 + 4. Then add the tens." },
    { "a": 23, "b": 18, "hint": "Start with the ones: 3 + 8. That is 10 or more, so make a new ten." },
    { "a": 27, "b": 26, "hint": "Start with the ones: 7 + 6. That is 10 or more, so make a new ten." },
    { "a": 34, "b": 28, "hint": "Start with the ones: 4 + 8. That is 10 or more, so make a new ten." },
    { "a": 36, "b": 47, "hint": "Start with the ones: 6 + 7. That is 10 or more, so make a new ten." },
    { "a": 42, "b": 31, "hint": "Start with the ones: 2 + 1. Then add the tens." },
    { "a": 45, "b": 29, "hint": "Start with the ones: 5 + 9. That is 10 or more, so make a new ten." },
    { "a": 48, "b": 33, "hint": "Start with the ones: 8 + 3. That is 10 or more, so make a new ten." },
    { "a": 52, "b": 19, "hint": "Start with the ones: 2 + 9. That is 10 or more, so make a new ten." },
    { "a": 54, "b": 18, "hint": "Start with the ones: 4 + 8. That is 10 or more, so make a new ten." },
    { "a": 56, "b": 27, "hint": "Start with the ones: 6 + 7. That is 10 or more, so make a new ten." },
    { "a": 59, "b": 22, "hint": "Start with the ones: 9 + 2. That is 10 or more, so make a new ten." },
    { "a": 61, "b": 25, "hint": "Start with the ones: 1 + 5. Then add the tens." },
    { "a": 63, "b": 19, "hint": "Start with the ones: 3 + 9. That is 10 or more, so make a new ten." },
    { "a": 65, "b": 27, "hint": "Start with the ones: 5 + 7. That is 10 or more, so make a new ten." },
    { "a": 67, "b": 24, "hint": "Start with the ones: 7 + 4. That is 10 or more, so make a new ten." },
    { "a": 71, "b": 18, "hint": "Start with the ones: 1 + 8. Then add the tens." },
    { "a": 73, "b": 19, "hint": "Start with the ones: 3 + 9. That is 10 or more, so make a new ten." },
    { "a": 74, "b": 25, "hint": "Start with the ones: 4 + 5. Then add the tens." },
    { "a": 77, "b": 16, "hint": "Start with the ones: 7 + 6. That is 10 or more, so make a new ten." },
    { "a": 82, "b": 13, "hint": "Start with the ones: 2 + 3. Then add the tens." },
    { "a": 84, "b": 17, "hint": "Start with the ones: 4 + 7. That is 10 or more, so make a new ten." },
    { "a": 89, "b": 21, "hint": "Start with the ones: 9 + 1. That is 10 or more, so make a new ten." },
    { "a": 91, "b": 22, "hint": "Start with the ones: 1 + 2. Then add the tens." }
  ]
});
