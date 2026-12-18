# Prüfung Miss Marketing, Ausgabe One Point Zero, Durchgang 1 (Entwurf 1)

Grundlage: Seitenbilder s-01 bis s-53 (80 dpi), alle 53 Seiten angesehen, dazu das PDF (Stichproben bei 150 bis 200 dpi: Titelzeile, Initiale S. 2, Balkenmaßstäbe, Inhaltslinks, Adresslinks). Beurteilt wird nur die Gestaltung. Maßstab: Designmanual (`redaktion/designmanual.md`), die Rückmeldung des Herausgebers zu Zero Point Nine (keine Kästen auf hellem Grund, keine leeren schwarzen Kästen, keine halbleeren Seiten, scharfe Bildsprache mit Neon-Schaf statt nichtssagender Bilder mit zu viel Text) und mein Bericht zu Zero Point Nine, Durchgang 2. Seitenzahlen sind die gedruckten Zahlen (Bild s-NN ist Seite NN). Schriftgrößen und Leeranteile sind aus den Bildern geschätzt (etwa ±0,5 pt bzw. ±5 Prozentpunkte).

## Gesamturteil

Die Ausgabe sieht zum ersten Mal wie ein eigenes Heft aus: Das Cover trägt in drei Sekunden (Schaf, Cyan-„Viewed“, vier Teaser), jede Rubrik öffnet mit einem ganzseitigen Studiomotiv auf Schwarz, und der Wechsel von dunklen Eröffnungs- und Kastenseiten mit hellen Leseseiten gibt dem Heft einen erkennbaren Rhythmus. Die Kritik des Herausgebers ist bei den Kästen vollständig umgesetzt (alle Kästen stehen auf Schwarz, kein Kasten auf hellem Grund, keiner leer, Prompts und Code auf dunkler Fläche) und bei der Bildsprache zu gut zwei Dritteln. Zu schwach bleiben die langen hellen Textstrecken (S. 5 bis 10, 17 bis 19, 24 bis 29, 33 bis 38): Dort tragen weder Bild noch Grafik, die Randspalte steht oft leer, und es entstehen eine nahezu leere Seite (S. 19), eine halbleere (S. 29) und zwei Seiten mit je 30 bis 40 Prozent Leerfläche (S. 10, 38). Dazu kommen zwei doppelt verwendete Motive (S. 12/53, S. 2/50), ein über den Seitenumbruch gerissener Prompt-Kasten (S. 45/46), eine Initiale, die in den Text läuft (S. 2) und eine Seitenzahl, die nicht durch vier teilbar ist (53).

**Note für die Gestaltung: 2-** (gut minus; Zero Point Nine, Durchgang 2: 2-). Das Heft ist im Bild stärker als sein Vorgänger, im Satz aber nicht besser. Mit den sechs A-Punkten ist 2 erreichbar, mit den B-Punkten 2+.

## Ist die Bildsprache gegenüber der Kritik des Herausgebers geschärft?

**Ja, deutlich, aber nicht überall.** Geschärft ist:

- Es gibt ein durchgängiges Bildkonzept (Studio auf Schwarz, rote Horizontlinie, Cyan und Violett, spiegelnder Boden). Die Akzentfarbe Cyan trägt vom Cover (S. 1) über Zahlen (S. 21, 22), Zeittafel (S. 31) und Versuchstabelle (S. 39) bis zur Rückseite. Das ist die geforderte eigene Deutung des Schwerpunkts bei gleichem Grunddesign.
- Die besten Bilder zeigen eine Aussage, die der Beitrag pointiert: der leere Stuhl-Reigen mit dem Schaf (S. 4), die Jacke am Haken (S. 8), sieben neue Bücher und ein altes (S. 20), das Tauziehen um ein Buch (S. 23), die Waage Bücher gegen Rechner (S. 26), das Tor mit der Spinne davor (S. 30), das Schaf als Wasserzeichen (S. 32), der Stempel (S. 40), der Papagei am Tintenfass (S. 41). Das sind keine nichtssagenden Bilder mehr, und sie tragen fast keinen Text.
- Das Neon-Schaf ist Leitfigur (Cover, S. 2, 4, 11, 12, 32, 40, 52, 53) und nicht Dauerdekoration: In den Rubriken Recht und Service tritt es zurück, dafür kommen Objekte.

**Nicht geschärft ist:**

- Zu viel Text bleibt. Von 53 Seiten sind rund 20 reine Textseiten mit 480 bis 560 Wörtern (geschätzt) ohne Bild und oft ohne Randspalten-Grafik. Die Bilder sitzen als Bänder an den Rubrikanfängen und am Ende, die Mitte der Beiträge ist Text auf Text (S. 5 bis 10, 17 bis 19, 24 bis 29, 33 bis 38). Der Herausgeber hat „zu viel Text“ kritisiert, und das gilt für die Mitte der Beiträge weiter.
- Das Motiv „Chromroboterhand“ trägt zu oft: S. 2, 11, 13, 16, 23, 47, 50. Es ist das einzige Bild der Ausgabe, das generisch wirkt, und es wird siebenmal variiert.
- Zwei Motive stehen doppelt (S. 12 und 53; S. 2 und 50), gegen Manual Abschnitt 7.
- Zwei Bilder passen nicht zum Text daneben (S. 44 Mikrofon im Buch, S. 16 Bildunterschrift).

## Befunde, Seite für Seite

Schwere: **A** muss vor Abnahme behoben werden, **B** sollte, **C** Hinweis.

