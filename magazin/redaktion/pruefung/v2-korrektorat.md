# Schlusskorrektur v2 (Korrektorat), Mostly Viewed, Ausgabe Zero

Stand: 1. Dezember 2026. Geprüft: alle 17 Dateien plus Vorspänne und Bildunterschriften in ausgabe-zero.tex. Nichts committen. Kontrollbau mit LuaLaTeX fehlerfrei (34 Seiten, Ausgabe nur im Scratchpad).

## Mechanische Prüfungen (ohne Befund)
- Gerade Anführungszeichen und gerade Apostrophe im Text: keine. „ und “ in allen Dateien paarweise ausgeglichen (58/58). Apostrophe durchgehend typografisch (’).
- Klammern per Skript gezählt: in allen Dateien ausgeglichen (Tiefe 0).
- Sonderzeichen: kein unmaskiertes %, &, $, #, _ im Text.
- Makro-Argumentzahlen per Skript geprüft: werk 6 (10x), paper 5 (7x), paperpick 5 (1x), repo 4 (8x), repopick 4 (1x), termin 6 (41x), pflicht 4 (6x), laeuft 5 (8x), zahl 3: alle korrekt. \schluss je einmal in bewusstsein, kulturbetrieb, preprint, repos; kein Duplikat.
- Doppelte Wörter, verwaiste Satzzeichen, Leerzeichen vor Satzzeichen, doppelte Sätze: keine (bis auf Korrektur 2).
- Namen einheitlich: Christie’s, Théâtre D’opéra Spatial, fx(hash), OLMo 3 32B, Martínez-Olguín, Particle6, Sónar+D. „KI-“-Zusammensetzungen durchgehend mit Bindestrich. Gendern: durchgehend Doppelpunkt (daneben drei Paarformen, siehe Hinweis).
- „Prozent“ im Fließtext ausgeschrieben; „\%“ nur in Zahlenkästen und im Kasten „Nicht im Rennen“ (laut Stilbuch zulässig). Tausenderpunkt und Dezimalkomma einheitlich.

## Korrekturen (Datei, alt → neu)
1. seiten/inhalt.tex: „offen gelegt“ → „offengelegt“ (Rechtschreibung: „offenlegen“ im Sinn von „bekannt machen“ wird zusammengeschrieben; im Kasten „In eigener Sache“ steht es schon so).
2. artikel/repos.tex (InvokeAI): „Enthusiasten.  Unsere“ → „Enthusiasten. Unsere“ (doppeltes Leerzeichen).
3. artikel/kulturbetrieb.tex: „Fünf Schauplätze, ein Jahr, und am Ende eine Rechnung“ → „Fünf Schauplätze, ein Jahr und am Ende eine Rechnung“ (kein Komma vor „und“ in der Aufzählung).
4. artikel/kalender.tex: „DATALAND (Refik Anadol)“ → „Dataland (Refik Anadol)“ (Konsistenz mit kunst.tex und rueckseite.tex).
5. artikel/kalender.tex, Abschnitt „Läuft schon, läuft noch“: Datumsformat angeglichen, keine führenden Nullen wie im Rest des Hefts: „bis 07.02.2027“ → „bis 7.2.2027“; „bis 21.02.2027“ → „bis 21.2.2027“; „bis 07.03.2027“ → „bis 7.3.2027“; „bis 30.05.2027“ → „bis 30.5.2027“; „bis 21.05.2028“ → „bis 21.5.2028“ (fünf Stellen).
6. artikel/kunst.tex: „\initial{Z}{ehn Fälle,} drei“ → „\initial{Z}{ehn Fälle}, drei“ (Satzzeichen aus der Versalien-Initialzeile genommen, wie bei allen anderen Artikeln).
7. Werktitel einheitlich kursiv (\emph, Stilbuch), statt in Anführungszeichen:
   - artikel/bewusstsein.tex: „Für „Unsupervised“ verarbeitete“ → „Für \emph{Unsupervised} verarbeitete“ (in kunst.tex bereits kursiv).
   - seiten/zahlen.tex: „von „Atemlos“ bis „Daddy Cool““ → „von \emph{Atemlos} bis \emph{Daddy Cool}“ (in kulturbetrieb.tex kursiv).
   - artikel/kalender.tex: „Fragile Currents“ → \emph{Fragile Currents} (2 Stellen: Termin transmediale, Pflichttermin 1); „Machine Dreams: Rainforest“ → \emph{Machine Dreams: Rainforest} (in kunst.tex kursiv).

