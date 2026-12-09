# Prüfung Miss Marketing, Ausgabe Zero Point Nine, Durchgang 1

Grundlage: Seitenbilder s-01 bis s-57 (80 dpi), alle 57 Seiten angesehen. Beurteilt wird nur die Gestaltung, nicht die Fakten. Maßstab: Designmanual (`redaktion/designmanual.md`). Seitenzahlen sind die gedruckten Zahlen.

## Gesamturteil

Die Ausgabe hat eine starke eigene Deutung: Signalorange statt Neongrün, dazu Programm-Bilder, die auf allen Opener-Seiten (1, 4, 13, 22, 29, 35, 42, 57) wirklich Gestaltung tragen und nie Füllmaterial sind. Die Zahlenseiten, die Steckbriefe und die Klassiker-Strecke mit den Bildschirmfotos sind echter Nutzwert. Schwach ist die Seitenökonomie: 16 Seiten sind halb leer oder leerer, die Beiträge bestehen über vier bis sechs Seiten aus Text mit Randspalten-Kleingrafik, auf Seite 21 steht ein unaufgelöstes „SEITE ??“, und die Prompt-Kästen, das Herzstück der Werkbank, sehen aus wie Quelltext und nicht wie ein Angebot zum Nachbauen.

**Note für die Gestaltung: 3+** (befriedigend plus). Mit den Punkten 1 bis 6 unten ist 2- erreichbar.

## Mängel nach Schwere

### A. Muss vor Freigabe behoben werden

**A1. S. 21, Zahl „18“: Platzhalter „SEITE ??“ in der Quellenzeile.**
Vorschlag: Verweis auflösen, `\pageref` auf das Sprungziel von „KI im Vorstellungsgespräch“ (S. 35), Text „SEITE 35“, anklickbar.

**A2. S. 31, Randspalte „Arbeitsmarkt: Deutschland“ läuft über den Satzspiegel.**
Die Zeile „89 %“ und ihr Balken stehen auf Höhe der Fußzeile, der Text „beschäftigt mit mittlerem …“ ist am unteren Seitenrand abgeschnitten. Vorschlag: die beiden Randspalten-Kästen (USA und Deutschland) auf S. 31 und 32 so umverteilen, dass der Deutschland-Kasten komplett nach S. 32 wandert (dort ist die Randspalte oben frei, die KI-Nutzung-Grafik beginnt erst bei etwa 40 % der Seitenhöhe), oder den Deutschland-Kasten auf zwei Kennzahlen kürzen (88 % und 3,4 %). Protokoll auf „Overfull \vbox“ prüfen.

**A3. S. 52 (Werkstatt-Opener): Seite zu rund 75 % leer, nur Titel und Vorspann.**
Das ist kein bewusster Weißraum, sondern ein Umbruchrest: Der Inhalt steht auf S. 53. Vorschlag: Zeitleiste „1 bis 9“ von S. 53 und den dunklen Kasten „Was in diesem Heft nicht geprüft ist“ auf S. 52 setzen (Kopf, dann Schritte einspaltig oder zweispaltig), damit S. 52/53 eine gefüllte Seite ergibt. Alternativ S. 52 und 53 zu einer Seite mit Opener und den neun Schritten zusammenlegen. Zusätzlich: Die Werkstatt hat kein einziges Bild. Hier gehört ein Band mit den fünf generativen Motiven (Vorher/Nachher, „vier Fassungen je Bild“) hin. Das wäre der Beleg für das Heftkonzept, das Editorial (S. 2) und Impressum (S. 56) behaupten.