| Seite | Befund | Schwere | Vorschlag |
|---|---|---|---|
| 1 Cover | Siehe Abschnitt Cover. Stark. Zeile „Wer macht das Heft?“ und kursive Unterzeile laufen in die Fasern der Schafwolle („macht“, „Heft?“, „gibt“), Lesbarkeit am Rand knapp. | C | Titelblock 6 mm nach links rücken oder Schaf-Bild 8 mm nach rechts. Teaserzeilen und „TITEL · ESSAY“ unverändert lassen. |
| 2 Editorial | Initiale „D“ (drei Zeilen hoch) ragt in die vierte Zeile: „Zum“ liegt auf dem Fuß des D. Das Bild (Huf und Roboterhand mit Stift) ist dasselbe wie das Band auf S. 50. Fünf Regeln in Playfair 15,5 pt aufrecht: gut. Unter dem Text ca. 15 Prozent leer: in Ordnung. | A (Initiale), B (Bild doppelt) | Initiale mit `\lettrine[lines=3, lhang=0, nindent=0.3em]{D}{}` setzen und Höhe messen (D mit Ober- und Unterkante auf drei Zeilen begrenzen). Bild: hier das Schaf-Porträt vom Cover-Umfeld oder ein neues Motiv „Schaf mit Lesebrille am Schreibtisch“ verwenden, das Hand-Motiv bleibt auf S. 50. Bildunterschrift auf Inhalt statt Herkunft („Ein Stift, zwei Hände. Wer schreibt?“), die Herkunftsangabe steht im Impressum. |
| 3 Inhalt | Schwarz, Cyan-Seitenzahlen, Einträge aufrecht: alles manualkonform. Links alle 7 Beitragseinträge führen auf die richtigen Seiten (4, 13, 21, 23, 32, 41, 51 geprüft). Wörterbuch unten in vier Spalten, gut lesbar. Rechte Spalte endet 75 px höher als die linke, unten 17 Prozent leer. Zeittafel (S. 31), Versuchstabelle (S. 39) und Werkzeugsteckbriefe (S. 48) sind nur in der Erläuterung erwähnt. | C | Nach den Einträgen Zeittafel/Selbstversuch/Steckbriefe als kleine Unterzeilen mit Seitenzahl anlegen (`\ziel{}` existiert). Einträge 41 und 51 auf der rechten Seite ans Ende der linken Spalte aufschließen oder Wörterbuch eine Zeile höher setzen. |
| 4 Opener Essay | Stark: Schaf auf dem Stuhl zwischen vier leeren Stühlen, Titel unten links, Vorspann aufrecht. Das Bild trägt die Frage des Titels. 35 Prozent Schwarz im Boden (Spiegelung) gehören zum Bild. Herkunftszeile in 5,5 pt. | C | Herkunftszeile „TEXT: … BILD: … SIEHE WERKSTATT“ auf allen fünf Openern auf eine Kurzform („Bild: Higgsfield“) kürzen und auf 6,2 pt heben. |
| 5 | Drei Kernsätze oben, Randspalte mit Dreierbalken (67/16/9 Prozent), Initiale „I“ ist nur ein violetter Balken und nicht als Buchstabe lesbar. Seiten 5, 6, 7 zeigen dasselbe Muster (Randspalte mit Balken + zwei Spalten), dreimal hintereinander. | B | Initiale: bei einem schmalen „I“ stattdessen Versalwort „IM IMPRESSUM“ in Mono ohne Initiale oder zwei Zeilen Höhe. Muster auf S. 6 oder 7 brechen: S. 6 Randspalte leer lassen und die beiden Balken als eigenes Band (96 mm breit) unter dem Absatz „Wen es zuerst trifft“ setzen. |
| 6 | Zwei Marker (36 Prozent, 67 Prozent), Randspalte mit Zweierbalken (Maßstab stimmt). Linke Spalte hat vor „Wen es zuerst trifft“ eine Lücke von etwa 28 mm. | B | `\needspace` vor Zwischentitel, Lücke durch `\raggedcolumns` oder Absatz verschieben beseitigen. |
| 7 | Randspalte mit Dreierbalken (12/45/67 Prozent, Maßstab stimmt). Reines Textseitenmuster wie S. 5, 6. | B | Siehe S. 5. |
| 8 | Bildband mit Jacke am Haken und Lampe, Unterschrift trägt die Pointe („Eine Jacke hängt noch. Wem sie gehört, steht im Impressum.“): stark. Randspalte mit englischem Zitat in Playfair 17 pt plus deutscher Übersetzung. Linke Spalte unten ca. 20 Prozent leer. | C | Bild bleibt. Leere unten links durch Spaltenausgleich (`\balancecolumns`) mildern. |
| 9 | Rechte Spalte hat zwischen Absatzende und „Was beim Menschen bleibt“ eine Lücke von etwa 55 mm (knapp ein Viertel der Spalte). Zwei Zwischentitel in Folge eng am Spaltenfuß. | B | Zwischentitel „Was beim Menschen bleibt“ an den Anfang der rechten Spalte schieben (`\columnbreak`), das dann frei werdende Spaltenende mit dem Zitat von S. 10 füllen (kürzen, siehe S. 10). |
| 10 | Randspalte mit neunzeiligem Zitat in 17 pt kursiv (rund 45 Wörter), rechte Spalte endet bei 70 Prozent der Seitenhöhe, darunter 30 Prozent leer. | B | Zitat auf höchstens fünf Zeilen kürzen (Kerngedanke: „trägt die presseethische Verantwortung für alle redaktionellen Beiträge“). Die gewonnenen Zeilen und die Leerfläche durch Umbruch von S. 9 (Lücke) auffangen. Ziel: Seite zu mindestens 80 Prozent gefüllt oder Text-Ende mit dem Kasten von S. 11 auf eine Seite ziehen (dann entfällt eine Seite). |
| 11 | Dunkle Kastenseite: zwei Kästen mit hellgrauer Fläche, darunter Bild (Schaf und Roboter am Tisch, Unterschrift „Redaktionskonferenz. Zwei am Tisch, keiner davon wird bezahlt.“). Bild trägt, Aussage stimmt. Kästen unterschiedlich hoch (350 und 375 px), Unterkanten laufen schräg. Bildunterschrift grau auf Schwarz (3,6:1). | B | Kästen mit gleicher Höhe (`tcolorbox` `equal height group=k`). Bildunterschrift in Papierfarbe mit 70 Prozent Deckkraft (nicht `mvgrey`). |
| 12 | Ganzseitiges Schwarzbild: Schaf von hinten mit Buch auf dem Rücken, Zitat „Hab Spaß und verhalte dich ethisch korrekt.“ unten links. Rund 55 Prozent der Seite sind reines Schwarz, das Schaf nimmt ein Siebtel der Breite ein. Dasselbe Motiv liegt auf S. 53 (Rückseite). | A (Motiv doppelt), B (leer, Schaf zu klein) | Hier ein neues Motiv: Schaf, das Spaß hat (Neon-Schaf springt über einen Papierstapel, Schaf mit Drachen aus Papier). Das Wegschau-Motiv bleibt nur auf der Rückseite. Zitat in Playfair 40 pt, Zeilen auf Satzbreite. Wenn kein neues Bild kommt: Seite entfällt, Zitat wandert als freistehende Zeile auf S. 11 über das Bild. |
| 13 Opener Report | Druckpresse und Roboterarm mit Cyan-Papier: starke Aussage („Maschine druckt“), Titelblock links unten. Wieder fast 40 Prozent Schwarz (Spiegelung). | C | Bleibt. |
| 14 | Randspalte mit drei Balken (9/31/83 Prozent, Maßstab stimmt), Initiale „S“ sauber, zwei Marker. Dicht, gut lesbar. | – | Bleibt. |
| 15 | Randspalte mit sechs Balken (69/66/56/49/42/29 Prozent, Maßstab stimmt): als Randspalten-Grafik die dichteste der Ausgabe, aber wirksam und im Raster. Zitat „We are not creating books with AI“ in der rechten Spalte. Zwei Zitat-/Grafikelemente: im Rahmen. | C | Bleibt. Ein Balken (69 Prozent) farbig, die anderen schwarz: gut. |
| 16 | Bildband (Karteikasten, Roboterhand zieht Schublade), Unterschrift „Die stille Arbeit übernimmt die Maschine zuerst.“ Die Unterschrift behauptet mehr, als der Beitrag auf der Seite sagt (dort: „keinen belegten Fall“). | B | Unterschrift an den Text binden: „Ordnen, suchen, prüfen: Hier fragt die Umfrage am häufigsten nach KI (69 Prozent).“ |
| 17 | Reine Textseite, leere Randspalte, rund 550 Wörter (geschätzt), zwei Zwischentitel, kein Bild, keine Grafik. Dritte Seite hintereinander mit leerem linken Streifen (16 bis 19 zusammen). | B | In die Randspalte einen Zahlenblock: „18 Verlage“ (Label „Von Menschen“, Quelle avj), darunter „72 %“ (Wunsch nach Kennzeichnung, Quelle Bitkom). Beides steht im Text. |
| 18 | Zwei Zwischentitel nebeneinander („Hausregeln und Streitfälle“, „Streitfälle“) lesen sich wie ein Fehler. Zitat in der linken Spalte unten (Playfair 17 pt). | B | Linken Zwischentitel auf „Hausregeln“ kürzen. |
| 19 | Vier Zeilen Text oben, sonst leer: etwa 90 Prozent leer. | A | Rund 9 Zeilen auf S. 14 bis 18 streichen (zum Beispiel im Absatz Ringier/Blick, S. 18) und den Report auf S. 18 enden lassen. Seite entfällt, Heft hat dann 52 Seiten. Alternativ: das Bildband von S. 20 (sieben Bücher) hierhin ziehen und die beiden Kästen auf S. 20 allein stehen lassen. |
| 20 | Dunkle Kastenseite, zwei Kästen, Bild „Sieben neue, ein altes. Auf welchem klebt das Siegel ‚Von Menschen‘?“: das stärkste Bild der Ausgabe, weil es eine Frage stellt. Kästen unterschiedlich hoch. | B | Kästen gleich hoch (siehe S. 11). Bildunterschrift wie S. 11 aufhellen. |
| 21 Zahlen | Vier Zahlen, Cyan, Balken bei 31 und 56 Prozent (Maßstab stimmt). „482.000“ ragt ca. 6 mm in den rechten Rand (bis x≈635 statt 614). Quellenzeilen in 5,5 pt Mono. | B | Zahl auf 62 pt verkleinern oder Spalte um 6 mm verbreitern; Quellenzeilen auf 6,2 pt. |
| 22 Zahlen | Vier Zahlen (36, 12, 18, „4 von 9“), Balken stimmen (36, 12, 44 Prozent). Unten 28 Prozent leer; „18“ und „4 von 9“ stehen auf verschiedener Grundlinie. | C | Zahlenreihen auf gleiche Grundlinie, den dunklen Fuß mit der Zeile „Die Quellen stehen in den Beiträgen.“ nach oben rücken, damit die Leere unten ruhig wirkt, oder die vierte Zahl „4 von 9“ auf S. 39 verlegen (siehe dort). |
| 23 Opener Recht | Tauziehen um ein Buch (Zeitungshand gegen Roboterhand): klare Aussage, starkes Motiv. | – | Bleibt. |
| 24 | Randspalte mit großer Zahl „1,5 Mrd.“ (Violett), Initiale „A“ sauber. Marker bei „1,5 Milliarden US-Dollar“ dublett zur Randspalte. | C | Marker streichen: Die Zahl steht schon als Grafik. |
| 25 | Reine Textseite, leere Randspalte, rund 560 Wörter, ein Zwischentitel pro Spalte. | B | Randspalte: Dreier „1,5 Mrd. / 482.000 / ca. 3.000 USD“ als Zahlenblock oder Zeitstrahl Juni bis September 2025 bis Juli 2026 (steht im Text). |
| 26 | Bildband Waage (Bücher gegen Server), Unterschrift trägt die Pointe. Zwischentitel „Deutschland: Vorbehalt und Lied“ in zwei Zeilen: Deckt den Raum, den die Zeitlücke davor lässt. | C | Bleibt. |
| 27 | Randspalte mit Zweierbalken (8/15 Prozent), Zitat englisch in der rechten Spalte (zwei Elemente). | C | Bleibt. |
| 28 | Reine Textseite mit Zitat in der Spalte (17 pt). Marker bei „8 Prozent“ dublett zur Grafik auf S. 27. | B | Marker streichen oder die Grafik von S. 27 auf diese Seite verlegen (dort steht der Absatz). |
| 29 | Text endet bei 45 Prozent der Seitenhöhe, dann leer: etwa 55 Prozent leer. | A | Den Kasten „Drei Wege der Verlage“ von S. 30 als helles Band ohne Rahmen auf S. 29 setzen (drei Spalten Klagen/Lizenzieren/Aussperren, je ein Beispiel, Zahl im Cyan, Beispiel im Text bereits vorhanden). S. 30 behält „Was wir nicht wissen“ links und ein größeres Tor-Bild (bis zum Fußrand). Danach S. 29 etwa 85 Prozent gefüllt. |
| 30 | Dunkle Kastenseite mit dem Tor-Bild: das Bild sagt, was der Text sagt. Kästen unterschiedlich hoch (Unterkanten 380 und 410 px). | B | Siehe S. 11, 20; bei Umsetzung von S. 29 den freien Raum mit dem größeren Bild füllen. |
| 31 Zeittafel | Zwölf Daten, Cyan, zwei Spalten, dicht und gut zu überblicken. Rechte Spalte endet 14 px über der Seitenzahl, „29. September 2026“ klebt am Text. Keine Zeitachse, nur Liste. Quellenzeilen 5,5 pt. | B | Datumsspalte von 78 auf 92 px verbreitern, untere Zeile eine Zeile höher. Wenn Platz: dünne vertikale Cyan-Achse mit Punkten, dann ist es eine Zeittafel und nicht eine Liste. |
| 32 Opener Technik | Schaf als Wasserzeichen im Papier mit Klammer: das Schwerpunktbild der Ausgabe in einem Motiv. | – | Bleibt. |
| 33 | Randspalte mit „4 von 9“ und „5 von 9“ (Balken 44 und 56 Prozent, Maßstab stimmt), Initiale „H“ sauber. Drei Seiten (33, 34, 36) ohne Bild und Grafik. | C | Siehe S. 34. |
| 34 | Reine Textseite, leere Randspalte, Marker auf „92 auf 66 Prozent“, Zitat „not fully conclusive“. Dritte reine Textseite von S. 33 bis 36. | B | Randspalte: Doppelbalken 92 Prozent (ohne Synonymtausch) gegen 66 Prozent (bei 10 Prozent Tausch), Quelle OpenAI laut Text. Marker dann streichen. |
| 35 | Bildband Lupe auf Wellenmuster: erfüllt das Thema („zwischen den Wörtern steckt mehr“), Unterschrift gut. | C | Bleibt. |
| 36 | Reine Textseite, zwei Zeilen Rest oben vor dem Zitat. | B | Rest oben (zwei Zeilen) per `\widowpenalty=10000` beseitigen. Zwischentitel „Nachweis und Vorbehalt“ ist der einzige Anker, ein zweiter nach rund 200 Wörtern („Das vierte Verfahren: Vorbehalt“). |
| 37 | Code-Kasten auf Schwarz, Cyan-Kennzeile „… ZUM KOPIEREN“, Mono 8,6 pt, Kasten auf einer Seite: manualkonform, gut. Marker „109 Zeichen“. | – | Bleibt. Kennzeile 6,4 pt statt 5,7 pt. |
| 38 | Text endet bei 60 Prozent der Seitenhöhe: etwa 40 Prozent leer. | B | Kasten „Vier Verfahren, vier Aussagen“ von S. 40 hierher, dann S. 40 nur noch „Was wir nicht wissen“ + Stempelbild größer. Oder 12 Zeilen aus dem Versuchsabschnitt (S. 36 bis 38) kürzen, so dass S. 38 entfällt. |
| 39 Versuch | Tabelle mit elf Versuchen A0 bis B1, „ja“ Cyan, „nein“ grau: schneller Überblick, aber „nein“ sticht nicht. Verfahren B steht ohne eigene Überschrift unter A, „Elf“ und „4 von 9“ widersprechen sich auf den ersten Blick. Unten 18 Prozent leer. | B | „ja“ Cyan, „nein“ Violett oder Papierweiß mit Durchstreichung; Gruppenköpfe „Verfahren A: 4 von 9 lesbar“ und „Verfahren B: 1 von 2 lesbar“ mit je einer Reihe aus Kästchen (ausgefüllt = lesbar) als Streifen unter dem Titel. Dort wandert die Zahl „4 von 9“ von S. 22 her, S. 22 bekommt dafür die Zeile „Wasserzeichen: siehe S. 39“. |
| 40 | Dunkle Kastenseite, Stempelbild trägt („Ein Stempel beweist, wer ihn gesetzt hat. Wem der Text gehört, beweist er nicht.“). Kästen unterschiedlich hoch. | B | Siehe S. 11, 20, 30. |
| 41 Opener Service | Silberner Papagei am Tintenfass, Feder, Buch: klug (Nachplappern), Titel dreizeilig „KI-Helfer für / Hobby- / Autor:innen“ mit Trennstrich am Zeilenende. | C | Titel in zwei Zeilen setzen („KI-Helfer für“ / „Hobby-Autor:innen“, Größe 56 pt) oder „Hobby-Autor:innen“ als nicht trennbar markieren. |
| 42 | Randspalte „etwa ein Drittel / 52 %“ (Balken 33 und 52 Prozent, Maßstab stimmt), Initiale „L“. Dritte Seite des Musters Randspalte + zwei Spalten ohne Bild von S. 42 bis 43. | C | Bleibt. |
| 43 | Reine Textseite, leere Randspalte, Zwischentitel „Wofür KI taugt“ ohne Bild. | B | Randspalte mit Dreier „54 Personen, 18 Aufsätze, 4. Sitzung“ oder streichen. Rund 15 Zeilen kürzen. |
| 44 | Bildband Mikrofon im aufgeklappten Buch: „Vorlesen lassen hilft“. Weder Seite 44 noch eine der sechs Arbeitsweisen (S. 45 bis 46) handelt vom Vorlesen. Zitat in der Randspalte (45 Wörter, 17 pt) ist lang. | B | Bild durch ein Motiv zu „Plattformen und Wettbewerben“ ersetzen (Formular, Stempel „KI: ja/nein“, Schaf mit Meldeformular) oder die sechste Arbeitsweise um „Vorlesen lassen“ ergänzen (dann trägt das Bild). Zitat auf 25 Wörter kürzen. |
| 45 | Prompt-Kasten (Testleser-Rolle) beginnt unten auf S. 45 mit drei Zeilen und läuft auf S. 46 weiter („Schreibe keine Sätze um … Kapitel:“). Der Teil auf S. 46 steht ohne Kennzeile und wirkt wie ein leerer Kasten mit zwei Zeilen. Der Prompt ist nicht an einem Stück kopierbar. | A | Prompts als `\begin{prompt}` mit `\nopagebreak`/`\needspace{7\baselineskip}` setzen, Kasten unteilbar. Der erste Prompt wandert komplett auf S. 46. |
| 46 | Drei Prompt-Kästen im Wechsel mit Textfetzen von drei bis sechs Zeilen in je zwei schmalen Spalten: unruhig, die sechs Arbeitsweisen sind nicht als sechs Dinge zu erkennen. Links 40 mm leerer Streifen, unten 12 Prozent leer. | B | Sechs Arbeitsweisen als sechs Karten (Ziffer in Violett 24 pt, Titel, zwei Zeilen, bei Nr. 1, 2, 5 der Prompt darunter). Kästen auf volle Satzbreite, Text je Karte einspaltig, Text zwischen den Kästen nicht mehr zweispaltig. |
| 47 | Dunkle Kastenseite, Bild Schreibmaschine mit Roboterarm: passende Aussage („Schreiben muss man selbst. Beim Tippen darf jemand helfen.“). Kästen unterschiedlich hoch. | B | Siehe S. 11. |
| 48 | Titel „Acht Werkzeuge“ (Inter Black, Schwarz auf Papier), zwei Steckbriefe, je Karte sechs Zeilen Kennung (WAS/PREIS/DEINE TEXTE/SITZ/VORBEHALT/ADRESSE) mit Mono-Kennzeile in Violett (6,3 pt). Die Kennzeilen sind klein, jede Karte trägt einen 22-mm-QR-Code. Die Zeile „Haben wir nicht nachgesehen.“ steht auf dieser Seite einmal, im ganzen Block fünfmal. | B | Siehe Abschnitt Steckbrief-Seiten: Raster, Chips, Leerzeilen streichen. |
| 49 | Vier Karten, die Karte „Claude“ beginnt rechts unten und läuft auf S. 50 oben links weiter (ohne Kopf). Unten rechts 18 Prozent leer. | B | Karte `\begin{minipage}` unteilbar, Reihenfolge so, dass die Seite gefüllt ist (Kasten mit drei Karten je Seite, S. 48 bis 51: zwei, drei, drei). |
| 50 | Mistral läuft von der linken in die rechte Spalte (ohne Kopf), Bildband (Huf und Roboterhand mit Stift) ist dasselbe Bild wie auf S. 2. | B (Karte), B (Bild doppelt) | Karten unteilbar. Band entfällt oder bekommt ein neues Motiv (Schaf und Roboter schütteln Hände vor Werkzeugwand). |
| 51 Werkstatt | Neun Schritte, Violett-Ziffern, zwei Spalten, hell. Rechte Spalte endet 20 Prozent früher. Kein Bild, obwohl Schritt 6 „Bild“ über rund 30 Bestellungen berichtet. | B | Rechts unten ein Bildstreifen (60 mm) mit vier Schaf-Varianten der Bestellung, zwei markiert „gewählt“, zwei „verworfen“: das belegt Bildkonzept und füllt die Spalte. |
| 52 Impressum | Titel „Mostly Viewed“ 40 pt, zwei Spalten, die rechte beginnt 65 px höher als die linke. Bildstreifen mit schlafendem Schaf „Redaktionsschluss.“: gelungen, die beste Schlusspointe. | C | Rechte Spalte auf gleiche Oberkante wie die linke setzen oder die linke mit dem Titel beginnen lassen. Bleibt sonst. |
| 53 Rückseite | Starke Botschaft („Von Programmen. Mit einem Menschen.“), Cyan kursiv gemäß Manual erlaubt. Dahinter drei Fragen, vier Zeilen Kleinschrift (5,5 pt) und das Schaf von S. 12: mehr als „eine Botschaft“, und das Bild doppelt. Heft hat 53 Seiten: nicht durch vier teilbar. | A (Seitenzahl, Motiv doppelt), B (Fläche) | Drei Fragen auf eine („Und was sagt der Herausgeber zu diesem Heft?“) kürzen, Kleinzeilen auf 6,2 pt. Schaf bleibt hier, S. 12 bekommt ein neues Motiv. Seitenzahl auf 52 bringen (S. 19 streichen, siehe dort). |

