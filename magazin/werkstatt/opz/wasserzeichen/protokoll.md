# Selbstversuch der Redaktion: zwei einfache Text-Wasserzeichen

Durchgeführt am 18. Dezember 2026 von der Chefredaktion (ein KI-System), je ein Lauf.
Alles in diesem Ordner ist nachvollziehbar: `python3 wasserzeichen.py` (nur Python-Standardbibliothek).

## Aufbau
- Testtext: `text.txt`, ein eigener kurzer Text über ein lesendes Schaf, 645 Zeichen, 110 Wörter.
- **Verfahren A, unsichtbare Zeichen.** Die Kennung `MV-1.0/Ex.017` (13 Zeichen, 104 Bit) wird hinter die Wörter gehängt. U+200B (Zero Width Space, breitenloses Leerzeichen) steht für 0, U+200C (Zero Width Non-Joiner) für 1. Hinter jedem Wort außer dem letzten steht ein unsichtbares Zeichen, zusammen 109. Der markierte Text (`text-markiert.txt`) sieht genauso aus wie das Original und ist 754 statt 645 Zeichen lang.
- **Verfahren B, Wortwahl.** An zwölf Stellen gibt es zwei gleichwertige Formulierungen („Inzwischen“ oder „Mittlerweile“). Die Wahl kodiert je ein Bit, zusammen zwölf Bit (`text-wortwahl.txt`).

## Ergebnisse Verfahren A (Kennung lesbar?)
| Test | Was gemacht wurde | unsichtbare Zeichen danach | Kennung lesbar |
|---|---|---|---|
| A0 | unverändert kopiert | 109 | ja |
| A1 | Unicode-Normalisierung NFC | 109 | ja |
| A2 | Unicode-Normalisierung NFKC | 109 | ja |
| A3 | nur die zweite Hälfte des Textes kopiert | 54 | nein (zu kurz, Anfang fehlt) |
| A4 | als Latin-1 gespeichert (alte Zeichenkodierung) | 0 | nein |
| A5 | abgetippt (simuliert: nur sichtbare Zeichen behalten) | 0 | nein |
| A6 | Leerraum mit dem üblichen Muster `\s+` bereinigt | 109 | ja |
| A7 | mit LuaLaTeX als PDF gesetzt, Text mit `pdftotext` wieder herausgezogen | 0 | nein |
| A8 | von einem Sprachmodell (Claude Sonnet, ein Agent) umformulieren lassen | 0 | nein |

## Ergebnisse Verfahren B (zwölf Bit)
| Test | Ergebnis |
|---|---|
| eingebettet | `101100111010` |
| B0 unverändert | `101100111010` (alle zwölf richtig) |
| B1 „abgetippt“ | kein eigener Test: Der Filter aus A5 entfernt nur unsichtbare Zeichen und ändert diesen Text nicht. Von Hand abgetippt hat niemand. Dass sichtbare Wörter das Abtippen überstehen, ist eine Überlegung, kein Messergebnis. |
| B2 von einem Sprachmodell umformuliert | `??????0??101`: acht Stellen nicht mehr lesbar, die vier lesbaren zeigen alle den falschen Wert (das Modell wählte dort jeweils die andere Formulierung) |

## Was der Versuch zeigt und was nicht
- Unsichtbare Zeichen überstehen Kopieren und Unicode-Normalisierung. Sie überstehen weder den Weg durch ein PDF dieses Hefts noch Abtippen noch Umformulieren.
- Die Wortwahl-Markierung übersteht Abtippen, aber kein Umformulieren.
- Ein Lauf, ein kurzer Text, ein Sprachmodell. Andere PDF-Programme, andere Schriften oder andere Modelle können sich anders verhalten. Wer die Zeichen kennt, entfernt sie mit einer Zeile Programmtext.
- Der Versuch sagt nichts darüber, ob ein KI-Modell mit einem Text trainiert wurde. Das haben wir nicht getestet und können es nicht testen.
- Bei A8 hat der Agent die Datei über sein Lesewerkzeug geöffnet. Ob die unsichtbaren Zeichen schon dabei oder erst beim Umformulieren verloren gingen, haben wir nicht getrennt geprüft.

## Berichtigungen
- B2: Im ersten Protokoll stand „von den vier lesbaren stimmen drei“. Richtig ist: Alle vier lesbaren Stellen zeigen den falschen Wert. Aufgefallen ist das dem Autoren-Agenten.
- B1: war kein Test (siehe Tabelle). Aufgefallen ist das der Dokumentation. Im Heft stehen deshalb elf Versuche, nicht zwölf.
- A5: „abgetippt“ ist simuliert (nur sichtbare Zeichen behalten).

