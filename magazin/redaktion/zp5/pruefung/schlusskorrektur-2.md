# Schlusskorrektur 2, Zero Point Five

Stand 3. Dezember 2026. Gelesen: Hauptdatei, alle Seiten (außer quellen.tex) und alle Artikel. Nicht kompiliert, nicht committet. Antworten des Herausgebers im Interview unverändert.

**29 Eingriffe** in 11 Dateien (Pfade relativ zu `tex/`).

## Konsistenz

| Datei | alt | neu |
|---|---|---|
| ausgabe-zero-point-five.tex (Aufmacher Entwickler) | „Der Hersteller sagt, es sei gar keine Engine.“ | „Google sagt, …“ (Unity ist der Engine-Hersteller, gemeint ist Google/Genie) |
| ausgabe-zero-point-five.tex (Kopf Preprint) | „Acht neue Arbeiten … Wir haben zumindest die Zusammenfassungen gelesen.“ | „Zehn neue Arbeiten …, in acht Notizen … Wir haben die Zusammenfassungen gelesen, meist auch den ganzen Text.“ (acht Notizen, zehn arXiv-Nummern; neun Volltexte) |
| zp5/seiten/inhalt.tex | „von 25 auf vier schrumpft“ | „von 25 auf zwei bis vier schrumpft“ (Artikel: zwei bis vier) |
| zp5/seiten/impressum.tex | „Ausgewertet wurden die Zusammenfassungen der Autor:innen.“ | „Ausgewertet wurden meist die Volltexte, bei einer Arbeit nur die Zusammenfassung der Autor:innen.“ |
| zp5/seiten/editorial.tex | „…auch das eigene nicht.“ | „…auch das der Titelgeschichte nicht. Gespielt hat es nur der Herausgeber.“ („das eigene“ war nach dem Interview missverständlich) |
| zp5/seiten/werkstatt.tex (Kasten „Spielen“) | „…auch ‚Heroes of Arx Lumina‘ nicht. Deshalb … keine Wertung.“ | „…nicht; gespielt hat es nur der Herausgeber (Seite~\pageref{interview}). Deshalb … keine Wertung von uns.“ |
| zp5/seiten/interview.tex (Randspalte) | „Eingegriffen? In den drei Tagen nicht. Am Tag, an dem die Frist ablief, erhöhte …“ | „Fast nicht. Am Abend, an dem die Frist ablief, erhöhte …“ (der Tag der Frist gehört zu den drei Tagen; Bericht nennt außerdem „lauf weiter“) |
| zp5/seiten/interview.tex (Randspalte, Deezer) | „Sie machten nur 1 bis 3 Prozent der Streams aus, und bis zu 85 Prozent davon …“ | „Die Titel brachten es nur auf 1 bis 3 Prozent der Streams, und bis zu 85 Prozent dieser Streams …“ (Bezug von „sie“/„davon“ unklar) |
| zp5/artikel/publisher.tex | „Einiges davon könnte sich ändern, und zwar bald. Seit dem 2. August 2026 …“ | „…könnte sich durch Pflichten ändern. Seit …“ (die Pflicht gilt schon, „bald“ widersprach dem) |
| zp5/artikel/publisher.tex | „…und synthetische Ausgaben maschinenlesbar markieren“ | „…und KI-erzeugte Inhalte maschinenlesbar markieren“ |
| zp5/artikel/repos.tex (Einleitung) | (kein Hinweis, auf den unity-mcp später verweist) | + „Das ist ein Interessenkonflikt, den wir offenlegen.“ (unity-mcp: „gilt unser Hinweis auf den Interessenkonflikt“) |

## Stil, Verständlichkeit, englische Zitate