## Cover

Das Cover ist das beste der bisherigen Ausgaben. Das Schaf in Cyan-Neon mit Lesebrille und Bleistift im Maul, auf drei Büchern, trägt die Botschaft „KI und Verlage“ ohne Worte; die violette Plakette (rund, etwa 41 mm) nennt den Schwerpunkt, der Titel-Schriftzug mit Cyan-„Viewed“ trägt die Ausgabenfarbe. Die vier Teaser unten sind Titel in 11 pt, Erläuterung in 8,5 pt aufrecht, jede höchstens zehn Wörter: manualkonform. Kursiv ist nur die Unterzeile des Titelthemas, so wie das Manual es erlaubt. Zu verbessern:

- **C**: „macht“ und „Heft?“ sowie die Unterzeile liegen mit ihrem rechten Ende in den Wollfasern; Lesbarkeit bleibt, aber der Rand franst. Titelblock 6 mm nach links oder Schaf 8 mm nach rechts.
- **C**: Die Rubrikkennung der Teaser („REPORT“, „SELBSTVERSUCH“, „SERVICE“) ist in Cyan 5,5 pt; auf Schwarz ist sie lesbar, unter der Mindestgröße 6,2 pt aber trotzdem. Auf 6,4 pt.
- **C**: Die Plakette ist der einzige Violett-Fleck auf dem Cover und konkurriert mit dem violetten Ohr-Licht des Schafs. Funktioniert, kein Eingriff nötig.