**A4. Prompt-Kästen S. 23–24, 25, 26, 44–49 (alle Spiele-Prompts, SKILL.md, Befehle).**
Mängel im Einzelnen:
- Der Prompt hat keine Fläche, nur zwei dünne Linien und eine Kennzeile in 6 pt Violett („PROMPT 1: STOLLENLICHT“). Man erkennt nicht, dass das der kopierbare Kern des Beitrags ist.
- Schrift in JetBrains Mono, geschätzt 7,2 bis 7,5 pt, dicht in einem Block ohne Absätze. Unter der Mindestgröße für Lesetext (9 pt, Kasten 8,6 pt).
- Prompts reißen über Seiten: SKILL.md S. 23/24 (Schritte 1–3 unten auf S. 23, 4–7 oben auf S. 24), Prompt 4 S. 47/48. Prompt 5: Kennzeile steht allein am Fuß von S. 48, der Text auf S. 49.
Vorschlag: Prompt als eigener Kasten in `mvink` (Schwarz) mit Papier-Schrift, Kastentitel in Orange (`mvlime` heißt dieses Heft Orange), Mono 8,6 pt, Zeilenabstand 12,2 pt, Innenabstand 7 mm. Pro Absatz („Die Welt:“, „Kernmechanik:“, „Umfang:“, „Technik:“, „Steuerung:“, „Das Spiel ist fertig, wenn …“) eine eigene Zeile mit Vorlauf (Stichwort fett). `\begin{prompt}` als nicht trennbare Box (`\nopagebreak`/`tcolorbox` ohne `breakable`), Prompt 4 und 5 jeweils auf eine Seite. Kennzeile „PROMPT 1 · STOLLENLICHT · ZUM KOPIEREN“. Damit steigt der Platzbedarf um rund 20 %, deshalb siehe E1 (Kürzen statt Verkleinern).

**A5. Marker-Missbrauch S. 44, 46, 47, 48, 49: „Der Test.“ ist als Lime-/Orange-Marker hinterlegt.**
Das Manual erlaubt den Marker nur für Zahlen. Fünfmal derselbe Marker als Laufkopf wirkt wie ein Link-Button. Vorschlag: Marker entfernen, „Der Test.“ und „Stolperstein.“ als fette Läufer (wie auf S. 50 „Frei.“) setzen. Marker bleiben für 7,2 Mio. (S. 30), 42,2 % (S. 6), 46,5 % (S. 33), 12/46 % (S. 36).

### B. Leere und halbleere Seiten (Seitendramaturgie)

Gefüllt zu weniger als 55 %: S. 8 (45 % leer, Text endet in der Mitte), S. 9 (Kästen enden bei etwa 55 %, darunter 45 % frei), S. 10 (35 % leer), S. 12 (55 % leer), S. 17 (55 % leer), S. 28 (40 % leer), S. 34 (50 % leer), S. 41 (40 % leer), S. 50 (45 % leer), S. 51 (65 % leer), S. 55 (50 % leer, Quellen), S. 21 (unteres Drittel leer). Leichter Verlust: S. 19 (15 %), S. 37 (15 %), S. 46 (15 % am Fuß). Der Leitsatz „Lesekomfort geht vor Textmenge“ heißt nicht, dass Umbruchreste stehen bleiben. Konkrete Vorschläge:

**B1. S. 8–9–10–11–12 (Report Kreativ).** S. 8 hat Platz für einen der Kästen (rund 345 px = 108 mm frei, der Kasten „Für den ersten Nachmittag“ ist etwa so hoch). Vorschlag: Kasten „Für den ersten Nachmittag“ unten auf S. 8 (volle Satzbreite, Spalten nebeneinander), dann „Was wir nicht wissen“ ganz oben auf S. 9 und darunter „Acht Werkzeuge“ mit Kopf und erster Steckbriefreihe. Steckbriefe laufen dann S. 9–11, S. 12 entfällt (oder trägt ein Bild, siehe C1). Damit schrumpft die Strecke um eine Seite, und das Heft hat 56 Seiten (Rückseite dann gerade, Umschlag prüfen).

**B2. S. 17–18 (Essay).** S. 17: 55 % frei. S. 18: drei schwarze Kästen mit ungleicher Höhe (Unterkanten bei 797, 565, 590 px), Rest leer. Vorschlag: Die drei Kästen auf S. 17 unter dem Textende setzen (Seite 17 hat 560 px Platz, der höchste Kasten braucht rund 720 px, also kürzen: „Was das Recht sagt“ ist mit 170 Wörtern Höchstgrenze am Limit, auf 130 kürzen), oder S. 17 mit einem ganzseitigen Band füllen, etwa „Lea und der Agent: drei Entscheidungen im Protokoll“ als freistehende Grafik, und die Kästen auf S. 18 auf gleiche Unterkante bringen (`\raggedbottom` aus, Kästen mit fester Höhe).

