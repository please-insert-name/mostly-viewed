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