## Bildsprache

Was ich in der Gesamtbewertung oben begründet habe, hier die Prüfung im Einzelnen (trägt jedes Bild eine Aussage, Wiederholungen, passt es zur Unterschrift und zum Beitrag):

| Bild | Aussage | Passt zu Unterschrift und Beitrag |
|---|---|---|
| S. 1 Cover, Schaf mit Büchern | Ja (Schaf liest, schreibt, Leitfigur) | Ja |
| S. 2 Huf und Roboterhand mit Stift | Mittel („Ein Stift, zwei Hände“) | Unterschrift beschreibt Herkunft, nicht Inhalt; doppelt mit S. 50 |
| S. 4 Schaf zwischen leeren Stühlen | Ja (wer sitzt am Tisch?) | Ja |
| S. 8 Jacke am Haken | Ja | Ja, Unterschrift pointiert |
| S. 11 Schaf und Roboter am Tisch | Ja | Ja |
| S. 12 Schaf von hinten, Papierspur | Schwach (Schaf zu klein, 55 Prozent Schwarz) | Zitat „Hab Spaß“ und Wegschau-Motiv ohne erkennbaren Zusammenhang; doppelt mit S. 53 |
| S. 13 Druckpresse, Roboterarm | Mittel (Maschine übernimmt) | Ja |
| S. 16 Karteikasten, Roboterhand | Ja | Unterschrift behauptet mehr als der Text |
| S. 20 Sieben neue Bücher, ein altes | Ja, stärkste Pointe | Ja |
| S. 23 Tauziehen um ein Buch | Ja | Ja |
| S. 26 Waage Bücher gegen Rechner | Ja | Ja |
| S. 30 Tor mit Schloss, Spinne | Ja | Ja |
| S. 32 Schaf-Wasserzeichen | Ja | Ja |
| S. 35 Lupe auf Wellenmuster | Ja | Ja |
| S. 40 Stempel mit Schaf | Ja | Ja |
| S. 41 Papagei und Tintenfass | Ja (Nachplappern) | Ja |
| S. 44 Mikrofon im Buch | Mittel | Passt nicht zur Seite, siehe oben |
| S. 47 Roboterarm und Schreibmaschine | Ja | Ja |
| S. 50 Huf und Roboterhand | Mittel | Dublette S. 2 |
| S. 52 Schlafendes Schaf | Ja | Ja |
| S. 53 Schaf von hinten | Ja | Dublette S. 12 |

