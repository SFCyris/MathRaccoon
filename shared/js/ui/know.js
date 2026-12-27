/*!
 * ui/know.js — the "good to know" line under a question.
 *
 * It says what a word in the question means (perimeter, noun, right angle), or
 * gives a fact that nobody can work out (1 kg = 1000 g). The hint stays closed
 * until the child asks for it. This line is always there: without it the
 * question can not be read.
 *
 *   MR.Know.line(problem, promptHtml) → HTML, "" when there is nothing to say
 *
 * A fact belongs to one question: "fact" in the question pool. A question that asks
 * for the meaning of a word itself has "know: false", or the line would answer it.
 */
(function () {
  const WORDS = [
    [/\bperimeter\b/i,       "Perimeter", "all the way around a shape"],
    [/\bright angles?\b/i,   "Right angle", "a corner like the corner of a page"],
    [/\bquadrilateral\b/i,   "Quadrilateral", "a shape with 4 straight sides"],
    [/\bsynonyms?\b/i,       "Synonyms", "words that mean the same"],
    [/\bantonyms?\b/i,       "Antonyms", "words that mean the opposite"],
    [/\bsyllables?\b/i,      "Syllable", "one beat in a word"],
    [/\bprefix\b/i,          "Prefix", "a part in front of a word"],
    [/\bsuffix\b/i,          "Suffix", "a part at the end of a word"],
    [/\bsimile\b/i,          "Simile", "it says that one thing is like another"],
    [/\bmetaphor\b/i,        "Metaphor", "it calls one thing another thing, to show how they are alike"],
    [/\bidiom\b/i,           "Idiom", "a saying that means something different from what its words say"],
    [/\bequation\b/i,        "Equation", "a number sentence with an equals sign"],
    [/\bexpanded form\b/i,   "Expanded form", "what each digit is worth, added up"],
    // grade 4
    [/\bfactors?\b/i,        "Factor", "it goes into the number, and nothing is left over"],
    [/\bmultiples?\b/i,      "Multiple", "a number you land on when you skip count"],
    [/\bprime\b/i,           "Prime", "it has only 2 factors: 1 and itself"],
    [/\bmixed numbers?\b/i,  "Mixed number", "a whole number and a fraction together"],
    [/\bparallel\b/i,        "Parallel", "side by side, they never meet"],
    [/\bperpendicular\b/i,   "Perpendicular", "they make a square corner"],
    [/\bacute angles?\b/i,   "Acute angle", "smaller than a square corner"],
    [/\bobtuse angles?\b/i,  "Obtuse angle", "bigger than a square corner, but not a straight line"],
    [/\blines? of symmetry\b/i, "Line of symmetry", "fold there, and both halves match"],
    [/\bmain idea\b/i,       "Main idea", "the most important thing the text says"],
    [/\bsummary\b/i,         "Summary", "the most important parts, told in a few words"],
    [/\beffect\b/i,          "Cause and effect", "why something happens, and what happens then"],
  ];
  const SPEECH = [["Noun", "names something"], ["Verb", "an action"], ["Adjective", "what something is like"], ["Adverb", "how something is done"]];

  const item = ([word, meaning]) => `<span><b>${word}:</b> ${meaning}.</span>`;

  function line(p, prompt) {
    if (p && p.know === false) return "";
    const text = String(prompt || "");
    const items = p && p.fact ? p.fact.match(/[^.]+\./g).map((s) => `<span>${s.trim()}</span>`)
      : /\bpart of speech\b/i.test(text) ? SPEECH.map(item)
      : WORDS.filter(([re]) => re.test(text)).slice(0, 2).map(([, word, meaning]) => item([word, meaning]));
    return items.length ? `<div class="know-line" data-read>${items.join(" ")}</div>` : "";
  }

  window.MR = window.MR || {};
  window.MR.Know = { line };
})();