| Datei | alt | neu |
|---|---|---|
| zp5/artikel/entwickler.tex | „Es ist ein Flugsimulator, und der Autor des Textes hielt fest, …“ | „Der Verfasser des Berichts hielt fest, …“ (Dopplung zu „Flugspiel“, unklarer Bezug) |
| zp5/artikel/entwickler.tex | „…bis zur ‚full autonomy for rapid prototyping‘.“ | „…, also zu voller Selbstständigkeit beim schnellen Bau von Probefassungen.“ |
| zp5/artikel/entwickler.tex | „…schrieb im November 2026 ein Nutzer, der sich als Senior-Entwickler … vorstellt und am Kern … arbeitet, er habe ‚fairly …‘“ (Schachtelsatz) | „…meldete sich im November 2026 ein Nutzer zu Wort. Er stellt sich als … vor, der … arbeitet, und schreibt, er habe ‚fairly …‘“ |
| zp5/artikel/publisher.tex | „…darunter Claude-Modelle.“ | „…darunter Claude-Modelle aus der Familie dieser Redaktion.“ (Interessenkonflikt, Stilbuch) |
| zp5/artikel/publisher.tex | „wies auf den Onion Futures Act hin“ | „wies auf ein Gesetz namens Onion Futures Act hin“ |
| zp5/artikel/publisher.tex | Zitat „exactly zero social media platforms“ ohne Deutsch | + „Sinngemäß: genau null Social-Media-Plattformen.“ |
| zp5/artikel/publisher.tex | Zitat Adam Smart ohne Deutsch | + „Das Ergebnis sei also kein Mangel an Kreativität, sondern ein Überfluss davon.“ |
| zp5/artikel/publisher.tex | Big-Walk-Satz mit zwei Klammern und drei Prädikaten | in drei Sätze geteilt, Inhalt unverändert |
| zp5/artikel/publisher.tex | „Very Positive“ | „Very Positive“ („Sehr positiv“) |
| zp5/artikel/publisher.tex | „…räumte Alex Sween von Jagex laut Kotaku ein.“ | „…ein: Der sechste Finger lasse sich kaum wegerklären.“ |
| zp5/artikel/publisher.tex | „no fucking AI assets“ ohne Deutsch | + „, also keinerlei KI-Bausteine“ |
| zp5/artikel/publisher.tex | „…neu gebaut, und: ‚I am now not using AI …‘“ | „…neu gebaut, und die Grafik entstehe nun ganz ohne KI: ‚I am now …‘“ |
| zp5/artikel/repos.tex (godot-ai) | „aus anonymer Telemetrie“ | „aus anonymen Nutzungsdaten“ |
| zp5/artikel/repos.tex (godot-ai) | „Unsere Lesart: für …, und weil Claude Code …, lesen wir …“ (Satzbruch) | zwei Sätze: „…im Editor wollen. Weil Claude Code …, lesen wir …“ |
| zp5/artikel/repos.tex (mindcraft) | Notiz begann mit der Warnung, das Projekt kam erst im zweiten Satz | Sätze getauscht, Länge gleich |
| zp5/artikel/repos.tex (Claude-Code-Game-Studios) | „not yet shown“, „Not yet played by a person“ ohne Deutsch | + deutsche Wiedergabe in Klammern |
| zp5/artikel/repos.tex (autopilot) | „Dieselbe Firma wird bei unity-mcp als Sponsor genannt.“ | gestrichen (Dopplung, unity-mcp verweist schon auf autopilot) |
| zp5/artikel/repos.tex (sprite-gen) | „can be wrong even at high confidence“ ohne Deutsch; „Atlas“ unerklärt | „…, irrt also auch bei hoher Sicherheit“; „Atlas, also ein Sammelbild aller Einzelbilder“ |
| zp5/artikel/preprint.tex (Freies Gespräch) | „kognitive Last“ | „gedankliche Belastung“ |

(Zählung: 29 einzelne Textänderungen in 11 Dateien; einzelne Tabellenzeilen fassen zwei Änderungen derselben Stelle zusammen oder teilen eine Änderung auf, etwa AI Act und godot-ai.)

