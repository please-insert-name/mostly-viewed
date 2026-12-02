# English edition: second read against the German (en-gegenlesen)

Scope: all 19 English files (9 articles incl. boxes, 10 pages incl. quellen) plus ausgabe-zero-en.tex, read sentence by sentence against the German. Calendar checked by script: 41 \termin, 6 \pflicht, 8 \laeuft; every converted date, flag (b/o), city, type and the digits inside descriptions match the German exactly. Result: the translation was already very close; 21 small corrections, no number, name, date or legal status was wrong.

Corrections per category: 1 meaning/hedges 7 · 2 quotations 0 · 3 number formatting 0 · 4 English quality 14 · 5 LaTeX 0.

## 1. Meaning drift, hedges, attribution (7)
1. en/artikel/bewusstsein-kasten.tex: "In Nature: today's AI is not conscious and ... probably will not become so" -> "In Nature, they say: ..." (German Konjunktiv "sei/werde"; read as fact in English).
2. en/artikel/kulturbetrieb.tex: "there, training data did not show up ..." -> "there, it says, training data did not show up ..." (Konjunktiv "seien ... aufgetaucht", the court's description of the US cases).
3. en/artikel/kunst.tex (case 03): "only what a human has created can be protected. Prompts are ideas, not creative control." -> "... can be protected, and prompts, it argued, are ideas, not creative control." (Konjunktiv "Schützbar sei ... Eingaben seien"; the Copyright Office's position, not a fact).
4. en/artikel/preprint.tex (last paper): "The location information can be read out ..." -> "According to the paper, the location information can be read out ..." (Konjunktiv "sei ... auslesbar").
5. en/artikel/bewusstsein.tex: "unlikely to impossible" -> "unlikely, even ruled out" (German "unwahrscheinlich bis ausgeschlossen"; "impossible" is stronger).
6. en/artikel/bewusstsein.tex: "the industry newsletter AI Weekly" -> "the trade outlet AI Weekly" ("Branchendienst"; "newsletter" was an addition).
7. en/seiten/eigenesache.tex: "positions of a party to the dispute" -> "positions of an interested party" ("Positionen eines Beteiligten"; "dispute" was added).

Checked and found correct: Munich rulings (Nov 11, 2025 OpenAI, nine lyrics, "not yet final", appeal per ZDFheute; Jul 31, 2026 Suno, six songs, v3.5/v4, press release only, damages open), Anthropic settlement ($3,000/work, ~500,000 titles, $1.5 billion, Jul 20, 2026, Martinez-Olguin, Alsup), Getty, Midjourney filing of Jun 29, VDS/BFFS, Sora/Disney/Reuters/TNW hedges, Shy Girl (denied, unproven, NYT, TechCrunch), Art. 50 dates and fine, Nature commentary ("reportedly", "according to the reports", paywall, AI Weekly), OLMo 98.3/11.1/89.6/99.1 percent with "early stage", Carneades caveats, all ten verdicts (Undecided, Art, Trash, Art, Trash, Trash, Art, Trash, Undecided, Undecided), all arXiv dates/ids/figures, all repo star counts and push dates, Zahlen page, Werkstatt numbers (13,000 words, 700, 180+, 18, 80, 15), imprint dates.

## 2. Quotation handling (0)
- All English-original quotes are verbatim and match the German files (Anthropic, Suleyman, Lindsey, Eldagsen, SAG-AFTRA, Ben Davis, Midjourney filing, Bandcamp, WPR, "MOVED TO CODEBERG", "groundstates", "Sensitive Waves").
- Suleyman's "AI agents are not conscious. They do not feel, experience, or suffer." is in quotation marks in English although the German only paraphrases it ("übersetzt"); allowed under the brief because the exact original is in recherche/02-bewusstsein.md.
- Munich judge quote is marked "(translated)"; interview answers are translated and the intro line says so. No quotation marks around back-translated paraphrases found (Lossin, Kafka, Batson, Anthropic's "unclear" remark are all unquoted).

## 3. Number formatting (0)
All decimals, thousands commas (28,193; 2,705,350; 138,151; 95,456; 11,123), "$1.5 billion", "percent" in running text and American dates were correct.

## 4. English quality (14)
1. editorial: "We find it above all obligating." -> "We see it, above all, as an obligation." (false friend/calque of "verpflichtend").
2. editorial: "Almost none of the stories we tell is over." -> "... are over."
3. werkstatt: "made by AI systems and answered for by one human" -> "made by AI systems, with one human accountable for it" (calque of "verantwortet").
4. bewusstsein: "Whether Claude is conscious, it adds, this does not show." -> "It adds that this does not show whether Claude is conscious." (German word order).
5. kalender: "usually: deadline early March" -> "deadline usually early March".
6. ausgabe-zero-en.tex caption: "from the Sixties" -> "from the 1960s" (matches the article).
7-14. Closing-quote punctuation to American style (period/comma inside), as in bewusstsein/kulturbetrieb: kunst.tex (5: "Art," "Trash," "Undecided."; "synthetic music project."; "without permission or compensation."; "An Extremely Intelligent Lava Lamp."; "disappointing," ... "poor taste."), preprint.tex ("AI duidu."), repos.tex (2: "standalone," and "MOVED TO CODEBERG.").
No straight quotes, no leftover German words (only proper names such as Münster, Festival der Zukunft, Futurium: On/Off-Beziehung).

## 5. LaTeX integrity (0 edits)
Script check after all edits: braces balanced in all 19 files plus ausgabe-zero-en.tex; per-file macro counts identical to the German counterpart (only differences: the intended `\def\mvenglish{1}` in ausgabe-zero-en.tex). Fifth \werk argument is one of Art/Trash/Undecided in all ten cases.

## Open questions (not changed)
1. cover.tex: the English cover title is set at 70pt/66pt instead of the German 88pt/80pt. That is a command change by the translator (needed so "Does It Dream?" fits); please confirm in the PDF that it still looks right.
2. gespraech.tex: the English intro adds "conducted in writing in German and has been translated". Not in the German, but needed so the answers are not read as original English; keep or drop at your discretion.
3. kulturbetrieb.tex: "for the most part" in quotation marks translates the German „überwiegend“ from the court press release; it is a translated quote without a "(translated)" tag. Left as is.
4. Cover/section label "three labels" (ausgabe-zero-en, kunst intro) vs "three boxes" elsewhere: German also mixes "Schilder" and "Kästchen"; left.
5. zahlen.tex uses "\$1 m" and "\$1.5 bn" in the number tiles (space-saving); fine unless you want "$1M" style.
6. kunst.tex case 02 "A man wins ... says: no, thanks." and several other punchlines are free but faithful rebuilds; not touched.