**B3. S. 28 und 34 (Schreibassistent, Bildung).** Beide Seiten bestehen nur aus zwei ungleich hohen schwarzen Kästen auf Papier, darunter leer. Das Muster steht auch auf S. 9, 18, 37 und 51 (fünfmal). Vorschlag: Je zwei Kästen gleich hoch halten (Text so kürzen, dass die Höhe passt), darunter ein halbseitiges generatives Bild (Restbild-Regel: mindestens 45 mm frei, hier etwa 100 mm), oder die Kästen auf die vorangehende Textseite (S. 27 hat 15 % frei, S. 33 hat 20 % frei) zurückholen und je einen Kasten auf Satzbreite setzen.

**B4. S. 50–51 (Klassiker).** S. 50: Text endet bei 30 %, dann Kasten „Darf man das?“, 40 % leer; S. 51: Kasten „Wem die fünf heute gehören“ und 65 % leer. Vorschlag: S. 51 streichen. Den kleinen Kasten (rund 280 px hoch) unter „Darf man das?“ auf S. 50 setzen, dort sind 45 % frei. Falls die Textmenge zu groß wird, „Wem die fünf heute gehören“ als einspaltiger Streifen (Spieltitel fett, Zeile pro Titel) auf 90 Wörter kürzen.

**B5. S. 41 (Vorstellungsgespräch, Marketing und Kommunikation).** Linke Spalte endet bei 47 % der Seitenhöhe, rechte bei 61 %. Das liegt an der festen Abfolge je Branche. Vorschlag: Spalten ausbalancieren (`\balancecolumns` oder `multicol` mit `\raggedcolsbalancing`), oder die Branche „Marketing und Kommunikation“ auf S. 40 vorziehen (S. 40 ist voll). Besser: Branchen als Streifen mit einem kleinen generativen Piktogramm (je ein Programm-Motiv) und den Rest der Seite für eine Gegenüberstellung „Wer erlaubt was“ (Canva, Anthropic, Ubisoft) nutzen, siehe C3.

**B6. S. 10, 12 (Steckbriefe).** Siehe B1. Wird B1 nicht umgesetzt: S. 12 hat nur zwei Karten (ComfyUI, Unreal), 55 % leer. Dort ein Vergleichsraster setzen: acht Werkzeuge als Tabelle (Zeile je Werkzeug; Spalten „Installation: Add-on / Terminal / nichts“, „Konto nötig“, „Vorwissen: leicht / mittel / hoch“ als drei Punkte). Das ist der Schnell-Überblick, der im Text bisher fehlt.

**B7. S. 55 (Quellen) 50 % leer, S. 56 (Impressum) mit freier rechter Spalte oben.** Hinnehmbar, aber S. 54/55 haben zwei Spalten mit 6 pt Mono, die URLs brechen mitten im Wort („…/ai-prompting-gets-…“). Vorschlag: Aufteilung in zwei gleich lange Seiten, URL-Umbrüche an „/“ und „-“ zulassen, Bundeslinks (`\url` mit `\sloppy`) statt `\texttt` ohne Umbruchhilfe.

### C. Textwüsten ohne Bild und ungenutzte Grafik-Chancen

**C1. S. 5–8 (Report Kreativ, vier Textseiten in Folge).** Nur Randspalten-Kleingrafiken (42,2 % / 25,6 %, 0 von 9, GitHub-Sterne). Der Text enthält Dinge, die man zeigen könnte: Vergleich Zugänge (Add-on / Skriptsprache / MCP) und der Blender-Foundation-Zitat-Kasten. Vorschläge:
1. S. 6, oben über den zwei Textspalten: Bildband von Seitenrand zu Seitenrand, Höhe 55 mm, generatives Motiv „Wie viele Regler ein Agent bedient“ (Raster mit hervorgehobenen Reglern), Unterschrift in der Randspalte. Muster dann wechselt zwischen S. 5 (kein Bild) und S. 6 (Band).
2. S. 5: Der Absatz „So läuft die Steuerung“ erklärt MCP als „USB-C für Programme“, das ist die klassische Diagramm-Stelle: kleine Grafik (Agent → MCP → Blender/TouchDesigner/Ableton) in der Randspalte, 40 mm breit, in Orange und Weiß.
3. S. 7: Die drei Praxisversuche (SceneActBench 50,2 / 48,9, Unreal-Stadt, Reaper-Studie) als Balkengrafik im Randspaltenstil.

