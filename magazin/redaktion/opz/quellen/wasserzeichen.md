# Belegliste: Wasserzeichen (Werkbank, Ausgabe One Point Zero)

Texte: `tex/opz/artikel/wasserzeichen.tex`, `wasserzeichen-kasten.tex`, `tex/opz/seiten/wasserzeichen-versuch.tex`.
Faktenquelle: Dossier `redaktion/opz/recherche/04-wasserzeichen.md` (Abk. D) und Protokoll des Selbstversuchs `werkstatt/opz/wasserzeichen/protokoll.md` (Abk. P) samt `wasserzeichen.py` (Abk. S). Der eigene Test, den das Dossier in 2.2.1 beschreibt, wird im Text nicht verwendet.
Status-Spalte: Status laut Dossier; bei P und S "Redaktionsversuch"; "Stilbuch" und "Begriffserklärung" sind Aussagen ohne Dossier-Beleg, siehe Anmerkungen am Ende.

| Nr. | Aussage im Text (wörtlich oder knapp) | Quelle (URL) | Status laut Dossier |
|---|---|---|---|
| 1 | Der Testtext erzählt von einem Schaf, das lesen kann; hinter jedem Wort außer dem letzten steht ein unsichtbares Zeichen, zusammen 109 | P (`werkstatt/opz/wasserzeichen/protokoll.md`), Aufbau | Redaktionsversuch |
| 2 | Kennung `MV-1.0/Ex.017`; U+200B = 0, U+200C = 1 | P, Aufbau; S, Zeile 14 und 72. Das erste Zeichen "M" (01001101) ergibt hinter Wort 1 eine 0 (U+200B), hinter Wort 2 eine 1 (U+200C) | Redaktionsversuch |
| 3 | Unicode ist die weltweite Liste, die jedem Zeichen eine feste Nummer gibt | Begriffserklärung, keine Quelle im Dossier | Begriffserklärung |
| 4 | U+200B heißt Zero Width Space (breitenloses Leerzeichen); beide Zeichen haben keine Breite, der markierte Text sieht aus wie das Original | P, Aufbau (Zero Width Space; "sieht genauso aus wie das Original") | Redaktionsversuch |
| 5 | Ein Wasserzeichen sichert kein Urheberrecht, das entsteht mit dem Werk ohne Markierung; eine Markierung kann höchstens einen Nachweis erleichtern, nur unter Bedingungen | D 1 Nr. 1, 2.0; https://www.gesetze-im-internet.de/urhg/__44b.html (nur für § 44b) | belegt (Einordnung im Dossier) |
| 6 | Gerichtsfest ist keines der Verfahren von selbst | D 2.0 ("Gerichtsfeste Beweise sind das nicht von selbst") | Einordnung Dossier |
| 7 | Vier Gruppen: Modell markiert, eigene Markierung, Herkunftsnachweis ohne Eingriff, maschinenlesbarer Vorbehalt | D 2.0, Tabelle | Einordnung Dossier |
| 8 | Training = Sprachmodell wird mit riesigen Textmengen gefüttert, bis es Sprache nachbilden kann | Begriffserklärung, keine Quelle im Dossier | Begriffserklärung |
| 9 | Ein Token ist ein Wortstück, meist ein Wort oder ein Teil davon | Begriffserklärung, keine Quelle im Dossier | Begriffserklärung |
| 10 | Verfahren Kirchenbauer et al. 2023: vor jedem Wort wird anhand des vorigen Wortes eine "grüne" Wortliste ausgewürfelt, das Modell zu grünen Wörtern geschoben, wer den Schlüssel kennt, zählt grüne Wörter | https://arxiv.org/abs/2301.10226 | belegt (Volltext, ICML 2023 laut arXiv-Kommentar) |
| 11 | Google SynthID Text: verwandtes Schlüsselverfahren, Programmcode frei verfügbar; Angaben der Hersteller | https://huggingface.co/blog/synthid-text | belegt als Bericht, Inhalt Eigenangabe |
| 12 | OpenAI führte im Oktober 2026 textGrain ein, ein statistisches Signal in der Wortwahl; Angabe von OpenAI | https://openai.com/index/eu-text-provenance/ (5.10.2026) | belegt (Eigenangabe) |
| 13 | Diese Redaktion besteht aus KI-Systemen der Claude-Familie von Anthropic | Stilbuch opz, "Besondere Sorgfalt"; D, Interessenkonflikt | Stilbuch / Dossier |
| 14 | "Anthropic wurde von Autor:innen und Verlagen verklagt" | Stilbuch opz, "Besondere Sorgfalt" (`redaktion/opz/stilbuch-opz.md`). Im Dossier 04 nicht belegt, kein Gericht, Datum oder Aktenzeichen genannt | Stilbuch, im Dossier nicht belegt |
| 15 | Nach eigener Angabe baut Anthropic ein unmerkliches Wasserzeichen in den Text unterstützter Claude-Modelle ein ("imperceptible watermark") | https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content | Eigenangabe |
| 16 | Wie es funktioniert, steht auf der Seite nicht | dieselbe Seite; D 2.1 | Eigenangabe, Mechanismus nicht beschrieben |
| 17 | Bei einigen Modellen kann das Zeichen bei nicht standardmäßigen Einstellungen der Zufallswahl (temperature, top_p, top_k) fehlen | dieselbe Seite | Eigenangabe |
| 18 | Zitat "a signal, not proof" (ein Hinweis, kein Beweis), Anthropic über einen erkannten Marker | dieselbe Seite | Eigenangabe |
| 19 | Vorabstudie vom September 2026, nicht begutachtet, nimmt an, Anthropic nutze SynthID Text; auf Anthropics Seite nicht gefunden | https://arxiv.org/abs/2609.09604 (Nemecek, Chaudhary, Ayday, 9.9.2026); D 2.1 | belegt (nur Abstract), Vorabfassung |
| 20 | Die Autoren testeten die offene Google-Implementierung mit zwei offenen Modellen; bei Prosa kein größerer Effekt als ein anderer Zufallsstartwert; für Claude nicht geprüft | dieselbe Quelle | belegt (nur Abstract) |
| 21 | Ein Treffer zeigt, dass der Text vermutlich von diesem Modell stammt; wem er gehört, sagt er nicht | D 2.1, Fazit Gruppe 1 | Einordnung Dossier |
| 22 | OpenAI: Fehlen des Zeichens beweist keine menschliche Urheberschaft | https://openai.com/index/eu-text-provenance/ | belegt (Eigenangabe) |
| 23 | Prüfen können das Zeichen bei OpenAI und bei Anthropic bisher nur ausgewählte Organisationen; keine öffentliche, unabhängige Prüfung bei beiden | D 5 (Anthropic-Methode); OpenAI-Seite (Detektor nur für zugelassene Forschende und Organisationen); Anthropic-Seite ("private preview") | Eigenangabe / Einordnung Dossier |
| 24 | OpenAI-Zahlen aus eigenen Tests: bei 400 Token, ein Prozent Falschalarm; 10 Prozent der Wörter durch Synonyme ersetzt senkt Erkennung von etwa 92 auf etwa 66 Prozent, 25 Prozent auf etwa 17 Prozent | https://openai.com/index/eu-text-provenance/; D 2.1, D 4 (Zahlentabelle). Ausgangswert 92 steht im Dossier beim Synonymtest, in anderer Zeile nennt das Dossier ca. 95 Prozent bei 400 Token | belegt (Eigenangabe) |
| 25 | Forschungsteam 2024: Wasserzeichen durch Abfragen der Schnittstelle näherungsweise nachbaubar, unter 50 US-Dollar, mehr als 80 Prozent Erfolg (Angabe der Autoren); damit fälschen oder entfernen | https://arxiv.org/abs/2402.19361 (ICML 2024) | belegt (Abstract) |
| 26 | Folgearbeit hält Fälschen für weniger wirksam als zunächst gedacht, nur aus Suchtreffer | arXiv 2410.02693 (Gloaguen, Jovanović et al.), nur Suchtreffer; D 2.1 | sekundär/Snippet |
| 27 | EU-KI-Verordnung Art. 50 verpflichtet Anbieter, Ausgaben maschinenlesbar zu markieren; Autor:innen müssen nichts tun | Verordnung (EU) 2024/1689; Wortlaut nach Unicode-Papier https://www.unicode.org/L2/L2026/26042-embedded-metadata-in-plain-text.pdf; D 2.5 | belegt (Papier, englisch); EUR-Lex-Wortlaut nicht gelesen |
| 28 | Kommission veröffentlichte am 10.6.2026 einen freiwilligen Verhaltenskodex | https://digital-strategy.ec.europa.eu/en/news/commission-publishes-code-practice-marking-and-labelling-ai-generated-content | belegt (Seite nennt zu Wasserzeichen keine Einzelheiten) |
| 29 | Die Pflicht dient der Transparenz über KI-Inhalte, nicht dem Schutz menschlicher Texte | D 2.5 ("Was daraus für Autorinnen folgt") | Einordnung Dossier |
| 30 | Unsichtbare Zeichen: Kennung wird in Bits (Nullen und Einsen) übersetzt, Zeichen hinter die Wörter gesetzt; Kennung zeigt Exemplar der Kopie, nicht wer sie weitergab, nicht Urheberschaft | P, Aufbau; S, Funktion `einbetten`; D 2.2.3 (analoge Aussage zu individualisierten Exemplaren) | Redaktionsversuch / Einordnung |
| 31 | Unicode-Normalisierung ist ein Verfahren, das gleich aussehende Zeichenfolgen auf eine einheitliche Schreibweise bringt | Begriffserklärung, keine Quelle im Dossier | Begriffserklärung |
| 32 | NFC und NFKC lassen die Zeichen stehen | P, Tests A1 und A2 | Redaktionsversuch |
| 33 | Unicode-Arbeitspapier vom 13.1.2026 warnt, solche Zeichen könnten Suche und Textsatz stören ("may break text processing (search, text shaping, etc.)") | https://www.unicode.org/L2/L2026/26042-embedded-metadata-in-plain-text.pdf | belegt (Diskussionspapier, ohne Beschluss) |
| 34 | Einen Fall, in dem unsichtbare Zeichen vor Gericht als Beweis dienten, haben wir nicht gefunden | D 2.2.1 ("Gerichtliche Rolle") | unbelegt (nicht gefunden) |
| 35 | Wortwahl-Variante: "Inzwischen" oder "Mittlerweile", jede Wahl ein Bit | S, Liste `PAARE`; P, Aufbau | Redaktionsversuch |
| 36 | Social DRM: jede E-Book-Datei bekommt eigene sichtbare oder unsichtbare Kennung; aus Tauschbörsen-Datei lässt sich der Verkauf ablesen | D 2.2.3; https://edocs.tib.eu/files/e01fb14/796658412.pdf | sekundär/Snippet |
| 37 | Wer die Datei weitergab, bleibt offen (Konto geknackt, Dritte); Käuferdaten in der Kennung heikel für den Datenschutz | D 2.2.3 (inkl. Hinweis des TIB-Dokuments) | sekundär/Snippet |
| 38 | DRM ist ein digitaler Kopierschutz | Begriffserklärung, keine Quelle im Dossier | Begriffserklärung |
| 39 | Köder ("Copyright Traps"): erfundene Sätze einfügen, später prüfen, ob ein Modell sie kennt; Test 2024 an einem selbst trainierten Modell; erst lange, sehr oft wiederholte Köder erkannt, Wert 0,75; eine einzelne Köderzeile reicht nach dem Befund nicht | https://arxiv.org/abs/2402.09363 (ICML 2024 laut Kommentar) | belegt (Abstract) |
| 40 | 0,5 ist Raten, 1 fehlerfrei (Erklärung des Werts AUC) | Begriffserklärung, keine Quelle im Dossier (D nennt "AUC 0,75, deutlich besser als Raten") | Begriffserklärung |
| 41 | Membership Inference = Versuch, einem fertigen Modell anzumerken, ob ein Text zu den Trainingsdaten gehörte | Begriffserklärung; Gegenstand der Studie unten | Begriffserklärung |
| 42 | Studie 2024 prüfte Membership Inference bei großen Sprachmodellen; Zitat "barely outperform random guessing" (übertreffen kaum das Raten); scheinbare Erfolge hingen oft an zeitlicher Verschiebung zwischen Mitgliedern und Nichtmitgliedern | https://arxiv.org/abs/2402.07841 (Duan et al., COLM 2024) | belegt (Abstract). Wörtlich so zitiert in D 3; D 2.2.5 gibt nur "barely" |
| 43 | Wer beweisen will, dass ein Modell mit seinem Buch trainiert wurde, hat damit wenig in der Hand | D 2.2.5 Fazit ("derzeit schwach") | Einordnung Dossier |
| 44 | Ein Hash ist eine kurze Zahl aus dem Inhalt einer Datei, die sich mit jedem geänderten Zeichen ändert | Begriffserklärung, keine Quelle im Dossier | Begriffserklärung |
| 45 | Ein Zeitstempel ist ein Vermerk einer vertrauenswürdigen Stelle, dass etwas zu einer Zeit vorlag | Begriffserklärung, keine Quelle im Dossier | Begriffserklärung |
| 46 | Hash oder Datei bei Notar oder Zeitstempeldienst hinterlegt zeigt, dass die Datei damals existierte, nicht Urheberschaft (jemand könnte fremden Text stempeln) | D 2.3 ("Zeitstempel/Hinterlegung/Priorität") | Einordnung Dossier; konkrete Quelle "nicht gesucht und nicht gefunden" |
| 47 | C2PA hängt signierte Angaben zu Herkunft und Bearbeitung an Dateien wie Bilder; zeigt, dass jemand mit Schlüssel unterschrieben hat, nicht dass es stimmt; Konvertieren, Screenshot, Abtippen entfernen ihn | D 2.3 | Einordnung Dossier (C2PA-Spezifikation nicht gelesen) |
| 48 | Für reinen Text gibt es nur ein Verfahren mit unsichtbaren Zeichen, das Unicode-Fachleute für nicht normgerecht halten | D 2.2.1 (C2PA-Text-Einbettung), D 5; Unicode-Papier (Link s. Nr. 33) | sekundär |
| 49 | Crawler = Programm, das automatisch Webseiten abruft und kopiert | Begriffserklärung, keine Quelle im Dossier | Begriffserklärung |
| 50 | Text- und Data-Mining = große Textmengen automatisch auswerten, etwa für KI-Training; Nutzungsvorbehalt = Erklärung, dass der Rechteinhaber das nicht erlaubt | Begriffserklärung; Sinn nach D 2.4 | Begriffserklärung |
| 51 | § 44b Abs. 3 UrhG: Vorbehalt ist "nur dann wirksam, wenn er in maschinenlesbarer Form erfolgt"; ohne wirksamen Vorbehalt ist das Mining erlaubt, sofern der Zugang rechtmäßig ist | https://www.gesetze-im-internet.de/urhg/__44b.html | belegt |
| 52 | robots.txt: Webseiten verbieten Crawlern Pfade, Befolgung freiwillig | D 2.4 (robots.txt) | Aussage allgemein, nicht eigens belegt |
| 53 | TDMRep: Bericht einer W3C-Arbeitsgruppe (Community Group) von 2024, ausdrücklich kein Standard; Vorbehalt auch in EPUB-Metadaten, reist mit dem Buch | https://www.w3.org/community/reports/tdmrep/CG-FINAL-tdmrep-20240202/ (2.2.2024) | belegt |
| 54 | EPUB ist das gängige E-Book-Format | Begriffserklärung, keine Quelle im Dossier | Begriffserklärung |
| 55 | RSL 1.0 vom Dezember 2025 beschreibt Lizenz- und Zahlungsbedingungen und zwingt niemanden | https://rslstandard.org/rsl (10.12.2025) | belegt (Eigenangabe) |
| 56 | Ein Vorbehalt beweist, dass der Rechteinhaber seinen Willen erklärt hat, nicht, dass sich ein Crawler daran hält | D 2.4 ("Was Vorbehalte beweisen") | Einordnung Dossier |
| 57 | Verfahren Kneschke gegen LAION e. V. ging um ein Foto, nicht um Text; LG Hamburg wies die Klage am 27.9.2024 ab, Az. 310 O 227/23 | https://www.lto.de/recht/hintergruende/h/kuenstliche-intelligenz-ki-urheberrecht-text-data-mining-lg-hamburg-310o22723 (Gastbeitrag 15.10.2024); D 2.4 | sekundär (Urteil nicht gelesen) |
| 58 | OLG Hamburg wies die Berufung am 10.12.2025 zurück, Az. 5 U 104/24; Vorbehalt der Bildagentur habe nicht die vorgesehene Form der Maschinenlesbarkeit gehabt; Urteil nicht rechtskräftig | https://justiz.hamburg.de/resource/blob/1126574/2495057737fed4883eec42dce4d2430b/ki-und-urheberrecht-hanseatisches-oberlandesgericht-weist-berufung-zurueck-data.pdf | belegt (Pressemitteilung; Urteil nicht gelesen) |
| 59 | BGH legte am 17.12.2026 dem EuGH Fragen vor (Az. I ZR 281/25), auch dazu, was "maschinenlesbar" bei Online-Inhalten bedeutet, und setzte das Verfahren aus; Beschluss nicht gelesen; EuGH-Zeitplan unbekannt | https://www.beck-aktuell.de/heute-im-recht/rechtsprechung/bgh-izr28125-vorlagefrage-eugh-data-mining-ki-training-2026-12-17 | sekundär |
| 60 | Um Wasserzeichen ging es in dem Verfahren nicht, sondern um Vorbehaltserklärungen | D 2.4 ("Wichtig für die Redaktion") | Einordnung Dossier |
| 61 | Selbstversuch am 18.12.2026 durch die Chefredaktion (ein KI-System), je ein Lauf, zwei Verfahren | P, Kopf | Redaktionsversuch |
| 62 | Testtext 645 Zeichen, 110 Wörter; Kennung 13 Zeichen = 104 Bit; 109 unsichtbare Zeichen | P, Aufbau | Redaktionsversuch |
| 63 | Verfahren B: zwölf Stellen mit zwei gleichwertigen Formulierungen, zusammen zwölf Bit | P, Aufbau | Redaktionsversuch |
| 64 | Das Skript benutzt nur Pythons Standardbibliothek; gekürzter Ausschnitt (Funktionen einbetten, auslesen) | P, Kopf; S | Redaktionsversuch. Der Ausschnitt weicht vom Original in `auslesen` ab (Rückgabe "" bei zu wenig Bits ausdrücklich eingefügt, Zeichenfolge direkt eingelesen, Hilfsfunktion `text_aus` eingebettet, Parameter `n` statt `laenge_bytes`); nicht ausgeführt |
| 65 | A: vier von neun Tests lesbar (A0 kopiert, A1 NFC, A2 NFKC, A6 Leerraum-Muster), je 109 Zeichen | P, Ergebnisse Verfahren A | Redaktionsversuch |
| 66 | A3: zweite Hälfte, 54 Zeichen, Anfang fehlt | P, A3 | Redaktionsversuch |
| 67 | A4: Latin-1, alte Zeichenkodierung, 0 Zeichen | P, A4 | Redaktionsversuch (Erklärung "alte Zeichenkodierung" aus P) |
| 68 | A5: Abtippen im Programm nachgestellt (nur sichtbare Zeichen), 0 Zeichen | P, A5 ("simuliert") | Redaktionsversuch |
| 69 | A7: mit LuaLaTeX als PDF gesetzt, Text mit pdftotext herausgezogen, 0 Zeichen | P, A7 | Redaktionsversuch |
| 70 | A8: Umformulieren durch Claude Sonnet (Agent), 0 Zeichen; Modell stammt wie die Redaktion von Anthropic | P, A8; Stilbuch opz (Interessenkonflikt) | Redaktionsversuch |
| 71 | B: unverändert und abgetippt alle zwölf Bit richtig (`101100111010`) | P, Ergebnisse Verfahren B | Redaktionsversuch |
| 72 | B2: nach Umformulieren acht von zwölf Stellen nicht lesbar, unter den vier lesbaren mindestens eine falsch | P, B2 (`??????0??101`). Das Protokoll schreibt "drei richtig, eine falsch"; die abgedruckte Bitfolge widerspricht dem (siehe Anmerkung unten). Im Text steht deshalb nur "mindestens eine falsch" | Redaktionsversuch, Widerspruch im Protokoll |
| 73 | Grenzen: ein Lauf, kurzer Text, ein Sprachmodell; andere PDF-Programme, Schriften, Modelle können sich anders verhalten; Zeichen mit einer Zeile Programmtext entfernbar | P, "Was der Versuch zeigt und was nicht" | Redaktionsversuch |
| 74 | Bei A8 öffnete der Agent die Datei über sein Lesewerkzeug; ob die Zeichen dabei oder beim Umformulieren verloren gingen, nicht getrennt geprüft | P, letzter Punkt | Redaktionsversuch |
| 75 | Der Versuch sagt nichts darüber, ob ein KI-Modell mit einem Text trainiert wurde; nicht getestet | P | Redaktionsversuch |
| 76 | Praxis: Hash oder Datei bei Zeitstempeldienst zeigt nur, dass es die Datei gab; Verlage können E-Books individuell kennzeichnen, Datenschutz beachten; unsichtbare Zeichen verraten höchstens eine unveränderte Kopie; Prüfverfahren belegen kaum Training | Siehe Nr. 36, 37, 43, 46; P | wie dort |
| 77 | Praxis: Vorbehalt über robots.txt, TDMRep, RSL wirkt nur gegen Crawler, die sich daran halten; ob es rechtlich genügt, entscheidet der EuGH | Siehe Nr. 52, 53, 55, 56, 59 | wie dort |
| 78 | Kasten links: Aussagen zu den vier Verfahren | Siehe Nr. 21, 30, 46, 47, 56, 72 | wie dort |
| 79 | Kasten rechts: Plattformen, die Zeichen beim Einfügen entfernen, nicht getestet; Anthropic-Mechanismus nicht genannt; OpenAI-Zahlen sind Herstellerangaben; keine unabhängige Messung im Betrieb; BGH-Beschluss und Hamburger Urteile nicht im Volltext gelesen; kein Fall zu Text-Wasserzeichen, E-Book-Wasserzeichen, Köder vor Gericht; Nutzung von TDMRep/RSL durch Verlage unbekannt | D 2.2.1 (Hinweis), D 2.1, D 2.4, D 6 | unbelegt / nicht gefunden |
| 80 | Tabelle `wasserzeichen-versuch.tex`: Zeilen A0 bis A8, B0 bis B2 mit den Ergebnissen aus P | P | Redaktionsversuch |

## Anmerkungen
- Nr. 14: Die Verklagung von Anthropic steht nur im Stilbuch und nicht im Dossier; vor Druck sollte die Dokumentation prüfen, ob Gericht, Datum und Aktenzeichen ergänzt werden.
- Nr. 72: Das Protokoll nennt bei B2 "von den vier lesbaren stimmen drei, eine ist falsch". Vergleicht man die abgedruckte Bitfolge `??????0??101` mit der eingebetteten `101100111010`, stimmen die vier lesbaren Stellen (7, 10, 11, 12) nicht überein. Der Artikel behauptet deshalb nur "mindestens eine falsch". Das Skript wurde nicht ausgeführt; die Chefredaktion sollte B2 prüfen.
- Nicht aus dem Dossier verwendet: Behauptungen aus dem eigenen Test der Recherche (Abschnitt 2.2.1), Zahlen zu 99,9 Prozent (OpenAI-Presse), Nature-Studie zu SynthID, China und Kalifornien, ISCC, Radioactive Data, Paul-Weiss-Angaben zum Kodex (widersprüchliche Daten), LG-Hamburg-Zitat zur natürlichen Sprache.
