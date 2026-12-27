/*!
 * Big Number Trail · question pools (California grade 4: 4.OA, 4.NBT).
 *
 * One line = one question. Answers, pictures and wrong choices are worked out
 * from the numbers in the line; every wrong choice is a mistake children make
 * (a lost carry, a forgotten box of the box model, ten times too much …).
 * To add a question, add a line.
 */
(function () {
  const { v, q, near, choose, comma } = MR.Author;
  const pool = (id, title, askedPerRound, questions) => MR.Pools.register({ id, title, askedPerRound, questions });
  const PLACE = { 1: "ones", 10: "tens", 100: "hundreds", 1000: "thousands", 10000: "ten thousands", 100000: "hundred thousands" };

  // ==== Million March — place value to 1,000,000 (4.NBT.1, 4.NBT.2) ========
  const digitWorth = ([n, place]) => {
    const d = Math.floor(n / place) % 10;
    return q(`Look at the <strong>${d}</strong> in ${comma(n)}. What is it worth?`, v("placeChart", { numbers: [n], mark: place }),
      near(d * place, d * place / 10, d * place * 10, d, d * place / 100), comma(d * place),
      "Read the small number above the digit. Then read the colored name.", `The ${d} is in the ${PLACE[place]} place. ${d} ${d === 1 ? PLACE[place].replace(/s$/, "") : PLACE[place]} is ${comma(d * place)}.`);
  };
  const tenTimes = ([n]) => q(`Which number is <strong>10 times</strong> as much as ${comma(n)}?`, v("placeChart", { numbers: [n], places: 6 }),
    near(n * 10, n + 10, n * 100, n / 10), comma(n * 10),
    "Times 10 moves every digit one place to the left.", `Every digit moves one place to the left: ${comma(n)} × 10 = ${comma(n * 10)}.`);
  const inWords = ([words, n, ...wrong]) => q(`Which number is <strong>${words}</strong>?`, v("placeChart", { numbers: [""], places: 6 }),
    near(n, ...wrong), comma(n), "Write the thousands first. Then a comma. Then three more digits.", `The thousands come before the comma: ${comma(n)}.`);
  const expanded = ([parts, ...wrong]) => {
    const n = parts.reduce((a, b) => a + b, 0);
    return q(`Which number is ${parts.map(comma).join(" + ")}?`, v("placeChart", { numbers: [""], places: 6 }),
      near(n, ...wrong), comma(n), "Put each part into its place. An empty place gets a 0.", `${parts.map(comma).join(" + ")} = ${comma(n)}`);
  };
  const compare = ([a, b, x, y]) => {
    const big = a > b ? a : b;
    return q(x ? `In the year 2020, people were counted. Which city had <strong>more</strong> people?` : "Which number is <strong>bigger</strong>?", v("placeChart", { numbers: [a, b] }),
      x ? [x, y].map((c, i) => `${c}: ${comma([a, b][i])}`) : [comma(a), comma(b)], x ? `${big === a ? x : y}: ${comma(big)}` : comma(big),
      "Start at the left. Find the first place where the digits are different.",
      (() => { const p = [100000, 10000, 1000, 100, 10, 1].find((k) => Math.floor(a / k) !== Math.floor(b / k)), d = (n) => Math.floor(n / p) % 10; return `The ${PLACE[p]} are different: ${Math.max(d(a), d(b))} is more than ${Math.min(d(a), d(b))}.`; })());
  };
  pool("ca-num-million-march", "Million March", 6, [
    ...[[345210, 10000], [72845, 1000], [608300, 100000], [96470, 10], [251900, 1000], [830562, 10000]].map(digitWorth),
    ...[[700], [4500], [32000]].map(tenTimes),
    ...[["forty thousand, two hundred six", 40206, 4206, 40260, 42006], ["three hundred five thousand, ninety", 305090, 35090, 305900, 350090],
      ["seventeen thousand, four hundred", 17400, 17004, 1740, 70400]].map(inWords),
    ...[[[60000, 3000, 40], 63400, 6340, 60340], [[200000, 5000, 700, 1], 25701, 205710, 250701], [[90000, 800, 20], 98200, 9820, 90280]].map(expanded),
    ...[[52430, 52340], [198700, 200100], [542107, 524943, "Fresno", "Sacramento"], [440646, 466742, "Oakland", "Long Beach"], [403455, 440646, "Bakersfield", "Oakland"]].map(compare),
  ]);

  // ==== Rounding Ridge — round to any place (4.NBT.3) ======================
  const WORD = { 100: "hundred", 1000: "thousand", 10000: "ten thousand", 100000: "hundred thousand" };
  const roundBoard = ([step, min, max, ...list]) => ({
    kind: "numberLine", prompt: `Round each number to the nearest <strong>${WORD[step]}</strong>.`, scale: { min, max, step, comma: true },
    markers: list.map((n, i) => ({ id: `m${i}`, label: comma(n), target: Math.floor(n / step + .5) * step })),
    hint: "The pink dot shows the number. Which mark is nearer? If it is exactly in the middle, go up.",
  });
  pool("ca-num-rounding-ridge", "Rounding Ridge", 4, [
    [1000, 3000, 6000, 3200, 4700, 5600], [1000, 7000, 10000, 7600, 9200, 9800], [1000, 12000, 15000, 12400, 13500, 14600], [1000, 45000, 48000, 45300, 46700, 47500],
    [10000, 40000, 70000, 43200, 56500, 65000], [10000, 10000, 40000, 18000, 25000, 36900], [10000, 60000, 90000, 61500, 74800, 86000], [10000, 120000, 150000, 123000, 138000, 149500],
    [100000, 200000, 500000, 230000, 350000, 480000], [100000, 500000, 800000, 542107, 660000, 790000], [100000, 600000, 900000, 615000, 740000, 873965], [100, 8200, 8500, 8210, 8290, 8450],
  ].map(roundBoard));

  // ==== Giant Sums — add and subtract in columns (4.NBT.4) =================
  const digits = (n, k) => String(n).padStart(k, "0").split("").map(Number);
  const noCarry = (a, b) => { const k = Math.max(`${a}`.length, `${b}`.length), x = digits(a, k), y = digits(b, k); return Number(x.map((d, i) => (d + y[i]) % 10).join("")); };
  const smallFromBig = (a, b) => { const k = `${a}`.length, x = digits(a, k), y = digits(b, k); return Number(x.map((d, i) => Math.abs(d - y[i])).join("")); };
  const sum = ([a, b, story]) => q(story || `What is ${comma(a)} + ${comma(b)}?`, v("columnSum", { top: a, bottom: b, op: "+" }),
    near(a + b, noCarry(a, b), a + b + 100, a + b - 1000, a + b - 10), comma(a + b),
    "Start with the ones. Trade 10 for 1 when a column has 10 or more.", `${comma(a)} + ${comma(b)} = ${comma(a + b)}. A column with 10 or more gives 1 to the next column.`);
  // Is there a trade that has to go past a 0?
  const overZero = (a, b) => { const k = `${a}`.length, x = digits(a, k), y = digits(b, k); for (let i = k - 1; i > 0; i--) if (x[i] < y[i]) { if (!x[i - 1]) return true; x[i - 1]--; } return false; };
  const minus = ([a, b, story]) => q(story || `What is ${comma(a)} − ${comma(b)}?`, v("columnSum", { top: a, bottom: b, op: "-" }),
    near(a - b, smallFromBig(a, b), a - b + 1000, a - b + 100, a - b - 10), comma(a - b),
    overZero(a, b) ? "Not enough on top? Trade 1 from the next place. Is there a 0? Go one more place to the left and trade there first." : "Start with the ones. Not enough on top? Trade 1 from the next place.", `${comma(a)} − ${comma(b)} = ${comma(a - b)}. Check: ${comma(a - b)} + ${comma(b)} = ${comma(a)}.`);
  pool("ca-num-giant-sums", "Giant Sums", 6, [
    ...[[4582, 1739], [26450, 18375], [37608, 5294], [145300, 62900], [8765, 4321],
      [6480, 2750, "A park had 6,480 visitors in May and 2,750 in June. How many visitors were there <strong>in all</strong>?"],
      [15260, 9385, "One truck brings 15,260 oranges. Another truck brings 9,385. How many oranges are there <strong>in all</strong>?"],
      [2347, 4886, "A hiker walks 2,347 steps to the redwoods and 4,886 steps to the beach. How many steps <strong>in all</strong>?"],
      [208450, 91730]].map(sum),
    ...[[6325, 1840], [52300, 17850], [80000, 24600], [9406, 3178], [364200, 125700],
      [7200, 4850, "A farm had 7,200 strawberry plants. It sold 4,850. How many plants are <strong>left</strong>?"],
      [12050, 8675, "The library has 12,050 books. 8,675 are on the shelves. How many books are <strong>not</strong> on the shelves?"],
      [8842, 7569, "The top of Half Dome is 8,842 feet above the sea. The top of El Capitan is 7,569 feet above the sea. How many feet <strong>higher</strong> is Half Dome?"],
      [40000, 13275]].map(minus),
  ]);

  // ==== Times Tower — times as many (4.OA.1, 4.OA.2) =======================
  const bars = (small, big, times, solid) => v("timesBars", { small, big, times, solid });
  const findBig = ([n1, s, n2, t, unit, story]) => q(story, bars({ name: n1, value: s }, { name: n2, value: "?" }, t),
    near(s * t, s + t, s * (t + 1), s * (t - 1)), s * t, `Look at the long bar. How many equal parts does it have? Each part is ${s}.`, `${t} bars of ${s}: ${t} × ${s} = ${s * t}.`, { suffix: unit });
  const findSmall = ([n1, b, n2, t, unit, story]) => q(story, bars({ name: n1, value: "?" }, { name: n2, value: b }, t),
    near(b / t, b - t, b / t + 1, b * t), b / t, `${b} is cut into ${t} equal parts. How big is one part?`, `${b} ÷ ${t} = ${b / t}. Check: ${t} × ${b / t} = ${b}.`, { suffix: unit });
  const findTimes = ([n1, s, n2, b, story]) => q(story, bars({ name: n1, value: s }, { name: n2, value: b }, b / s, true),
    near(b / s, b - s, b / s + 1, b / s - 1), b / s, `How many bars of ${s} fit into ${b}?`, `${b / s} × ${s} = ${b}. So ${b} is ${b / s} times ${s}.`);
  const say = ([p, a, b]) => q(`${p} = ${a} × ${b}. Which sentence says the same?`, bars({ name: "", value: b }, { name: "", value: p }, a),
    choose(`${p} is ${a} times as many as ${b}.`, `${p} is ${a} more than ${b}.`, `${b} is ${a} times as many as ${p}.`, `${a} is ${b} more than ${p}.`), `${p} is ${a} times as many as ${b}.`,
    "× means “times as many”, not “more than”.", `${a} bars of ${b} make ${p}. So ${p} is ${a} times as many as ${b}.`);
  pool("ca-num-times-tower", "Times Tower", 6, [
    ...[["Slug", 8, "Snake", 4, "in", "A banana slug is 8 inches long. A snake is <strong>4 times as long</strong>. How long is the snake?"],
      ["Mia", 7, "Leo", 5, "", "Mia finds 7 shells. Leo finds <strong>5 times as many</strong>. How many shells does Leo find?"],
      ["Fox", 5, "Bobcat", 6, "lb", "An island fox weighs 5 pounds. A bobcat weighs <strong>6 times as much</strong>. How much does the bobcat weigh?"],
      ["Tree", 9, "Tower", 8, "ft", "A young tree is 9 feet tall. A lookout tower is <strong>8 times as tall</strong>. How tall is the tower?"],
      ["Van", 12, "Bus", 3, "", "A van has 12 seats. A bus has <strong>3 times as many</strong>. How many seats does the bus have?"],
      ["Pup", 12, "Mother", 4, "lb", "An otter pup weighs 12 pounds. Its mother weighs <strong>4 times as much</strong>. How much does she weigh?"]].map(findBig),
    ...[["Ana", 24, "Ben", 3, "", "Ben has 24 stickers. That is <strong>3 times as many</strong> as Ana has. How many does Ana have?"],
      ["Bush", 63, "Tree", 7, "ft", "A tree is 63 feet tall. That is <strong>7 times as tall</strong> as a bush. How tall is the bush?"],
      ["Snail", 40, "Turtle", 8, "ft", "A turtle walks 40 feet. That is <strong>8 times as far</strong> as a snail. How far does the snail go?"],
      ["Cup", 36, "Bowl", 4, "", "A bowl holds 36 grapes. That is <strong>4 times as many</strong> as a cup holds. How many grapes does the cup hold?"],
      ["Fox", 54, "Bear", 6, "lb", "A bear cub weighs 54 pounds. That is <strong>6 times as much</strong> as a fox. How much does the fox weigh?"]].map(findSmall),
    ...[["Sam", 6, "Ivy", 30, "Sam reads 6 pages. Ivy reads 30 pages. Ivy reads <strong>how many times</strong> as many pages?"],
      ["Bike", 9, "Train", 72, "A bike goes 9 miles in an hour. A train goes 72 miles in an hour. The train goes <strong>how many times</strong> as far?"],
      ["Red", 7, "Blue", 28, "There are 7 red kites and 28 blue kites. There are <strong>how many times</strong> as many blue kites?"],
      ["Small", 8, "Large", 48, "A small box holds 8 lemons. A large box holds 48. The large box holds <strong>how many times</strong> as many?"]].map(findTimes),
    ...[[35, 5, 7], [32, 4, 8], [27, 3, 9]].map(say),
  ]);

  // ==== Box Factory — multiply with the box model (4.NBT.5) ================
  const split = (n) => String(n).split("").map((d, i, a) => Number(d) * 10 ** (a.length - 1 - i)).filter(Boolean);
  const total = ([a, b, story]) => {   // a: 1 digit or 2 digits, b: 2 to 4 digits
    const rows = split(a), cols = split(b), p = a * b, first = rows[0] * cols[0], last = rows[rows.length - 1] * cols[cols.length - 1];
    return q(story || `What is ${a} × ${comma(b)}?`, v("areaModel", { rows, cols, cells: rows.map(() => cols.map(() => "")) }), rows.length > 1
      ? near(p, first + last, p - last, p + 100, p + 10) : near(p, p - last, p - rows[0] * cols[1], p + 100, p + 10), comma(p),
      "Multiply for each box first. Then add all the boxes.", `${rows.flatMap((r) => cols.map((c) => comma(r * c))).join(" + ")} = ${comma(p)}`);
  };
  const oneBox = ([a, b, r, c]) => {
    const rows = split(a), cols = split(b), x = rows[r] * cols[c];
    return q(`${a} × ${comma(b)}: which number goes into the <strong>empty box</strong>?`, v("areaModel", { rows, cols, cells: rows.map((m, i) => cols.map((k, j) => i === r && j === c ? "?" : m * k)) }),
      near(x, rows[r] + cols[c], x * 10, x / 10, x + rows[r]), comma(x), "Look left, then look up. Multiply these two numbers.", `${comma(rows[r])} × ${comma(cols[c])} = ${comma(x)}`);
  };
  pool("ca-num-box-factory", "Box Factory", 6, [
    ...[[26, 45, 0, 0], [26, 45, 0, 1], [43, 52, 1, 0], [18, 27, 1, 1], [6, 482, 0, 1], [7, 3250, 0, 0], [35, 64, 0, 0]].map(oneBox),
    ...[[6, 47], [8, 134], [3, 2415], [5, 1206], [14, 23], [34, 52],
      [6, 245, "A farm fills 6 trucks. Each truck carries 245 boxes of lettuce. How many boxes are there?"],
      [12, 34, "An orchard has 12 rows. Each row has 34 almond trees. How many trees are there?"],
      [8, 125, "A ferry makes 8 trips. It carries 125 people each time. How many people is that in all?"],
      [25, 16, "A stadium section has 25 rows with 16 seats each. How many seats are there?"],
      [9, 1300, "A baker makes 1,300 loaves a week. How many loaves is that in 9 weeks?"]].map(total),
  ]);

  // ==== Share Ship — divide, and what is left over (4.NBT.6, 4.OA.3) =======
  // cut: how the big number is cut into easy parts, e.g. 756 = 600 + 120 + 36
  const divide = ([n, by, cut, story]) => {
    const a = n / by;
    return q(story || `What is ${comma(n)} ÷ ${by}?`, v("areaModel", { rows: [by], cols: cut.map(() => "?"), cells: [cut] }),
      near(a, a - cut[cut.length - 1] / by, a + 10, a * 10, a - 10), comma(a), `Divide each box by ${by}. Then add.`,
      `${cut.map((c) => comma(c / by)).join(" + ")} = ${comma(a)}. Check: ${by} × ${comma(a)} = ${comma(n)}.`);
  };
  const rest = ([n, by]) => {
    const a = Math.floor(n / by), r = n % by;
    return q(`What is ${n} ÷ ${by}?`, v("multipleStrip", { of: by, upto: Math.max(10, a + 1), target: n, count: true }),
      choose(`${a} R${r}`, `${a + 1} R${r}`, `${a} R${by - r === r ? r + 1 : by - r}`, `${a - 1} R${r}`), `${a} R${r}`, `Which number just before ${n} is on the strip? Then count on to ${n}.`,
      `${by} × ${a} = ${by * a}. From ${by * a} to ${n} is ${r}. So ${r} ${r === 1 ? "is" : "are"} left over.`, { fact: "R means remainder. That is what is left over." });
  };
  // Bigger numbers: the boxes hold as much as can be shared, the rest is left over.
  const bigRest = ([n, by, cut]) => {
    const full = cut.reduce((a, b) => a + b, 0), a = full / by, r = n - full;
    return q(`What is ${comma(n)} ÷ ${by}?`, v("areaModel", { rows: [by], cols: cut.map(() => "?"), cells: [cut], label: `The boxes hold ${comma(full)}.` }),
      choose(`${comma(a)} R${r}`, `${comma(a)} R${r + 2}`, `${comma(a + 1)} R${r}`, `${comma(a - cut[cut.length - 1] / by)} R${r}`), `${comma(a)} R${r}`, `Divide each box by ${by} and add. The boxes hold ${comma(full)}. How many more make ${comma(n)}?`,
      `${cut.map((c) => comma(c / by)).join(" + ")} = ${comma(a)}. From ${comma(full)} to ${comma(n)} is ${r}. So ${r} ${r === 1 ? "is" : "are"} left over.`, { fact: "R means remainder. That is what is left over." });
  };
  const story = ([n, by, ask, text, why]) => {
    const a = Math.floor(n / by), r = n % by, right = { up: a + 1, down: a, left: r }[ask];
    return q(text, v("multipleStrip", { of: by, upto: Math.max(10, a + 1), target: n, count: true }), near(right, a, a + 1, r, a - 1, a + 2), right,
      `Find ${n} on the strip. How many full groups come before it?`, `${n} ÷ ${by} is ${a} R${r}. ${why}`);
  };
  pool("ca-num-share-ship", "Share Ship", 6, [
    ...[[92, 4, [80, 12]], [738, 6, [600, 120, 18]], [392, 7, [350, 42]], [1248, 4, [1200, 48]], [5150, 5, [5000, 150]], [252, 3, [240, 12]],
      [432, 8, [400, 32], "432 walnuts are shared equally into 8 bags. How many walnuts go into each bag?"],
      [918, 9, [900, 18], "9 classes share 918 crayons equally. How many crayons does each class get?"]].map(divide),
    ...[[33, 6], [41, 5], [52, 8], [38, 4]].map(rest),
    ...[[847, 6, [600, 240, 6]], [1613, 4, [1600, 12]], [529, 5, [500, 25]], [259, 3, [240, 18]]].map(bigRest),
    ...[[50, 8, "up", "50 children go to the beach. One van holds 8 children. How many vans do they <strong>need</strong>?", "6 vans hold only 48. The last 2 children need a van too: 7 vans."],
      [34, 6, "up", "34 people wait for boats. One boat holds 6 people. How many boats do they <strong>need</strong>?", "5 boats hold only 30. The last 4 people need a boat too: 6 boats."],
      [47, 5, "down", "A cook has 47 eggs. One cake needs 5 eggs. How many <strong>whole cakes</strong> can the cook bake?", "9 cakes need 45 eggs. The 2 eggs left are not enough for one more cake."],
      [67, 9, "down", "Kai has 67 stickers. One page holds 9. How many pages can Kai <strong>fill</strong>?", "7 pages hold 63. The 4 stickers left do not fill a page."],
      [30, 4, "left", "30 apples are put into bags of 4. How many apples are <strong>left over</strong>?", "7 bags hold 28 apples. 2 apples are left over."],
      [58, 7, "left", "58 beads are shared equally by 7 friends. How many beads are <strong>left over</strong>?", "Each friend gets 8. That is 56 beads. 2 beads are left over."]].map(story),
  ]);

  // ==== Factor Forest — factors, multiples, primes (4.OA.4) ================
  const sort = (prompt, yes, no, a, b, hint, viz) => ({ kind: "categorize", prompt, viz, buckets: [{ id: "y", label: yes }, { id: "n", label: no }],
    tokens: [...a.map((t) => ({ text: String(t), bucket: "y" })), ...b.map((t) => ({ text: String(t), bucket: "n" }))], hint });
  const factorSort = ([n, no]) => sort(`Which numbers are <strong>factors of ${n}</strong>?`, `Factors of ${n}`, "Not factors",
    Array.from({ length: n }, (_, i) => i + 1).filter((f) => n % f === 0).slice(1, 5), no, `Can you share ${n} into groups of this number with nothing left over?`, v("factorRects", { pairs: [[1, n]], names: [`${n} tiles`] }));
  const multipleSort = ([n, yes, no]) => sort(`Which numbers are <strong>multiples of ${n}</strong>?`, `Multiples of ${n}`, "Not multiples", yes, no, `Count by ${n}. Do you land on the number?`, v("multipleStrip", { of: n, upto: 3, more: true }));
  const primeSort = ([yes, no]) => sort("Which numbers are <strong>prime</strong>?", "Prime", "Composite", yes, no, "Can you build more than one rectangle with this many tiles?", v("factorRects", { pairs: [[1, 3], [1, 4], [2, 2]], names: ["1 × 3", "1 × 4", "2 × 2"], label: "3 is prime. 4 is composite." }));
  pool("ca-num-factor-forest", "Factor Forest", 4, [
    ...[[24, [5, 7, 9]], [18, [4, 5, 8]], [30, [4, 7, 8]], [36, [5, 8, 10]], [28, [3, 6, 8]], [40, [3, 6, 9]]].map(factorSort),
    ...[[6, [24, 30, 42], [20, 26, 45]], [8, [32, 40, 56], [28, 42, 50]], [7, [28, 35, 63], [27, 40, 48]]].map(multipleSort),
    ...[[[5, 11, 17], [9, 12, 15]], [[7, 13, 23], [21, 14, 25]], [[2, 19, 29], [27, 16, 35]]].map(primeSort),
  ]);

  // ==== Pattern Path — follow the rule (4.OA.5) ============================
  const RULE = { "+": (x, n) => x + n, "-": (x, n) => x - n, "×": (x, n) => x * n };
  const path = ([start, op, n, k, ...extra]) => {
    const list = [start]; while (list.length < k) list.push(RULE[op](list[list.length - 1], n));
    const open = list.slice(2), words = { "+": `add ${n}`, "-": `subtract ${n}`, "×": `multiply by ${n}` }[op];
    return { kind: "arrange", prompt: `Rule: <strong>${words}</strong>. Start at ${start}. Fill: ${list.slice(0, 2).join(", ")}, ${open.map(() => "__").join(", ")}`,
      tokens: [...open, ...extra].map(String), answer: open.map(String), hint: `Take the last number you see and ${words}.` };
  };
  pool("ca-num-pattern-path", "Pattern Path", 5, [
    [4, "+", 6, 5, 20, 26], [7, "+", 9, 5, 24, 35], [15, "+", 15, 5, 40, 55], [50, "+", 25, 5, 90, 115], [3, "+", 11, 5, 24, 35],
    [90, "-", 8, 5, 72, 64], [100, "-", 12, 5, 78, 66], [200, "-", 25, 5, 160, 120],
    [2, "×", 3, 5, 8, 52], [5, "×", 2, 5, 15, 30], [1, "×", 4, 5, 8, 60], [3, "×", 2, 5, 9, 18],
  ].map(path));

  // ==== Trail Mix — problems with more than one step (4.OA.3) ==============
  // The picture shows the numbers of the story, not the plan: finding the plan is the task.
  const has = (ask, ...cards) => v("amounts", { cards, ask });
  const two = (prompt, viz, answer, wrong, hint, why, more) => q(prompt, viz, near(answer, ...wrong), comma(answer), hint, why, more);
  pool("ca-num-trail-mix", "Trail Mix", 5, [
    two("A shop has 5 boxes with 24 oranges each. It sells 37 oranges. How many are left?", has("oranges left", ["📦", 5, "boxes"], ["🍊", 24, "oranges in each box"], ["🛒", 37, "oranges sold"]), 83, [120, 157, 93], "First find out how many oranges there were in all.", "5 × 24 = 120. Then 120 − 37 = 83."),
    two("Lupe saves $6 every week for 8 weeks. Then she buys a $19 book. How much money is left?", has("money left", ["📅", 8, "weeks"], ["💵", "$6", "saved every week"], ["📕", "$19", "for the book"]), 29, [48, 67, 39], "First find out how much money Lupe saves in all.", "8 × 6 = 48. Then 48 − 19 = 29.", { suffix: "$" }),
    two("A bus trip costs $96. 4 friends share the cost equally. Each friend also buys a $7 snack. How much does each friend pay in all?", has("for each friend", ["🚌", "$96", "for the trip"], ["🧒", 4, "friends share it"], ["🥨", "$7", "snack for each friend"]), 31, [24, 17, 103], "First find each friend's part of the trip.", "96 ÷ 4 = 24. Then 24 + 7 = 31.", { suffix: "$" }),
    two("There are 3 trails. Each one is 14 miles long. A ranger has walked 25 miles. How many miles are left?", has("miles left", ["🥾", 3, "trails"], ["📏", 14, "miles for each trail"], ["👣", 25, "miles walked"]), 17, [42, 67, 27], "First find out how long all 3 trails are together.", "3 × 14 = 42. Then 42 − 25 = 17.", { suffix: "miles" }),
    two("A class picks 135 lemons on Monday and 97 on Tuesday. They fill bags of 8. How many bags do they fill?", has("full bags", ["🍋", 135, "lemons on Monday"], ["🍋", 97, "lemons on Tuesday"], ["🛍️", 8, "lemons in each bag"]), 29, [232, 38, 27], "First find out how many lemons there are in all.", "135 + 97 = 232. Then 232 ÷ 8 = 29."),
    two("Nico has 200 beads. He makes 6 necklaces with 28 beads each. How many beads are left?", has("beads left", ["📿", 200, "beads"], ["🧵", 6, "necklaces"], ["📿", 28, "beads in each necklace"]), 32, [168, 172, 42], "First find out how many beads Nico uses.", "6 × 28 = 168. Then 200 − 168 = 32."),
    two("A museum has 4 rooms with 35 fossils each and 1 room with 18 fossils. How many fossils are there?", has("fossils in all", ["🏛️", 4, "rooms"], ["🦴", 35, "fossils in each of them"], ["🦴", 18, "fossils in 1 more room"]), 158, [140, 57, 212], "First find out how many fossils are in the 4 rooms.", "4 × 35 = 140. Then 140 + 18 = 158."),
    two("72 kelp crabs are put into 9 tanks, the same number in each. Then 5 more go into one tank. How many crabs are in <strong>that</strong> tank?", has("crabs in that tank", ["🦀", 72, "crabs"], ["🫙", 9, "tanks"], ["🦀", 5, "more for one tank"]), 13, [8, 77, 14], "First find out how many crabs go into each tank.", "72 ÷ 9 = 8. Then 8 + 5 = 13."),
    two("A baker needs 3 eggs for one cake. She bakes 12 cakes. She has 20 eggs. How many <strong>more</strong> eggs does she need?", has("eggs she still needs", ["🎂", 12, "cakes"], ["🥚", 3, "eggs for each cake"], ["🥚", 20, "eggs she has"]), 16, [36, 56, 26], "First find out how many eggs 12 cakes need.", "12 × 3 = 36. Then 36 − 20 = 16."),
    two("A theater has 15 rows with 20 seats each. 45 seats are empty. How many people sit in the theater?", has("people", ["🎭", 15, "rows"], ["💺", 20, "seats in each row"], ["💺", 45, "empty seats"]), 255, [300, 345, 265], "First find out how many seats there are in all.", "15 × 20 = 300. Then 300 − 45 = 255."),
    two("28 children and 5 teachers go to the beach. One van holds 8 people. How many vans do they <strong>need</strong>?", has("vans", ["🧒", 28, "children"], ["🧑‍🏫", 5, "teachers"], ["🚐", 8, "people in each van"]), 5, [4, 33, 7], "First find out how many people go. Can anybody stay behind?", "28 + 5 = 33. 4 vans hold 32 people. The last person needs a van too: 5 vans."),
    ...[["A ranger packs 3 boxes with 12 maps each. She gives away 10 maps. How many maps are left?", has("maps left", ["📦", 3, "boxes"], ["🗺️", 12, "maps in each box"], ["🗺️", 10, "maps given away"]),
        ["3 × 12, then − 10", "3 + 12, then − 10", "12 − 10, then × 3", "3 × 12, then + 10"], "What does she have before she gives maps away?", "First all the maps: 3 × 12 = 36. Then 36 − 10 = 26."],
      ["5 children share 60 shells equally. Then Ida gives 4 of her shells away. How many shells does Ida have now?", has("Ida's shells", ["🐚", 60, "shells"], ["🧒", 5, "children"], ["🐚", 4, "shells given away"]),
        ["60 ÷ 5, then − 4", "60 − 4, then ÷ 5", "60 ÷ 5, then + 4", "60 − 5, then − 4"], "What happens first in the story?", "First they share: 60 ÷ 5 = 12. Then Ida gives 4 away: 12 − 4 = 8."],
      ["4 tables have 9 chairs each. 5 more chairs stand by the wall. How many chairs are there?", has("chairs in all", ["🍽️", 4, "tables"], ["🪑", 9, "chairs at each table"], ["🪑", 5, "chairs by the wall"]),
        ["4 × 9, then + 5", "9 + 5, then × 4", "4 + 9, then + 5", "4 × 9, then − 5"], "Do the 5 chairs stand at every table, or only once?", "The tables have 4 × 9 = 36 chairs. The 5 chairs by the wall come only once: 36 + 5 = 41."]]
      .map(([text, viz, plans, hint, why]) => q(`${text} <strong>Which plan fits?</strong>`, viz, plans, plans[0], hint, why)),
    q("Ben buys 4 packs with 8 cards each. He wants 50 cards. The letter n is the number of cards he still needs. <strong>Which one fits?</strong>", has("n more cards", ["🃏", 4, "packs"], ["🃏", 8, "cards in each pack"], ["🎯", 50, "cards he wants"]),
      ["4 × 8 + n = 50", "4 + 8 + n = 50", "4 × n + 8 = 50", "4 × 8 − n = 50"], "4 × 8 + n = 50", "How do you write the cards he has already?", "He has 4 × 8 = 32 cards. 32 and n more make 50. So n is 18.", { fact: "The letter n stands for a number that you do not know yet." }),
    ...[["n + 45 = 120", "Ria has some shells. She finds 45 more. Now she has 120. What is <strong>n</strong>, the number she had first?", 75, [165, 85, 65], "What must you add to 45 to get 120?", "120 − 45 = 75. Check: 75 + 45 = 120."],
      ["6 × n = 54", "6 boats carry 54 people. Every boat carries the same number. What is <strong>n</strong>, the number in one boat?", 9, [48, 8, 60], "6 times what is 54?", "54 ÷ 6 = 9. Check: 6 × 9 = 54."],
      ["n ÷ 7 = 8", "Some cards are shared by 7 children. Each child gets 8. What is <strong>n</strong>, the number of cards?", 56, [15, 54, 49], "Put the cards back together: 7 groups of 8.", "7 × 8 = 56. Check: 56 ÷ 7 = 8."]]
      .map(([eq, text, a, wrong, hint, why]) => two(text, v("richText", { html: `<b class="g4-eq">${eq.replace("n", "<i>n</i>")}</b>` }), a, wrong, hint, why, { fact: "The letter n stands for a number that you do not know yet." })),
    ...[["A school buys 6 boxes of pencils. Each box has 198 pencils. <strong>About</strong> how many pencils is that?", v("trailLine", { min: 100, max: 200, step: 10, scale: { comma: true }, big: 50, points: [{ at: 198 }], print: [100, 150, 200] }), 1200, [600, 204, 12000], "198 is close to an easy number. Use that one.", "198 is close to 200. 6 × 200 = 1,200."],
      ["A train goes 312 miles, then 489 miles. <strong>About</strong> how many miles is that in all?", v("trailLine", { min: 300, max: 500, step: 10, big: 100, points: [{ at: 312 }, { at: 489 }], print: [300, 400, 500] }), 800, [700, 180, 8000], "Round each number to the nearest hundred first.", "312 is close to 300. 489 is close to 500. 300 + 500 = 800."],
      ["Omar says: “4 × 52 is 808.” Is that <strong>possible</strong>?", v("areaModel", { rows: [4], cols: [50, 2], cells: [["", ""]] }), null]]
      .map(([text, viz, a, wrong, hint, why]) => a == null
        ? q(text, viz, ["No. 4 × 50 is only 200.", "Yes. 4 and 52 make 808.", "Yes. 800 + 8 is 808."], "No. 4 × 50 is only 200.", "Use an easy number close to 52. What is 4 × 50?", "4 × 50 = 200. So 4 × 52 must be a little more than 200. It is 208.")
        : two(text, viz, a, wrong, hint, why)),
  ]);
})();