**C2. S. 14–17 (Essay, vier Textseiten in Folge nach dem Opener).** Kein Bild, kein Gesprächskasten, nur drei Zitate in der Spalte. Das Layout ist zudem pro Seite fast identisch (Randspalte frei, zwei Spalten). Vorschläge:
1. S. 15, unter dem Zwischentitel „Alte Fragen“ und über „Was Studien zeigen“: Gegenüberstellung „Zwei Künstler, zwei Haltungen“ (Tyler Hobbs / Memo Akten / Sol LeWitt / Harold Cohen) als zweispaltige Tabelle mit je einem Satz Position. Das erspart etwa 60 Wörter Fließtext.
2. S. 15: Die Studienlage („52 Personen“, „60 Personen“, „21 Sitzungen“) als Streifen mit Punktgrafik, ein Punkt gleich eine Person; Quelle unter dem Streifen, Vorbehalt „Preprint“ im Text.
3. S. 16: Das Zitat „As clay is to a potter…“ steht schon, dafür Bildband 45 mm über „Den Anteil zeigen“ mit dem Netzwerk aus dem Opener (zweites Motiv, kein Duplikat: anderes Programm).

**C3. S. 30–33 (Report Bildung, vier Textseiten).** Auch hier Randspalten-Balken (Geld, Arbeitsmarkt USA/Deutschland, KI-Nutzung) und ein Zitat, sonst Fließtext. Der Text hat viele vergleichbare Zahlen, die als Band schneller wirken: Digitalpakt Schule (5 Mrd. zugesagt, 4,76 Mrd. gebunden, 1,88 Mrd. abgeflossen) als dreiteiliger Balken über zwei Spalten (maßstäblich), die Wer-sagte-was-Liste (Altman, Karp, Zuckerberg, Musk, Suleyman) als Tabelle „Wer / Sagte / Wann / Was daran stimmt“ auf S. 31 statt vier Absätzen. Außerdem: Auf S. 31 hängt die Randspalte zu tief (Überlauf, A2). Verlegen Sie das Zitat „a one way door“ und die beiden Grafiken so, dass auf jeder Seite höchstens zwei der Elemente Zitat/Kasten/Grafik stehen (Manual Abschnitt 4; S. 31 hat Grafik USA, Grafik Deutschland, Zitat = drei).

**C4. S. 36–41 (Vorstellungsgespräch, sechs Seiten ohne Bild nach dem Opener).** Das ist die längste bildlose Strecke im Heft. Ab S. 38 vier Seiten in Folge dasselbe Muster (zweispaltig, Karte = Kennzeile + Frage + „Zielt auf“ + Antwort, schwarzer Branchen-Balken). Vorschläge:
1. S. 36: Das erste Absatzpaar (Canva, Anthropic, Ubisoft) als Gegenüberstellung in drei Spalten: „Wer erwartet KI“ / „Wer verbietet KI“ / „Was zählt“. Weniger Fließtext, schneller Überblick, spart Platz für ein Bild.
2. S. 38–41: Zwischen den Branchen mindestens einmal ein Bildband (Höhe 40 mm, generatives Streifenmotiv pro Branche, in sechs Varianten) und die „Zielt auf“-Zeile in `mvgrey` (nur Quellenzeile) vermeiden; sie ist Nutzwert und gehört in Schwarz, in Inter 8,8 pt, nicht in 6,2-pt-Violett.
3. Die Karten haben Platz um sich, die Seiten brauchen Abwechslung: Eine Seite als „Top 6“ (sechs Fragen, die in jeder Branche kommen) in großem Satz (Playfair 17 pt, nummeriert), das ergibt einen lauten Ruhepunkt.
4. S. 37: Kasten „Drei Sätze, die man besser lässt“ ist das Beste der Strecke, aber die beiden Kästen haben ungleiche Höhe (Unterkanten 800 und 625 px).

**C5. S. 43–49 (Klassiker).** Positiv: Bildschirmfotos auf S. 44, 45, 47, 48, 49 tragen die Strecke. Aber S. 43 ist eine reine Textseite (400 Wörter, kein Bild), und die Bilder haben immer dieselbe Anordnung (Foto links, Unterschrift rechts mit violettem Strich, Text darunter) auf S. 44, 45, 47, 48, 49, also fünfmal hintereinander. Vorschlag: Auf S. 46 das Foto als Band von Rand zu Rand (Flussfehde-Karte, sehr farbig), auf S. 48 als schmales Hochformat in der Randspalte, auf S. 45 zwei Fotos nebeneinander (Kampfrunde und Stadtplan).

