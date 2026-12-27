/*!
 * Fraction Coast · Teaching Corner (California grade 4: 4.NF, 4.MD.4).
 * Written with the short forms of core/author.js.
 */
(function () {
  const { v, q, lesson } = MR.Author;
  const op = (id, label, emoji, tagline, accent, strategies) => MR.Content.registerOp({ id, moduleId: "ca-fractions", label, emoji, tagline, accent, strategies });
  const pair = (bars, more) => v("fractionPairs", { bars, ...more });
  const tape = (denom, parts, more) => v("fractionTape", { denom, parts, ...more });
  // Mixed numbers, each one in a row of its own: bars(4, "2 3/4", { n: "3 1/4", cut: 1, gone: [1, 3] })
  const bars = (denom, ...rows) => v("mixedBars", { denom, rows: rows.map((r) => { const o = typeof r === "string" ? { n: r } : r, m = /^(?:(\d+) )?(\d+)\/\d+$/.exec(o.n); return { ...o, whole: Number(m[1] || 0), parts: Number(m[2]), name: o.n }; }) });
  const grid = (...grids) => v("decimalGrid", { grids });
  const line = (params) => v("trailLine", params);
  const hops = (n, k, d, max, more) => line({ min: 0, max, step: 1 / d, scale: { frac: d }, big: 1, print: Array.from({ length: max + 1 }, (_, i) => i),
    hops: Array.from({ length: n }, (_, i) => ({ from: i * k / d, to: (i + 1) * k / d, text: `${k}/${d}` })), ...more });
  const plot = (marks, more) => v("linePlot", { min: 1, max: 2, step: .25, scale: { frac: true }, marks, unit: "inches", ...more });

  const LIST = ["1 1/4", "1 1/2", "1 1/4", "2"];

  // ==== Same size (4.NF.1) =================================================
  op("ca-frac-op-same", "Same Size, New Name", "🥖", "Cut the pieces again. The amount stays.", "#f4c77a", [
    lesson("cut-again", "Cut Again", "More pieces, same amount.", "✂️",
      ["Cut every piece into 2. Now there are <strong>twice as many</strong> pieces. But it is the <strong>same amount</strong>.", pair(["3/4", "6/8"]), "Both bars end at the same line."],
      [["Here is <strong>3/4</strong> of a loaf of bread. It is cut into 4 pieces. 3 are colored.", pair(["3/4"])],
        ["Now cut every piece into 2. The loaf has <strong>8 pieces</strong>. How many small pieces fit before the dotted line?", pair(["3/4", "0/8"], { names: ["3/4", "?/8"] })],
        ["<strong>6</strong> small pieces fit. Now they are colored too. Both colored parts end at the same line. So 3/4 and 6/8 are the same amount.", pair(["3/4", "6/8"]), "3/4 = 6/8"]],
      [q("How many <strong>sixths</strong> fit before the dotted line?", pair(["2/3", "0/6"], { names: ["2/3", "?/6"] }), ["2", "3", "4", "5"], "4", "Count the small pieces up to the dotted line.", "4 sixths fit before the line: 2/3 = 4/6.", { after: pair(["2/3", "4/6"]) }),
        q("How many <strong>tenths</strong> are the same as 1/2?", pair(["1/2", "0/10"], { names: ["1/2", "?/10"] }), ["1", "2", "5", "10"], "5", "Count the small pieces up to the dotted line.", "5 tenths fit before the line: 1/2 = 5/10.", { after: pair(["1/2", "5/10"]) }),
        q("Every third is cut into 4 pieces. What are the new pieces called?", pair(["1/3", "0/12"], { names: ["1/3", "?"] }), ["fourths", "sevenths", "twelfths"], "twelfths", "3 thirds with 4 pieces each. How many pieces is that?", "3 × 4 = 12, so the pieces are twelfths.", { after: pair(["1/3", "4/12"]) })]),
    lesson("times-the-same", "Times the Same Number", "Top and bottom, both.", "✖️",
      ["Multiply the <strong>top</strong> and the <strong>bottom</strong> by the same number. The fraction gets a new name, but not a new size.", pair(["2/3", "8/12"]), "{2 × 4}/{3 × 4} = 8/12"],
      [["We want to write <strong>2/5</strong> as tenths. 5 times what is 10? Times <strong>2</strong>.", pair(["2/5", "0/10"], { names: ["2/5", "?/10"] })],
        ["The bottom was multiplied by 2. So multiply the top by <strong>2</strong> as well.", null, "2 × 2 = 4"],
        ["{2 × 2}/{5 × 2} = 4/10. The bars show it: both end at the same line.", pair(["2/5", "4/10"]), "2/5 = 4/10"]],
      [q("3/4 = ?/12. The bottom is multiplied by 3. What is the new <strong>top</strong> number?", pair(["3/4", "0/12"], { names: ["3/4", "?/12"] }), ["3", "6", "9", "11"], "9", "Multiply the top number by 3 as well.", "{3 × 3}/{4 × 3} = 9/12", { after: pair(["3/4", "9/12"]) }),
        q("Which fraction is <strong>equal</strong> to 1/4?", pair(["1/4"]), ["1/8", "2/8", "5/8"], "2/8", "Multiply the top and the bottom by the same number.", "{1 × 2}/{4 × 2} = 2/8"),
        q("Sam says: “2/3 = 4/5. I added 2 to the top and to the bottom.” Is Sam right?", pair(["2/3", "4/5"]), ["Yes. Adding 2 is fine.", "No. You must multiply.", "No. You must add 3."], "No. You must multiply.", "Look at the bars. Do they end at the same line?", "The bars do not end at the same line. Only multiplying keeps the size.")]),
    lesson("bigger-pieces", "Back to Bigger Pieces", "Push small pieces together.", "🧲",
      ["Push small pieces together to make <strong>bigger pieces</strong>. Divide the top and the bottom by the same number.", pair(["6/8", "3/4"]), "{6 ÷ 2}/{8 ÷ 2} = 3/4"],
      [["Here is <strong>8/12</strong>. Can we make bigger pieces? 8 and 12 can both be divided by <strong>4</strong>.", pair(["8/12"])],
        ["4 small pieces make 1 big piece. 8 ÷ 4 = <strong>2</strong> and 12 ÷ 4 = <strong>3</strong>.", pair(["8/12", "2/3"])],
        ["8/12 and 2/3 are the same amount. 2/3 is easier to see.", null, "8/12 = 2/3"]],
      [q("5/10 = ?/2", pair(["5/10", "0/2"], { names: ["5/10", "?/2"] }), ["1", "2", "5"], "1", "How many halves fit before the dotted line?", "{5 ÷ 5}/{10 ÷ 5} = 1/2", { after: pair(["5/10", "1/2"]) }),
        q("Which fraction is the same as 6/8, but with <strong>bigger pieces</strong>?", pair(["6/8"]), ["2/4", "3/4", "3/8"], "3/4", "Divide the top and the bottom by 2.", "{6 ÷ 2}/{8 ÷ 2} = 3/4"),
        q("By which number can you divide <strong>both</strong> 4 and 6 in 4/6?", pair(["4/6"]), ["2", "3", "4"], "2", "Which number goes into 4 and into 6 with nothing left over?", "4 ÷ 2 = 2 and 6 ÷ 2 = 3. So 4/6 = 2/3.")]),
  ]);

  // ==== Compare (4.NF.2) ===================================================
  op("ca-frac-op-compare", "Which Is More?", "🆚", "Two ways to compare fractions.", "#fda4af", [
    lesson("ask-the-half", "Ask the Half", "Is it more or less than one half?", "🌗",
      ["<strong>One half</strong> is a good helper. Is one fraction less than a half and the other one more? Then you are done.", pair(["3/8", "4/6"], { half: true }), "3/8 is less than a half. 4/6 is more. So 4/6 is bigger."],
      [["Compare <strong>2/5</strong> and <strong>7/12</strong>. Half of 5 is 2 and a half. So 2/5 is a little <strong>less</strong> than one half.", pair(["2/5"], { half: true })],
        ["Half of 12 is 6. 7 is more than 6. So 7/12 is <strong>more</strong> than one half.", pair(["2/5", "7/12"], { half: true })],
        ["One is below the half and one is above. So 7/12 is bigger.", null, "2/5 &lt; 7/12"],
        ["<strong>One whole</strong> is a helper too. 7/8 is less than 1. 8/8 is exactly 1. 9/8 is more than 1.", bars(8, "7/8", "8/8", "9/8")]],
      [q("Is <strong>5/8</strong> less or more than one half?", pair(["5/8"], { half: true }), ["less", "more"], "more", "Half of 8 is 4. Is 5 less or more than 4?", "4/8 is one half. 5/8 is one piece more."),
        q("Which fraction is exactly <strong>one half</strong>?", pair(["0/12"], { names: ["?/12"], half: true }), ["2/12", "5/12", "6/12"], "6/12", "What is half of 12?", "Half of 12 is 6, so 6/12 = 1/2.", { after: pair(["6/12"], { half: true }) }),
        q("Which fraction is <strong>bigger</strong>?", pair(["4/10", "5/6"], { half: true }), ["4/10", "5/6"], "5/6", "One is less than a half. One is more.", "4/10 is less than one half. 5/6 is more than one half.")]),
    lesson("same-pieces", "Make the Same Pieces", "Then count them.", "🧩",
      ["You can only count pieces that have the <strong>same size</strong>. So cut both fractions into the same pieces.", pair(["8/12", "9/12"], { names: ["2/3", "3/4"] }), "2/3 = 8/12 and 3/4 = 9/12. So 3/4 is bigger."],
      [["Compare <strong>5/6</strong> and <strong>3/4</strong>. Sixths and fourths are different pieces.", pair(["5/6", "3/4"], { guide: false })],
        ["Count by 6: 6, <strong>12</strong>. Now count by 4: 4, 8, <strong>12</strong>. You land on 12 both times. So both can be cut into <strong>twelfths</strong>.", v("multipleStrip", { of: 4, upto: 5, lit: [12], also: 6 })],
        ["5/6 = 10/12 and 3/4 = 9/12. Now the pieces have the same size.", pair(["10/12", "9/12"])],
        ["10 pieces are more than 9 pieces. So 5/6 is bigger.", null, "5/6 &gt; 3/4"]],
      [q("Which pieces fit <strong>both</strong> 1/2 and 2/5?", pair(["1/2", "2/5"], { guide: false }), ["sevenths", "eighths", "tenths"], "tenths", "Count by 2 and by 5. Which number do they share?", "10 is a multiple of 2 and of 5. So both can be cut into tenths."),
        q("1/2 = 5/10 and 2/5 = 4/10. Which one is <strong>bigger</strong>?", pair(["5/10", "4/10"], { guide: false }), ["1/2", "2/5"], "1/2", "Now the pieces have the same size. Compare the top numbers.", "5 tenths are more than 4 tenths. So 1/2 is bigger.", { after: pair(["5/10", "4/10"]) }),
        q("Which sign is right? 3/8 ___ 1/4", pair(["3/8", "1/4"], { guide: false }), ["&lt;", "&gt;", "="], "&gt;", "Write 1/4 as eighths first.", "1/4 = 2/8. 3/8 is more than 2/8.", { after: pair(["3/8", "1/4"]) })]),
  ]);

  // ==== Add, take away, split (4.NF.3) =====================================
  op("ca-frac-op-add", "Add and Take Away", "🍓", "Count the pieces. Keep their name.", "#ff9bb3", [
    lesson("join", "Put Pieces Together", "Only the top number changes.", "➕",
      ["Eighths and eighths are the same kind of piece. So just <strong>count</strong> them.", tape(8, [3, 2]), "3 eighths and 2 eighths are 5 eighths."],
      [["Rosa fills <strong>2/6</strong> of a basket with berries.", tape(6, [2])],
        ["Leo puts in <strong>3/6</strong> more. How many sixths are in the basket now?", tape(6, [2, 3])],
        ["2 sixths and 3 sixths are <strong>5 sixths</strong>.", null, "2/6 + 3/6 = 5/6"],
        ["The bottom number stays <strong>6</strong>. The pieces did not get smaller. There are only more of them.", tape(6, [2, 3], { units: true })]],
      [q("What is 1/4 + 2/4?", tape(4, [1, 2]), ["3/8", "3/4", "2/4"], "3/4", "How many fourths are colored?", "1 fourth and 2 fourths are 3 fourths."),
        q("What is 4/10 + 3/10?", tape(10, [4, 3]), ["7/20", "7/10", "1/10"], "7/10", "The pieces are tenths. They stay tenths.", "4 tenths and 3 tenths are 7 tenths."),
        q("Pat says: “1/5 + 2/5 = 3/10.” What went <strong>wrong</strong>?", tape(5, [1, 2]), ["Pat added the bottom numbers.", "Pat forgot a piece.", "Nothing. It is right."], "Pat added the bottom numbers.", "Count the colored fifths in the picture.", "The pieces stay fifths: 1/5 + 2/5 = 3/5.")]),
    lesson("take-away", "Take Pieces Away", "Cross them out.", "➖",
      ["Take away pieces of the same kind. Then count what <strong>stays</strong>.", tape(8, [7], { take: 3 }), "7 eighths take away 3 eighths leaves 4 eighths."],
      [["A jar is <strong>9/10</strong> full of jam.", tape(10, [9])],
        ["The class eats <strong>4/10</strong> of the jar. Cross out 4 pieces.", tape(10, [9], { take: 4 })],
        ["5 pieces stay. The jar is <strong>5/10</strong> full.", null, "9/10 − 4/10 = 5/10"]],
      [q("What is 5/6 − 2/6?", tape(6, [5], { take: 2 }), ["3/6", "3/12", "7/6"], "3/6", "Count the pieces that are not crossed out.", "5 sixths take away 2 sixths leaves 3 sixths."),
        q("What is 1 − 3/8?", tape(8, [8], { take: 3 }), ["2/8", "5/8", "3/8"], "5/8", "1 whole is 8 eighths. Take 3 of them away.", "8/8 − 3/8 = 5/8"),
        q("What is 11/12 − 5/12?", tape(12, [11], { take: 5 }), ["5/12", "6/12", "16/12"], "6/12", "Count the pieces that are not crossed out.", "11 twelfths take away 5 twelfths leaves 6 twelfths.")]),
    lesson("split-up", "Split It Up", "One fraction, many sums.", "🪄",
      ["A fraction is a pile of <strong>equal pieces</strong>. You can split the pile in many ways.", tape(8, [5], { units: true }), "5/8 = 1/8 + 1/8 + 1/8 + 1/8 + 1/8"],
      [["Split 5/8 into two parts: <strong>3/8</strong> and <strong>2/8</strong>.", tape(8, [3, 2]), "5/8 = 3/8 + 2/8"],
        ["You can also split it like this: <strong>1/8</strong> and <strong>4/8</strong>.", tape(8, [1, 4]), "5/8 = 1/8 + 4/8"],
        ["Or into three parts. The top numbers must always make <strong>5</strong>.", tape(8, [2, 2, 1]), "5/8 = 2/8 + 2/8 + 1/8"]],
      [q("Which part is missing? 4/5 = 1/5 + ___", tape(5, [1, 3]), ["3/5", "2/5", "4/5"], "3/5", "The top numbers must make 4.", "1 + 3 = 4, so 4/5 = 1/5 + 3/5."),
        q("Which sum makes 6/8?", tape(8, [6], { units: true }), ["3/8 + 3/8", "6/8 + 1/8", "2/8 + 3/8"], "3/8 + 3/8", "Add the top numbers.", "3 eighths and 3 eighths are 6 eighths."),
        q("How many 1/6 are in 5/6?", tape(6, [5], { units: true }), ["1", "5", "6"], "5", "Count the colored pieces.", "5/6 is five pieces of 1/6.")]),
  ]);

  // ==== More than one whole (4.NF.3b, 4.NF.3c) =============================
  op("ca-frac-op-mixed", "More Than One Whole", "🧇", "Wholes and parts together.", "#ffb077", [
    lesson("fill-the-wholes", "Fill the Wholes", "7/4 is 1 whole and 3 fourths.", "📦",
      ["When the top number is <strong>bigger</strong> than the bottom number, there is more than one whole.", tape(4, [7]), "4/4 fill the first bar. 3/4 are in the second bar. So 7/4 = 1 3/4."],
      [["Here are <strong>11/4</strong>. 4 fourths fill one bar.", tape(4, [11])],
        ["2 bars are full. That is <strong>8 fourths</strong>. 3 fourths are in the last bar.", null, "11/4 = 4/4 + 4/4 + 3/4"],
        ["2 wholes and 3 fourths: we write <strong>2 3/4</strong>. This is a <strong>mixed number</strong>.", null, "11/4 = 2 3/4"],
        ["And back again: 2 wholes are 8 fourths, and 3 more make <strong>11 fourths</strong>.", null, "2 × 4 + 3 = 11"]],
      [q("Which mixed number is 5/3?", tape(3, [5]), ["1 1/3", "1 2/3", "2 2/3"], "1 2/3", "3 thirds fill one bar. What is left?", "3/3 is 1 whole. 2/3 are left: 1 2/3."),
        q("Which mixed number is 13/5?", tape(5, [13]), ["2 3/5", "1 3/5", "3 3/5"], "2 3/5", "How many bars are full?", "10 fifths fill 2 bars. 3 fifths are left: 2 3/5."),
        q("1 3/8 = ?/8", tape(8, [11]), ["4", "11", "13"], "11", "One whole is 8 eighths. Add 3 more.", "8 + 3 = 11, so 1 3/8 = 11/8.")]),
    lesson("add-mixed", "Add Mixed Numbers", "Wholes with wholes. Parts with parts.", "➕",
      ["Add the <strong>wholes</strong>. Add the <strong>parts</strong>. If the parts make a new whole, count it too.", bars(4, "1 1/4", "1 2/4"), "1 1/4 + 1 2/4 = 2 3/4"],
      [["We add <strong>1 3/5 + 1 4/5</strong>. The wholes: 1 + 1 = <strong>2</strong>.", bars(5, "1 3/5", "1 4/5")],
        ["The parts: 3/5 + 4/5 = <strong>7/5</strong>. That is more than one whole.", tape(5, [3, 4]), "3/5 + 4/5 = 7/5"],
        ["7/5 is <strong>1 2/5</strong>. Now put it with the 2 wholes.", null, "2 + 1 2/5 = 3 2/5"],
        ["So 1 3/5 + 1 4/5 = 3 2/5. Three bars are full, and 2 fifths are in the last one.", bars(5, "3 2/5"), "1 3/5 + 1 4/5 = 3 2/5"]],
      [q("What is 1 2/6 + 1 3/6?", bars(6, "1 2/6", "1 3/6"), ["2 5/6", "2 1/6", "3 5/6"], "2 5/6", "First the wholes. Then the parts.", "1 + 1 = 2 and 2/6 + 3/6 = 5/6.", { after: bars(6, "2 5/6") }),
        q("What is 2 3/4 − 1 2/4?", bars(4, "2 3/4"), ["1 1/4", "1 2/4", "2 1/4"], "1 1/4", "First take away the wholes. Then the parts.", "2 − 1 = 1 and 3/4 − 2/4 = 1/4.", { after: bars(4, { n: "2 3/4", gone: [1, 2] }) }),
        q("What is 3/4 + 3/4?", tape(4, [3, 3]), ["6/8", "1 1/4", "1 2/4"], "1 2/4", "4 fourths fill the first bar. What is in the second bar?", "3/4 + 3/4 = 6/4. That is 1 whole and 2/4.")]),
    lesson("cut-a-whole", "Not Enough Pieces?", "Cut one whole.", "🔪",
      ["Sometimes there are <strong>not enough pieces</strong> to take away. Then cut one <strong>whole</strong> into pieces.", bars(4, { n: "3 1/4", cut: 1 }), "3 wholes and 1 fourth are the same as 2 wholes and 5 fourths."],
      [["What is <strong>3 1/4 − 1 3/4</strong>? We need 3 fourths, but there is only 1 fourth.", bars(4, "3 1/4")],
        ["Cut one whole into <strong>4 fourths</strong>. Now there are 2 wholes and <strong>5 fourths</strong>.", bars(4, { n: "3 1/4", cut: 1 }), "3 1/4 = 2 5/4"],
        ["Now take away 1 whole and 3 fourths.", bars(4, { n: "3 1/4", cut: 1, gone: [1, 3] })],
        ["1 whole and 2 fourths stay.", null, "3 1/4 − 1 3/4 = 1 2/4"]],
      [q("Cut one whole into fifths: 2 1/5 = 1 ?/5", bars(5, "2 1/5"), ["1", "5", "6", "11"], "6", "How many fifths are in one whole? There is 1 fifth already.", "One whole is 5 fifths. With the 1 fifth there are 6 fifths.", { after: bars(5, { n: "2 1/5", cut: 1 }) }),
        q("What is 2 1/5 − 1 3/5?", bars(5, "2 1/5"), ["3/5", "4/5", "1 2/5", "1 3/5"], "3/5", "Are there enough fifths? Cut one whole first.", "2 1/5 = 1 6/5. Then 1 − 1 = 0 and 6/5 − 3/5 = 3/5.", { after: bars(5, { n: "2 1/5", cut: 1, gone: [1, 3] }) }),
        q("What is 1 4/6 + 1 3/6?", bars(6, "1 4/6", "1 3/6"), ["2 1/6", "2 5/6", "3 1/6", "3 2/6"], "3 1/6", "Do the parts make a new whole?", "4/6 + 3/6 = 7/6. That is 1 1/6. With the 2 wholes it is 3 1/6.", { after: bars(6, "3 1/6") })]),
  ]);

  // ==== A whole number times a fraction (4.NF.4) ===========================
  op("ca-frac-op-times", "Times a Fraction", "🦦", "Hop the same fraction again.", "#7dd3fc", [
    lesson("unit-pieces", "Count One Piece Again and Again", "4/5 is 4 times 1/5.", "🧱",
      ["Every fraction is built from <strong>one small piece</strong>, again and again.", tape(5, [4], { units: true }), "4/5 = 4 × 1/5"],
      [["Look at <strong>3/8</strong>. One piece is called <strong>1/8</strong>.", tape(8, [1], { units: true })],
        ["Take this piece <strong>3 times</strong>.", tape(8, [3], { units: true }), "1/8 + 1/8 + 1/8 = 3/8"],
        ["Adding the same piece again and again is multiplying.", null, "3 × 1/8 = 3/8"]],
      [q("What is 5 × 1/6?", tape(6, [5], { units: true }), ["5/6", "5/30", "1/30"], "5/6", "Take one sixth 5 times.", "5 pieces of 1/6 are 5/6."),
        q("7/10 = 7 × ?", tape(10, [7], { units: "?" }), ["1/7", "1/10", "7/10"], "1/10", "What is the name of one single piece?", "7/10 is seven pieces of 1/10.",
          { after: tape(10, [7], { units: true }) }),
        q("What is 4 × 1/3?", tape(3, [4], { units: true, wholes: 2 }), ["4/3", "4/12", "3/4"], "4/3", "Take one third 4 times. It can be more than 1.", "4 pieces of 1/3 are 4/3.")]),
    lesson("hop-along", "Hop Along the Line", "3 hops of 2/5.", "🐇",
      ["<strong>3 × 2/5</strong> means: 3 hops, and every hop is <strong>2/5</strong> long.", hops(3, 2, 5, 2), "3 hops of 2 fifths are 6 fifths."],
      [["An otter swims <strong>2/3</strong> of a mile every hour. How far does it swim in <strong>4 hours</strong>?", hops(1, 2, 3, 3)],
        ["That is 4 hops of 2 thirds.", hops(4, 2, 3, 3), "4 × 2/3"],
        ["Count the thirds: 4 × 2 = <strong>8 thirds</strong>. The bottom number stays.", null, "4 × 2/3 = 8/3"],
        ["8/3 is <strong>2 2/3</strong>. The last hop ends between 2 and 3 miles.", null, "8/3 = 2 2/3"]],
      [q("What is 2 × 3/4?", hops(2, 3, 4, 2), ["6/4", "6/8", "5/4"], "6/4", "Count the fourths in both hops.", "2 × 3 = 6, so it is 6 fourths."),
        q("What is 3 × 3/10?", hops(3, 3, 10, 1), ["9/10", "9/30", "6/10"], "9/10", "Count the tenths in all 3 hops.", "3 × 3 = 9, so it is 9 tenths."),
        q("5 people eat 1/2 of a melon each. Between which two whole numbers is the total?", hops(5, 1, 2, 3), ["1 and 2", "2 and 3", "3 and 4"], "2 and 3", "Where does the last hop end?", "5 × 1/2 = 5/2 = 2 1/2. That is between 2 and 3.")]),
  ]);

  // ==== Decimals (4.NF.5, 4.NF.6) ==========================================
  op("ca-frac-op-decimals", "Decimals", "🔟", "Tenths and hundredths, a new way to write them.", "#86efac", [
    lesson("tenths", "Tenths", "One place after the point.", "1️⃣",
      ["Cut a whole into <strong>10</strong> equal parts. Each part is one <strong>tenth</strong>. We can write 3 tenths in two ways: 3/10 or <strong>0.3</strong>.", grid({ tenths: 3, name: "0.3" }), "3/10 = 0.3"],
      [["Look at the number <strong>0.7</strong>. Before the point: 0 wholes. After the point: <strong>7 tenths</strong>.", grid({ tenths: 7, name: "0.7" })],
        ["On the number line, one whole has 10 small steps. 0.7 is at the <strong>7th step</strong>.", line({ min: 0, max: 1, step: .1, scale: { places: 1 }, big: .5, points: [{ at: .7 }], print: [0, .5, 1] }), "7/10 = 0.7"],
        ["And <strong>1.4</strong>? That is 1 whole and 4 tenths.", line({ min: 0, max: 2, step: .1, scale: { places: 1 }, big: 1, points: [{ at: 1.4 }], print: [0, 1, 2] }), "1 4/10 = 1.4"]],
      [q("Which decimal is 6/10?", grid({ tenths: 6 }), ["0.6", "6.0", "0.06"], "0.6", "The first place after the point is for tenths.", "6 tenths is 0.6."),
        q("Which number stands at the <strong>?</strong>", line({ min: 0, max: 1, step: .1, scale: { places: 1 }, big: .5, points: [{ at: .4, text: "?" }], print: [0, .5, 1] }), ["0.3", "0.4", "0.6"], "0.4", "Count the small steps from 0.", "It is the 4th step: 4 tenths is 0.4."),
        q("Which decimal is 2 5/10?", line({ min: 2, max: 3, step: .1, scale: { places: 1 }, big: 1, print: [2, 3] }), ["0.25", "2.5", "25.0"], "2.5", "The wholes stand before the point.", "2 wholes and 5 tenths: 2.5.")]),
    lesson("hundredths", "Hundredths", "Two places after the point.", "💯",
      ["Cut every tenth into 10 again. Now the whole has <strong>100</strong> small squares. Each one is a <strong>hundredth</strong>.", grid({ parts: [30, 4], name: "0.34" }), "3 tenths and 4 hundredths: 34/100 = 0.34"],
      [["Read <strong>0.62</strong>. The 6 stands for <strong>6 tenths</strong>: 6 full columns.", grid({ parts: [60], name: "0.6" })],
        ["The 2 stands for <strong>2 hundredths</strong>: 2 small squares.", grid({ parts: [60, 2], name: "0.62" }), "62/100 = 0.62"],
        ["Careful: 7 hundredths is <strong>0.07</strong>. There are no tenths, so a 0 stands there.", grid({ parts: [7], name: "0.07" }), "7/100 = 0.07"],
        ["You know this from money. 1 dollar is 100 cents. 62 cents is <strong>$0.62</strong>.", grid({ parts: [60, 2], name: "$0.62" }), "62/100 = 0.62"]],
      [q("Which decimal is 45/100?", grid({ parts: [40, 5] }), ["4.5", "0.45", "0.54"], "0.45", "How many full columns are there? How many single squares?", "45 hundredths is 0.45."),
        q("Which decimal is 3/100?", grid({ parts: [3] }), ["0.3", "0.03", "3.0"], "0.03", "Are there any full columns? What stands in the tenths place?", "There are no tenths, so a 0 stands there: 0.03."),
        q("How many hundredths are in 0.8?", grid({ parts: [80] }), ["8", "80", "800"], "80", "One full column has 10 small squares.", "8 columns of 10 squares are 80 squares: 0.8 = 80/100.")]),
    lesson("tenths-plus", "Tenths Plus Hundredths", "Cut the tenths first.", "➕",
      ["Tenths and hundredths are <strong>different pieces</strong>. Cut the tenths into hundredths first. Then add.", grid({ parts: [30, 4] }), "3/10 = 30/100. And 30/100 + 4/100 = 34/100."],
      [["We add <strong>2/10 + 7/100</strong>. 2 tenths are 2 full columns.", grid({ parts: [20] })],
        ["2 columns have <strong>20</strong> small squares.", null, "2/10 = 20/100"],
        ["Now add 7 small squares: 20 + 7 = <strong>27</strong>.", grid({ parts: [20, 7] }), "20/100 + 7/100 = 27/100"]],
      [q("4/10 = ?/100", grid({ parts: [40] }), ["4", "14", "40"], "40", "How many small squares are in 4 columns?", "{4 × 10}/{10 × 10} = 40/100"),
        q("What is 4/10 + 6/100?", grid({ parts: [40, 6] }), ["10/100", "46/100", "10/110"], "46/100", "First write 4/10 as hundredths.", "40/100 + 6/100 = 46/100"),
        q("What is 6/10 + 25/100?", grid({ parts: [60, 25] }), ["31/100", "85/100", "31/110"], "85/100", "6/10 is 60/100.", "60/100 + 25/100 = 85/100")]),
  ]);

  // ==== Compare decimals (4.NF.7) ==========================================
  op("ca-frac-op-compare-decimals", "Compare Decimals", "🎡", "More digits does not mean more.", "#8fd8f0", [
    lesson("tenths-first", "Look at the Tenths First", "0.4 is more than 0.35.", "🥇",
      ["Is 0.35 more than 0.4, because 35 is more than 4? <strong>No!</strong> Look at the tenths first.", grid({ tenths: 4, name: "0.4" }, { parts: [30, 5], name: "0.35" }), "4 tenths are more than 3 tenths."],
      [["Compare <strong>0.6</strong> and <strong>0.58</strong>. The tenths: 6 and 5. 6 is more.", grid({ tenths: 6, name: "0.6" }, { parts: [50, 8], name: "0.58" })],
        ["You can also give both <strong>two places</strong>: 0.6 is the same as 0.60.", grid({ parts: [60], name: "0.60" }, { parts: [50, 8], name: "0.58" }), "0.6 = 0.60"],
        ["60 hundredths are more than 58 hundredths.", null, "0.60 &gt; 0.58"]],
      [q("Which number is <strong>bigger</strong>?", grid({ tenths: 3, name: "0.3" }, { parts: [20, 9], name: "0.29" }), ["0.3", "0.29"], "0.3", "Look at the first place after the point.", "3 tenths are more than 2 tenths."),
        q("Which number is the <strong>same</strong> as 0.5?", grid({ tenths: 5, name: "0.5" }), ["0.05", "0.50", "5.0"], "0.50", "Cut the tenths into hundredths. How many are there?", "5 tenths are 50 hundredths: 0.5 = 0.50."),
        q("Which sign is right? 0.08 ___ 0.1", grid({ parts: [8], name: "0.08" }, { tenths: 1, name: "0.1" }), ["&lt;", "&gt;", "="], "&lt;", "How many tenths does 0.08 have?", "0.08 has no tenths. 0.1 has one tenth. So 0.08 is less.")]),
    lesson("on-the-line", "On the Number Line", "Farther right is more.", "📏",
      ["Put both numbers on a number line. The one that is <strong>farther right</strong> is bigger.", line({ min: 0, max: 1, step: .1, scale: { places: 2 }, big: .5, points: [{ at: .35 }, { at: .8, text: "0.8" }], print: [0, .5, 1] }), "0.8 is farther right than 0.35."],
      [["Where is <strong>0.42</strong>? It lies between 0.4 and 0.5, close to 0.4.", line({ min: 0, max: 1, step: .1, scale: { places: 1 }, points: [{ at: .42, text: "0.42" }] })],
        ["Where is <strong>0.7</strong>? It is the 7th step.", line({ min: 0, max: 1, step: .1, scale: { places: 1 }, points: [{ at: .42, text: "0.42" }, { at: .7 }] })],
        ["0.7 is farther right. So 0.7 is bigger.", null, "0.42 &lt; 0.7"]],
      [q("Which number is <strong>bigger</strong>?", line({ min: 0, max: 1, step: .1, scale: { places: 1 } }), ["0.6", "0.52"], "0.6", "Find both numbers on the line.", "0.6 is farther right. 0.52 is only a little more than 0.5.",
        { after: line({ min: 0, max: 1, step: .1, scale: { places: 1 }, points: [{ at: .52, text: "0.52" }, { at: .6 }] }) }),
        q("Between which numbers is <strong>0.27</strong>?", line({ min: 0, max: 1, step: .1, scale: { places: 1 } }), ["0.2 and 0.3", "0.7 and 0.8", "0.1 and 0.2"], "0.2 and 0.3", "How many tenths does 0.27 have?", "0.27 has 2 tenths and 7 hundredths more. So it lies between 0.2 and 0.3.",
        { after: line({ min: 0, max: 1, step: .1, scale: { places: 1 }, points: [{ at: .27, text: "0.27" }] }) }),
        q("Is 0.5 of a cookie <strong>as much as</strong> 0.5 of a cake?", pair(["5/10", "5/10"], { names: ["cookie", "cake"], sizes: [.35, 1], guide: false }), ["Yes. Both are 0.5.", "No. The cake is bigger."], "No. The cake is bigger.", "Look at the two bars. How long is each half?", "Half of a cake is much more than half of a cookie. You can only compare decimals when the wholes are the same size.")]),
  ]);

  // ==== Line plots with fractions (4.MD.4) =================================
  op("ca-frac-op-plots", "Shell Plots", "🐚", "Line plots with parts of an inch.", "#ffb077", [
    lesson("read-the-plot", "Read the Marks", "Every X is one shell.", "✕",
      ["Every <strong>X</strong> is one shell. The number under it says how long the shell is.", plot([1.25, 1.25, 1.5, 1.75, 1.75, 1.75]), "3 shells are 1 3/4 inches long."],
      [["How long is the <strong>longest</strong> shell? Look at the last X.", plot([1.25, 1.25, 1.5, 1.75, 1.75, 1.75], { highlight: 1.75 })],
        ["How long is the <strong>shortest</strong> shell? Look at the first X.", plot([1.25, 1.25, 1.5, 1.75, 1.75, 1.75], { highlight: 1.25 })],
        ["How much longer is the longest one? Take the short one away from the long one: <strong>2/4 of an inch</strong>.", null, "1 3/4 − 1 1/4 = 2/4"]],
      [q("How many shells are 1 1/2 inches long?", plot([1.25, 1.5, 1.5, 1.5, 1.5, 2]), ["1", "2", "4"], "4", "Count the X's above 1 1/2.", "There are 4 X's above 1 1/2."),
        q("How long is the <strong>shortest</strong> shell?", plot([1.25, 1.5, 1.5, 1.75, 2]), ["1 inch", "1 1/4 inches", "2 inches"], "1 1/4 inches", "Find the first X from the left.", "There is no X above 1. The first X stands above 1 1/4."),
        q("How much <strong>longer</strong> is the longest shell than the shortest one?", plot([1.25, 1.25, 1.5, 1.75, 2]), ["1/4 inch", "3/4 inch", "2 inches"], "3/4 inch", "Count the steps from the first X to the last X. Each step is 1/4.", "2 − 1 1/4 = 3/4.")]),
    lesson("make-a-plot", "Make a Line Plot", "One X for every number.", "✏️",
      ["You measured some shells. Now show them on a line: <strong>one X</strong> for <strong>every number</strong> in the list.", plot([1.25, 1.5, 1.25, 2], { list: LIST, used: 4 }), "4 numbers in the list. 4 X's on the line."],
      [["The line starts at a small number. All steps have the <strong>same size</strong>. Here each step is 1/4 inch.", plot([], { list: LIST, used: 0 })],
        ["The first number is <strong>1 1/4</strong>. Put an X above 1 1/4.", plot([1.25], { list: LIST, used: 1, highlight: 1.25 })],
        ["Next is <strong>1 1/2</strong>. Then <strong>1 1/4</strong> again. Its X goes <strong>on top</strong> of the first one.", plot([1.25, 1.5, 1.25], { list: LIST, used: 3, highlight: 1.25 })],
        ["The last number is <strong>2</strong>. Count to check: 4 numbers, 4 X's.", plot([1.25, 1.5, 1.25, 2], { list: LIST, used: 4, highlight: 2 })]],
      [q("How many X's go above <strong>1 1/2</strong>?", plot([], { list: ["1 1/2", "1 3/4", "1 1/2", "1 1/4"], used: 0 }), ["1", "2", "4"], "2", "How many times is 1 1/2 in the list?", "1 1/2 is in the list 2 times. So 2 X's go above it.", { after: plot([1.5, 1.75, 1.5, 1.25], { list: ["1 1/2", "1 3/4", "1 1/2", "1 1/4"], used: 4, highlight: 1.5 }) }),
        q("One X is <strong>missing</strong>. Where does it go?", plot([1.25, 1.75, 2], { list: ["1 1/4", "1 3/4", "1 3/4", "2"], used: 0 }), ["above 1 1/4", "above 1 3/4", "above 2"], "above 1 3/4", "Go through the list. Is there an X for every number?", "1 3/4 is in the list 2 times, but there is only 1 X.", { after: plot([1.25, 1.75, 1.75, 2], { list: ["1 1/4", "1 3/4", "1 3/4", "2"], used: 4, highlight: 1.75 }) }),
        q("A shell is <strong>1 2/4</strong> inches long. Where does its X go?", plot([]), ["above 1 1/4", "above 1 1/2", "above 1 3/4"], "above 1 1/2", "2 fourths have another name. Which one?", "2/4 is the same as 1/2. So 1 2/4 and 1 1/2 are the same spot.", { after: plot([1.5], { highlight: 1.5 }) })]),
  ]);
})();
