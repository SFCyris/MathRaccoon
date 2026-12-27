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
 * A fact belongs to one question: "fact" in the question pool.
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
    [/\bidiom\b/i,           "Idiom", "a saying that means something else than its words"],
    [/\bequation\b/i,        "Equation", "a number sentence with an equals sign"],
    [/\bexpanded form\b/i,   "Expanded form", "what each digit is worth, added up"],
  ];
  const SPEECH = [["Noun", "names something"], ["Verb", "an action"], ["Adjective", "what something is like"], ["Adverb", "how something is done"]];

  const item = ([word, meaning]) => `<span><b>${word}:</b> ${meaning}.</span>`;

  function line(p, prompt) {
    const text = String(prompt || "");
    const items = p && p.fact ? p.fact.match(/[^.]+\./g).map((s) => `<span>${s.trim()}</span>`)
      : /\bpart of speech\b/i.test(text) ? SPEECH.map(item)
      : WORDS.filter(([re]) => re.test(text)).slice(0, 2).map(([, word, meaning]) => item([word, meaning]));
    return items.length ? `<div class="know-line" data-read>${items.join(" ")}</div>` : "";
  }

  window.MR = window.MR || {};
  window.MR.Know = { line };
})();