Wiederholungen: S. 12/53 (gleiches Bild, anderer Ausschnitt) und S. 2/50 (gleiches Bild) verstoßen gegen „Kein Motiv zweimal im Heft“. Die Roboter-Chromhand kommt siebenmal vor (S. 2, 11, 13, 16, 23, 47, 50). Das Schaf-Motiv in elf Bildern (S. 1, 2, 4, 11, 12, 32, 40, 47, 50, 52, 53) ist als Leitfigur in Ordnung, sollte aber nicht auch noch in jedem zweiten Beitrag das Hauptmotiv sein.

## Seitenökonomie (halbleere und leere Seiten)

| Seite | Leeranteil (geschätzt) | Charakter | Eingriff |
|---|---|---|---|
| 19 | rund 90 Prozent | Umbruchrest von vier Zeilen | Kürzen um ca. 9 Zeilen, Seite entfällt (A) |
| 29 | rund 55 Prozent | Reportende | Band „Drei Wege“ von S. 30 hierher (A) |
| 12 | rund 55 Prozent Schwarz | Bild mit Zitat | neues Motiv oder Seite streichen (A, wegen Dublette) |
| 38 | rund 40 Prozent | Technik-Ende | Kasten von S. 40 hierher oder kürzen (B) |
| 10 | rund 30 Prozent | Essay-Ende | Zitat kürzen, Spalten ausgleichen (B) |
| 22 | rund 28 Prozent | Zahlen | Zeilen angleichen, 4 von 9 nach S. 39 (C) |
| 9 | Spaltenloch 55 mm | rechte Spalte | `\columnbreak` vor Zwischentitel (B) |
| 3 | rund 17 Prozent unten | Inhalt | unkritisch |
| 51 | rund 20 Prozent rechte Spalte | Werkstatt | Bildstreifen (B) |
| 49 | rund 18 Prozent unten rechts | Steckbriefe | Karten unteilbar (B) |
| 8, 44, 46 | je 12 bis 20 Prozent links unten | Spaltenenden | `\balancecolumns` (C) |