Zahl der Korrekturen: 15 Einzelstellen in 7 Dateien (bzw. 7 Korrekturgruppen).

## Inhaltliche Auffälligkeiten für die Chefredaktion (nicht geändert)
1. Widerspruch bei Breaking Rust: kunst.tex (Werk 05) nennt für Platz eins der Country-Downloadliste „rund 3.000 verkaufte Einheiten“, kulturbetrieb.tex nennt „rund 2.000 verkaufte Downloads“ (jeweils Billboard). Eine der beiden Zahlen stimmt nicht, oder es sind zwei verschiedene Wochen/Listen und das müsste dastehen.
2. Editorial überzieht: „Mehr als die Hälfte der täglich neu hochgeladenen Songs bei einem Streamingdienst stammt von Maschinen“. Im Report und in den Zahlen steht „an Spitzentagen“ bzw. „zeitweise“ (Juni 2026).
3. Kunst, Kasten „Nicht im Rennen“: „Die vier Golden Nicas … gingen an Andrew Herzog, Forensic Architecture, SummitShare und das Shared Histories Team sowie den 18-jährigen Jannis Berner“. Das sind fünf Namen für vier Preise; unklar, ob SummitShare und Shared Histories Team gemeinsam einen Preis erhielten.
4. Preprint-Kennungen und Daten passen nicht zusammen: arXiv:2611.33192 ist auf 15.11.2026 datiert, die niedrigeren Nummern 2611.25226 (18.11.) und 2611.29604/29684 (22.11.) sind später datiert. Bei fortlaufender Vergabe müsste 33192 nach 29684 liegen. Datum oder ID prüfen.
5. kulturbetrieb.tex, „Wie schwer sie zu ziehen ist, hat die Spielebranche vorgeführt“: Bezugswort „sie“ (die Grenze zwischen Werkzeug und Urheber) steht zwei Absätze davor, dazwischen steht der AI-Act-Absatz. Beim Lesen unklar.
6. bewusstsein.tex, Abschnitt „Juli“: Die Wiedergabe beginnt im Konjunktiv („gebe es“), geht dann in den Indikativ über („Niemand hat sie eingebaut … Das Modell kann sie beschreiben“). Die Zuschreibung zu Anthropic wird dadurch unscharf, zumal der Kasten „In eigener Sache“ Zuschreibung verspricht.
7. repos.tex, p5.js: „ca. 24.500 Sterne“ in der Kopfzeile, im Text „knapp 24.500 Sternen“. „Knapp“ und „ca.“ passen nicht ganz zusammen.
8. Impressum: Name und Anschrift des Herausgebers fehlen (Platzhalter „werden vor einer Veröffentlichung ergänzt“). Für die Nullnummer („nicht im Handel“) vertretbar, vor jeder Verbreitung aber nötig.
9. Stilbuch: Mehrere Zwischentitel überschreiten fünf Wörter („San Francisco: Die Milliarde, die nie floss“, 7 Wörter).
10. Gendern: Neben dem Doppelpunkt stehen Paarformen („Autorinnen und Autoren“, „Sprecherinnen und Sprecher“, „jede und jeder Zweite“) und sehr viele generische Maskulina (Forscher, Autoren, Künstler, Kritiker, Leser, Besucher, Unterzeichner). Beispiel: Preprint-Vorspann „Es geht um Künstler, die live zeichnen sollen“ gegenüber „Künstler:innen“ im selben Artikel. Nicht angefasst, weil Stilfrage.
11. Hervorhebung von Publikationsnamen uneinheitlich: Nature kursiv, Scientific American, Variety, e-flux, New York Times usw. recte.
12. Kunst-Aufmacher spricht von „drei Schildern“, Cover, Inhalt und Editorial von „drei Kästchen“. Gemeint ist dasselbe; nur zur Kenntnis.
