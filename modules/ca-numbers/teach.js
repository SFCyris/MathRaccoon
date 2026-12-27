/*!
 * Big Number Trail · Teaching Corner (California grade 4: 4.OA, 4.NBT).
 * Written with the short forms of core/author.js.
 */
(function () {
  const { v, q, lesson } = MR.Author;
  const op = (id, label, emoji, tagline, accent, strategies) => MR.Content.registerOp({ id, moduleId: "ca-numbers", label, emoji, tagline, accent, strategies });
  const chart = (numbers, more) => v("placeChart", { numbers, ...more });
  const line = (params) => v("trailLine", { scale: { comma: true }, ...params });
  const column = (top, o, bottom, more) => v("columnSum", { top, bottom, op: o, ...more });
  const box = (rows, cols, cells, more) => v("areaModel", { rows, cols, ...(cells && { cells }), ...more });
  const bars = (n1, s, n2, big, times, solid) => v("timesBars", { small: { name: n1, value: s }, big: { name: n2, value: big }, times, solid });
  const only = (name, value, times) => v("timesBars", { small: { name, value }, times, first: true });
  const strip = (of, more) => v("multipleStrip", { of, upto: 10, ...more });
  const steps = (start, ...list) => v("steps", { start, steps: list.map(([d, why, now]) => ({ do: d, why, now })) });
  const eq = (text) => v("richText", { html: `<b class="g4-eq">${text.replace(/\bn\b/, "<i>n</i>")}</b>` });

  // ==== Big numbers (4.NBT.1, 4.NBT.2) =====================================
  op("ca-num-op-big-numbers", "Big Numbers", "🔢", "Read, write and compare numbers up to one million.", "#7dd3fc", [
    lesson("places", "Ten Times Bigger", "One place to the left: 10 times as much.", "↕",
      ["Every digit sits in a <strong>place</strong>. One place to the left is worth <strong>10 times</strong> as much.", chart([700, 7000, 70000], { times: true }), "The 7 moves left. Each time it is worth 10 times as much."],
      [["Here is <strong>345,210</strong>. Look at the 4. It is in the <strong>ten thousands</strong> place.", chart([345210], { mark: 10000 })],
        ["4 ten thousands is 40,000. So this 4 is worth <strong>40,000</strong>.", null, "4 × 10,000 = 40,000"],
        ["Look at the 5 next to it. It is in the <strong>thousands</strong> place. It is worth <strong>5,000</strong>.", chart([345210], { mark: 1000 }), "5 × 1,000 = 5,000"]],
      [q("What is the <strong>8</strong> worth?", chart([82350], { mark: 10000 }), ["8", "8,000", "80,000", "800,000"], "80,000", "Read the small number above the digit. Then read the colored name.", "8 ten thousands is 80,000."),
        q("What is the <strong>6</strong> worth?", chart([706120], { mark: 1000 }), ["60", "600", "6,000", "60,000"], "6,000", "Read the small number above the digit. Then read the colored name.", "6 thousands is 6,000."),
        q("Which number is <strong>10 times</strong> as much as 3,000?", chart([3000], { places: 6 }), ["300", "3,010", "30,000", "300,000"], "30,000", "Move the 3 one place to the left.", "3,000 × 10 = 30,000.", { after: chart([3000, 30000], { times: true }) })]),
    lesson("read-write", "Read in Two Parts", "Say the part before the comma. Then the rest.", "🔤",
      ["The comma cuts a big number into two parts. Read the first part and say <strong>thousand</strong>. Then read the second part.", chart([345210]), "345 thousand, 210"],
      [["Read <strong>62,508</strong>. The part before the comma is <strong>62</strong>. Say: sixty-two <strong>thousand</strong>.", chart([62508], { places: 5 })],
        ["The part after the comma is <strong>508</strong>. Say: five hundred eight. Together: sixty-two thousand, five hundred eight."],
        ["Now write <strong>forty thousand, two hundred six</strong>. No tens? Write a <strong>0</strong> there. After the comma there are always 3 digits.", chart([40206], { mark: 10 })]],
      [q("Which number is <strong>twelve thousand, three hundred five</strong>?", chart([""], { places: 5 }), ["1,235", "12,305", "12,350", "123,005"], "12,305", "Write 12. Then a comma. Then three digits.", "There are no tens, so a 0 stands there: 12,305.", { after: chart([12305], { places: 5 }) }),
        q("How do you read <strong>400,060</strong>?", chart([400060]), ["four hundred thousand, sixty", "four thousand, sixty", "forty thousand, sixty", "four hundred thousand, six hundred"], "four hundred thousand, sixty", "Read the part before the comma first.", "Before the comma: 400 thousand. After the comma: 60."),
        q("Which number is 50,000 + 700 + 3?", chart([""], { places: 5 }), ["5,703", "50,703", "50,730", "57,003"], "50,703", "Put each part into its place. Empty places get a 0.", "5 ten thousands, 0 thousands, 7 hundreds, 0 tens, 3 ones: 50,703.", { after: chart([50703], { places: 5 }) })]),
    lesson("compare-big", "Which Is Bigger?", "Start at the left.", "🆚",
      ["To compare two numbers, start at the <strong>left</strong>. The first place that is different decides.", chart([52430, 52340], { mark: 100 }), "4 hundreds is more than 3 hundreds. So 52,430 is bigger."],
      [["Compare <strong>198,700</strong> and <strong>200,100</strong>. Start at the left: 1 and 2. They are different.", chart([198700, 200100], { mark: 100000 })],
        ["2 is more than 1. So 200,100 is bigger. The other digits do not matter any more.", null, "198,700 &lt; 200,100"],
        ["The sign opens to the bigger number: <strong>&lt;</strong> means “is less than”. <strong>&gt;</strong> means “is greater than”."]],
      [q("Which number is <strong>bigger</strong>?", chart([64820, 64280]), ["64,820", "64,280"], "64,820", "Start at the left. Where are the digits different?", "The hundreds are different: 8 is more than 2."),
        q("Which sign is right? 305,100 ___ 350,100", chart([305100, 350100]), ["&lt;", "&gt;", "="], "&lt;", "Start at the left. Which place is the first that is different?", "305,100 is less than 350,100. The sign opens to the bigger number."),
        q("Which sign is right? 90,250 ___ 90,205", chart([90250, 90205]), ["&lt;", "&gt;", "="], "&gt;", "Find the first place that is different.", "The tens are different: 5 is more than 0. So 90,250 is greater.")]),
  ]);

  // ==== Rounding (4.NBT.3) =================================================
  op("ca-num-op-round-big", "Rounding Big Numbers", "🎯", "Find the near, easy number.", "#fda4af", [
    lesson("nearest", "Which End Is Nearer?", "Use the number line.", "📏",
      ["Rounding makes a number <strong>easy</strong>. To the nearest <strong>ten thousand</strong> means: go to the ten thousand that is closest.", line({ min: 40000, max: 50000, step: 1000, big: 10000, points: [{ at: 46300 }], print: [40000, 50000] }), "46,300 is nearer to 50,000 than to 40,000."],
      [["Round <strong>43,200</strong> to the nearest ten thousand. It lies between <strong>40,000</strong> and <strong>50,000</strong>.", line({ min: 40000, max: 50000, step: 1000, big: 10000, points: [{ at: 43200 }], print: [40000, 50000] })],
        ["The middle is <strong>45,000</strong>. 43,200 comes before the middle.", line({ min: 40000, max: 50000, step: 1000, big: 5000, points: [{ at: 43200 }], print: [40000, 45000, 50000] })],
        ["So it is nearer to 40,000. We round <strong>down</strong>.", null, "43,200 → 40,000"],
        ["A number that is <strong>exactly in the middle</strong> goes up: 45,000 → 50,000.", line({ min: 40000, max: 50000, step: 1000, big: 5000, points: [{ at: 45000 }], print: [40000, 50000] })]],
      [q("Round 67,000 to the nearest <strong>ten thousand</strong>.", line({ min: 60000, max: 70000, step: 1000, big: 5000, points: [{ at: 67000 }], print: [60000, 65000, 70000] }), ["60,000", "65,000", "70,000"], "70,000", "Is it before or after the middle?", "67,000 comes after the middle, so it is nearer to 70,000."),
        q("Round 8,240 to the nearest <strong>thousand</strong>.", line({ min: 8000, max: 9000, step: 100, big: 500, points: [{ at: 8240 }], print: [8000, 8500, 9000] }), ["8,000", "8,200", "9,000"], "8,000", "Is it before or after the middle?", "8,240 comes before 8,500, so it is nearer to 8,000."),
        q("Round 350,000 to the nearest <strong>hundred thousand</strong>.", line({ min: 300000, max: 400000, step: 10000, big: 50000, points: [{ at: 350000 }], print: [300000, 400000] }), ["300,000", "350,000", "400,000"], "400,000", "It is exactly in the middle. What do we do then?", "Exactly in the middle goes up: 400,000.")]),
    lesson("look-right", "Look One Place Right", "One digit decides.", "👆",
      ["No line? Find the place you round to. Then look at the digit <strong>one place to the right</strong>. 5 or more: go up. 4 or less: stay.", chart([46300], { mark: 1000 }), "Round to ten thousands: look at the 6. It is 5 or more, so go up to 50,000."],
      [["Round <strong>72,845</strong> to the nearest <strong>thousand</strong>. The 2 is in the thousands place.", chart([72845], { mark: 1000 })],
        ["Look one place to the right. There is an <strong>8</strong>. That is 5 or more.", chart([72845], { mark: 100 })],
        ["So the 2 goes up to 3. All places to the right become 0.", chart([73000], { mark: 1000 }), "72,845 → 73,000"]],
      [q("Round 38,410 to the nearest <strong>thousand</strong>. Which digit decides?", chart([38410]), ["the 3", "the 8", "the 4", "the 1"], "the 4", "Find the thousands. Then go one place to the right.", "The 8 is in the thousands place. The 4 is one place to the right."),
        q("Round 38,410 to the nearest <strong>thousand</strong>.", chart([38410], { mark: 100 }), ["38,000", "38,400", "39,000", "40,000"], "38,000", "The 4 decides. Is it 5 or more?", "4 is less than 5, so the 8 stays: 38,000."),
        q("Round 164,900 to the nearest <strong>ten thousand</strong>.", chart([164900], { mark: 1000 }), ["100,000", "160,000", "165,000", "170,000"], "160,000", "The digit in the thousands place decides.", "The 4 is less than 5, so the 6 stays: 160,000.")]),
  ]);

  // ==== Adding and subtracting (4.NBT.4) ===================================
  op("ca-num-op-add-sub-big", "Big Sums", "➕", "Add and subtract in columns.", "#6ee7b7", [
    lesson("carry", "Add in Columns", "10 in one place makes 1 in the next.", "➕",
      ["Write the numbers so that the <strong>same places</strong> stand under each other. Start with the <strong>ones</strong>.", column(4582, "+", 1739, { result: "6321", carry: [1, 1, 1, ""] }), "A small 1 on top came from the column on its right."],
      [["Ones: 2 + 9 = 11. That is 1 ten and <strong>1 one</strong>. Write 1. The ten goes one place to the left.", column(4582, "+", 1739, { result: "???1", carry: ["", "", 1, ""], lit: 0 })],
        ["Tens: 1 + 8 + 3 = 12. Write <strong>2</strong>. The other 1 goes to the hundreds.", column(4582, "+", 1739, { result: "??21", carry: ["", 1, 1, ""], lit: 1 })],
        ["Hundreds: 1 + 5 + 7 = 13. Write <strong>3</strong>. The 1 goes to the thousands.", column(4582, "+", 1739, { result: "?321", carry: [1, 1, 1, ""], lit: 2 })],
        ["Thousands: 1 + 4 + 1 = 6. Done!", column(4582, "+", 1739, { result: "6321", carry: [1, 1, 1, ""], lit: 3 }), "4,582 + 1,739 = 6,321"]],
      [q("Ones: 7 + 8 = 15. What do you write <strong>under the ones</strong>?", column(2647, "+", 1528, { lit: 0, result: "????" }), ["1", "5", "8", "15"], "5", "15 is 1 ten and some ones. How many ones?", "15 is 1 ten and 5 ones. Write the 5. The ten goes one place to the left.",
        { after: column(2647, "+", 1528, { lit: 0, result: "???5", carry: ["", "", 1, ""] }) }),
        q("What is 2,647 + 1,528?", column(2647, "+", 1528), ["3,165", "4,165", "4,175", "5,175"], "4,175", "Start with the ones: 7 + 8 = 15.", "Do not forget the traded 1s: 2,647 + 1,528 = 4,175."),
        q("What is 36,250 + 8,400?", column(36250, "+", 8400), ["34,650", "44,650", "45,650", "120,250"], "44,650", "Put 8 under the thousands, not under the 3.", "6 thousands + 8 thousands = 14 thousands. So 36,250 + 8,400 = 44,650.")]),
    lesson("trade", "Subtract in Columns", "Not enough? Trade.", "➖",
      ["Is the top digit too small? <strong>Trade 1</strong> from the next place. It becomes <strong>10</strong> here.", column(6325, "-", 1840, { result: "4485", cross: { 0: 5, 1: 12, 2: 12 } }), "The top number is still worth the same. It is only split in a new way."],
      [["Ones: 5 − 0 = <strong>5</strong>. Easy.", column(6325, "-", 1840, { result: "???5", lit: 0 })],
        ["Tens: 2 − 4? Not enough. Trade 1 hundred for 10 tens. Now there are 12 tens. 12 − 4 = <strong>8</strong>.", column(6325, "-", 1840, { result: "??85", cross: { 1: 2, 2: 12 }, lit: 1 })],
        ["Hundreds: 2 − 8? Not enough. Trade 1 thousand for 10 hundreds. 12 − 8 = <strong>4</strong>.", column(6325, "-", 1840, { result: "?485", cross: { 0: 5, 1: 12, 2: 12 }, lit: 2 })],
        ["Thousands: 5 − 1 = <strong>4</strong>. Check with adding: 4,485 + 1,840 = 6,325.", column(6325, "-", 1840, { result: "4485", cross: { 0: 5, 1: 12, 2: 12 }, lit: 3 }), "6,325 − 1,840 = 4,485"]],
      [q("Tens: 3 − 7. What do you do?", column(4538, "-", 1275, { result: "???3", lit: 1 }), ["Trade 1 hundred for 10 tens.", "Turn it around: 7 − 3.", "Write 0."], "Trade 1 hundred for 10 tens.", "There is not enough on top.", "Now there are 13 tens: 13 − 7 = 6.",
        { after: column(4538, "-", 1275, { result: "??63", cross: { 1: 4, 2: 13 }, lit: 1 }) }),
        q("What is 4,538 − 1,275?", column(4538, "-", 1275), ["3,263", "3,343", "3,363", "5,813"], "3,263", "Trade 1 hundred for 10 tens.", "13 tens − 7 tens = 6 tens. 4 hundreds − 2 hundreds = 2 hundreds. The answer is 3,263."),
        q("What is 5,000 − 2,400?", column(5000, "-", 2400), ["2,600", "3,400", "3,600", "7,400"], "2,600", "Trade 1 thousand for 10 hundreds.", "10 hundreds − 4 hundreds = 6 hundreds. 4 thousands − 2 thousands = 2 thousands.")]),
    lesson("across-zero", "Trade Across a Zero", "The next place is empty? Go one more.", "🔁",
      ["Sometimes the next place has a <strong>0</strong>. There is nothing to trade there. Go <strong>one more place</strong> to the left and trade there first.", column(9406, "-", 3178, { lit: 0 }), "6 − 8 is not enough. The tens are 0. So the trade starts at the 4 hundreds."],
      [["<strong>First trade:</strong> 1 hundred for 10 tens. 4 hundreds become 3. Now there are 10 tens.", column(9406, "-", 3178, { cross: { 1: 3, 2: 10 }, lit: 1 })],
        ["<strong>Second trade:</strong> 1 ten for 10 ones. 10 tens become 9. Now there are 16 ones. 16 − 8 = <strong>8</strong>.", column(9406, "-", 3178, { result: "???8", cross: { 1: 3, 2: 9, 3: 16 }, lit: 0 })],
        ["The rest is easy: 9 − 7 = 2. 3 − 1 = 2. 9 − 3 = 6.", column(9406, "-", 3178, { result: "6228", cross: { 1: 3, 2: 9, 3: 16 } }), "9,406 − 3,178 = 6,228"]],
      [q("Ones: 2 − 5 is not enough. The tens are 0. What do you trade <strong>first</strong>?", column(6302, "-", 1145, { lit: 0, result: "????" }), ["1 hundred for 10 tens", "1 ten for 10 ones", "1 thousand for 10 ones"], "1 hundred for 10 tens", "There are no tens to trade. Go one more place to the left.", "The next place is the hundreds. First trade 1 hundred for 10 tens. Then trade 1 ten for 10 ones.",
        { after: column(6302, "-", 1145, { cross: { 1: 2, 2: 10 }, lit: 1, result: "????" }) }),
        q("What is 6,302 − 1,145?", column(6302, "-", 1145), ["5,157", "5,167", "5,243", "5,257"], "5,157", "Trade 1 hundred for 10 tens. Then trade 1 ten for 10 ones.", "12 − 5 = 7. 9 − 4 = 5. 2 − 1 = 1. 6 − 1 = 5. The answer is 5,157.",
          { after: column(6302, "-", 1145, { result: "5157", cross: { 1: 2, 2: 9, 3: 12 } }) }),
        q("What is 4,000 − 1,650?", column(4000, "-", 1650), ["2,350", "2,450", "3,350", "3,650"], "2,350", "Tens: 0 − 5. The hundreds are 0 too. Start at the thousands.", "10 tens − 5 tens = 5 tens. 9 hundreds − 6 hundreds = 3 hundreds. 3 thousands − 1 thousand = 2 thousands.",
          { after: column(4000, "-", 1650, { result: "2350", cross: { 0: 3, 1: 9, 2: 10 } }) })]),
  ]);

  // ==== Times as many (4.OA.1, 4.OA.2) =====================================
  op("ca-num-op-times-as-many", "Times as Many", "🪜", "Compare with ×.", "#f4c77a", [
    lesson("bars", "Copy the Bar", "4 times as long: lay the bar down 4 times.", "🪜",
      ["<strong>4 times as many</strong> means: take the small amount 4 times.", bars("Slug", 8, "Snake", 32, 4), "The slug is 8 inches. The snake is 4 times as long: 32 inches."],
      [["A fox weighs 5 pounds. A bobcat weighs <strong>6 times</strong> as much. Draw the fox bar once.", only("Fox", 5, 6)],
        ["Lay the same bar down 6 times for the bobcat. Each part is 5 pounds.", bars("Fox", 5, "Bobcat", "?", 6)],
        ["Multiply: 6 × 5 = 30. The bobcat weighs <strong>30 pounds</strong>.", bars("Fox", 5, "Bobcat", 30, 6), "6 × 5 = 30"]],
      [q("Mia has 7 shells. Leo has <strong>3 times as many</strong>. How many does Leo have?", bars("Mia", 7, "Leo", "?", 3), ["10", "14", "21", "28"], "21", "Count the parts of Leo's bar. Each one is 7.", "3 × 7 = 21."),
        q("A tree is 40 feet tall. That is <strong>5 times as tall</strong> as a bush. How tall is the bush?", bars("Bush", "?", "Tree", 40, 5), ["8", "35", "45", "200"], "8", "40 is cut into 5 equal parts.", "40 ÷ 5 = 8. Check: 5 × 8 = 40.", { suffix: "ft", after: bars("Bush", 8, "Tree", 40, 5) }),
        q("Red: 6 kites. Blue: 24 kites. Blue has <strong>how many times</strong> as many?", bars("Red", 6, "Blue", 24, 4, true), ["3", "4", "18", "30"], "4", "How many bars of 6 fit into 24?", "4 × 6 = 24. So blue has 4 times as many.", { after: bars("Red", 6, "Blue", 24, 4) })]),
    lesson("times-or-more", "Times or More?", "One word changes the story.", "⚖️",
      ["“3 <strong>times as many</strong>” and “3 <strong>more</strong>” are not the same.", v("compareBars", { a: { name: "3 times 6", value: 18 }, b: { name: "3 more", value: 9 }, gap: null }), "Start with 6. 3 times as many is 18. 3 more is only 9."],
      [["Ana has 6 stickers. Ben has <strong>3 more</strong>. Add 3 to the 6.", v("barModel", { whole: 9, parts: [{ value: 6, label: "6" }, { value: 3, label: "3" }] }), "6 + 3 = 9"],
        ["Cam has <strong>3 times as many</strong> as Ana. Take the 6 three times.", bars("Ana", 6, "Cam", 18, 3), "3 × 6 = 18"],
        ["<strong>Careful!</strong> Sometimes you know the <strong>big</strong> amount. “Dan has 18. That is 3 times as many as Eva has.” Cut the 18 into 3 equal parts.", bars("Eva", "?", "Dan", 18, 3), "18 ÷ 3 = 6"],
        ["So one word is not enough. Always ask: do I look for the <strong>small</strong> amount or the <strong>big</strong> one?", bars("Eva", 6, "Dan", 18, 3)]],
      [q("Zoe has 5 pens. Max has <strong>4 more</strong>. How many does Max have?", v("barModel", { parts: [{ value: 5, label: "5" }, { value: 4, label: "4" }] }), ["1", "9", "20", "54"], "9", "Is it “4 more” or “4 times”?", "Max has 5 pens and 4 more: 5 + 4 = 9."),
        q("Zoe has 5 pens. Ty has <strong>4 times as many</strong>. How many does Ty have?", bars("Zoe", 5, "Ty", "?", 4), ["1", "9", "20", "54"], "20", "Is it “4 more” or “4 times”?", "Ty has 5 pens, 4 times: 4 × 5 = 20."),
        q("Kai has 20 cards. That is <strong>4 times as many</strong> as Lin has. How many does Lin have?", bars("Lin", "?", "Kai", 20, 4), ["5", "16", "24", "80"], "5", "Who has more cards, Kai or Lin?", "Kai has more. 20 ÷ 4 = 5. Check: 4 × 5 = 20.", { after: bars("Lin", 5, "Kai", 20, 4) }),
        q("28 = 4 × 7. Which sentence says the same?", bars("", 7, "", 28, 4), ["28 is 4 times as many as 7.", "28 is 4 more than 7.", "7 is 4 times as many as 28."], "28 is 4 times as many as 7.", "× means “times as many”.", "4 bars of 7 make 28.")]),
  ]);

  // ==== Multiplying (4.NBT.5) ==============================================
  op("ca-num-op-big-multiply", "Big Multiplying", "✖️", "Cut a big × problem into easy boxes.", "#c4b5fd", [
    lesson("one-row", "One Row of Boxes", "Cut the big number into its places.", "🧱",
      ["A big number is hard to multiply. Its <strong>parts</strong> are easy. Give each part its own box.", box([6], [200, 40, 5]), "6 × 245: three easy boxes. Then add them."],
      [["Let us do <strong>7 × 153</strong>. Cut 153 into 100 + 50 + 3.", box([7], [100, 50, 3], [["", "", ""]])],
        ["Fill each box. 7 × 100 = 700. 7 × 50 = 350. 7 × 3 = 21.", box([7], [100, 50, 3])],
        ["Add all the boxes.", null, "700 + 350 + 21 = 1,071"]],
      [q("Which number goes into the <strong>empty box</strong>? 4 × 68", box([4], [60, 8], [["?", 32]]), ["24", "64", "240", "2,400"], "240", "Multiply 4 by the number on top of the box.", "4 × 60 = 240."),
        q("What is 4 × 68?", box([4], [60, 8]), ["248", "262", "272", "2,432"], "272", "Add the two boxes.", "240 + 32 = 272."),
        q("What is 3 × 2,140?", box([3], [2000, 100, 40]), ["6,320", "6,420", "6,520", "60,420"], "6,420", "Add the three boxes.", "6,000 + 300 + 120 = 6,420.")]),
    lesson("two-rows", "Four Boxes", "Cut both numbers.", "🟦",
      ["For <strong>24 × 36</strong>, cut <strong>both</strong> numbers into tens and ones. That makes <strong>4 boxes</strong>.", box([20, 4], [30, 6]), "24 = 20 + 4 stands at the side. 36 = 30 + 6 stands on top."],
      [["Top left: 20 × 30. Think 2 × 3 = 6. Then put back the two zeros: <strong>600</strong>.", box([20, 4], [30, 6], [["", ""], ["", ""]].map((r, i) => r.map((c, j) => (i + j === 0 ? 600 : ""))), { lit: [0, 0] }), "20 × 30 = 600"],
        ["Now the other three: 20 × 6 = 120. 4 × 30 = 120. 4 × 6 = 24.", box([20, 4], [30, 6])],
        ["Add <strong>all four</strong> boxes.", null, "600 + 120 + 120 + 24 = 864"]],
      [q("Which number goes into the <strong>empty box</strong>? 32 × 45", box([30, 2], [40, 5], [["?", 150], [80, 10]]), ["70", "120", "1,200", "12,000"], "1,200", "Multiply 30 × 40. Think 3 × 4 first.", "3 × 4 = 12. Put back the two zeros: 1,200."),
        q("What is 32 × 45?", box([30, 2], [40, 5]), ["1,210", "1,360", "1,440", "1,540"], "1,440", "Add all four boxes.", "1,200 + 150 + 80 + 10 = 1,440."),
        q("What is 13 × 21?", box([10, 3], [20, 1]), ["203", "233", "263", "273"], "273", "Add all four boxes.", "200 + 10 + 60 + 3 = 273.")]),
  ]);

  // ==== Dividing (4.NBT.6, 4.OA.3) =========================================
  op("ca-num-op-long-division", "Big Dividing", "➗", "Share a big number piece by piece.", "#ffb077", [
    lesson("boxes", "Divide Box by Box", "Cut the number into parts that share easily.", "🧱",
      ["<strong>756 ÷ 6</strong> looks hard. Cut 756 into parts that you can divide by 6: <strong>600 + 120 + 36</strong>.", box([6], [100, 20, 6], [[600, 120, 36]]), "Now each box is easy: 100 + 20 + 6 = 126."],
      [["Let us do <strong>96 ÷ 4</strong>. Which easy part of 96 can we divide by 4? 4 × 20 = 80 fits. 4 × 30 = 120 is too big.", box([4], [20, "?"], [[80, ""]]), "4 × 20 = 80"],
        ["96 − 80 = 16. So <strong>16</strong> goes into the second box. 16 ÷ 4 = 4.", box([4], [20, 4], [[80, 16]]), "4 × 4 = 16"],
        ["Add the numbers on top: 20 + 4 = 24. Check: 4 × 24 = 96.", null, "96 ÷ 4 = 24"]],
      [q("Which number goes <strong>on top</strong> of the second box? 84 ÷ 3", box([3], [20, "?"], [[60, 24]]), ["4", "8", "21", "24"], "8", "What times 3 is 24?", "3 × 8 = 24."),
        q("What is 84 ÷ 3?", box([3], [20, 8], [[60, 24]]), ["20", "24", "28", "208"], "28", "Add the two numbers on top.", "20 + 8 = 28. Check: 3 × 28 = 84."),
        q("What is 535 ÷ 5?", box([5], ["?", "?"], [[500, 35]]), ["17", "100", "107", "170"], "107", "Divide 500 by 5. Divide 35 by 5. Then add.", "100 + 7 = 107. Check: 5 × 107 = 535.", { after: box([5], ["100", "7"], [[500, 35]]) })]),
    lesson("left-over", "What Is Left Over?", "The remainder.", "🧺",
      ["Sometimes things do not share evenly. What is <strong>left over</strong> is called the <strong>remainder</strong>. We write <strong>R</strong>.", v("leftOver", { total: 14, per: 4 }), "14 ÷ 4 is 3 R2: 3 full trays, 2 left over."],
      [["What is <strong>45 ÷ 6</strong>? Count by 6. Stop <strong>before</strong> you pass 45.", strip(6, { target: 45, count: true })],
        ["The last number before 45 is <strong>42</strong>. That is 7 × 6. So there are <strong>7</strong> full groups."],
        ["From 42 to 45 is 3. So 3 are left over.", v("leftOver", { total: 45, per: 6 }), "7 × 6 + 3 = 45"],
        ["Big numbers work the same way: <strong>365 ÷ 4</strong>. The boxes hold 364. That is 91 fours. <strong>1</strong> is left over.", box([4], [90, 1], [[360, 4]]), "365 ÷ 4 = 91 R1"]],
      [q("What is 17 ÷ 5?", v("leftOver", { total: 17, per: 5 }), ["2 R7", "3 R2", "3 R3", "4 R2"], "3 R2", "Count the full trays. Then count what is left over.", "3 full trays of 5 are 15. 2 are left over."),
        q("What is 38 ÷ 7?", strip(7, { target: 38, count: true }), ["4 R3", "5 R3", "5 R4", "6 R3"], "5 R3", "Which number of the strip comes just before 38?", "5 × 7 = 35. From 35 to 38 is 3."),
        q("You divide by 6. Which number can <strong>not</strong> be the remainder?", v("leftOver", { total: 23, per: 6 }), ["0", "3", "5", "8"], "8", "Could you fill one more tray of 6?", "With 8 left over you can fill one more tray of 6. The remainder is always smaller than 6.")]),
    lesson("what-then", "Read the Question Again", "Who needs the left-over ones?", "❓",
      ["The same division can have <strong>different answers</strong>. It depends on the question.", v("leftOver", { total: 14, per: 4 }), "14 children, 4 in a boat. 3 boats are full. 2 children are left. They need a boat too!"],
      [["<strong>How many boats do they need?</strong> Nobody stays behind. So take 1 more boat: <strong>4</strong>.", v("leftOver", { total: 14, per: 4 })],
        ["<strong>How many boats are full?</strong> Count only full boats: <strong>3</strong>."],
        ["<strong>How many children are left over?</strong> That is the remainder: <strong>2</strong>."]],
      [q("20 people wait. One car holds 6. How many cars do they <strong>need</strong>?", v("leftOver", { total: 20, per: 6 }), ["2", "3", "4", "14"], "4", "Can anybody stay behind?", "3 cars hold 18 people. The last 2 people need a car too."),
        q("A baker has 23 eggs. One cake needs 4 eggs. How many <strong>whole cakes</strong> can she bake?", v("leftOver", { total: 23, per: 4 }), ["3", "5", "6", "19"], "5", "Count only the full trays.", "5 cakes need 20 eggs. 3 eggs are not enough for one more cake."),
        q("19 shells are put into bags of 5. How many shells are <strong>left over</strong>?", v("leftOver", { total: 19, per: 5 }), ["1", "3", "4", "14"], "4", "Count the shells that do not fill a bag.", "3 bags hold 15 shells. 19 − 15 = 4.")]),
  ]);

  // ==== Factors, multiples, primes (4.OA.4) ================================
  op("ca-num-op-factors", "Factors & Multiples", "🌲", "The numbers inside a number.", "#86efac", [
    lesson("pairs", "Factor Pairs", "Build every rectangle.", "🟩",
      ["Two numbers that make 12 with × are a <strong>factor pair</strong> of 12. Each pair is a rectangle of 12 tiles.", v("factorRects", { pairs: [[1, 12], [2, 6], [3, 4]] }), "The factors of 12 are 1, 2, 3, 4, 6 and 12."],
      [["Find all factors of <strong>24</strong>. Go in order. Start with 1: 1 × 24.", v("factorRainbow", { factors: [1, 24] }), "1 × 24 = 24"],
        ["2 × 12 = 24. 3 × 8 = 24. 4 × 6 = 24.", v("factorRainbow", { factors: [1, 2, 3, 4, 6, 8, 12, 24] })],
        ["5 does not work: count by 5 and you jump over 24. Next is 6. We have 6 already, so we are <strong>done</strong>.", strip(5, { upto: 6, target: 24 })]],
      [q("Which number is missing? The factors of 18: 1, 2, 3, ?, 9, 18", v("factorRainbow", { factors: [1, 2, 3, 6, 9, 18], ask: [6] }), ["4", "5", "6", "8"], "6", "Its partner is 3. 3 times what is 18?", "3 × 6 = 18."),
        q("Which pair makes <strong>20</strong>?", v("factorRects", { pairs: [[1, 20], [2, 10]] }), ["3 × 7", "4 × 5", "4 × 6", "2 × 9"], "4 × 5", "Multiply each pair.", "4 × 5 = 20."),
        q("Is <strong>7</strong> a factor of 30?", strip(7, { upto: 6, target: 30 }), ["Yes, 7 lands on 30.", "No, 7 jumps over 30."], "No, 7 jumps over 30.", "Count by 7. Do you land on 30?", "7, 14, 21, 28, 35: it jumps over 30.")]),
    lesson("multiples", "Multiples", "The count-by numbers.", "🔁",
      ["Count by 6. Every number you land on is a <strong>multiple</strong> of 6.", strip(6, { lit: [6, 12, 18, 24, 30, 36, 42, 48, 54, 60] }), "6, 12, 18, 24 … It never ends."],
      [["Is <strong>42</strong> a multiple of 7? Count by 7.", strip(7)],
        ["We land on 42. So 42 <strong>is</strong> a multiple of 7.", strip(7, { target: 42 }), "6 × 7 = 42"],
        ["Factor and multiple belong together: 7 is a <strong>factor</strong> of 42, and 42 is a <strong>multiple</strong> of 7."]],
      [q("Which number is a <strong>multiple of 8</strong>?", strip(8, { upto: 3, more: true }), ["18", "28", "32", "36"], "32", "Go on counting by 8. Which number do you land on?", "4 × 8 = 32.", { after: strip(8, { upto: 5, lit: [32] }) }),
        q("Which number is <strong>not</strong> a multiple of 9?", strip(9, { upto: 3, more: true }), ["27", "45", "56", "63"], "56", "Go on counting by 9. Which number do you not land on?", "Counting by 9 goes from 54 to 63. You do not land on 56.", { after: strip(9, { upto: 8, target: 56 }) }),
        q("5 × 9 = 45. Which sentence is true?", strip(9, { target: 45, upto: 6 }), ["45 is a multiple of 9.", "45 is a factor of 9.", "9 is a multiple of 45."], "45 is a multiple of 9.", "Count by 9. Do you land on 45?", "Count by 9 and you land on 45. So 45 is a multiple of 9.")]),
    lesson("prime", "Prime or Composite?", "How many rectangles?", "👑",
      ["A <strong>prime</strong> number has exactly 2 factors: 1 and itself. Its tiles make only <strong>one</strong> rectangle: one long row.", v("factorRects", { pairs: [[1, 7]] }), "7 is prime: only 1 × 7."],
      [["Look at <strong>13</strong>. Try 2 rows, 3 rows, 4 rows. There are always tiles left. Only 1 row works.", v("factorRects", { pairs: [[1, 13]] })],
        ["So 13 is <strong>prime</strong>. Now <strong>15</strong>: it also makes 3 rows of 5.", v("factorRects", { pairs: [[1, 15], [3, 5]] })],
        ["15 has more than 2 factors. It is <strong>composite</strong>. And <strong>1</strong>? It has only one factor. It is not prime and not composite."]],
      [q("Is <strong>9</strong> prime or composite?", v("factorRects", { pairs: [[1, 9], [3, 3]] }), ["prime", "composite"], "composite", "How many rectangles do you see?", "9 also makes 3 rows of 3. So it is composite."),
        q("Is <strong>11</strong> prime or composite?", v("factorRects", { pairs: [[1, 11]] }), ["prime", "composite"], "prime", "Is there another rectangle?", "11 makes only one row. Its factors are 1 and 11."),
        q("Which number is <strong>prime</strong>?", v("factorRects", { pairs: [[2, 3], [2, 4], [3, 3]] }), ["5", "6", "8", "9"], "5", "Try 2 rows. Try 3 rows. Which number always has tiles left over?", "6, 8 and 9 make more than one rectangle. 5 makes only one row.")]),
  ]);

  // ==== Patterns (4.OA.5) ==================================================
  op("ca-num-op-patterns", "Number Patterns", "pattern", "One rule, again and again.", "#ff9bb3", [
    lesson("follow", "Follow the Rule", "Same step every time.", "👣",
      ["A pattern has a <strong>start</strong> and a <strong>rule</strong>. Do the rule again and again.", v("steps", { start: "4", steps: [{ do: "+ 6", why: "", now: 10 }, { do: "+ 6", why: "", now: 16 }, { do: "+ 6", why: "", now: 22 }] }), "Start at 4. Rule: add 6."],
      [["Start at <strong>2</strong>. Rule: <strong>multiply by 3</strong>.", v("steps", { start: "2", steps: [{ do: "× 3", why: "" }] })],
        ["2 × 3 = 6. Now take the <strong>6</strong>, not the 2.", v("steps", { start: "2", steps: [{ do: "× 3", why: "", now: 6 }, { do: "× 3", why: "" }] })],
        ["6 × 3 = 18. Then 18 × 3 = 54.", v("steps", { start: "2", steps: [{ do: "× 3", why: "", now: 6 }, { do: "× 3", why: "", now: 18 }, { do: "× 3", why: "", now: 54 }] })]],
      [q("Start at 5. Rule: add 9. What comes <strong>next</strong>?  5, 14, 23, ?", v("steps", { start: "5", steps: [{ do: "+ 9", why: "", now: 14 }, { do: "+ 9", why: "", now: 23 }, { do: "+ 9", why: "" }] }), ["24", "30", "32", "41"], "32", "Take the last number and add 9.", "23 + 9 = 32."),
        q("Start at 3. Rule: multiply by 2. What comes <strong>next</strong>?  3, 6, 12, ?", v("steps", { start: "3", steps: [{ do: "× 2", why: "", now: 6 }, { do: "× 2", why: "", now: 12 }, { do: "× 2", why: "" }] }), ["14", "18", "24", "36"], "24", "Take the last number and multiply it by 2.", "12 × 2 = 24."),
        q("Which rule fits?  80, 73, 66, 59", v("steps", { start: "80", steps: [{ do: "…", why: "", now: 73 }, { do: "…", why: "", now: 66 }] }), ["subtract 7", "subtract 6", "add 7", "subtract 8"], "subtract 7", "How far is it from 80 to 73?", "80 − 7 = 73, 73 − 7 = 66, 66 − 7 = 59.")]),
    lesson("notice", "Notice Something", "Patterns hide more than the rule.", "🔎",
      ["A pattern often shows something that the rule does <strong>not</strong> say. Look at odd and even.", v("steps", { start: "1", steps: [{ do: "+ 3", why: "", now: 4 }, { do: "+ 3", why: "", now: 7 }, { do: "+ 3", why: "", now: 10 }] }), "1 is odd, 4 is even, 7 is odd, 10 is even. They take turns!"],
      [["Why do they take turns? Make pairs. <strong>3</strong> is odd: one dot is left over.", v("leftOver", { total: 3, per: 2 })],
        ["The pattern starts at <strong>1</strong>. That is one single dot. It makes a pair with the dot that is left over from 3. So <strong>4</strong> is even.", v("leftOver", { total: 4, per: 2 }), "1 + 3 = 4"],
        ["Add 3 again. Now one dot is left over again. So <strong>7</strong> is odd.", v("leftOver", { total: 7, per: 2 }), "4 + 3 = 7"],
        ["Now start at 5 and add <strong>5</strong>: 5, 10, 15, 20. Look at the <strong>last digits</strong>.", v("steps", { start: "5", steps: [{ do: "+ 5", why: "", now: 10 }, { do: "+ 5", why: "", now: 15 }, { do: "+ 5", why: "", now: 20 }] })],
        ["The last digits are 5, 0, 5, 0. They take turns too."]],
      [q("Start at 2. Rule: add 4.  2, 6, 10, 14 … What do you notice?", v("steps", { start: "2", steps: [{ do: "+ 4", why: "", now: 6 }, { do: "+ 4", why: "", now: 10 }] }), ["All numbers are even.", "All numbers are odd.", "Odd and even take turns."], "All numbers are even.", "Can you split 2, 6, 10 and 14 into two equal parts?", "Even + 4 is always even."),
        q("Start at 1. Rule: add 5.  1, 6, 11, 16 … What do you notice?", v("steps", { start: "1", steps: [{ do: "+ 5", why: "", now: 6 }, { do: "+ 5", why: "", now: 11 }] }), ["Odd and even take turns.", "All numbers are odd.", "All numbers end in 1."], "Odd and even take turns.", "Say it for each number: odd or even?", "1 odd, 6 even, 11 odd, 16 even. 5 is odd, so they take turns."),
        q("Rule: multiply by 10.  4, 40, 400 … What is true for the <strong>next</strong> number?", chart([4, 40, 400], { times: true }), ["It has one more zero.", "It ends in 4.", "It is odd."], "It has one more zero.", "Look at the end of each number.", "400 × 10 = 4,000.")]),
  ]);

  // ==== More than one step (4.OA.3) ========================================
  op("ca-num-op-multi-step", "Step by Step", "🥾", "Long problems, one step at a time.", "#8fd8f0", [
    lesson("two-steps", "First, Then", "Do not do it all at once.", "🥾",
      ["Some problems need <strong>two steps</strong>. Find out what you can work out <strong>first</strong>.", steps("5 boxes", ["× 24", "in each box", 120], ["− 37", "sold", 83]), "First: how many in all? Then: how many are left?"],
      [["“Lupe saves $6 a week for 8 weeks. Then she buys a $19 book. How much is left?” What happens <strong>first</strong>? She saves.", steps("8 weeks", ["× $6", "each week"], ["− $19", "a book"])],
        ["First step: 8 × 6 = <strong>48</strong>. Now she has $48.", steps("8 weeks", ["× $6", "each week", "$48"], ["− $19", "a book"]), "8 × 6 = 48"],
        ["Second step: she pays $19.", steps("8 weeks", ["× $6", "each week", "$48"], ["− $19", "a book", "$29"]), "48 − 19 = 29"]],
      [q("4 bags hold 15 apples each. 8 apples are bad. How many <strong>good</strong> apples are there? What do you do <strong>first</strong>?", v("amounts", { cards: [["🛍️", 4, "bags"], ["🍎", 15, "apples in each bag"], ["bad-apple", 8, "bad apples"]], ask: "good apples" }), ["4 × 15", "15 − 8", "4 + 15"], "4 × 15", "You need to know how many apples there are in all.", "First find all the apples: 4 × 15 = 60.",
        { after: steps("4 bags", ["× 15", "in each bag", 60], ["− 8", "bad"]) }),
        q("4 bags hold 15 apples each. 8 apples are bad. How many <strong>good</strong> apples are there?", steps("4 bags", ["× 15", "in each bag"], ["− 8", "bad"]), ["52", "60", "62", "68"], "52", "First find out how many apples there are in all.", "4 × 15 = 60. Then 60 − 8 = 52."),
        q("4 friends share 36 cards equally. Jo is one of them. Then Jo finds 3 more. How many does <strong>Jo</strong> have now?", steps("36 cards", ["÷ 4", "friends"], ["+ 3", "Jo finds"]), ["9", "12", "15", "39"], "12", "First share the 36 cards.", "36 ÷ 4 = 9. Then 9 + 3 = 12.")]),
    lesson("letter", "A Letter for a Number", "n stands for a number we do not know yet.", "🔤",
      ["When we do not know a number yet, we can write a <strong>letter</strong> for it.", eq("n + 45 = 120"), "Some number and 45 more is 120. What is n?"],
      [["“6 boats carry 54 people. Every boat carries the same number.” We do not know the number in one boat. Call it <strong>n</strong>.", eq("6 × n = 54")],
        ["Ask: 6 times <strong>what</strong> is 54? You can divide to find it.", null, "54 ÷ 6 = 9"],
        ["So n is <strong>9</strong>. Put it back to check: 6 × 9 = 54. It fits."],
        ["“Some cards are shared by 5 children. Each child gets 6.” Put the cards back together: 5 groups of 6.", eq("n ÷ 5 = 6"), "5 × 6 = 30"]],
      [q("What is <strong>n</strong>?", eq("n + 30 = 75"), ["35", "45", "55", "105"], "45", "What do you add to 30 to get 75?", "75 − 30 = 45. Check: 45 + 30 = 75."),
        q("What is <strong>n</strong>?", eq("8 × n = 56"), ["6", "7", "8", "48"], "7", "8 times what is 56?", "8 × 7 = 56."),
        q("Dee has n marbles. She loses 12. Now she has 40. Which one fits?", v("barModel", { whole: "n", parts: [{ value: 14, label: "12 lost" }, { value: 40, label: "40 now" }] }), ["n − 12 = 40", "n + 12 = 40", "12 − n = 40"], "n − 12 = 40", "Say it in order: she has n, she loses 12.", "She starts with n and takes away 12. Then 40 are left.")]),
    lesson("about-right", "Can That Be Right?", "Check with easy numbers.", "🤔",
      ["After you solve a problem, ask: <strong>can that be right?</strong> Round the numbers and do it in your head.", line({ min: 100, max: 200, step: 10, big: 50, points: [{ at: 198 }], print: [100, 150, 200] }), "6 × 198 is about 6 × 200. So the answer is close to 1,200."],
      [["Omar says 4 × 52 is 808. Use an easy number: 52 is close to <strong>50</strong>.", line({ min: 0, max: 100, step: 10, big: 50, points: [{ at: 52 }], print: [0, 50, 100] })],
        ["4 × 50 = 200. The answer must be close to 200.", null, "4 × 50 = 200"],
        ["808 is much too big. So something went wrong. The right answer is 208."]],
      [q("<strong>About</strong> how much is 312 + 489?", line({ min: 300, max: 500, step: 10, big: 100, points: [{ at: 312 }, { at: 489 }], print: [300, 400, 500] }), ["80", "700", "800", "8,000"], "800", "Round both numbers to the nearest hundred.", "300 + 500 = 800."),
        q("Eva says 7 × 41 is 287. <strong>Can</strong> that be right?", line({ min: 0, max: 100, step: 10, big: 50, points: [{ at: 41 }], print: [0, 50, 100] }), ["Yes, 7 × 40 is 280.", "No, 7 × 40 is 2,800.", "No, 7 × 40 is 47."], "Yes, 7 × 40 is 280.", "Use 40. It is close to 41.", "7 × 40 = 280. 287 is close to 280."),
        q("Which answer <strong>can</strong> be right for 598 ÷ 3?", line({ min: 500, max: 600, step: 10, big: 50, points: [{ at: 598 }], print: [500, 550, 600] }), ["19 R1", "199 R1", "1,990 R1"], "199 R1", "598 is close to 600. What is 600 ÷ 3?", "600 ÷ 3 = 200. So the answer must be close to 200.")]),
  ]);
})();