### D. Typografie, Lesbarkeit, Bildschirmfotos

**D1. Cover, S. 1.** Die Botschaft ist in drei Sekunden lesbar: Titel, Titelthema, Störer. Aber:
- Das Bildmotiv beginnt direkt unter „Viewed“; die Orange-Linie schlingt sich bei x ≈ 360–440 px bis etwa 10 px unter die Grundlinie von „Viewed“ (Buchstaben „e“ und „d“). Das ist keine Überlappung, aber eine Beinahe-Berührung in derselben Farbe (Orange auf Orange). Vorschlag: Bildmotiv 8 mm nach unten schieben (Oberkante des Rasters tiefer) oder die Schleife der Linie im Skript um 10 mm absenken; ausdrücklich gegenprüfen, dass die Kurve nirgends in die Zone y < 290 px reicht.
- Die Kennzeile „TITEL · ESSAY“ sitzt als Orange-Plakette genau auf der unteren Bildkante, und die Orange-Linie läuft links darunter weiter; das Kennzeichen wirkt dort schwimmend. Vorschlag: Plakette 6 mm nach unten, auf den schwarzen Grund, Bildkante mit Auslauf.
- Titelthema „Bin ich noch Künstler?“ bricht in drei Zeilen mit großen Wortabständen („Bin ich / noch / Künstler?“). Vorschlag: Schriftgröße so weit reduzieren, dass „Bin ich noch“ in einer Zeile steht (zwei Zeilen), wie auf S. 13.
- Die vier Teaser unten: Überschriften etwa 11 pt, Erläuterung etwa 8 pt. Lesbar, aber klein gegenüber dem Titel. Vorschlag: Teaser-Überschrift 13 pt, Erläuterung 9,5 pt, Teaser-Block 6 mm höher.

**D2. Schriftgrößen unter der Untergrenze.** Mono-Block in Prompt-Kästen (A4), Kennzeile „ZIELT AUF“, „WAS / VON WEM / STAND / VORWISSEN / RISIKO / ADRESSE“ (S. 10–12, 6 pt Violett auf Creme, Kontrast ausreichend, aber an der Grenze), Fußtext Rückseite S. 57 („DIGITALE KUNST · GAMING …“ in etwa 6 pt auf bewegtem Hintergrund). Vorschlag: Steckbrief-Kennzeilen auf 7 pt, Rückseite 7,2 pt und mit 20 % schwarzem Schleier unter dem Text.

**D3. Bildschirmfotos S. 44, 45, 47, 48, 49.**
- Die Fotos sind spielerisch und farbig und beglaubigen die Prompts: gut. Aber die Beschriftungen im Foto (Menüs, Werte) sind bei 80 dpi unlesbar, und das ist beim Druck nicht besser: Bild auf S. 44 misst nur etwa 125 mm Breite.
- Es fehlt ein Rahmen: das dunkle Foto auf S. 44 (Stollenlicht) und S. 48 (Drahtwind) sind schwarz auf Creme, aber die Kante ist hart und ohne Linie; S. 45 (Nebelmarkt) ebenso.
- Unterschriften stehen in der Randspalte, aber S. 44 und 45 lassen ein 40 mm hohes Loch zwischen Linie und Unterschrift (oben leer).
Vorschlag: Fotos in `\fbox` mit 0,4 pt Rahmen `mvline`, Breite mindestens 140 mm (Satzbreite 178 mm, Randspalte bleibt bei Beschriftung), Unterschrift bündig an die Unterkante. In der Unterschrift eine Sprechblase („Was man hier sieht: …“) fett, damit die Aussage ohne Lupe lesbar ist. Ein Ausschnitt-Kasten (Vergrößerung der HUD-Zeile, 50 mm Breite) in der Randspalte macht die unleserlichen Teile lesbar.

