/*
 * Pool: Place Parade (Math Raccoon · Arithmetic · Arcade)
 * =======================================================
 * FORMAT — each question is one of three shapes:
 *
 * 1) READ a digit in a place column:
 *    { "mode": "read", "n": 4372, "placeIdx": 2, "hint": "…" }
 *    placeIdx: 0 = ones, 1 = tens, 2 = hundreds, 3 = thousands, 4 = ten-thousands.
 *    The engine finds the digit at that place (here: 3 in "hundreds").
 *
 * 2) EXPANDED form — pick the number matching the expansion:
 *    { "mode": "expanded", "n": 4372, "hint": "4000 + 300 + 70 + 2." }
 *
 * 3) ROUND n to the nearest toPlace:
 *    { "mode": "round", "n": 4372, "toPlace": 100, "hint": "The tens digit is 7. 5 or more: go up to the next hundred." }
 *    toPlace is typically 10, 100, or 1000.
 *
 * Teachers & parents: add more numbers freely. 24+ recommended.
 */
MR.Pools.register({
  "id": "arith-arcade-place-parade",
  "title": "Place Parade",
  "askedPerRound": 8,
  "questions": [
    { "mode": "read", "n": 438, "placeIdx": 0, "hint": "The ones digit is the last digit on the right." },
    { "mode": "read", "n": 725, "placeIdx": 1, "hint": "The tens digit is the second digit from the right." },
    { "mode": "read", "n": 619, "placeIdx": 2, "hint": "The hundreds digit is the first digit on the left." },
    { "mode": "read", "n": 184, "placeIdx": 0, "hint": "The ones digit is the last digit on the right." },
    { "mode": "read", "n": 256, "placeIdx": 1, "hint": "Look at the tile that says tens." },
    { "mode": "read", "n": 421, "placeIdx": 2, "hint": "Look at the tile that says hundreds." },
    { "mode": "read", "n": 503, "placeIdx": 1, "hint": "Look at the tile that says tens." },
    { "mode": "read", "n": 862, "placeIdx": 2, "hint": "Look at the tile that says hundreds." },

    { "mode": "expanded", "n": 234, "hint": "2 hundreds, 3 tens, 4 ones. Which number has these digits in this order?" },
    { "mode": "expanded", "n": 506, "hint": "5 hundreds, no tens, 6 ones. The 0 holds the tens place. Check one place at a time." },
    { "mode": "expanded", "n": 284, "hint": "2 hundreds, 8 tens, 4 ones. Which number has these digits in this order?" },
    { "mode": "expanded", "n": 370, "hint": "3 hundreds, 7 tens, no ones. Check the hundreds first, then the tens." },
    { "mode": "expanded", "n": 406, "hint": "4 hundreds, no tens, 6 ones. Check the hundreds first, then the ones." },
    { "mode": "expanded", "n": 789, "hint": "7 hundreds, 8 tens, 9 ones. Which number has these digits in this order?" },
    { "mode": "expanded", "n": 912, "hint": "9 hundreds, 1 ten, 2 ones. Which number has these digits in this order?" },

    { "mode": "round", "n": 34, "toPlace": 10, "hint": "The ones digit is 4. Less than 5: the tens digit stays the same." },
    { "mode": "round", "n": 47, "toPlace": 10, "hint": "The ones digit is 7. 5 or more: go up to the next ten." },
    { "mode": "round", "n": 156, "toPlace": 10, "hint": "The ones digit is 6. 5 or more: go up to the next ten." },
    { "mode": "round", "n": 234, "toPlace": 100, "hint": "The tens digit is 3. Less than 5: the hundreds digit stays the same." },
    { "mode": "round", "n": 567, "toPlace": 100, "hint": "The tens digit is 6. 5 or more: go up to the next hundred." },
    { "mode": "round", "n": 742, "toPlace": 100, "hint": "The tens digit is 4. Less than 5: the hundreds digit stays the same." },
    { "mode": "round", "n": 850, "toPlace": 100, "fact": "A number that is exactly halfway goes up.", "hint": "The tens digit is 5. 5 or more: go up to the next hundred." },
    { "mode": "round", "n": 134, "toPlace": 100, "hint": "The tens digit is 3. Less than 5: the hundreds digit stays the same." }
  ]
});
