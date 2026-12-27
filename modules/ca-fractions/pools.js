/*!
 * Fraction Coast · question pools (California grade 4: 4.NF, 4.MD.2, 4.MD.4).
 *
 * One line = one question. Answers, pictures and wrong choices are worked out
 * from the numbers in the line. Fractions are written "3/8" and "1 3/8"; the
 * page stacks them. A wrong choice that is worth the same as the answer is
 * dropped by fracs(), so there is never a second right answer.
 * To add a question, add a line. Denominators of grade 4: 2 3 4 5 6 8 10 12 100.
 */
(function () {
  const { v, q, near, fracs, worth, choose } = MR.Author, { frac } = MR.Engines.Util;
  const pool = (id, title, askedPerRound, questions) => MR.Pools.register({ id, title, askedPerRound, questions });
  const pair = (bars, more) => v("fractionPairs", { bars, ...more });
  const tape = (denom, parts, more) => v("fractionTape", { denom, parts, ...more });
  // Mixed numbers, each one in a row of its own: bars(4, "2 3/4", { n: "3 1/4", cut: 1, gone: [1, 3] })
  const bars = (denom, ...rows) => v("mixedBars", { denom, rows: rows.map((r) => { const o = typeof r === "string" ? { n: r } : r, m = /^(?:(\d+) )?(\d+)\/\d+$/.exec(o.n); return { ...o, whole: Number(m[1] || 0), parts: Number(m[2]), name: o.n }; }) });
  const plural = (d) => ({ 2: "halves", 3: "thirds", 4: "fourths", 5: "fifths", 6: "sixths", 8: "eighths", 10: "tenths", 12: "twelfths", 100: "hundredths" }[d]);
  const parts = (n, d) => `${n} ${n === 1 ? { 2: "half" }[d] || plural(d).slice(0, -1) : plural(d)}`; // 1 fifth, 3 fifths

  // ==== Twin Fractions — the same size, cut another way (4.NF.1) ===========
  const finer = ([k, d, D]) => {
    const m = D / d, K = k * m;
    return q(`${k}/${d} = ?/${D}`, pair([`${k}/${d}`, `0/${D}`], { names: [`${k}/${d}`, `?/${D}`] }), near(K, k, k + D - d, K + 1, K - 1), K,
      `How many ${plural(D)} fit before the dotted line?`, `Every piece is cut into ${m}. So the top and the bottom are both multiplied by ${m}: ${k}/${d} = {${k} × ${m}}/{${d} × ${m}} = ${K}/${D}.`);
  };
  const coarser = ([K, D, d]) => {
    const m = D / d, k = K / m;
    return q(`${K}/${D} = ?/${d}`, pair([`${K}/${D}`, `0/${d}`], { names: [`${K}/${D}`, `?/${d}`] }), near(k, K, K - (D - d) > 0 ? K - (D - d) : k + 2, k + 1, k - 1), k,
      `How many ${plural(d)} fit before the dotted line?`, `${m} small pieces make 1 big piece. Divide the top and the bottom by ${m}: ${K}/${D} = {${K} ÷ ${m}}/{${D} ÷ ${m}} = ${k}/${d}.`);
  };
  const twin = ([k, d, m, ...wrong]) => q(`Which fraction is <strong>equal</strong> to ${k}/${d}?`, pair([`${k}/${d}`]), fracs(`${k * m}/${d * m}`, ...wrong), `${k * m}/${d * m}`,
    "Multiply the top and the bottom by the same number.", `{${k} × ${m}}/{${d} × ${m}} = ${k * m}/${d * m}`);
  pool("ca-frac-twins", "Twin Fractions", 6, [
    ...[[2, 3, 6], [3, 4, 8], [1, 2, 10], [2, 5, 10], [5, 6, 12], [3, 4, 12], [1, 3, 12], [1, 4, 8]].map(finer),
    ...[[8, 12, 3], [6, 10, 5], [4, 8, 2], [9, 12, 4]].map(coarser),
    ...[[3, 4, 2, "4/5", "3/8", "7/8"], [2, 3, 4, "2/12", "6/10", "10/12"], [1, 2, 5, "1/10", "5/8", "6/10"], [4, 5, 2, "4/10", "5/6", "6/10"]].map(twin),
  ]);

  // ==== Half Check — sort by 1/2 or by 1 (4.NF.2, 4.NF.3) ==================
  const sorted = (prompt, hint, labels, ...groups) => ({ kind: "categorize", prompt, hint, buckets: labels.map((label, i) => ({ id: `b${i}`, label })),
    tokens: groups.flatMap((g, i) => g.map((text) => ({ text, bucket: `b${i}` }))) });
  const HALF = "Think of half of the bottom number. Is the top number less than that, more than that, or the same?";
  pool("ca-frac-half-check", "Half Check", 4, [
    ...[[["1/4", "3/8", "2/5"], ["3/4", "5/8", "4/5"]], [["1/3", "4/10", "5/12"], ["2/3", "6/10", "7/12"]], [["2/6", "1/5", "3/10"], ["5/6", "3/5", "9/10"]],
      [["3/8", "4/12", "1/6"], ["7/8", "8/12", "4/6"]], [["2/5", "30/100", "3/12"], ["4/5", "70/100", "10/12"]], [["1/8", "2/6", "45/100"], ["6/8", "5/6", "55/100"]]]
      .map(([a, b]) => sorted("Is it less or more than <strong>one half</strong>?", HALF, ["Less than 1/2", "More than 1/2"], a, b)),
    ...[[["1/3", "2/5"], ["2/4", "5/10"], ["3/4", "4/6"]], [["3/8", "1/5"], ["4/8", "6/12"], ["5/8", "9/12"]], [["2/6", "4/10"], ["3/6", "50/100"], ["4/6", "7/10"]]]
      .map(([a, b, c]) => sorted("Compare each fraction with <strong>one half</strong>.", HALF, ["Less than 1/2", "Equal to 1/2", "More than 1/2"], a, b, c)),
    ...[[["3/4", "7/8"], ["5/5", "8/8"], ["5/4", "9/8"]], [["2/3", "9/10"], ["3/3", "10/10"], ["4/3", "7/6"]], [["4/5", "11/12"], ["4/4", "100/100"], ["6/5", "3/2"]]]
      .map(([a, b, c]) => sorted("Compare each fraction with <strong>one whole</strong>.", "How many pieces make one whole? Are there fewer, exactly as many, or more?", ["Less than 1", "Equal to 1", "More than 1"], a, b, c)),
  ]);

  // ==== Fraction Duel — which is bigger, and why (4.NF.2) ==================
  // The bars are empty: they show the cuts, and the child fills them in the head.
  const empty = (list, more) => pair(list.map((f) => `0/${f.split("/")[1]}`), { names: list, ...more });
  const same = (f, D) => { const [k, d] = f.split("/").map(Number); return d === D ? f : `${f} = ${k * D / d}/${D}`; };
  const over = (a, b, D) => { const x = [a, b].map((f) => { const [k, d] = f.split("/").map(Number); return k * D / d; }); return x[0] === x[1] ? `Both are ${x[0]}/${D}.` : `${Math.max(...x)}/${D} is more than ${Math.min(...x)}/${D}.`; };
  const both = (a, b, D) => [a, b].filter((f) => Number(f.split("/")[1]) !== D).map((f) => same(f, D)).join(" and ");
  const bigger = ([a, b, D]) => q("Which fraction is <strong>bigger</strong>?", empty([a, b]), [a, b], worth(a) > worth(b) ? a : b,
    `Cut both into ${plural(D)}. Then you can compare the top numbers.`, `${both(a, b, D)}. ${over(a, b, D)}`);
  const sign = ([a, b, D]) => q(`Which sign is right? ${a} ___ ${b}`, empty([a, b]), ["&lt;", "&gt;", "="], Math.abs(worth(a) - worth(b)) < 1e-9 ? "=" : worth(a) < worth(b) ? "&lt;" : "&gt;",
    `Cut both into ${plural(D)}. The open side of the sign shows the bigger fraction. The same amount? Then it is =.`, `${both(a, b, D)}. ${over(a, b, D)}`);
  const cuts = ([a, b, D, ...wrong]) => q(`You want to compare ${a} and ${b}. Into which pieces can you cut <strong>both</strong>?`, empty([a, b]), choose(plural(D), ...wrong.map(plural)), plural(D),
    "Count by both bottom numbers. Which number do they share?", `${D} is a multiple of ${a.split("/")[1]} and of ${b.split("/")[1]}. So both can be cut into ${plural(D)}.`);
  pool("ca-frac-duel", "Fraction Duel", 6, [
    ...[["5/8", "3/4", 8], ["7/12", "2/3", 12], ["2/5", "3/10", 10], ["3/4", "5/6", 12], ["4/10", "3/5", 10]].map(bigger),
    ...[["5/12", "2/3", 12], ["4/5", "8/10", 10], ["7/8", "3/4", 8], ["2/6", "1/3", 6], ["2/3", "3/4", 12]].map(sign),
    ...[["2/3", "3/4", 12, 5, 8, 10], ["1/2", "2/5", 10, 8, 6, 12], ["5/6", "3/4", 12, 10, 8, 5]].map(cuts),
    q("Ana eats 1/2 of a small loaf of bread. Ben eats 1/2 of a big loaf. Do they eat the <strong>same amount</strong>?", pair(["1/2", "1/2"], { names: ["Ana", "Ben"], sizes: [.5, 1], guide: false }),
      choose("No. The loaves are not the same size.", "Yes. Both eat 1/2.", "No. Ana eats more."), "No. The loaves are not the same size.", "Look at the two loaves. How long is each half?", "You can only compare fractions when the wholes are the same size."),
  ]);

  // ==== Basket Sums — add, take away, split (4.NF.3) =======================
  const plus = ([d, a, b, text]) => q(text || `What is ${a}/${d} + ${b}/${d}?`, tape(d, [a, b]), fracs(`${a + b}/${d}`, `${a + b}/${2 * d}`, `${a + b + 1}/${d}`, `${Math.abs(a - b) || a + b - 1}/${d}`), `${a + b}/${d}`,
    `The pieces are all ${plural(d)}. How many of them are there?`, `${parts(a, d)} and ${parts(b, d)} are ${parts(a + b, d)}. The size of the pieces stays the same.`);
  const minus = ([d, a, b, text]) => q(text || `What is ${a}/${d} − ${b}/${d}?`, tape(d, [a], { take: b }), fracs(`${a - b}/${d}`, a + b <= 2 * d ? `${a + b}/${d}` : `${a}/${d}`, `${a - b + 1}/${d}`, `${b}/${d}`, `${a}/${d}`), `${a - b}/${d}`,
    "The crossed pieces go away. Count what stays.", `${parts(a, d)} take away ${parts(b, d)} leaves ${parts(a - b, d)}.`);
  const split = ([k, d, right, ...wrong]) => q(`Which sum makes ${k}/${d}?`, tape(d, [k], { units: true }), choose(right, ...wrong), right,
    "Add the top numbers. The bottom number stays.", `${right} = ${k}/${d}`);
  const across = ([d, a, b]) => { const s = a + b; return q(`${a}/${d} + ${b}/${d} is more than 1. Which number is it?`, tape(d, [a, b], { wholes: 2 }), fracs(frac(s / d, d), `${s}/${2 * d}`, `1 ${s - d + 1}/${d}`, `${s - d}/${d}`, `2 ${s - d}/${d}`), frac(s / d, d),
    `${d} ${plural(d)} fill the first bar. What is in the second bar?`, `${a}/${d} + ${b}/${d} = ${s}/${d}. ${d}/${d} is 1 whole. So it is ${frac(s / d, d)}.`); };
  const mixed = ([d, w, x, op, k, y]) => {
    const add = op === "+", A = w * d + x, B = k * d + y, r = add ? A + B : A - B, name = (n) => frac(n / d, d);
    // Not enough pieces to take away: one whole is cut first (3 1/4 = 2 5/4).
    const cut = !add && y > x, wAll = w - (cut ? 1 : 0), xAll = x + (cut ? d : 0), p = add ? x + y : xAll - y;
    return q(`What is ${name(A)} ${op} ${name(B)}?`, add ? bars(d, name(A), name(B)) : bars(d, name(A)), fracs(name(r), name(r + 1), name(r + d), name(Math.abs(r - d)), name(add ? A - B : A + B)), name(r),
      add ? "Add the wholes. Then add the parts. Do the parts make a new whole?" : cut ? `Are there enough ${plural(d)} to take away? If not, cut one whole into ${plural(d)} first.` : "Take away the wholes. Then take away the parts.",
      `${cut ? `${name(A)} = ${wAll} ${xAll}/${d}. ` : ""}${add ? `${w} + ${k} = ${w + k}` : `${wAll} − ${k} = ${wAll - k}`} and ${xAll}/${d} ${op} ${y}/${d} = ${p}/${d}. Together: ${name(r)}.`);
  };
  const plot = (marks) => v("linePlot", { min: 1, max: 2, step: .125, scale: { frac: true }, marks, unit: "inches" });
  pool("ca-frac-sums", "Basket Sums", 6, [
    ...[[8, 3, 2], [10, 4, 5], [5, 1, 3], [6, 3, 2, "Rosa fills 3/6 of a basket. Leo fills 2/6 of the same basket. How much of the basket is full?"],
      [12, 5, 4, "A farmer sells 5/12 of a box of berries before lunch and 4/12 after lunch. How much of the box does the farmer sell?"]].map(plus),
    ...[[8, 7, 4], [10, 9, 3], [12, 11, 6, "A jar is 11/12 full of jam. The class eats 6/12 of the jar. How full is the jar now?"],
      [5, 4, 1, "Kim has 4/5 of a yard of ribbon. She cuts off 1/5 of a yard. How much ribbon is left?"]].map(minus),
    ...[[5, 8, "2/8 + 3/8", "4/8 + 4/8", "5/8 + 1/8", "1/8 + 3/8"], [4, 5, "1/5 + 1/5 + 2/5", "2/5 + 2/5 + 2/5", "1/5 + 4/5", "1/5 + 2/5"]].map(split),
    ...[[4, 3, 2], [5, 4, 3], [8, 7, 4]].map(across),
    ...[[8, 1, 3, "+", 1, 2], [4, 1, 1, "+", 1, 2], [6, 2, 5, "+", 1, 3], [5, 3, 4, "−", 1, 2], [4, 4, 1, "−", 2, 2], [8, 3, 2, "−", 1, 5]].map(mixed),
    q("How much <strong>longer</strong> is the longest shell than the shortest shell?", plot([1.125, 1.375, 1.375, 1.5, 1.625, 1.625, 1.75]), ["1/8 inch", "3/8 inch", "5/8 inch", "7/8 inch"], "5/8 inch",
      "Find the first X and the last X. Count the steps between them. Each step is 1/8.", "From 1 1/8 to 1 3/4 are 5 steps of 1/8 inch: 5/8 inch."),
    q("Two shells are <strong>each</strong> 1 1/4 inches long. You lay them end to end. How long is the row?", plot([1.25, 1.25, 1.375, 1.5, 1.5, 1.875]), ["1 1/2 inches", "2 1/4 inches", "2 1/2 inches", "3 inches"], "2 1/2 inches",
      "Add the wholes. Then add the fourths.", "1 + 1 = 2 and 1/4 + 1/4 = 2/4. That is 2 2/4, the same as 2 1/2 inches."),
  ]);

  // ==== Kelp Hops — a whole number times a fraction (4.NF.4) ===============
  const hops = (n, k, d, more) => v("trailLine", { min: 0, max: Math.ceil(n * k / d), step: 1 / d, scale: { frac: d }, big: 1, print: Array.from({ length: Math.ceil(n * k / d) + 1 }, (_, i) => i),
    hops: Array.from({ length: n }, (_, i) => ({ from: i * k / d, to: (i + 1) * k / d, text: `${k}/${d}` })), ...more });
  const again = ([n, k, d, text]) => q(text || `What is ${n} × ${k}/${d}?`, hops(n, k, d), fracs(`${n * k}/${d}`, `${n * k}/${n * d}`, `${n + k}/${d}`, `${n * k + 1}/${d}`, `${n * k - 1}/${d}`), `${n * k}/${d}`,
    `Count the ${plural(d)} in all the hops.`, `${n} hops of ${parts(k, d)} are ${parts(n * k, d)}: {${n} × ${k}}/${d} = ${n * k}/${d}.`);
  const units = ([k, d]) => q(`${k}/${d} = ${k} × ?`, tape(d, [k], { units: true }), fracs(`1/${d}`, `${k}/${d}`, `1/${k}`, `${k + 1}/${d}`), `1/${d}`,
    "Look at one single piece. What is its name?", `${k}/${d} is ${k} pieces. Each piece is 1/${d}.`);
  const between = ([n, k, d, text]) => { const w = Math.floor(n * k / d), pairOf = (a) => `${a} and ${a + 1}`; return q(text, hops(n, k, d), choose(pairOf(w), pairOf(w + 1), pairOf(Math.max(0, w - 1)), pairOf(w + 2)).sort(), pairOf(w),
    "Where does the last hop end? Which whole number comes before it? Which one comes after it?", `${n} × ${k}/${d} = ${n * k}/${d}. That is ${frac(n * k / d, d)}, so it is between ${w} and ${w + 1}.`); };
  pool("ca-frac-hops", "Kelp Hops", 6, [
    ...[[4, 5], [3, 8], [5, 6]].map(units),
    ...[[3, 2, 5], [4, 2, 3], [3, 3, 8], [6, 1, 4], [3, 3, 10], [2, 5, 6],
      [4, 2, 5, "An otter swims 2/5 of a mile every hour. How many miles does it swim in 4 hours?"],
      [5, 3, 4, "A crew cleans 3/4 of a mile of beach every day. How many miles do they clean in 5 days?"]].map(again),
    ...[[5, 3, 8, "5 people eat 3/8 of a pound of fish each. <strong>Between which two whole numbers</strong> is the total?"],
      [4, 2, 3, "One pot of soup needs 2/3 of a cup of beans. You cook 4 pots. <strong>Between which two whole numbers</strong> is the total?"],
      [5, 1, 2, "5 friends drink 1/2 of a bottle of juice each. <strong>Between which two whole numbers</strong> is the total?"]].map(between),
  ]);

  // ==== Decimal Dash — tenths and hundredths on the line (4.NF.6) ==========
  const dash = ([min, max, step, big, places, ...list]) => ({ kind: "numberLine", prompt: "Put each number on its spot.", scale: { min, max, step, majorEvery: big, places },
    markers: list.map((t, i) => ({ id: `m${i}`, label: t, target: Number(worth(t).toFixed(6)) })),
    hint: `Every small step is one ${step === .1 ? "tenth" : "hundredth"}. Start at ${min}. Count one step for each ${min ? "extra " : ""}${step === .1 ? "tenth" : "hundredth"}.` });
  pool("ca-frac-decimal-dash", "Decimal Dash", 4, [
    [0, 1, .1, .5, 1, "0.3", "7/10", "0.9"], [0, 1, .1, .5, 1, "2/10", "0.4", "0.8"], [0, 1, .1, .5, 1, "0.1", "60/100", "9/10"], [0, 1, .1, .5, 1, "0.20", "0.7", "80/100"],
    [1, 2, .1, .5, 1, "1.2", "1 6/10", "1.9"], [2, 3, .1, .5, 1, "2.1", "2 4/10", "2.7"],
    [.3, .4, .01, .05, 2, "0.32", "37/100", "0.39"], [.6, .7, .01, .05, 2, "0.61", "0.64", "68/100"], [0, .1, .01, .05, 2, "0.02", "6/100", "0.09"], [.8, .9, .01, .05, 2, "83/100", "0.86", "0.88"],
  ].map(dash));

  // ==== Decimal Duel — read, add, compare, pay (4.NF.5–7, 4.MD.2) ==========
  const grid = (...grids) => v("decimalGrid", { grids });
  const read = ([t, h, ...wrong]) => { const n = t * 10 + h, d = `0.${t}${h}`; return q("How much is colored? Write it as a <strong>decimal</strong>.", grid({ parts: h ? [t * 10, h].filter(Boolean) : [t * 10] }), choose(d, ...wrong).sort((a, b) => a - b), d,
    "Count the full columns first. Each one is a tenth. Then count the single squares.", `${n} of 100 squares are colored. That is ${n}/100 = ${d}.`); };
  const asDecimal = ([k, d, right, ...wrong]) => q(`Which decimal is the same as ${k}/${d}?`, d === 10 ? grid({ tenths: k }) : grid({ parts: k >= 10 ? [k - k % 10, k % 10].filter(Boolean) : [k] }), choose(right, ...wrong).sort((a, b) => a - b), right,
    d === 10 ? "The first place after the point is for tenths." : "The first place after the point is for tenths. The second place is for hundredths.", `${k}/${d} is ${parts(k, d)}. That is ${right}.`);
  const tenHundred = ([t, h]) => { const s = t * 10 + h; return q(`What is ${t}/10 + ${h}/100?`, grid({ parts: [t * 10, h] }), fracs(`${s}/100`, `${t + h}/100`, `${t + h}/110`, `${s + 10}/100`), `${s}/100`,
    `First cut the tenths into hundredths: ${t}/10 = ?/100.`, `${t}/10 = ${t * 10}/100. Then ${t * 10}/100 + ${h}/100 = ${s}/100.`); };
  const show = (t) => ({ name: t, ...(t.length === 3 ? { tenths: Number(t[2]) } : { parts: [Math.floor(Math.round(t * 100) / 10) * 10, Math.round(t * 100) % 10].filter(Boolean) }) });
  const h100 = (t) => `${Math.round(t * 100)}/100`;
  const bigDecimal = ([a, b]) => q("Which number is <strong>bigger</strong>?", grid(show(a), show(b)), [a, b], Number(a) > Number(b) ? a : b, "Which grid has more color?",
    `${a} is ${h100(a)} and ${b} is ${h100(b)}. The tenths decide first, not the number of digits.`);
  const signDecimal = ([a, b]) => q(`Which sign is right? ${a} ___ ${b}`, v("trailLine", { min: 0, max: 1, step: .1, scale: { places: 1 } }), ["&lt;", "&gt;", "="], Number(a) === Number(b) ? "=" : Number(a) < Number(b) ? "&lt;" : "&gt;",
    "Find both numbers on the line. Are they at the same spot? If not, which one is farther right?", `${a} is ${h100(a)} and ${b} is ${h100(b)}.`);
  const pay = (start, ...list) => v("steps", { start, steps: list.map(([d, why]) => ({ do: d, why })) });
  pool("ca-frac-decimal-duel", "Decimal Duel", 6, [
    ...[[3, 4, "3.4", "0.43", "0.7"], [6, 2, "6.2", "0.26", "0.8"], [0, 7, "0.7", "0.17", "7.0"], [4, 0, "0.04", "4.0", "0.14"]].map(read),
    ...[[8, 10, "0.8", "0.08", "8.0", "0.18"], [27, 100, "0.27", "2.7", "27.0", "0.72"], [9, 100, "0.09", "0.9", "9.0", "0.19"]].map(asDecimal),
    ...[[3, 4], [5, 8], [2, 15]].map(tenHundred),
    ...[["0.4", "0.35"], ["0.6", "0.58"], ["0.09", "0.2"]].map(bigDecimal),
    ...[["0.6", "0.60"], ["0.7", "0.65"], ["0.3", "0.42"]].map(signDecimal),
    q("Nina has 3 dollars and 5 cents. How do you write that?", v("coinSet", { coins: ["1", "1", "1", "nickel"] }), ["$0.35", "$3.05", "$3.5", "$35.00"], "$3.05", "5 cents are 5 hundredths of a dollar. Which place is that?", "5 cents = 5/100 of a dollar. So the 5 stands in the hundredths place: $3.05."),
    q("A ride costs $4.00. A pretzel costs $2.50. You pay with $10.00. How much do you get back?", pay("$10.00", ["− $4.00", "ride"], ["− $2.50", "pretzel"]), ["$3.50", "$4.50", "$6.00", "$6.50"], "$3.50", "Take away one price at a time.", "$10.00 − $4.00 = $6.00. Then $6.00 − $2.50 = $3.50."),
    q("One game costs $1.25. You play 2 games. How much do you pay?", pay("$1.25", ["× 2", "games"]), ["$1.27", "$2.25", "$2.50", "$3.25"], "$2.50", "First double the dollars. Then double the cents.", "2 × $1 = $2 and 2 × 25 cents = 50 cents. Together: $2.50."),
  ]);

  // ==== Shell Plot — a line plot with fractions of an inch (4.MD.4) ========
  const shells = ([what, min, max, step, ...marks]) => ({ kind: "linePlot", scale: { min, max, step, unit: "inches", frac: true }, marks,
    prompt: `Raccoon measures ${marks.length} ${what} in inches: ${marks.map((m) => frac(m)).join(", ")}. Put an X for each number.`,
    hint: `Start with the first number in the list. Put one X above it. Then do the next one. You need ${marks.length} X's in all.` });
  pool("ca-frac-shell-plot", "Shell Plot", 4, [
    ["shells", 0, 1, .25, .25, .5, .5, .75, 1], ["shells", 1, 2, .25, 1.25, 1.75, 1.25, 1.5, 2, 1.25], ["feathers", 2, 3, .25, 2, 2.5, 2.75, 2.5, 3, 2.75],
    ["leaves", 1, 3, .5, 1.5, 2, 2.5, 1.5, 3, 2.5, 1.5], ["shells", 0, 1, .125, .375, .5, .375, .875, .625], ["pebbles", 0, 1, .125, .125, .25, .625, .625, .75, .625],
    ["shells", 1, 2, .125, 1.125, 1.5, 1.375, 1.375, 1.875], ["crabs", 1, 2, .125, 1.25, 1.625, 1.75, 1.625, 1.125, 1.75],
  ].map(shells));
})();
