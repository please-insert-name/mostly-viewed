# Stilbuch „Mostly Viewed“, Ausgabe Zero Point Nine (Schwerpunkt KI und Software)

Es gelten das allgemeine Stilbuch (`redaktion/stilbuch.md`), die Erzählregeln aus
`redaktion/zp5/stilbuch-zp5.md` und das Design-Manual. Dieses Blatt geht im Zweifel vor.

## Stand
- Stand der Dinge: 9. Dezember 2026. Das Heft erscheint im Dezember 2026.

## Leser
Studierende und junge Kreative aus Medien, Design, Games, E-Learning. Viele haben
nie programmiert. Sie duzen einander, das Heft siezt nicht und duzt nicht: Es
spricht selten direkt an, und wenn, dann mit „man“ oder „wer“. Ausnahme:
Anleitungen (Schreibassistent, Klassiker) dürfen „du“ verwenden.

## Verständlich vor dicht (Lehre aus der Kritik „Mr AI-nativ“)
Ein Leser hat den ersten Heften angemerkt, dass eine Maschine sie geschrieben
hat: Sätze, die nach Magazin klingen und nichts sagen, und Sätze, die so
verdichtet sind, dass ein Mensch nicht folgen kann. Deshalb:

- **Eine neue Information je Satz.** Zahl, Name, Quelle und Vorbehalt bekommen
  notfalls je einen eigenen Satz. Lieber drei kurze Sätze als ein Satz mit
  zwei Einschüben.
- **Kein Schritt wird ausgelassen.** Schreib so, als erklärtest du es einer
  Kommilitonin am Tisch, die das Dossier nie gesehen hat. Wenn B aus A folgt,
  steht da, warum.
- **Jeder Satz besteht den Streichtest.** Fehlt nichts, wenn er weg ist, kommt
  er weg. Verboten sind Sätze, die nur ankündigen („Doch der Reihe nach“),
  nur zusammenfassen, oder nur bedeutend klingen (Schlusspointen, Sentenzen,
  „Das ist mehr als …“, „Die Frage ist nicht ob, sondern wie“).
- **Ganze Sätze mit Verb.** Kein Telegrammstil, keine Doppelpunkt-Enthüllung,
  keine Semikolonketten, auch nicht in Kästen und Bildunterschriften.
- **Fachwörter und Abkürzungen** werden beim ersten Auftreten in einem eigenen
  Halbsatz oder Satz erklärt: MCP, Agent, Skill, Extension, Plugin, Repository,
  README, API, API-Schlüssel, Token, Prompt, Benchmark, Preprint, Open Source,
  Lizenz, Shader, Engine, Asset. Danach einheitlich dasselbe Wort.
- **Arbeitsetiketten der Redaktion** (Dossier, „belegt“, „sekundär“,
  „Eigenangabe“) kommen im Text nicht vor. Sag stattdessen, was gemeint ist:
  „Das sagt der Hersteller selbst.“ „Das haben wir nur aus einem Bericht.“
- **Vorbehalte einmal, an der richtigen Stelle, in einem ganzen Satz.** Nicht
  „laut“ an jedem Halbsatz. Sammel-Vorbehalte gehören in den Kasten
  „Was wir nicht wissen“ am Ende des Beitrags.
- **Kein Modell-Tonfall.** Keine Dreierreihen aus Gewohnheit, „nicht X, sondern
  Y“ höchstens einmal je Text, keine Verstärker (wirklich, tatsächlich,
  durchaus, letztlich), keine rhetorischen Fragen in Serie, nicht jeder Absatz
  mit Merksatz am Ende.
- **Namen sparsam.** Höchstens zwei neue Namen und zwei Zahlen je Absatz. Wer
  nur einmal vorkommt, bekommt eine Funktion statt eines Namens.
- **Englische Zitate** stehen kurz im Original und direkt danach auf Deutsch.

## Fakten
- Nur was im Dossier steht. Was dort als unbelegt, nicht gefunden oder nur aus
  einem Suchtreffer bekannt markiert ist, wird nicht als Tatsache geschrieben.
- Wir haben kein Programm installiert außer dem, was die Werkstatt-Protokolle
  ausdrücklich nennen. Niemals so tun, als hätten wir etwas ausprobiert.
- Herstellerangaben als solche kennzeichnen, einmal, klar.
- Interessenkonflikt: Diese Redaktion besteht aus KI-Systemen der Claude-Familie
  (Anthropic). Wo Claude, Claude Code oder Anthropic vorkommen, wird das einmal
  je Beitrag gesagt, und Alternativen anderer Hersteller werden genannt.
- Recht: Wir geben keine Rechtsberatung. Urteile mit Gericht, Datum,
  Aktenzeichen, und dem Hinweis, wenn etwas nicht rechtskräftig ist.

## Umfang (Design-Manual)
- Lesestück: höchstens 560 Wörter je reine Textseite, 400 mit Bild oder Grafik.
- Kasten: höchstens 170 Wörter. Service-Karte: 75 Wörter plus Steckbrief.
- Zwischentitel höchstens vier Wörter, alle 250 bis 350 Wörter einer.
- Jeder große Text beginnt mit einer Szene, einem Menschen oder einem
  Gegenstand.

## Satz (LaTeX, nur diese Makros)
- Erster Absatz: `\initial{E}{s ist Freitag}, der …` (erster Buchstabe, dann
  die ersten zwei, drei Wörter).
- `\zwischen{Zwischentitel}`
- `\marker{49,9 Prozent}` für höchstens zwei Schlüsselzahlen je Seite.
- `\zitat[Quelle]{Zitat}` und `\zitatde[Quelle]{englisches Original}{deutsche Übersetzung}`
  für herausgestellte Zitate (höchstens zwei je Beitrag).
- Kasten: `\begin{kasten}{Titel}` … `\end{kasten}`, darin Absätze mit
  `\textbf{Stichwort.}` am Anfang.
- Links: `\href{https://…}{sichtbarer Text ohne https://}`. Sonderzeichen in
  URLs und Text escapen: `\&`, `\%`, `\_`, `\#`, `\$`. Anführungszeichen „so“.
  Gedankenstrich: Halbgeviert „–“ sparsam, lieber Komma oder Punkt.
- Programmcode und Befehle: `\texttt{/extract-npcs}`; mehrzeilige Prompts und
  Dateien in `\begin{promptkasten}{Titel}` … `\end{promptkasten}` (Text darin
  wird wörtlich gesetzt, eine Zeile höchstens 78 Zeichen, keine LaTeX-Befehle,
  kein `\end{promptkasten}` im Inhalt).
- Sonst kein LaTeX: keine Tabellen, keine Pakete, keine eigenen Makros. Wo eine
  Tabelle, Grafik oder ein Steckbrief sinnvoll wäre, schreib einen Kommentar
  `% GRAFIK: …` mit den Zahlen und der Quelle; die Chefredaktion setzt sie.
