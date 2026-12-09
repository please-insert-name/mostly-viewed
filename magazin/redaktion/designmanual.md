# Editorial Design Manual „Mostly Viewed“

Stand: Designsystem 2, eingeführt mit Ausgabe Zero Point Five (Dezember 2026).
Technisch umgesetzt in `tex/mostlyviewed.cls` (Grundlage) und `tex/zp5/design.tex`
(Designsystem 2). Ausgabe Zero bleibt im alten System baubar.

Leitsatz: **Lesekomfort geht vor Textmenge.** Passt ein Text nicht, wird gekürzt
oder das Heft bekommt eine Seite mehr. Die Schrift wird nie verkleinert.

## 1. Farben

| Rolle | Name | Wert |
|---|---|---|
| Schwarz | `mvink` | #0B0B10 |
| Papier | `mvpaper` | #F4F0E6 |
| Akzent 1 | `mvlime` | #D6FF3C |
| Akzent 2 | `mvviolet` | #6A3DFF |
| Rubrikfarben | `mvred`, `mvcyan` | #FF3D2E, #12C9BD |
| Grau | `mvgrey`, `mvline` | #6E6A63, #CFC8B8 |

- Farbige Schrift nur für Kennzeilen, Zahlen und Marker. Fließtext und Fragen
  im Interview stehen in Schwarz auf Papier oder Papier auf Schwarz.
- Auf Schwarz sind Kastentitel und Kennzeilen Lime, nie Violett.
- Grau (`mvgrey`) nur für Quellenzeilen und Bildunterschriften, nie für Text,
  der zum Lesen einladen soll.
- Jede Ausgabe darf eine eigene dominante Akzentfarbe und ein eigenes
  Bildkonzept bekommen. Grunddesign, Schriften und Raster bleiben.

## 2. Schrift und Größen

| Element | Schrift | Größe / Zeilenabstand |
|---|---|---|
| Fließtext | XCharter | 10,2 / 14,9 pt |
| Service-Text (Notizen) | XCharter | 10 / 14,4 pt |
| Kalendereintrag, Steckbrief | XCharter, Inter | 9,0 bis 9,4 / 12,2 bis 13,2 pt |
| Vorspann | Playfair Display, aufrecht | 13,4 / 19 pt |
| Zwischentitel | Inter Display ExtraBold | 13,6 pt |
| Überschrift Beitrag | Inter Display Black | 40 pt (Aufmacher 58 bis 66 pt) |
| Kasten, Randspalte | Inter | 8,8 bis 9 / 12,2 bis 13 pt |
| Bildunterschrift | Inter Medium | 7,6 / 10,4 pt |
| Kennzeile | JetBrains Mono, Versalien, gesperrt | 6,4 bis 7,2 pt |
| Zitat in der Spalte / am Rand | Playfair Display kursiv | 17 / 15,5 pt |

- Untergrenzen: Lesetext nie unter 9 pt, Kasten nie unter 8,6 pt,
  Kennzeilen nie unter 6,2 pt. Ausnahme: Quellenverzeichnis (6 pt, anklickbar).
- **Kursive nur gezielt:** für herausgestellte Zitate, das Wort „Viewed“ im
  Titelschriftzug, die Unterzeile des Titelthemas auf dem Cover und die
  Schlusszeile der Rückseite. Nie für Vorspann, Cover-Teaser, Inhaltsverzeichnis, Erläuterungen
  unter Zahlen.
- Blocksatz mit Silbentrennung im Fließtext, Flattersatz in Kästen,
  Randspalte und Steckbriefen.

## 3. Satzspiegel und Raster

- A4, Ränder: innen 17, außen 15, oben 21, unten 23 mm. Satzbreite 178 mm.
- **Lesestück** (Titelgeschichte, Reports, Spezial): Randspalte 40 mm,
  Abstand 6,5 mm, dann zwei Textspalten mit 7 mm Spaltenabstand.
  Die Randspalte bleibt frei für Zitat, Zahl, kleine Grafik oder
  Bildunterschrift. Leer ist sie ausdrücklich erlaubt.
- **Service** (Preprint, Repo-Schau, Kalender): zwei Spalten über die volle
  Breite, 7 mm Spaltenabstand. Dreispaltiger Fließtext ist abgeschafft.
- **Interview:** Hauptspalte 61 Prozent, Seitenspalte 34 Prozent.

## 4. Mindestabstände

- über Zwischentiteln 7,4 mm, darunter 2,8 mm
- vor und nach einem Zitat in der Spalte 7 mm
- vor und nach einem Kasten 8 mm, Innenabstand 7 mm
- zwischen Kopf (Überschrift, Vorspann) und Text 10 mm
- zwischen zwei Service-Einträgen 9 mm
- Auf einer Seite stehen höchstens zwei der Elemente Zitat, Kasten, Grafik.

## 5. Maximale Textmengen je Seitentyp