Zum Vergleich: Zero Point Nine hatte 6 halbleere Seiten im Durchgang 2, hier sind es 4 deutlich halbleere (12, 19, 29, 38) und zwei grenzwertige (10, 22). Die Zahl ist etwas besser, die schlimmste Seite (19) ist schlechter. **Gesamtseitenzahl 53 ist für den Druck nicht möglich**: Nach Streichen von S. 19 sind es 52. Wird zusätzlich S. 12 gestrichen, auf 51: dann braucht es eine Seite mehr (siehe Steckbriefe, Vergleichsraster) oder eine Seite weniger (S. 38 oder S. 10).

## Randspalten-Grafiken

Neun Randspalten-Grafiken (S. 5, 6, 7, 14, 15, 24, 27, 33, 42). Alle Balken sind maßstäblich (an S. 5 bis 7, 14, 15, 27, 33, 42 gegen die Zahlen geprüft), Hervorhebung durch eine violette gegenüber schwarzen Balken, Quelle jeweils darunter, höchstens ein Zitat daneben. Das ist besser als in Zero Point Nine, wo sie noch fehlten. Mängel:

- **B**: Konzentration. Drei in Folge (S. 5, 6, 7), dann zwei (S. 14, 15), danach auf S. 16 bis 23 keine, auf S. 25, 28, 29, 34, 36, 38, 43 bis 46 ebenfalls keine, obwohl dort vergleichbare Zahlen im Text stehen (S. 17: 18 Verlage und 72 Prozent; S. 25: 1,5 Mrd./482.000/3.000 USD; S. 34: 92 auf 66 Prozent; S. 43: 54 Personen). Verteilung ausgleichen: Grafik von S. 6 oder 7 weg, dafür S. 17, 25, 34.
- **C**: Die Startpunkte schwanken (y≈120, 190, 470); besser zwei feste Höhen (oben auf Textanfang, Mitte der Seite).
- **C**: Quellenzeilen in 5,5 pt Mono (S. 5, 6, 7, 14, 15, 27, 33, 42) liegen unter der Untergrenze 6,2 pt für Kennzeilen.
- **C**: Marker und Grafik doppeln sich auf S. 24 (1,5 Mrd.), 28 (8 Prozent), 34 (92 auf 66 Prozent): Marker nur dort, wo keine Grafik daneben steht.

