/*!
 * Teaching op — Telling time (measurement).
 */
(function () {
  MR.Content.registerOp({
    id: "mea-op-time",
    moduleId: "measurement",
    label: "Telling Time",
    emoji: "⏰",
    tagline: "What time is it?",
    accent: "#a78bfa",
    strategies: [
      {
        id: "hour-hand",
        title: "The Hour Hand",
        subtitle: "Short hand points to the hour.",
        emoji: "🕒",
        idea: {
          hook: "The short hand tells the hour. When it points to 3 and the long hand points to 12, it is exactly 3 o'clock.",
          viz: { type: "clock", params: { hour: 3, minute: 0, label: "3 o'clock" } },
        },
        watchMe: [
          { text: "The short hand points to 7. So the hour is 7.",
            viz: { type: "clock", params: { hour: 7, minute: 0 } } },
          { text: "The long hand is on 12. That means no extra minutes — it's exactly o'clock." },
          { text: "So the time is 7:00.",
            equation: "7:00" },
        ],
        practice: [
          {
            prompt: "What time is it?",
            viz: { type: "clock", params: { hour: 5, minute: 0 } },
            options: ["4:00", "5:00", "6:00"],
            answer: "5:00",
            hint: "The long hand is on 12. Which number does the short hand point to?",
            why: "The long hand on 12 means a full hour. The short hand is on 5.",
          },
          {
            prompt: "What time is it?",
            viz: { type: "clock", params: { hour: 11, minute: 0 } },
            options: ["10:00", "11:00", "12:00"],
            answer: "11:00",
            hint: "The long hand is on 12. Which number does the short hand point to?",
            why: "The long hand on 12 means a full hour. The short hand is on 11.",
          },
        ],
      },
      {
        id: "minute-hand",
        title: "The Minute Hand",
        subtitle: "Long hand, count by 5s.",
        emoji: "🕖",
        idea: {
          hook: "The long hand points to minutes. Every number is 5 minutes apart. Count by 5s around the clock.",
          viz: { type: "clock", params: { hour: 2, minute: 30, label: "2:30 — half past 2" } },
        },
        watchMe: [
          { text: "The short hand is between 3 and 4, just past 3.",
            viz: { type: "clock", params: { hour: 3, minute: 15 } } },
          { text: "The long hand is on 3. Count by 5s: 5, 10, 15. That's 15 minutes." },
          { text: "So the time is 3:15.",
            equation: "3:15" },
        ],
        practice: [
          {
            prompt: "What time is it?",
            viz: { type: "clock", params: { hour: 6, minute: 30 } },
            options: ["6:15", "6:30", "6:45"],
            answer: "6:30",
            hint: "The long hand is on 6. That is half past. Which hour did the short hand pass?",
            why: "The short hand passed 6. The long hand on 6 means 30 minutes.",
          },
          {
            prompt: "What time is it?",
            viz: { type: "clock", params: { hour: 4, minute: 45 } },
            options: ["4:15", "4:30", "4:45"],
            answer: "4:45",
            hint: "Read the long hand first. Count by 5s up to the 9.",
            why: "The long hand is on 9: 45 minutes. The short hand is not at 5 yet. So the hour is 4."
          },
        ],
      },
      {
        id: "reverse-time",
        title: "Reverse — Match the Clock to the Time",
        subtitle: "Given a time, find the clock.",
        emoji: "🔍",
        idea: {
          hook: "Now run the rule backwards. Given the time in words or digits, you should be able to PICTURE where each hand sits. Long hand for minutes, short hand for hours.",
          viz: { type: "clock", params: { hour: 9, minute: 0, label: "9:00" } },
          caption: "9:00 — short hand on 9, long hand on 12.",
        },
        watchMe: [
          { text: "Where does the long hand go at 6:30?",
            viz: { type: "clock", params: { hour: 6, minute: 30 } } },
          { text: "Half past means the long hand is on 6. Short hand sits between 6 and 7.",
            equation: "6:30 → long hand on 6" },
          { text: "Detective: what time does this clock show?",
            viz: { type: "clock", params: { hour: 4, minute: 15 } } },
          { text: "Short hand just past 4: the hour is 4. Long hand on 3: 15 minutes. So 4:15.",
            equation: "Long hand on 3 → 15 minutes" },
        ],
        practice: [
          { prompt: "What time does this clock show?",
            viz: { type: "clock", params: { hour: 2, minute: 0 } },
            options: ["1:55", "2:00", "12:10"], answer: "2:00",
            hint: "Which number does the short hand point to? Where is the long hand?",
            why: "The short hand is on 2. The long hand is on 12. It is exactly 2 o'clock." },
          { prompt: "Drag the long hand to make 7:30. Where does it land?",
            viz: { type: "interactiveClock", params: { startHour: 7, startMinute: 0, targetHour: 7, targetMinute: 30, label: "Drag the long purple hand." } },
            options: ["on 6", "on 12", "on 3"], answer: "on 6",
            hint: "Drag the long hand to the bottom of the clock. Which number is it on?" },
          { prompt: "What time does this clock show?",
            viz: { type: "clock", params: { hour: 8, minute: 45 } },
            options: ["8:09", "8:45", "9:40"], answer: "8:45",
            hint: "Read the long hand first. Then look at the short hand. Is it at the 9 yet?",
            why: "The long hand is on 9: 45 minutes. The short hand is almost at 9, but not there yet. So the hour is still 8." },
        ],
      },
    ],
  });
})();