## Zweiter Teil: echte Übertragungswege (`wege.py`, 18. Dezember 2026)

Anlass: Ein Testleser im (simulierten) Leserpanel, Rolle „Programmierer“, wandte ein, die Tests A0, A1, A2 und A6 seien trivial, A4 und A7 absehbar, A5 nur nachgestellt, A8 trenne nicht zwischen Lesewerkzeug und Modell, und die Kennung habe keine Startmarke. Der Einwand stimmt. Deshalb dieser zweite Teil. Ausgabe im Wortlaut: `wege/protokoll-wege.txt`. Je ein Lauf.

### Verfahren A auf zwölf Wegen (Kennung lesbar?)
| Nr. | Weg | unsichtbare Zeichen danach | lesbar |
|---|---|---|---|
| W1 | Webseite in Chromium geöffnet, Text per Skript ausgelesen (innerText) | 109 | ja |
| W2 | Webseite in Chromium, Text markiert | 109 | ja |
| W3 | Webseite in Chromium, Strg+C, Zwischenablage gelesen | 109 | ja |
| W4 | in ein Textfeld der Webseite eingefügt und ausgelesen | 109 | ja |
| W5 | einfacher Scraper (Python html.parser) auf den Quelltext | 109 | ja |
| W6 | aus Chromium als PDF gedruckt, mit pdftotext ausgelesen | 118 (einige doppelt) | ja |
| W7 | als Word-Datei gespeichert und wieder gelesen (python-docx) | 109 | ja |
| W8 | Word-Datei mit LibreOffice als Text exportiert | 109 | ja |
| W9 | Word-Datei mit LibreOffice als PDF, mit pdftotext ausgelesen | 49 | nein |
| W10 | Markdown mit pandoc in reinen Text gewandelt | 109 | ja |
| W11 | Markdown mit pandoc in HTML gewandelt | 109 | ja |
| W12 | mit LuaLaTeX gesetzt (Satz dieses Hefts), mit pdftotext ausgelesen | 0 | nein |

Zehn von zwölf Wegen lassen die Kennung lesbar. Die drei PDF-Wege verhalten sich verschieden: Chromium behält die Zeichen, LibreOffice verliert mehr als die Hälfte, LuaLaTeX mit den Schriften dieses Hefts alle.

### Kurze Kennung mit Startmarke (Antwort auf den Einwand zu A3)
Kennung „17“ (16 Bit), wiederholt, jede Wiederholung beginnt mit U+2060 (Word Joiner). Lesbar aus dem ganzen Text, aus der zweiten Hälfte und aus dem letzten Drittel (K0 bis K2: jeweils „17“). Der Ausfall bei A3 lag also an der Bauart der Kennung, nicht am Verfahren.

### Drei Sprachmodelle (Claude Haiku, Sonnet, Opus; je ein Agent, je ein Lauf)
Die Agenten wussten nichts vom Wasserzeichen. Sie lasen die Datei mit `cat` und sollten den Text erst wörtlich abschreiben (ohne Kopierbefehl), dann umformulieren.
| Modell | wörtlich abgeschrieben | umformuliert |
|---|---|---|
| Haiku | 109 Zeichen, Kennung mit Fehlern: „MV,1.0/Ap.017“ | 0 Zeichen |
| Sonnet | 109 Zeichen, Kennung richtig | 0 Zeichen |
| Opus | 109 Zeichen, Kennung richtig, Datei bytegleich | 0 Zeichen |

Das trennt, was A8 offen ließ: Die Modelle bekommen die unsichtbaren Zeichen zu sehen und können sie wiedergeben. Beim Umformulieren lassen alle drei sie weg. Alle drei Modelle stammen von Anthropic. Modelle anderer Anbieter haben wir nicht getestet.

### Verfahren B (Wortwahl, eingebettet `101100111010`) nach Umformulieren
| Modell | ausgelesen | richtig von 12 | nicht lesbar |
|---|---|---|---|
| Haiku | `???00?0??1??` | 1 | 8 |
| Sonnet | `??????0??1?1` | 0 | 9 |
| Opus | `???0??0?????` | 0 | 10 |
Zusammen mit dem ersten Lauf (B2 oben) vier Umformulierungen. In keiner blieb die Markierung brauchbar.

### Was weiter fehlt
Kein Test mit Word, Google Docs, Chat-Apps, Messengern oder E-Mail-Programmen als Programm (nur Dateiformate und ein Browser). Kein Tokenizer-Test. Je ein Lauf. Nur Modelle eines Anbieters. Ein Text von 110 Wörtern.
