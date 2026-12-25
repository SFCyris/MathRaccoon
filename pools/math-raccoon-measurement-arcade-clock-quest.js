/*
 * Pool: Clock Quest (Math Raccoon · Measurement · Arcade)
 * =======================================================
 * Telling time — minutes and hours (CCSS 3.MD.1).
 *
 * FORMAT — each question is a JSON object:
 *   {
 *     "prompt":  "Story text (HTML allowed).",
 *     "answer":  30,                  // the numeric answer
 *     "options": [15, 30, 45, 60],    // optional — engine auto-builds
 *     "suffix":  "min",               // "min" or "h" or "" etc.
 *     "hint":    "There are 60 minutes in an hour."
 *   }
 *
 * Teachers & parents: add more time-reading questions freely.
 */
MR.Pools.register({
  "id": "mea-arcade-clock-quest",
  "title": "Clock Quest",
  "askedPerRound": 6,
  "questions": [
    { "prompt": "⏰ How many minutes are in one hour?", "viz": {"type": "clock", "params": {"sweep": 60}}, "answer": 60, "suffix": "min", "hint": "The long hand goes all the way around the clock. Count by 5s." },
    { "prompt": "⏰ How many minutes are in half an hour?", "viz": {"type": "clock", "params": {"sweep": 30}}, "answer": 30, "suffix": "min", "hint": "Half of an hour is half of 60 minutes." },
    { "prompt": "⏰ How many minutes are in a quarter hour?", "viz": {"type": "clock", "params": {"sweep": 15}}, "answer": 15, "suffix": "min", "hint": "A quarter is one of four equal parts of 60." },
    { "prompt": "⏰ The long hand (minutes) is on the 6. How many minutes past the hour?",
      "viz": { "type": "clock", "params": { "hour": 12, "minute": 30 } },
      "answer": 30, "suffix": "min", "hint": "Each number on the clock is 5 minutes. Skip-count by 5s to the 6." },
    { "prompt": "⏰ The long hand (minutes) is on the 3. How many minutes past the hour?",
      "viz": { "type": "clock", "params": { "hour": 12, "minute": 15 } },
      "answer": 15, "suffix": "min", "hint": "Each number on the clock is 5 minutes. Skip-count by 5s to the 3." },
    { "prompt": "⏰ The long hand (minutes) is on the 9. How many minutes past the hour?",
      "viz": { "type": "clock", "params": { "hour": 12, "minute": 45 } },
      "answer": 45, "suffix": "min", "hint": "Each number on the clock is 5 minutes. Skip-count by 5s to the 9." },
    { "prompt": "⏰ The long hand (minutes) is on the 12. How many minutes past the hour?",
      "viz": { "type": "clock", "params": { "hour": 12, "minute": 0 } },
      "answer": 0, "suffix": "min", "hint": "When the long hand is on the 12, a new hour starts. No minutes have passed yet." },
    { "prompt": "⏰ Raccoon reads from 2:00 to 2:20. How many minutes did she read?", "viz": {"type": "clockPair", "params": {"start": {"hour": 2, "minute": 0}, "end": {"hour": 2, "minute": 20}}}, "answer": 20, "suffix": "min", "hint": "The hour did not change. Look at the minutes only." },
    { "prompt": "⏰ Class starts at 1:00 and ends at 1:35. How many minutes is class?", "viz": {"type": "clockPair", "params": {"start": {"hour": 1, "minute": 0}, "end": {"hour": 1, "minute": 35}}}, "answer": 35, "suffix": "min", "hint": "The hour did not change. Look at the minutes only." },
    { "prompt": "⏰ Story time is from 3:00 to 3:40. How many minutes is it?", "viz": {"type": "clockPair", "params": {"start": {"hour": 3, "minute": 0}, "end": {"hour": 3, "minute": 40}}}, "answer": 40, "suffix": "min", "hint": "The hour did not change. Look at the minutes only." },
    { "prompt": "⏰ The short hand (hours) is on the 4. The long hand (minutes) is on the 12. What time is it?",
      "viz": { "type": "clock", "params": { "hour": 4, "minute": 0 } },
      "options": ["3 o'clock", "4 o'clock", "5 o'clock", "12 o'clock"], "answer": "4 o'clock", "hint": "The long hand is on the 12. So it is exactly the hour. Read the short hand." },
    { "prompt": "⏰ The short hand (hours) is on the 8. The long hand (minutes) is on the 12. What time is it?",
      "viz": { "type": "clock", "params": { "hour": 8, "minute": 0 } },
      "options": ["7 o'clock", "8 o'clock", "9 o'clock", "12 o'clock"], "answer": "8 o'clock", "hint": "The long hand is on the 12. So it is exactly the hour. Read the short hand." },
    { "prompt": "⏰ Owl hoots at 9:15. How many minutes past 9 is that?",
      "viz": { "type": "clock", "params": { "hour": 9, "minute": 15 } },
      "answer": 15, "suffix": "min", "hint": "The minutes part of the time tells you minutes past the hour." },
    { "prompt": "⏰ The long hand (minutes) goes from the 12 to the 6. How many minutes is that?",
      "viz": { "type": "clock", "params": { "hour": 12, "minute": 30 } },
      "answer": 30, "suffix": "min", "hint": "From 12 to 6 is halfway around. Find half of 60." },
    { "prompt": "⏰ The long hand (minutes) is on the 4. How many minutes past the hour?",
      "viz": { "type": "clock", "params": { "hour": 12, "minute": 20 } },
      "answer": 20, "suffix": "min", "hint": "Each number on the clock is 5 minutes. Skip-count by 5s to the 4." },
    { "prompt": "⏰ The long hand (minutes) is on the 7. How many minutes past the hour?",
      "viz": { "type": "clock", "params": { "hour": 12, "minute": 35 } },
      "answer": 35, "suffix": "min", "hint": "Each number on the clock is 5 minutes. Skip-count by 5s to the 7." },
    { "prompt": "⏰ Bath time is from 7:00 to 7:45. How many minutes is it?", "viz": {"type": "clockPair", "params": {"start": {"hour": 7, "minute": 0}, "end": {"hour": 7, "minute": 45}}}, "answer": 45, "suffix": "min", "hint": "The hour did not change. Look at the minutes only." },
    { "prompt": "⏰ Snack time starts at 2:00. It is 10 minutes long. When does it end?", "viz": {"type": "clock", "params": {"hour": 2, "sweep": 10, "fromStart": true, "label": "Start: 2:00, add 10 minutes"}}, "options": ["2:05", "2:10", "3:00"], "answer": "2:10", "hint": "Count by 5s around the clock to where the yellow ends." },

    // ---- Reverse: given a time in digits, where do the hands point? ----
    { "prompt": "🔍 Reverse: at 4:30, where does the long hand (minutes) point?",
      "viz": {"type": "clock", "params": {"hour": 4, "minute": 30, "noLongHand": true, "label": "4:30"}},
      "options": [3, 6, 12], "answer": 6,
      "hint": "The long hand starts at the 12. At half past it has gone halfway around." },
    { "prompt": "🔍 Reverse: at 8:15, where does the long hand (minutes) point?",
      "viz": {"type": "clock", "params": {"hour": 8, "minute": 15, "noLongHand": true, "label": "8:15"}},
      "options": [3, 6, 9], "answer": 3,
      "hint": "Each number on the clock is 5 minutes. Which number is 15 minutes past 12?" },
    { "prompt": "🔍 Reverse: at 11:00 exactly, where does the long hand (minutes) point?",
      "viz": {"type": "clock", "params": {"hour": 11, "minute": 0, "noLongHand": true, "label": "11:00"}},
      "options": [3, 6, 12], "answer": 12,
      "hint": "On the hour means the long hand is at the top of the clock." },
    { "prompt": "🔍 Detective: the long hand (minutes) is on the 9. The short hand (hours) is between 6 and 7. What time is it?",
      "viz": {"type": "clock", "params": {"hour": 6, "minute": 45}},
      "options": ["6:45", "9:30", "7:45"], "answer": "6:45",
      "hint": "Read the long hand for the minutes. Read the short hand for the hour." },
    { "prompt": "🔍 Detective: it is quarter past 5. Where does the long hand (minutes) point?",
      "viz": {"type": "clock", "params": {"hour": 5, "minute": 15, "noLongHand": true, "label": "quarter past 5"}},
      "options": [3, 6, 9], "answer": 3,
      "hint": "A quarter past means 15 minutes past the hour. Each number is 5 minutes." }
  ]
});