## Geprüft und stimmig
- Anzahlen: acht Notizen mit zehn arXiv-Nummern (paperpick 1 + paper 7; zwei Notizen mit je zwei Arbeiten); neun Repos (repopick 1 + repo 8); acht Interviewfragen; acht Zahlen-Kacheln; zwölf Kleinzahlen der Titelgeschichte; zehn Werkstatt-Schritte; sieben Funde der Dokumentation; 17 Illustrationen (Werkstatt) und fünf Spielbilder; 42 Kalendertermine, davon 21 bestätigt; sechs Pflichttermine; zehn Dossiers (vier + sechs); gut 21.000 Wörter in den ersten vier Dossiers.
- Reste der alten Auswahl (Minecraft-Falle, GameDev Reports, „keine einzige Zahl“, „15 Follower außerhalb der 25“, „niemand hat gehört/gespielt“): keine gefunden. Bildunterschrift Megafon nennt „100 meistgespielte Demos“, passend zu Zahlen-Seite und Text (Rang 101). „Klassiker als Trainingslager“ steht nur noch als Titel der VCMI-Notiz, nicht mehr als Tipp.
- LaTeX-Maskierung (\%, \&, \#, \_) und typografische Anführungszeichen: keine Verstöße. Cover-Teaser, Inhalt, Editorial, Rückseite und Bildunterschriften passen zum Inhalt.

## Offene Punkte für die Chefredaktion
1. **Hülsbeck: Bericht und Interview.** Der Bericht (artikel/developer.tex) sagt „Die letzte Frage ist bis heute offen“ und endet mit „Bleibt Hülsbeck“. Der Herausgeber antwortet im Interview „Das wäre er“. Kein Eingriff möglich (Bericht = Autortext, Antwort = Herausgeber). Vorschlag: im Kasten „Die Redaktion merkt an“ einen Halbsatz ergänzen („Der Bericht entstand vor dieser Antwort“) oder den Bericht auf „bei Abgabe des Berichts offen“ ändern.
2. **„Eingegriffen“.** Herausgeber: „Überhaupt nicht.“ Bericht: Tarif erhöht, „ok, lauf weiter bis zur finalen version“ (zwei Nachrichten). Randspalte jetzt „Fast nicht“ mit Verweis auf den Bericht; die Nachricht „lauf weiter“ wird dort nicht genannt.
3. **Vier oder drei Tage.** Editorial, Cover, Report: „in vier Tagen“; Interview, Frage 6: „in den drei Tagen“. Beide stimmen mit dem Bericht (drei Tage Frist, vierter Tag Dienstag), sind für Leser aber leicht widersprüchlich.
4. **Editorial erwähnt das Interview nicht.** Reihenfolge „bauen, einordnen, verkaufen“ und die Aussage über Gespielt-Haben lassen die Herausgeber-Befragung aus.
5. **„Slop“ im Interview** (Seite vor dem Publisher-Report) wird erst im Report erklärt. Vorschlag: Eintrag im Wörterbuch (inhalt.tex) oder Halbsatz in der Randspalte. Strukturänderung, daher nicht vorgenommen.
6. **Acht von neun nennen Claude/Anthropic** (repos.tex): Im Text nennen sieben Notizen Claude oder Claude Code; bei mindcraft und vcmi steht nichts dergleichen im Notiztext. Dokumentation prüfen, ob die achte Nennung (vermutlich mindcraft, README) im Text sichtbar gemacht werden sollte.
7. **Steam Next Fest, 6.942 von 7.240.** 7.240 minus 100 ergibt 7.140, nicht 6.942 (Zahlen-Seite: „Das betrifft 6.942 von 7.240 Spielen“; Publisher: „ab Rang 101, also unter den übrigen 6.942“). Quelle/Faktencheck klären (fehlende Datenpunkte?). Außerdem springt der Text von „25 meistgespielten Demos“ (Median 5.519) auf „ab Rang 101“; Rang 26 bis 100 bleiben ungenannt.
8. **Deezer-Jahr** (interview.tex): „im Juli 2026 … mehr als 50 Prozent“, aber „bis zu 85 Prozent davon stufte Deezer 2025 als betrügerisch ein“. Jahr im Faktencheck bestätigen.
9. **Ubisoft-Zitat** (entwickler.tex): „messe eher das Finanzwissen über KI“ ist holprig; Original und Sinn prüfen.
10. **Preprint, Fachbegriffe.** Unerklärt, aber nicht gekürzt oder ergänzt (Längenvorgabe): „Log: 14.007“, „8B und 3B“, „Patch“, „Hauptsatz“ (Minecraft-Notiz), „p = 0,099“, „Judge“, „Steuerbibliothek“, „Sichtlinienprüfung“. Telegrafischer Aktenton in den „Grenzen“-Sätzen (z. B. „Code laut Text angekündigt.“).
11. **Repo-Schau, Fachbegriffe.** Unerklärt: „API-Schlüssel“, „Hauptzweig“, „Stories/Sprints“ (Game Studios), „Node.js“, „Ollama“, „Git-URL“. Vorschlag: Eintrag „API-Schlüssel“ im Wörterbuch.
12. **Rückwand-Bildunterschrift** („ein Publikum findet sie nach unseren Funden bisher nicht“) steht in leichter Spannung zu Neuro-sama im Text (Publikum gefunden, aber von einem Menschen betrieben). Vertretbar; Hinweis nur zur Kenntnis.