**D4. S. 2 (Editorial).** Passabel: Bild und „Vier Regeln“ in der Randspalte. Aber: Die „Vier Regeln“ stehen in Playfair 14 pt, ohne Auszeichnung, wie ein zweiter Fließtext; Text endet bei 72 %, unten leer. Vorschlag: Regeln als nummerierte Zahlen in Orange (große Ziffer 28 pt, Regel 10 pt) mit mehr Abstand; Text so lassen.

**D4b. S. 19 (Acht Fragen).** Orange Quadrate und Frageliste sauber. Aber es gibt keine Antwortfläche und keinen Hinweis, wie man die Fragen selbst beantwortet; ein Hinweis auf Mail oder QR-Code zur Redaktion fehlt, obwohl die Seite sich laut Vorspann „auch an Sie richtet“. Vorschlag: Ein Antwortfeld pro Frage (Linie), ganz unten ein Kasten „Ihre Antwort an die Redaktion“ mit Adresse (anklickbar); Quadrate auf 4 mm vergrößern.

**D5. Seite 24: Zwischentitel „Steckbriefe und vier Befehle“ am Fuß der rechten Spalte mit nur zwei Zeilen darunter.** Vorschlag: `\needspace{4\baselineskip}` vor Zwischentiteln, Schusterjungen und Hurenkinder abschalten (S. 24 Zwischentitel, S. 40 „Games“ mit Vorspann gerade noch ok).

**D6. S. 38–41: Branchenüberschriften („Design und Agentur“, „E-Learning“, „Softwareentwicklung“, „Games“, „Marketing und Kommunikation“) beginnen mitten in der Spalte.** Linke und rechte Spalte sind unterschiedlich hoch, die Abstände zwischen Karten schwanken (S. 39 linke Spalte: Lücke von etwa 75 px vor „E-Learning“). Vorschlag: Karten in fester Höhe (Zeilenraster) oder Abstand zwischen Karten fix 9 mm; Branchenüberschrift jeweils oben in einer Spalte beginnen.

**D7. S. 20–21 (Zahlen).** Starke Seite: großer Orange auf Schwarz, Balken maßstäblich. Aber S. 21: „11 von 14“ bricht in zwei Zeilen („11 von / 14“), der Balken sitzt zwischen Zahl und Text mit anderem Abstand als links; 38.100 und 2.924 haben keinen Balken, 18 auch nicht. Vorschlag: Zahl auf 52 pt verkleinern, dass „11 von 14“ in eine Zeile passt; die Seite so gestalten, dass das untere Drittel nicht leer ist (alle vier Zahlen mit gleichem Aufbau: Zahl, Balken oder Piktogramm, Satz, Quelle). Auf S. 21 Mitte („Sterne … blender-mcp“) die Zahl mit einem kleinen Sterne-Vergleich (blender-mcp 38.100 / TDMCP 152) als maßstäblichen Balken zeigen. „2.924 Zeilen“ als Punktzeile (ein Punkt je 100 Zeilen), das bringt Visualisierung ohne Überfrachtung.

**D8. S. 3 (Inhalt).** Alle Seitenzahlen stimmen mit den Seiten überein (4, 13, 19, 20, 22, 29, 35, 42, 52). Zwei Hinweise: Die Steckbriefe (S. 10) und der Essay-Kasten (S. 18) fehlen im Verzeichnis, obwohl sie Nutzwert haben. Ein Link „Steckbriefe: S. 10“ unter Report Kreativ ergänzen. Die Erläuterung zu 29 („1,22 Milliarden vorgesehen, 7,2 Millionen ausgezahlt“) hat 22 Wörter, genau am Limit.

### E. Weitere Hinweise

**E1. Seitenzahl und Umbruch gemeinsam planen.** Die Vorschläge A4, B1, B3, B4 verschieben den Umbruch. Reihenfolge: zuerst A4 (Prompt-Kästen größer, unteilbar), dann B-Maßnahmen, dann C-Bilder einfügen. Gesamtseitenzahl bleibt vorzugsweise durch vier teilbar (56 oder 60 Seiten); bei 56 entfällt S. 51/52-Leerlauf, bei 60 gibt es Platz für die Bildbänder aus C1 bis C5.

