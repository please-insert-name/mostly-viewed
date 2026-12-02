# Translation brief: Mostly Viewed, Issue Zero (English edition)

You are translating a German magazine into English. The German texts are fact-checked and final. The English edition must say exactly the same things, in English that reads as if it had been written in English: a sharp, warm, curious magazine voice (think The Atlantic, Wired features, The Economist's 1843), not translated German.

## Non-negotiable
- Every fact, number, name, date, attribution and hedge stays exactly as in the German ("laut", "Berichten zufolge", "nicht rechtskräftig", "Preprint, nicht begutachtet", "nach eigenen Angaben" must survive as "according to", "reportedly", "not yet final / under appeal", "a preprint, not peer-reviewed", "by its own account"). Add nothing, drop nothing of substance, sharpen nothing.
- Keep the structure: same paragraphs, same order, same macros with the same number of arguments. Do not touch LaTeX commands, file names, labels, colours or measurements. Translate only human-readable text (including text inside macro arguments such as headings, captions, kickers and box titles).
- English-language quotations that appear in the German text in the original English stay verbatim, character for character. Where the German follows such a quote with a German paraphrase or gloss ("also …", "sinngemäß …"), drop the gloss or fold it into the sentence, since the English reader does not need it.
- Where the German paraphrases an English-language source in German without quotation marks, translate as paraphrase. Do NOT put quotation marks around your back-translation. Exception: if the exact English original stands in the research dossiers under /home/user/mostly-viewed/magazin/redaktion/recherche/ you may use that original wording in quotation marks.
- Quotes that were originally German (e.g. the Munich judge, the interview answers) are translated; do not present them as original English wording.

## Style
- American English spelling. Address the reader as "you". Contractions are fine where natural.
- Short, active sentences. No filler, no "in a world where", no stacked em dashes. Keep the wit and the punchlines; rebuild a pun rather than translating it literally.
- Explain German-specific institutions in a few words on first mention (GEMA = Germany's music collecting society; Landgericht München I = Munich Regional Court I; Oberlandesgericht = Higher Regional Court; Bundeskartellamt = Federal Cartel Office; VDS, BFFS as German voice-actor / actors' associations; Bitkom = German digital industry association).
- Inclusive forms like "Künstler:innen" become plain plurals ("artists").

## Typography and numbers
- Quotation marks: “double” and ‘single’ curly quotes, apostrophe ’. Never straight " or '.
- En dash with spaces for parenthetical dashes ( – ), en dash without spaces for ranges (22–31).
- Decimal point and thousands comma: 0,47 → 0.47; 28.193 → 28,193; 1,5 Milliarden → 1.5 billion; 432.500 → 432,500.
- "Prozent" → "percent" in running text; keep \% where the German has \%.
- Dates: "6. Juli 2026" → "July 6, 2026"; "im Juli 2026" → "in July 2026". Calendar short dates: "22.–31.1." → "Jan 22–31"; "12.6.–19.9." → "Jun 12–Sep 19"; "ab 6.2." → "from Feb 6"; "bis 7.2.2027" → "until Feb 7, 2027"; "üblich: Januar" → "usually January"; "Termin offen" → "date open".
- Escape LaTeX specials (\%, \&, \$, \_). Keep \emph for titles of works.

## Fixed terms (use exactly these)
- Mostly Viewed (unchanged) · Ausgabe Zero → Issue Zero · Dezember 2026 → December 2026
- KI → AI · Sprachmodell → language model · Chefredaktion → editor-in-chief / the editors · Herausgeber → publisher · Auftraggeber → the man who commissioned this issue / client
- Titel (rubric) → Cover Story · "Träumt sie?" → "Does It Dream?"
- "Die große Rückverhandlung" → "The Great Renegotiation" · Report → Report
- "Ist das Kunst?" → "Is This Art?" · verdicts: Kunst → Art, Kann weg → Trash, Unentschieden → Undecided (the fifth argument of \werk must be exactly one of: Art, Trash, Undecided)
- Preprint: "Frisch vom Server" → "Fresh off the Server" · Repo-Schau → Repo Watch, "Offene Werkstatt" → "Open Workshop"
- Kalender → Calendar, "2027 im Blick" → "2027 at a Glance" · Pflichttermine → must-attend dates · event types: Festival, Messe → Fair, Ausstellung → Exhibition, Konferenz → Conference, Frist → Deadline, Online
- Gespräch → Conversation · Werkstatt → Workshop, "So entstand dieses Heft" → "How This Issue Was Made", "Was die Prüfung fand" → "What the Checks Found"
- Zahlen des Monats → Numbers of the Month · Quellen → Sources · Impressum → Imprint · Bildunterschrift/Legende texts translate normally
- Dokumentation (the fact-checking desk) → fact-checking / the fact-checkers · Leserpanel → reader panel
- "Unsere Lesart:" → "Our reading:" · "Für die Praxis heißt das:" → "In practice:" · "Was wir daraus mitnehmen:" → "Our takeaway:"

## Output
- Write each translated file to /home/user/mostly-viewed/magazin/tex/en/<same relative path>, e.g. tex/artikel/kunst.tex → tex/en/artikel/kunst.tex. Do not modify the German files or anything else. Do not commit.
- After writing, check with a script: braces balanced; the same count of each macro (\werk, \paper, \termin, \zwischen, \zitat, \marker, \schluss, \kspalte, \begin{...}/\end{...}) as in the German file; no straight quotes; no leftover German words (search for ä, ö, ü, ß outside proper names, and for words like "und", "der", "die", "das", "nicht", "laut").