## Dunkle Seiten

- **Kastenseiten (S. 11, 20, 30, 40, 47).** Fünf Seiten, immer gleich: zwei Kästen in Anthrazit mit dünnem Rand, darunter ein Bild über die ganze Satzbreite, Unterschrift in Grau. Das erfüllt die Forderung des Herausgebers vollständig (keine Kästen auf hellem Grund, keine leeren Flächen, jeder Kasten trägt 80 bis 160 Wörter). Schwächen: (B) die zwei Kästen sind nie gleich hoch, die Unterkanten laufen schräg (S. 11: 350/375 px, S. 20: 455/410 px, S. 30: 380/410 px, S. 40: 325/415 px, S. 47: 395/440 px), das wirkt wie ein Satzfehler; (B) Unterschriften in `mvgrey` auf Schwarz erreichen etwa 3,6:1, Manual Abschnitt 10 Punkt 2 verlangt Kontrast; (C) fünfmal dasselbe Muster, es hat Wiedererkennungswert, ist aber vorhersehbar. Einmal (S. 40) das Bild nach oben und die Kästen darunter stellen.
- **Zeittafel (S. 31).** Dicht und klar, zwölf Einträge, Cyan-Daten. Es fehlt die Zeitachse (siehe Tabelle). Unterkante und Datumsspalte knapp.
- **Versuchsseite (S. 39).** Beste Nutzwertseite der Ausgabe, schnell zu lesen. Mängel in der Tabelle oben.
- **Zahlenseiten (S. 21, 22).** Vier plus vier, wie im Manual (Prozent mit Balken), Cyan trägt. Die erste Zeile ist sehr groß, aber ohne Balken, die zweite mit; Rand und Grundlinien in der Tabelle.
- **Eröffnungen (S. 4, 13, 23, 32, 41).** Fünf Eröffnungen mit demselben Satz (Bild oben, Titel unten links, Vorspann aufrecht, Herkunftszeile klein). Gutes Modul, wiederholt sich aber exakt. Zur Abwechslung bei einer Eröffnung (empfohlen S. 32, das Schaf-Wasserzeichen) den Titel in das Bild setzen oder das Bild als Beschnitt oben links beginnen lassen.

## Steckbrief-Seiten (S. 48 bis 50)

Positiv: Acht Karten, gleicher Aufbau, QR-Code und Textlink führen auf die Preis- bzw. Startseite (Link-Annotationen im PDF gefunden und für alle acht Karten vorhanden). Die ehrliche Kennzeile „Haben wir nicht nachgesehen.“ ist redaktionell richtig, gestalterisch aber Lärm: Sie steht in jeder dritten Zeile (SITZ bei fünf Karten, VORBEHALT bei drei), und jede Karte sieht dadurch gleich aus, auch wenn sie sehr unterschiedlich ist. Die wichtigste Frage der Leserin („Trainiert das Programm mit meinem Text?“) steht als Fließtext in der dritten Zeile und ist nicht auf einen Blick zu finden. Das Manual verlangt Nutzwert-Kennzeichen (kostenlos, online, lokal).

Vorschläge (alle LaTeX-fähig):

1. **Auf S. 48 eine Übersichtstabelle (B, im Gewicht fast A)**: acht Zeilen, Spalten „Gratis-Stufe“, „Training mit deinen Texten“ (ja / aus per Einstellung / nein / lokal), „läuft lokal“, „Preis ab“. Verwendung `tabularx` auf Satzbreite, dunkle Kopfzeile in Schwarz mit Cyan-Schrift, Ja/Nein als gefüllter bzw. leerer Cyan-Kreis. Die Daten stehen alle in den Karten.
2. **Chips in der Kartenkopfzeile**: bis zu drei kleine Marken neben dem Namen („Gratis-Stufe“, „Training einstellbar“, „läuft lokal“), Cyan auf Schwarz, 6,4 pt Mono. Nur setzen, wo die Herstellerseite es angibt.
3. **Leerzeilen streichen**: „SITZ: Haben wir nicht nachgesehen.“ und „VORBEHALT: …nicht ausprobiert“ in einer Fußzeile der Seite bündeln („Sitz des Anbieters: bei fünf Werkzeugen nicht geprüft; Deutsch-Qualität: bei keinem geprüft.“). Das spart je Karte eine bis zwei Zeilen und ermöglicht drei Karten je Seite.
4. **Karten unteilbar** (`\needspace`, `minipage`): Claude (S. 49/50) und Mistral (S. 50, links/rechts) reißen derzeit auseinander, ihre Fortsetzung beginnt ohne Namen.
5. **QR-Codes** von 22 auf 16 mm verkleinern und neben die Adresse setzen, nicht darunter. Gewinn je Karte etwa 12 mm, genug für die Chips.

