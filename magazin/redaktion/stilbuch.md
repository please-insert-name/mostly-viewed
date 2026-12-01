# Stilbuch „Mostly Viewed"

## Haltung und Ton
- Monatsmagazin für digitale Kultur. Vorbild im Anspruch: Gee, Cinema, brand eins. Klug, konkret, meinungsfreudig, nie akademisch, nie werblich.
- Wir schreiben für neugierige Erwachsene ohne Fachvorwissen. Jeder Fachbegriff wird beim ersten Auftreten in einem Halbsatz erklärt.
- Szenen, Zahlen, Namen statt Behauptungen. Jeder Absatz enthält mindestens eine konkrete Information.
- Humor ja, Häme nein. Urteile werden begründet.
- Verboten: Floskeln („in einer Welt, in der", „es bleibt spannend", „nicht nur, sondern auch" als Dauerfigur), rhetorische Fragenketten, Gedankenstrich-Kaskaden, Dreierlisten als Reflex, Anglizismen ohne Not, Ausrufezeichen, direkte Leseranrede im Plural („ihr").
- Gendern: Doppelpunkt (Künstler:innen), aber sparsam, wo möglich neutrale Formen.
- Zeitform Präsens für Aktuelles, Präteritum für Abgeschlossenes. Stand der Dinge: 1. Dezember 2026. Das Heft erscheint im Dezember 2026.

## Fakten (nicht verhandelbar)
- Es wird ausschließlich verwendet, was im Recherche-Dossier steht. Nichts ergänzen, nichts „aus dem Gedächtnis".
- Im Dossier als unverifiziert markierte Angaben ([?], [UNVERIFIZIERT], NICHT VERIFIZIERT) werden nicht verwendet.
- Nur sekundär belegte Angaben ([S], (S)) werden entweder weggelassen oder ausdrücklich zugeschrieben („laut Billboard", „wie The Art Newspaper berichtet").
- Wörtliche Zitate nur, wenn sie wörtlich im Dossier stehen. Englische Zitate werden ins Deutsche übersetzt und dann als indirekte Rede oder mit „sinngemäß" wiedergegeben, ODER kurz im englischen Original belassen. Niemals ein übersetztes Zitat in Anführungszeichen als wörtlich ausgeben, ohne dass klar ist, dass es übersetzt wurde (Formulierung: „schreibt …, übersetzt:").
- Keine erfundenen Szenen, Personen, Gespräche. Keine Behauptung, die Redaktion sei vor Ort gewesen oder habe etwas gesehen, gehört, gespielt.
- Nicht rechtskräftige Urteile heißen „nicht rechtskräftig". Preprints heißen „Preprint, nicht begutachtet".
- Zahlen exakt wie im Dossier. Dollarbeträge bleiben Dollar.

## Satzkonventionen (LaTeX)
- Geliefert wird ein LaTeX-Fragment (kein \documentclass, kein \begin{document}), UTF-8.
- Anführungszeichen: „so" und ‚so'. Gedankenstrich: – (Halbgeviert mit Leerzeichen). Auslassung: …
- Tausenderpunkt: 28.193. Dezimalkomma: 0,08. Prozent: 50 Prozent (im Fließtext ausschreiben), in Kästen „50 \%".
- Sonderzeichen maskieren: \% \& \$ \# \_ . Keine Fußnoten, keine \url im Fließtext, keine Tabellen außer wenn ausdrücklich verlangt.
- Erlaubte Makros im Fließtext:
  - `\initial{A}{ls im Juli}` am Anfang des ersten Absatzes: erster Buchstabe, dann die nächsten zwei, drei Wörter (werden als Versalien gesetzt).
  - `\zwischen{Zwischentitel}` – kurz, höchstens fünf Wörter, kein Punkt.
  - `\zitat[Quelle der Aussage]{Zitattext}` – herausgestelltes Zitat oder Kernsatz, höchstens 140 Zeichen. Wenn es kein belegtes wörtliches Zitat ist, dann einen prägnanten eigenen Satz aus dem Text nehmen und das optionale Argument weglassen.
  - `\marker{Wort oder Zahl}` – Textmarker, höchstens dreimal pro Artikel.
  - `\emph{…}` für Werktitel.
  - `\begin{kasten}{Titel} … \end{kasten}` – Infokasten, Absätze durch Leerzeile, je Absatz fett eingeleitet mit `\textbf{Stichwort.}`
  - `\schluss` direkt nach dem letzten Satz des Artikels.
- Absätze durch Leerzeile. Keine \\ im Fließtext. Keine eigenen Makrodefinitionen.

## Quellenliste
- Zu jedem Text gehört eine Datei mit nummerierter Quellenliste (Markdown): jede im Text verwendete Tatsachenbehauptung → URL aus dem Dossier.
