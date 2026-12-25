/*!
 * Teaching op — Elapsed time (measurement).
 *
 * Distinct from op-time (which teaches reading a clock). This op teaches
 * how to compute DURATION between two events — a different skill entirely.
 * The core strategy is "counting on" across a timeline, not arithmetic on
 * hour/minute digits (which fails at base-60 boundaries like 2:45 → 3:30).
 *
 * Uses the timeline viz, which lets learners *see* the hops.
 */
(function () {
  MR.Content.registerOp({
    id: "mea-op-elapsed-time",
    moduleId: "measurement",
    label: "Elapsed Time",
    emoji: "⏳",
    tagline: "How long did it take?",
    accent: "#ffb077",
    strategies: [
      {
        id: "hop-in-hours",
        title: "Hop by Hours",
        subtitle: "Count whole hours forward.",
        emoji: "🦘",
        idea: {
          hook: "When the start and end times both land on a clean hour, you just count the hours in between. Bake at 2:00, done at 5:00 — that's 3 hours.",
          viz: { type: "timeline", params: {
            start: "2:00", end: "5:00",
            hops: [
              { from: "2:00", to: "3:00", text: "+1 h" },
              { from: "3:00", to: "4:00", text: "+1 h" },
              { from: "4:00", to: "5:00", text: "+1 h" },
            ],
            label: "3 hours total",
          } },
          caption: "Each hop is one hour. Three hops from 2:00 to 5:00.",
        },
        watchMe: [
          { text: "Story: Raccoon started reading at 9:00. Finished at 12:00. How long was she reading?",
            viz: { type: "timeline", params: { start: "9:00", end: "12:00", hops: [] } } },
          { text: "Hop one hour: 9:00 → 10:00.",
            viz: { type: "timeline", params: {
              start: "9:00", end: "12:00",
              hops: [{ from: "9:00", to: "10:00", text: "+1 h" }],
            } } },
          { text: "Keep hopping: 10 → 11, then 11 → 12.",
            viz: { type: "timeline", params: {
              start: "9:00", end: "12:00",
              hops: [
                { from: "9:00", to: "10:00", text: "+1 h" },
                { from: "10:00", to: "11:00", text: "+1 h" },
                { from: "11:00", to: "12:00", text: "+1 h" },
              ],
              label: "9:00 to 12:00",
            } } },
          { text: "Three hops. Raccoon read for 3 hours.",
            equation: "3 hours" },
        ],
        practice: [
          {
            prompt: "Movie starts at 4:00, ends at 6:00. How long?",
            viz: { type: "timeline", params: { start: "4:00", end: "6:00", ticks: ["5:00"], hops: [] } },
            options: ["1 hour", "2 hours", "3 hours"],
            answer: "2 hours",
            hint: "Hop from hour to hour. Start at 4:00.",
            why: "4:00 to 5:00 to 6:00. That is 2 hops.",
          },
          {
            prompt: "Otter napped from 1:00 to 5:00. How long?",
            viz: { type: "timeline", params: { start: "1:00", end: "5:00", ticks: ["2:00", "3:00", "4:00"], hops: [] } },
            options: ["3 hours", "4 hours", "5 hours"],
            answer: "4 hours",
            hint: "Hop from hour to hour. Start at 1:00.",
            why: "1:00 to 2:00, 3:00, 4:00, 5:00. That is 4 hops.",
          },
        ],
      },
      {
        id: "half-hop",
        title: "Bridge the Half Hour",
        subtitle: "Hop to the next hour first.",
        emoji: "🕧",
        idea: {
          hook: "When start and end aren't clean hours, it's easier to hop to the NEXT hour first, then count whole hours. 'Bridge up' to the tidy number.",
          viz: { type: "timeline", params: {
            start: "2:30", end: "4:30",
            hops: [
              { from: "2:30", to: "3:00", text: "+30min" },
              { from: "3:00", to: "4:00", text: "+1 h" },
              { from: "4:00", to: "4:30", text: "+30min" },
            ],
            label: "30 min + 1 h + 30 min = 2 hours",
          } },
          caption: "Hop to a whole hour first. Hop the whole hours. Then hop the last minutes.",
        },
        watchMe: [
          { text: "Story: Cooking started at 3:45, finished at 5:00. How long?",
            viz: { type: "timeline", params: { start: "3:45", end: "5:00", hops: [] } } },
          { text: "First hop: go to the next whole hour. 3:45 → 4:00 is 15 minutes.",
            viz: { type: "timeline", params: {
              start: "3:45", end: "5:00",
              hops: [{ from: "3:45", to: "4:00", text: "+15min" }],
            } } },
          { text: "Now we're on a whole hour. Hop one more: 4:00 → 5:00 is 1 hour.",
            viz: { type: "timeline", params: {
              start: "3:45", end: "5:00",
              hops: [
                { from: "3:45", to: "4:00", text: "+15min" },
                { from: "4:00", to: "5:00", text: "+1 h" },
              ],
            } } },
          { text: "Total: 15 minutes and 1 hour make 1 hour 15 minutes.",
            equation: "1 hour 15 minutes" },
          { text: "Do not subtract clock times like other numbers. Hop to the next whole hour first." },
        ],
        practice: [
          {
            prompt: "From 2:45 to 4:15 — how long?",
            viz: { type: "timeline", params: {
              start: "2:45", end: "4:15",
              hops: [
                { from: "2:45", to: "3:00" },
                { from: "3:00", to: "4:00" },
                { from: "4:00", to: "4:15" },
              ],
            } },
            options: ["1 hour 15 minutes", "1 hour 30 minutes", "2 hours"],
            answer: "1 hour 30 minutes",
            hint: "First hop to 3:00. Then hop to 4:00. Then hop to 4:15.",
            why: "15 + 60 + 15 = 90 minutes. That is 1 hour 30 minutes.",
          },
          {
            prompt: "Lesson from 9:30 to 10:15. How long?",
            viz: { type: "timeline", params: {
              start: "9:30", end: "10:15",
              hops: [
                { from: "9:30", to: "10:00" },
                { from: "10:00", to: "10:15" },
              ],
            } },
            options: ["30 minutes", "45 minutes", "1 hour"],
            answer: "45 minutes",
            hint: "First hop to 10:00. Then hop to 10:15. Add your hops.",
            why: "30 minutes and 15 minutes make 45 minutes.",
          },
        ],
      },
      {
        id: "end-or-start",
        title: "Finding the End (or Start)",
        subtitle: "Add duration to start, or subtract from end.",
        emoji: "🔚",
        idea: {
          hook: "Sometimes you know when something started and how LONG it took — you need the end time. Just hop forward from the start, one interval at a time.",
          viz: { type: "timeline", params: {
            start: "10:00", end: "11:30",
            hops: [
              { from: "10:00", to: "11:00", text: "+1 h" },
              { from: "11:00", to: "11:30", text: "+30 min" },
            ],
            label: "Start 10:00, then 1 h 30 min later: 11:30",
          } },
          caption: "Know the start? Hop forward to the end. Know the end? Hop back to the start.",
        },
        watchMe: [
          { text: "Question: if soccer starts at 2:00 and lasts 1 hour 30 minutes, when does it end?",
            viz: { type: "timeline", params: { start: "2:00", end: "3:30", hops: [], hide: ["3:30"] } } },
          { text: "Hop an hour from 2:00 to 3:00.",
            viz: { type: "timeline", params: {
              start: "2:00", end: "3:30",
              hops: [{ from: "2:00", to: "3:00", text: "+1 h" }], hide: ["3:30"],
            } } },
          { text: "Now hop 30 more minutes: 3:00 → 3:30.",
            viz: { type: "timeline", params: {
              start: "2:00", end: "3:30",
              hops: [
                { from: "2:00", to: "3:00", text: "+1 h" },
                { from: "3:00", to: "3:30", text: "+30 min" },
              ],
            } } },
          { text: "Soccer ends at 3:30.",
            equation: "2:00 → 3:00 → 3:30" },
        ],
        practice: [
          {
            prompt: "Story time starts at 7:00 and lasts 45 minutes. When does it end?",
            viz: { type: "timeline", params: { start: "7:00", end: "7:45", hops: [{ from: "7:00", to: "7:45" }] } },
            options: ["7:30", "7:45", "8:00"],
            answer: "7:45",
            hint: "Start at 7:00. Hop 45 minutes forward.",
          },
          {
            prompt: "Painting took 2 hours and was finished at 5:00. When did it start?",
            viz: { type: "timeline", params: { start: "3:00", end: "5:00", hops: [{ from: "3:00", to: "4:00" }, { from: "4:00", to: "5:00" }] } },
            options: ["2:00", "3:00", "4:00"],
            answer: "3:00",
            hint: "Work backwards: subtract 2 hours from 5:00.",
          },
        ],
      },
      {
        id: "read-two-analog",
        title: "Read Two Clocks — Analog",
        subtitle: "Read each clock face, then count hops.",
        emoji: "🕰️",
        idea: {
          hook: "Sometimes the START and the END are drawn as clock faces instead of written as numbers. Read each clock first. The short hand shows the hour. The long hand shows the minutes (count by 5s). THEN use the same hopping strategy to count the gap.",
          viz: { type: "clockPair", params: {
            mode: "analog",
            start: { hour: 2, minute: 0 },
            end: { hour: 5, minute: 0 },
            startLabel: "Starts", endLabel: "Ends",
            arrowText: "?",
            label: "Same shape, same strategy — you just read the faces first.",
          } },
          caption: "Step 1: read each clock. Step 2: hop from start to end.",
        },
        watchMe: [
          { text: "Look at the two clocks. What time does each one show?",
            viz: { type: "clockPair", params: {
              mode: "analog",
              start: { hour: 9, minute: 0 },
              end: { hour: 12, minute: 0 },
              startLabel: "Start", endLabel: "End",
            } } },
          { text: "Left clock: short hand on 9, long hand on 12 → 9:00. Right clock: short hand on 12, long hand on 12 → 12:00." },
          { text: "Now draw the timeline in your head: 9:00 → 12:00. Hop whole hours: 9→10→11→12.",
            viz: { type: "timeline", params: {
              start: "9:00", end: "12:00",
              hops: [
                { from: "9:00", to: "10:00", text: "+1 h" },
                { from: "10:00", to: "11:00", text: "+1 h" },
                { from: "11:00", to: "12:00", text: "+1 h" },
              ],
            } } },
          { text: "Three hops. The gap between the two clocks is 3 hours.",
            equation: "9:00 → 12:00: 3 hours" },
          { text: "Tricky part to watch: if the LONG hand moved too, you'll have extra minutes. Let's try one.",
            viz: { type: "clockPair", params: {
              mode: "analog",
              start: { hour: 3, minute: 15 },
              end: { hour: 4, minute: 45 },
              startLabel: "Start", endLabel: "End",
            } } },
          { text: "The clocks read 3:15 and 4:45. Bridge up to 4:00: that is 45 minutes. Then 45 more minutes to 4:45. The total is 1 hour 30 minutes.",
            viz: { type: "timeline", params: { start: "3:15", end: "4:45", hops: [{ from: "3:15", to: "4:00", text: "+45min" }, { from: "4:00", to: "4:45", text: "+45min" }] } },
            equation: "45 min + 45 min = 1 h 30 min" },
        ],
        practice: [
          {
            prompt: "How long between these two clocks?",
            viz: { type: "clockPair", params: {
              mode: "analog",
              start: { hour: 4, minute: 0 },
              end: { hour: 7, minute: 0 },
              startLabel: "Start", endLabel: "End",
            } },
            options: ["2 hours", "3 hours", "4 hours"],
            answer: "3 hours",
            hint: "Read both clocks first. Then hop from hour to hour.",
            why: "From 4:00 hop to 5:00, 6:00, 7:00. That is 3 hours.",
          },
          {
            prompt: "How long between these two clocks?",
            viz: { type: "clockPair", params: {
              mode: "analog",
              start: { hour: 8, minute: 30 },
              end: { hour: 10, minute: 0 },
              startLabel: "Start", endLabel: "End",
            } },
            options: ["1 hour", "1 hour 30 minutes", "2 hours"],
            answer: "1 hour 30 minutes",
            hint: "Read both clocks first. Hop to the next full hour. Then hop to the end.",
            why: "8:30 → 9:00 is 30 minutes. 9:00 → 10:00 is 1 hour.",
          },
        ],
      },
      {
        id: "read-two-digital",
        title: "Read Two Clocks — Digital",
        subtitle: "Read both times. Then hop from start to end.",
        emoji: "🔢",
        idea: {
          hook: "Digital clocks show the time in numbers. To find how long it took, hop from the start time to the end time.",
          viz: { type: "clockPair", params: {
            mode: "digital",
            start: { hour: 2, minute: 45 },
            end: { hour: 4, minute: 15 },
            startLabel: "Starts", endLabel: "Ends",
            arrowText: "?",
          } },
          caption: "Start at 2:45. Hop to 4:15.",
        },
        watchMe: [
          { text: "Start: 2:45. End: 4:15. Let's hop from one to the other.",
            viz: { type: "clockPair", params: {
              mode: "digital",
              start: { hour: 2, minute: 45 },
              end: { hour: 4, minute: 15 },
              startLabel: "Start", endLabel: "End",
            } } },
          { text: "Hop to the next whole hour. 2:45 → 3:00 is 15 minutes.",
            viz: { type: "timeline", params: {
              start: "2:45", end: "4:15",
              hops: [{ from: "2:45", to: "3:00", text: "+15 min" }],
            } } },
          { text: "Hop the whole hour. 3:00 → 4:00 is 1 hour.",
            viz: { type: "timeline", params: {
              start: "2:45", end: "4:15",
              hops: [
                { from: "2:45", to: "3:00", text: "+15 min" },
                { from: "3:00", to: "4:00", text: "+1 h" },
              ],
            } } },
          { text: "Hop the last minutes. 4:00 → 4:15 is 15 minutes.",
            viz: { type: "timeline", params: {
              start: "2:45", end: "4:15",
              hops: [
                { from: "2:45", to: "3:00", text: "+15 min" },
                { from: "3:00", to: "4:00", text: "+1 h" },
                { from: "4:00", to: "4:15", text: "+15 min" },
              ],
              label: "15 + 60 + 15 = 90 min. That is 1 h 30 min.",
            } } },
          { text: "Add the hops: 15 + 60 + 15 = 90 minutes. That is 1 hour 30 minutes.",
            equation: "1 h 30 min" },
        ],
        practice: [
          {
            prompt: "How long from the first digital time to the second?",
            viz: { type: "clockPair", params: {
              mode: "digital",
              start: { hour: 6, minute: 50 },
              end: { hour: 7, minute: 20 },
              startLabel: "Start", endLabel: "End",
            } },
            options: ["20 minutes", "30 minutes", "1 hour 10 minutes"],
            answer: "30 minutes",
            hint: "First hop to 7:00. Then hop to 7:20. Add your hops.",
            why: "10 minutes and 20 minutes make 30 minutes.",
          },
          {
            prompt: "How long from the first digital time to the second?",
            viz: { type: "clockPair", params: {
              mode: "digital",
              start: { hour: 1, minute: 15 },
              end: { hour: 3, minute: 45 },
              startLabel: "Start", endLabel: "End",
            } },
            options: ["2 hours", "2 hours 30 minutes", "3 hours 30 minutes"],
            answer: "2 hours 30 minutes",
            hint: "Hop by full hours first: 1:15, 2:15, … Then hop the minutes that are left.",
            why: "1:15 → 3:15 is 2 hours. 3:15 → 3:45 is 30 minutes.",
          },
        ],
      },
      {
        id: "match-analog-digital",
        title: "Same Time, Two Shapes",
        subtitle: "Analog ↔ Digital — same instant.",
        emoji: "🔁",
        idea: {
          hook: "Analog clocks and digital clocks tell the SAME time in different shapes. If you can translate between them, you can solve elapsed-time questions no matter which picture you see.",
          viz: { type: "clockPair", params: {
            mode: "mixed",
            start: { hour: 3, minute: 30 },
            end: { hour: 3, minute: 30 },
            startLabel: "Analog", endLabel: "Digital",
            arrowText: "same",
            label: "3:30 shown two ways.",
          } },
          caption: "Short hand between 3 and 4, long hand on 6 (30 minutes): 3:30.",
        },
        watchMe: [
          { text: "Same moment, two shapes. The round (analog) clock has its long hand on 3: 15 minutes. The digital clock shows 7:15.",
            viz: { type: "clockPair", params: {
              mode: "mixed",
              start: { hour: 7, minute: 15 },
              end: { hour: 7, minute: 15 },
              startLabel: "Analog", endLabel: "Digital",
              arrowText: "same",
            } } },
          { text: "Translation rule: the long hand's NUMBER × 5 = the minutes. Long hand on 3 → 15 minutes. Long hand on 6 → 30 minutes. Long hand on 9 → 45 minutes." },
          { text: "Now use the translation to solve elapsed time. Analog start reads 5:00; digital end reads 6:45. How long?",
            viz: { type: "clockPair", params: {
              mode: "mixed",
              start: { hour: 5, minute: 0 },
              end: { hour: 6, minute: 45 },
              startLabel: "Start", endLabel: "End",
            } } },
          { text: "5:00 → 6:00 is 1 hour. 6:00 → 6:45 is 45 minutes. Total: 1 hour 45 minutes.",
            viz: { type: "timeline", params: {
              start: "5:00", end: "6:45",
              hops: [
                { from: "5:00", to: "6:00", text: "+1 h" },
                { from: "6:00", to: "6:45", text: "+45 min" },
              ],
              label: "1 h 45 min",
            } } },
          { text: "Two shapes, one answer. The timeline works either way.",
            equation: "1 h 45 min" },
        ],
        practice: [
          {
            prompt: "The analog clock on the left shows the START. The digital clock on the right shows the END. How long between them?",
            viz: { type: "clockPair", params: {
              mode: "mixed",
              start: { hour: 10, minute: 0 },
              end: { hour: 12, minute: 30 },
              startLabel: "Start", endLabel: "End",
            } },
            options: ["2 hours", "2 hours 30 minutes", "3 hours"],
            answer: "2 hours 30 minutes",
            hint: "Read both clocks first. Hop by full hours. Then hop the minutes that are left.",
            why: "10:00 → 12:00 is 2 hours. 12:00 → 12:30 is 30 minutes.",
          },
          {
            prompt: "Which digital time matches this analog clock?",
            viz: { type: "clock", params: { hour: 4, minute: 45 } },
            options: ["4:15", "4:45", "9:20"],
            answer: "4:45",
            hint: "Read the long hand first. Then look at the short hand. Is it at the 5 yet?",
            why: "The long hand is on 9: 45 minutes. The short hand is almost at 5, but not there yet. So the hour is still 4.",
          },
        ],
      },
    ],
  });
})();