## Rückseite (S. 53)

Die Botschaft stimmt, die Typografie ist gut (Inter Black cremeweiß, Playfair kursiv Cyan als erlaubte Schlusszeile), Schaf und Papierspur führen den Blick nach rechts unten und schließen an das Cover an. Mängel: das Motiv ist dasselbe wie auf S. 12 (A); „wenige Elemente, eine Botschaft, viel Fläche“ gilt nicht, denn zur Hauptzeile kommen drei Fragen in Playfair 12,5 pt und vier Zeilen Mono-Kleinschrift in 5,5 pt (B); der Absatz „Digitale Kunst · Gaming · KI Coworking / T3 …“ ist unter der Mindestgröße (B). Vorschlag: Hauptzeile, eine Frage („Und was sagt der Herausgeber zu diesem Heft?“), eine Zeile „Mostly Viewed · Magazin für digitale Kultur“ in 6,4 pt, sonst Fläche. Die beiden anderen Fragen gehören in den Vorspann des nächsten Hefts.

## Weitere Prüfpunkte (Kurzbefund)

- **Kursive.** Nur für Zitate, Schlusszeile Rückseite, „Viewed“ und Cover-Unterzeile: manualkonform. Vorspann, Teaser, Inhalt aufrecht.
- **Farbige Schrift.** Cyan und Violett nur für Kennzeilen, Zahlen, Marker; auf Schwarz ist Kastentitel Cyan (Manual verlangt Lime, in dieser Ausgabe durch die Akzentfarbe ersetzt: Absicht, vom Manual gedeckt, Abschnitt 1 letzter Punkt).
- **Spaltenzahl.** Lesestücke zweispaltig, Service zweispaltig, kein dreispaltiger Fließtext: eingehalten.
- **Interaktive Elemente.** Keine Ankreuzfelder; QR-Codes führen zu den besprochenen Werkzeugen und sind auch im PDF anklickbar. Auf S. 39 und S. 53 gibt es keine Links (nicht nötig).
- **Digitales Format.** Inhaltsverzeichnis intern verlinkt und auf die richtigen Seiten (4, 13, 21, 23, 32, 41, 51 geprüft). Smartphone-Prüfung: Querformat mit Zoomen, wie im Manual vermerkt (offen).
- **Textmengen.** Reine Textseiten (S. 17, 25, 28, 36) liegen geschätzt bei 540 bis 580 Wörtern und damit an oder knapp über der Höchstmenge von 560. Prüfen mit Wortzähler; dort bei Überschreitung je 20 bis 40 Wörter streichen.
- **Dreimal hintereinander dasselbe Muster.** S. 5, 6, 7; S. 33, 34 (mit 36); S. 42, 43: bei jeder Gruppe ein Muster brechen (siehe Tabelle).

## Die fünf wichtigsten Eingriffe, nach Wirkung geordnet

1. **Seitenökonomie und Seitenzahl bereinigen** (A: S. 19, 29, 10, 38, 53). S. 19 durch Kürzen von neun Zeilen auf S. 14 bis 18 entfernen (52 Seiten, durch vier teilbar), S. 29 mit dem Band „Drei Wege“ füllen, S. 38 mit dem Kasten von S. 40 oder durch Kürzen schließen, S. 10 ausgleichen. Gleichzeitig die Initiale auf S. 2 reparieren (A).
2. **Doppelte Motive beseitigen** (A: S. 12/53, S. 2/50). S. 12 und S. 2 bekommen neue Motive (Schaf mit Spaß, Schaf mit Lesebrille), S. 50 neues Band. Gleichzeitig die Roboterhand-Serie (S. 2, 11, 13, 16, 23, 47, 50) auf höchstens vier Bilder reduzieren: Diese Verdichtung nimmt das Heft die letzte Beliebigkeit.
3. **Prompt-Kasten auf S. 45/46 unteilbar setzen** und die sechs Arbeitsweisen als sechs Karten gliedern (A, B): Der Prompt ist das, was die Leserin kopiert, und er darf an keiner Seitengrenze reißen.
4. **Steckbriefe zum Nutzwert machen**: Vergleichstabelle auf S. 48, Chips je Karte, Leerzeilen bündeln, Karten unteilbar (B, Gewicht fast A).
5. **Die langen hellen Textstrecken aufbrechen**: Randspalten-Grafiken auf S. 17, 25, 34, 43 (Zahlen stehen schon im Text), das Muster „Randspalte + zwei Spalten“ nie öfter als zweimal in Folge (S. 5 bis 7), Kästen auf gleiche Höhe (S. 11, 20, 30, 40, 47). Das beantwortet die Kritik „zu viel Text“ an der Stelle, an der sie noch gilt.

## Was unbedingt bleiben soll

- Cover (Schaf, Cyan-„Viewed“, vier Teaser, Plakette), und die Rückseitenzeile „Von Programmen. Mit einem Menschen.“.
- Die Bildsprache Studio auf Schwarz mit roter Horizontlinie, vor allem die Motive S. 4, 8, 20, 23, 26, 30, 32, 40, 41, 52 (Bild mit Frage oder Pointe in der Unterschrift).
- Alle Kästen auf Schwarz, nie auf hellem Grund; Prompt- und Code-Kästen auf Schwarz mit Cyan-Linie (S. 37, 45, 46).
- Die Versuchstabelle (S. 39) und die Zahlenseiten (S. 21, 22) als schnelle Leseebene.
- Maßstäbliche Randspalten-Balken mit Quelle.
- Das Inhaltsverzeichnis mit funktionierenden Sprüngen und die anklickbaren Adressen der Steckbriefe.
- Der Wechsel dunkel (Opener, Kästen, Zahlen) und hell (Lesestück) als Rhythmus des Hefts.