| Seitentyp | Höchstmenge |
|---|---|
| Lesestück, reine Textseite | 560 Wörter |
| Lesestück mit Bild oder Grafik | 400 Wörter |
| Interviewseite | 450 Wörter einschließlich Seitenspalte |
| Service-Notiz | 75 Wörter plus Steckbrief (Pick: 110) |
| Preprint-Notiz | 190 Wörter plus „Kurz gesagt“ und „Status“ |
| Kasten | 170 Wörter |
| Zahlenseite | vier Zahlen. Ausnahme: ein Übersichtsraster mit bis zu zwölf kleinen Zahlen, höchstens einmal je Heft |
| Cover-Teaser | vier Teaser, je höchstens zehn Wörter Erläuterung |
| Inhaltseintrag | höchstens 22 Wörter Erläuterung |

## 6. Seitenvorlagen

- **Aufmacher:** vollflächiges Bild, Titel unten links, Vorspann aufrecht.
- **Lesestück:** siehe Raster. Je Beitrag wechseln die Bildgrößen:
  ein Bild nur über den Textspalten (Unterschrift in der Randspalte),
  ein Band von Seitenrand zu Seitenrand, höchstens ein Bild in voller
  Satzbreite. Dasselbe Seitenmuster nie öfter als zweimal hintereinander.
- **Interview:** Fragen fett in Schwarz mit farbigem Quadrat, Antworten in
  der Grundschrift, Anmerkungen der Redaktion in der Seitenspalte.
- **Zahlen:** dunkle Doppelseite, vier Zahlen je Seite, Prozentwerte mit Balken.
- **Service:** Kopf, Pick im dunklen Kasten, dann der Hinweis „So lesen Sie
  diese Rubrik“ über die volle Breite, danach Karten. Der Hinweis steht hinter
  dem Pick, damit die erste Seite der Rubrik gefüllt ist.
  Jede Karte hat einen Steckbrief: Preprint „Kurz gesagt / Status“,
  Repo-Schau „Kann / Für wen / Vorwissen“. Kalender mit Kennzeichen
  Kostenlos, Online, Ermäßigt, Frist, nur wo der Veranstalter es angibt.
- **Werkstatt:** helle Schrittfolge, danach dunkle Seiten für Zahlen und Grenzen.
- **Rückseite:** wenige Elemente, eine Botschaft, viel Fläche.

## 7. Bild und Grafik

- Ein Bild muss etwas zeigen, das der Text behauptet oder pointiert.
  Bilder, die nur Fläche füllen, entfallen. Freie Fläche ist besser.
- Kein Motiv zweimal im Heft.
- Ein Bild am Ende eines Beitrags (Restbild) steht nur, wenn mindestens
  45 mm Höhe frei sind. Sonst bleibt die Fläche leer.
- Der Kalender beginnt mit einer Jahresleiste der Pflichttermine.
- Stehen in einem Absatz zwei oder mehr vergleichbare Zahlen, wird geprüft,
  ob sie als Grafik in die Randspalte oder als Band über die Seite gehören.
  Balken sind maßstäblich. Jede Grafik nennt ihre Quelle und, wo nötig,
  den Vorbehalt aus dem Text.
- Grafiken enthalten nur Zahlen, die auch im geprüften Text stehen.

## 8. Störelemente

- Marker (Lime hinter Schwarz): höchstens zwei je Seite, nur für Zahlen.
- Störer auf dem Cover: einer, rund, mindestens 38 mm.
- Zitate in der Randspalte: höchstens eines je Seite.
- QR-Codes nur, wenn sie zu einem besprochenen Gegenstand führen; im PDF ist
  dieselbe Adresse zusätzlich anklickbar.

## 9. Digitales Format

- Inhaltsverzeichnis: Seitenzahl, Titel und Erläuterung führen per Klick zum
  Beitrag. Jedes Sprungziel bekommt einen eigenen Anker (`\ziel{…}`).
- Adressen von Studien, Projekten und Quellen sind anklickbar.
- Das Heft ist für A4 und große Bildschirme gesetzt. Auf dem Smartphone ist
  es nur im Querformat mit Zoomen lesbar. Eine eigene Fassung für kleine
  Bildschirme gibt es noch nicht. **Offen.**

## 10. Visuelle Schlusskontrolle

Vor jeder Freigabe, am fertigen PDF, Seite für Seite:

1. Keine überlaufenden Seiten (Protokoll: kein „Overfull \vbox“), keine
   einzelnen Zeilen auf einer neuen Seite.
2. Untergrenzen der Schriftgrößen eingehalten, keine graue oder farbige
   Schrift auf Bild oder Farbfläche ohne Kontrast.
3. Höchstmengen aus Abschnitt 5 eingehalten.
4. Seitenmuster wechseln, Bildgrößen wechseln, kein Füllbild.
5. Jede Grafik gegen den Text geprüft (Zahl, Quelle, Vorbehalt).
6. Links geprüft: Inhaltsverzeichnis führt auf die richtigen Seiten,
   Stichprobe der Quellenlinks.
7. Prüfrolle „Miss Marketing“ (`redaktion/pruefer/miss-marketing.md`) hat das
   Heft gesehen, ihr Protokoll liegt unter `pruefung/`.
8. Prüfrolle „Mr AI-nativ“ (`redaktion/pruefer/mr-ai-nativ.md`) hat die Texte
   der gesetzten Fassung gelesen, ihr Protokoll liegt unter `pruefung/`.
9. Leserpanel hat das Heft gesehen.
