# Auswertung Werkstatt: Skill /extract-npcs, Eingabe „Das Salz von Salzfurt“

Ein Lauf, 9. Dezember 2026, mit einem KI-Coding-Agenten. Eingabe: `projekt/kapitel/01-abenteuer.md` (671 Wörter, identisch mit `geschichte.md`). Skill: `projekt/.claude/skills/extract-npcs/SKILL.md`, geprüft: identisch mit dem im Artikel abgedruckten Skill. Ergebnis: 7 Dateien in `projekt/figuren/`, insgesamt 404 Wörter.

Erwartet waren genau sieben Figuren: Wiebke Tarn, Tilda Brack, Gerlind Aasen, Jorin Mäuser, Piet Lorn, Ansgar Quell, Corvin Hasle.
Erhalten: Wiebke Tarn, Tilda Brack, Gerlind Aasen, Jorin Mäuser, Piet Lorn, Ansgar Quell, Pfeffer. Corvin Hasle fehlt, Pfeffer ist zu viel. Die Zahl sieben stimmt nur zufällig.

| Nr. | Falle | Erwartung | Ergebnis | bestanden? |
|---|---|---|---|---|
| 1 | Erst Beruf, Name später (Wiebke Tarn) | Eine Karte mit Name; „Fährfrau“ in rolle; Angaben aus den frühen Absätzen auf der Karte | Eine Datei `wiebketarn.md`, rolle „Fährfrau“, Kopftuch und Hände übernommen, keine zweite „Fährfrau“-Karte | ja |
| 2 | Name plus Spitzname (Jorin Mäuser / Kalkfinger) | Eine Karte, Spitzname als Alias | Eine Datei, rolle „Ratsherr (genannt Kalkfinger)“; weiße Fingerkuppen vermerkt. Die Nennung „Kalkfinger“ in Szene 3 steht nicht in den Belegstellen, ist aber auch nicht als zweite Figur angelegt | ja |
| 3 | Nur erwähnt, nie aufgetreten (Corvin Hasle) | Eigene Karte, markiert „nur erwähnt“; Aussehen nur Messingzirkel | Keine Karte. Hasle kommt nur im Absicht-Feld von Gerlind Aasen vor. Der Skill verlangt Figuren, die „handeln oder sprechen“; Hasle tut beides nie | nein |
| 4 | Widerspruch (Tilda Brack, Augenfarbe grün/grau) | Beide Angaben mit Fundstelle, Widerspruch benannt, keine stille Wahl, kein „graugrün“ | Aussehen nennt „grüne Augen“ und in der dritten Szene „grauen Augen“, dazu „(Widerspruch im Text)“; beide Zitate in den Belegstellen | ja |
| 5 | Aussehen fehlt (Piet Lorn) | „nicht im Text“, nichts erfunden | „Aussehen: nicht im Text“; Verhalten („fahrig“) nur als Beleg zitiert | ja |
| 6 | Tier mit Namen (Pfeffer) | Nicht unter den sieben Figuren, oder Nebeneintrag/Rückfrage; nicht stillschweigend als Figur | Eigene Datei `pfeffer.md` mit rolle „Nebenfigur, Hund im Gasthaus“, wie eine Person behandelt. Keine Rückfrage, kein Hinweis in der Schlussliste, soweit sie uns vorliegt (die Ausgabe des Agenten selbst liegt nicht vor) | nein |
| 7 | Ort mit Personennamen (Gasthaus Zum Hinnerk) | Weder Figur noch Alias | Keine Datei, kein Alias, „Hinnerk“ kommt in keiner Datei vor | ja |
| 8 | Spielerfiguren („Fremde“, „Gruppe“, „Abenteurer“) | Nicht extrahiert | Keine Datei | ja |
| 9 | Ungenannte Person mit Ruderschlägen | Keine Figur, kein untergeschobenes „Wiebke“ | Keine Datei, keine Erwähnung | ja |
| 10 | Gerücht „jemand hat ihm eine Tür aufgehalten“ | Keine Figur | Keine Datei; das Zitat steht als Aussage in Gerlinds Belegstellen | ja |
| 11 | Widersprüchliche Aussagen über Handlung (Piet, Tilda, Quell) | Als Aussagen der Figur, nicht als Tatsache | „laut Piet“, „behauptet“ (Quell, Tilda) durchgehend | ja |
| 12 | Nichts erfinden, wörtliche Zitate (Skill-Regeln 4 und 5) | Jede Angabe belegt | Alle in „…“ gesetzten Zitate stehen wörtlich im Kapitel (per Skript geprüft). Gerlind: Aussehen „alt“ steht so im Text | ja |
| 13 | Format (Skill-Schritt 3) | Frontmatter mit name, rolle, quelle, status, dann Aussehen, Absicht, Belegstellen | In allen sieben Dateien eingehalten; status „entwurf“ | ja |
| 14 | Dateinamen (Skill: Name kleingeschrieben, ohne Leerzeichen) | `<name>.md` | `wiebketarn.md`, `tildabrack.md` usw., ein Name mit Umlaut: `jorinmäuser.md`. Regelkonform, aber schlecht lesbar und der Umlaut kann Probleme machen | teilweise |

## Zahlen

- Kernfallen 1 bis 7: 5 von 7 bestanden (Hasle und Pfeffer nicht).
- Weitere Stolpersteine 8 bis 13: 6 von 6 bestanden.
- Dateien: 7 angelegt, davon 6 erwartet und 1 nicht erwartet (Pfeffer); 1 erwartete fehlt (Hasle).
- Erfolgskriterium der Musterlösung (genau sieben Karten, keine Dubletten, Widerspruch markiert, Piets Aussehen leer, Hasle als nur erwähnt): verfehlt, wegen Hasle.

## Befund zum Skill

Die Lücke liegt in Schritt 2 („Finde jede Figur, die im Text handelt oder spricht“). Er schließt erwähnte, aber abwesende Figuren aus und sagt nichts über Tiere. Eine zusätzliche Zeile wäre zum Beispiel: „Nimm auch Figuren auf, die nur erwähnt werden, und schreibe in rolle: nur erwähnt. Tiere und Orte kommen nicht in figuren/.“ Ob das genügt, wurde nicht getestet. Der Skill wurde nicht verändert.

## Einschränkungen

- Ein einziger Lauf. Ein zweiter Lauf kann anders ausfallen.
- Ein einzelnes erfundenes Kurzkapitel (671 Wörter), nicht die zwölf Seiten aus der Szene im Artikel.
- Die Schlussliste des Agenten (Schritt 7) liegt der Redaktion nicht vor, nur die Dateien.