**E2. Dramaturgie.** Das Heft hat laute Opener (alle schwarz), danach vier bis sechs Textseiten und die schwarzen Kasten-Seiten am Ende. Das ist rhythmisch vorhersehbar. Pro Beitrag mindestens einmal einen Ruhepunkt mit einem Satz in 40 pt (Zitat-Seite) oder eine Seite mit nur einem Bild und einer Bildunterschrift (Report Kreativ S. 7 nach der Shell-Warnung; Essay S. 16 nach „As clay is to a potter“).

**E3. Bildkonzept.** Das Konzept trägt: generative Orange-Violett-Weiß-Grafiken, jedes Motiv hat einen Gegenstand (Reglerfläche S. 4, Wellenfelder S. 19, Raster mit Funken S. 29 für Geld, Netzwerk S. 35). Leichte Ähnlichkeit: S. 4 (Gitterfläche) und S. 57 (Strömungslinien) sind verwandt; Rückseite ist dem Cover-Motiv (Linienfeld mit Schleife, S. 1) ähnlich. Das ist als Klammer vertretbar, aber auf S. 57 die Orange-Linie anders führen (nicht als Gegenstück zur Cover-Schleife).

**E4. Interaktive Elemente und Links.** Keine Ankreuzfelder in dieser Ausgabe, keine QR-Codes. Adressen in den Steckbriefen S. 10–12 stehen als Klartext; im PDF müssen sie anklickbar sein, das lässt sich auf den Seitenbildern nicht prüfen. Links im PDF stichprobenartig testen: S. 3 (Seitenzahlen, Titel, Erläuterung führen zum Beitrag), S. 10–12 (acht Adressen), S. 54–56. Das Smartphone-Format ist laut Manual offen, bei den kleinen Mono-Blöcken (Prompts) ist Querformat mit Zoom Pflicht; dort liegt die Lesbarkeitsgrenze.

**E4b. Nutzwert beim schnellen Durchblättern.** Funktioniert gut auf S. 20–21 (Zahlen), S. 10–12 (Steckbrief-Etiketten), S. 38–41 (Frage fett, „Zielt auf“). Nur S. 5–8 und S. 14–17 lassen sich beim Überfliegen nicht erfassen: Zwischentitel plus Zitat reichen nicht, es fehlen Bildunterschriften und Zahlen im Bild (siehe C1, C2).

## Was unbedingt bleiben soll

- Signalorange als dominante Farbe, durchgehend sauber eingesetzt (Cover, Inhalt, Zahlen, Rückseite), und die Orange-Linie als Motivsprache.
- Alle Opener-Bilder, besonders S. 13 (Essay-Opener, ruhig, zentriert), S. 29 (Raster mit Glühpunkten) und S. 35 (zwei Welten, Linien dazwischen).
- Die Zahlenseiten S. 20–21 mit Balken.
- Die Steckbriefe auf S. 10–12 (Was / Von wem / Stand / Vorwissen / Risiko / Adresse): genau der Nutzwert, den die Redaktion verlangt.
- Die Frage-Antwort-Karten S. 38–41 mit der „Zielt auf“-Zeile.
- Die Bildschirmfotos der gebauten Spiele S. 44–49 als Beweis.
- „Selbst gemacht. Mehr oder weniger.“ auf der Rückseite, viel Fläche, eine Botschaft.
- Das Impressum S. 56 mit Offenlegung der KI-Autorschaft.

## Die acht wichtigsten Änderungen (nach Wirkung)

1. A1/A2 beheben: „SEITE ??“ (S. 21), Überlauf der Randspalte (S. 31).
2. A4: Prompt-Kästen schwarz, 8,6 pt, mit Absätzen, unteilbar (S. 23–26, 44–49).
3. B1–B4: halbleere Seiten schließen oder füllen (S. 8, 9, 12, 17, 18, 28, 34, 41, 50, 51, 52).
4. C1–C4: Textstrecken (S. 5–8, 14–17, 30–33, 36–41) mit Bildband, Gegenüberstellung oder Grafik aufbrechen.
5. A3: Werkstatt S. 52 füllen und mit dem Bildkonzept belegen.
6. A5: Marker nur für Zahlen („Der Test.“ auf S. 44–49 entfernen).
7. D1: Cover (Schleife unter „Viewed“, Plakette, Teasergrößen, Titelumbruch).
8. D3: Bildschirmfotos rahmen, größer setzen, Ausschnitt-Vergrößerung für unleserliche Stellen.
