# Dossier 04: Technologie – Urheberrecht von Texten mit Wasserzeichen sichern

Mostly Viewed, Ausgabe One Point Zero (Schwerpunkt KI und Verlagswesen). Stand: 18. Dezember 2026. Abrufdatum aller Quellen: 18.12.2026, sofern nicht anders vermerkt. Kein Artikel, sondern Material für die Redaktion. Keine Rechtsberatung. Nichts wurde installiert; ein eigener kleiner Python-Test zu breitenlosen Zeichen lief lokal (Abschnitt 2.1).

Statuslegende: **belegt** = Originalquelle selbst gelesen; **sekundär** = nur Bericht Dritter; **Eigenangabe** = Hersteller/Projekt über sich; **unbelegt** = nicht gefunden. Hinweis zu den Werkzeugen: Webseiten werden von WebFetch durch ein kleines Modell zusammengefasst. „Belegt“ heißt hier: die Originalseite wurde abgerufen und ausgewertet, wörtliche Zitate stammen aus diesen Abrufen bzw. aus lokal extrahiertem PDF-Text.

**Interessenkonflikt:** Die Redaktion arbeitet mit Claude (Anthropic). Anthropic ist in diesem Dossier selbst Anbieter eines Text-Wasserzeichens und wird gleich nüchtern behandelt wie OpenAI und Google.

---

## 1. Kurzfassung

1. Ein Wasserzeichen „sichert“ kein Urheberrecht. Das Urheberrecht entsteht ohne jede Markierung mit dem Werk; ein Zeichen im Text kann höchstens einen Nachweis erleichtern, und auch das nur unter Bedingungen.
2. Die bekannten KI-Text-Wasserzeichen (Kirchenbauer et al., SynthID Text, OpenAI textGrain, Claude) markieren die **Ausgabe eines Modells**. Sie helfen, KI-Text zu erkennen, nicht, den Text einer Autorin als ihren auszuweisen. Sie sind per Umformulieren oder Übersetzen schwächbar bis entfernbar.
3. Was Autorinnen und Verlage selbst tun können, ist schwach: Unsichtbare Unicode-Zeichen überleben das Abtippen oder Umformulieren nicht, personalisierte E-Book-Exemplare („Social DRM“) verfolgen Lecks nur einzelner Käufer, und „Copyright Traps“ funktionierten in der Forschung nur mit sehr vielen Wiederholungen. Ob ein Modell mit einem Text trainiert wurde, lässt sich mit Membership Inference bei großen Sprachmodellen bisher kaum belastbar feststellen.
4. Belastbarer ist das Rechtliche: Der Vorbehalt nach § 44b Abs. 3 UrhG muss „maschinenlesbar“ sein. Was das heißt, ist ungeklärt: Das OLG Hamburg verneinte die Maschinenlesbarkeit im Einzelfall, der BGH hat die Frage am 17.12.2026 (gestern) dem EuGH vorgelegt. Technische Formate (robots.txt, TDMRep, RSL) sind das sichere Mittel, aber nur gegen Crawler, die sich daran halten.
5. Die EU-KI-Verordnung (Art. 50) verpflichtet **Anbieter** von KI-Systemen zur maschinenlesbaren Markierung, nicht Autorinnen zu irgendetwas. Der Verhaltenskodex vom 10.06.2026 ist freiwillig; Markierungen beweisen weder Urheberschaft noch Qualität.

---

## 2. Befunde

### 2.0 Der Grundsatz (Einordnung)

Die ehrliche Antwort auf die Leitfrage lautet: **Nein, ein Wasserzeichen sichert kein Urheberrecht.** Es kann (a) KI-Herkunft statistisch anzeigen, (b) Weitergabe eines individuell markierten Exemplars nachvollziehbar machen oder (c) ein Indiz liefern, dass Text kopiert wurde. Gerichtsfeste Beweise sind das nicht von selbst. Die rechtliche Wirkung eines Vorbehalts (§ 44b UrhG) ist davon getrennt (Abschnitt 2.4).

Die vier Gruppen im Überblick:

| Gruppe | Wer markiert? | Was kann es zeigen? | Was nicht |
|---|---|---|---|
| 1. Modell-Wasserzeichen | KI-Anbieter, in der Ausgabe | „Dieser Text stammt vermutlich von Modell X“ | Wer das Urheberrecht hat; ob Text von Menschen stammt |
| 2. Eigene Markierung | Autorin/Verlag, im eigenen Text | Quelle einer Kopie; evtl. Trainingsnutzung | Zuverlässig, gerichtsfest, entfernungssicher |
| 3. Herkunftsnachweis | Autorin/Verlag, neben dem Text | Zeitpunkt, Identität, Prüfsumme | Dass der Text nicht kopiert/umformuliert wurde |
| 4. Vorbehalt | Rechteinhaber, per Format/Text | Rechtliche Willenserklärung | Dass sich ein Crawler daran hält |

### 2.1 Gruppe 1: Wasserzeichen, die ein KI-Modell in seine eigene Ausgabe einbaut

**Kirchenbauer et al. 2023, „A Watermark for Large Language Models“.**
- Quelle: https://arxiv.org/abs/2301.10226 (eingereicht 24.01.2023, v4 vom 01.05.2024); Volltext-PDF lokal extrahiert und gelesen. Status: **belegt**. Begutachtung: arXiv-Kommentar nennt ICML 2023 (Hauptkonferenz, normalerweise begutachtet; der Begutachtungsstatus selbst steht nicht auf der Seite).
- Funktionsweise einfach: Vor jedem Wort wird anhand des vorigen Wortes eine „grüne“ Wortliste ausgewürfelt; das Modell wird sanft zu grünen Wörtern geschoben. Wer den Schlüssel kennt, zählt später, ob auffällig viele grüne Wörter vorkommen.
- Aus dem Volltext (selbst gelesen): Bei z > 4 liegt die Falsch-Positiv-Wahrscheinlichkeit bei 3 × 10⁻⁵, und eine wasserzeichenhaltige Folge von mindestens 16 Wörtern/Token kann so erkannt werden (bei idealer Lage, siehe Originaltext). Ein Zitat im Original: „Low entropy text creates two problems for watermarking.“ (Übersetzung: Texte mit geringer Entropie, also kaum Wahlfreiheit, bereiten dem Wasserzeichen zwei Probleme.) Das Paper nennt selbst Angriffe: Umformulieren, den „Emoji-Angriff“, Tokenisierungs- sowie Homoglyphen-/Zero-Width-Angriffe.
- Das Paper beschreibt einen Schutz für Anbieter vor Missbrauch ihres Modells, nicht den Schutz fremder Texte.

**Krishna et al. 2023 (DIPPER), „Paraphrasing evades detectors of AI-generated text, but retrieval is an effective defense“.**
- https://arxiv.org/abs/2303.13408 (23.03.2023, v2 18.10.2023). Nur Abstract gelesen. Status: **belegt (Abstract)**. Kommentar: „NeurIPS 2023 camera-ready“, also begutachtet.
- Aussage: Umformulieren mit einem Paraphrasiermodell umgehe unter anderem Wasserzeichen; als Gegenmittel schlagen die Autoren eine Suche in einer Datenbank früherer API-Ausgaben vor.

**Jovanović, Staab, Vechev 2024, „Watermark Stealing in Large Language Models“.**
- https://arxiv.org/abs/2402.19361 (29.02.2024, v2 24.06.2024), ICML 2024, also begutachtet. Abstract gelesen: **belegt (Abstract)**.
- Kernaussage laut Abstract: Wer die API eines wasserzeichenden Modells abfragt, kann das Wasserzeichen näherungsweise rekonstruieren; das ermöglicht Fälschen („Spoofing“) und Entfernen („Scrubbing“). Genannt: unter 50 US-Dollar, durchschnittliche Erfolgsquote über 80 % (Angabe der Autoren).
- Gegenstimme: Eine Folgearbeit (Gloaguen, Jovanović et al., arXiv 2410.02693) zeige laut Suchtreffer, dass Spoofing weniger wirksam sei als zunächst gedacht. Nur über Suchergebnis erfasst: **sekundär/Snippet**.

**Google SynthID Text.**
- Hugging-Face-Blog vom 23.10.2024 (Transformers v4.46.0): https://huggingface.co/blog/synthid-text. **belegt** als Bericht über die Freigabe; Inhalt Eigenangabe von Google/HF. Funktionsweise: Ein Schlüssel- und n-Gramm-Verfahren verändert beim Erzeugen die Wortwahlwahrscheinlichkeiten; der Quellcode (Logits-Prozessor, Bayes-Detektor) ist frei verfügbar. Die Seite nennt als Grenzen: weniger wirksam bei Faktentexten, Konfidenz sinkt „substantially“ bei starkem Umschreiben oder Übersetzen, nicht gedacht gegen entschlossene Angreifer.
- Die Nature-Veröffentlichung (Dathathri et al., 2024) ist laut Hugging-Face-Seite unter https://www.nature.com/articles/s41586-024-08025-4 zu finden. **Nicht gelesen**: Nature leitete auf eine Anmeldeseite um; nicht umgangen. Alles zur Nature-Studie bleibt hier **sekundär**.
- DeepMind-Seite: https://deepmind.google/technologies/synthid/ (Eigenangabe): Das Wasserzeichen sei „not noticeable to the human eye, and doesn't affect the quality of the output“ (Übersetzung: für Menschen nicht erkennbar, beeinträchtige die Qualität nicht).

**OpenAI.**
- Frühere Haltung: Blog-Update vom 04.08.2024 auf https://openai.com/index/understanding-the-source-of-what-we-see-and-hear-online/. **belegt**. Wörtlich: „Our teams have developed a text watermarking method that we continue to consider as we research alternatives.“ (Unsere Teams haben ein Text-Wasserzeichen entwickelt, das wir weiter erwägen, während wir Alternativen erforschen.) Die Seite nennt Schwächen gegenüber Übersetzung und mögliche Nachteile für Nicht-Muttersprachler. Die „99,9 %“-Zahl stammt aus Medien (WSJ) und ist **sekundär** und von mir nicht am Original geprüft.
- Neuer Stand 2026: https://openai.com/index/eu-text-provenance/ (5.10.2026, Updates 2.12. und 8.12.2026). **belegt (Eigenangabe)**. OpenAI hat „textGrain“ eingeführt: sichtbares Wasserzeichen im Text gibt es nicht, aber ein statistisches Signal in der Wortwahl. In der EU trägt zulässige ChatGPT-/Codex-Ausgabe das Wasserzeichen; in der API weltweit nur auf Wunsch („off by default“). Detektor nur für zugelassene Forschende und Organisationen. Zahlen (OpenAI-Tests, bei 1 % Falsch-Positiv): ca. 80 % Erkennung bei 200 Token, ca. 95 % bei 400 Token (Psychologietexte), deutlich niedriger bei Mathematik; 10 % Wörter durch Synonyme ersetzt senkt die Erkennung von ca. 92 % auf ca. 66 %, 25 % auf ca. 17 %. Eigene Grenzen laut OpenAI: kein Beleg für Eigentum, Verantwortung oder Faktenrichtigkeit; fehlendes Wasserzeichen beweist keine menschliche Urheberschaft. Das Update vom 8.12. nennt textGrain-Code auf GitHub; **nicht geprüft** (GitHub wurde nicht abgerufen, nichts ausprobiert).
- Bestätigung durch Presse: The Decoder, 05.10.2026, https://the-decoder.com/openai-will-watermark-chatgpt-text-in-the-eu-but-makes-it-optional-for-api-users-worldwide/ (**sekundär**).

**Anthropic/Claude (Partei, bitte besonders nüchtern lesen).**
- Primärseite: https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content (**Eigenangabe**, Abruf 18.12.2026, kein Datum auf der Seite). Anthropic habe den Kodex zu Art. 50(2) unterzeichnet; unterstützte Modelle betten ein „imperceptible watermark“ in den Text ein, weltweit, auch über API und Cloud-Partner; es reise mit dem Text beim Kopieren und könne „some editing“ überstehen. Der Mechanismus wird auf der Seite nicht beschrieben. Erkennung nur über „private preview“ für berechtigte Organisationen. Eingeschränkt: Bei einigen Modellen kann das Zeichen bei nicht standardmäßigen Sampling-Einstellungen (temperature, top_p, top_k) fehlen. Nach Anthropics eigener Angabe ist ein erkannter Marker „a signal, not proof“.
- Bericht: The Next Web, 12.08.2026, https://thenextweb.com/news/anthropic-watermarks-claude-output-eu-ai-act-article-50 (**sekundär**).
- Unabhängige Prüfung: arXiv 2609.09604 (Nemecek, Chaudhary, Ayday, 09.09.2026), https://arxiv.org/abs/2609.09604, **Vorabfassung, Begutachtung nicht angegeben**; nur Abstract gelesen. Die Autoren gehen davon aus, Anthropic habe SynthID-Text verwendet (nach Anthropics Offenlegung, wie die Autoren schreiben, was ich auf der Support-Seite nicht bestätigt fand). Sie konnten keine öffentliche Prüfung durchführen und testeten die offene SynthID-Implementierung mit zwei offenen Modellen: Bei Prosa sei der Effekt nicht größer als der eines anderen Zufallsstartwerts; bei Code etwa drei Punkte Korrektheit weniger bei einem Modell. Ob das für Claude gilt, ist nicht geprüft.
- Offene Widersprüche: ML6 (nur Suchtreffer) schreibt von einer SynthID-Variante; die Support-Seite nennt keinen Mechanismus. Siehe Abschnitt 5.

**Fazit Gruppe 1:** Wirkt nur gegen bequeme Übernahme unveränderten Textes, nicht gegen Umschreiben, Übersetzen oder gezielten Angriff. Das Zeichen sagt „vermutlich von Modell X erzeugt“, nicht „gehört Autorin Y“. Für Autorinnen ist es irrelevant, außer für die Frage, wie KI-Texte anderer erkannt werden.

### 2.2 Gruppe 2: Markierungen, die Menschen oder Verlage in den eigenen Text einbauen

**2.2.1 Unsichtbare Unicode-Zeichen (Zero-Width) – Aufbau für den Selbstversuch**

Eigener Test der Recherche (Python, lokal, keine Installation): **belegt als eigenes Experiment**; das Skript liegt im Arbeitsverzeichnis der Recherche, nicht im Projekt.

Aufbau, wie in unserem Test:
- Zeichen: U+200B ZERO WIDTH SPACE (steht für Bit 0), U+200C ZERO WIDTH NON-JOINER (Bit 1), U+200D ZERO WIDTH JOINER (Start- und Endmarke). Alle drei haben die Unicode-Kategorie Cf (Formatzeichen) und sind unsichtbar. Gängige weitere Kandidaten: U+2060 WORD JOINER und U+FEFF ZERO WIDTH NO-BREAK SPACE (ebenfalls Cf).
- Kodierung: Eine Kennung, z. B. „K42“ (Käufer 42), wird als UTF-8-Bytes in Bits gewandelt (8 Bit je Byte), jedes Bit durch U+200B oder U+200C ersetzt, mit U+200D vorn und hinten. Die Zeichenfolge wird irgendwo im Text eingefügt. Unser Testsatz „Der Hund lief durch den Park.“ wuchs von 29 auf 55 Zeichen, sah aber gleich aus.
- Auslesen: Suche nach der Folge zwischen zwei U+200D und Rückwandlung.

Was es zerstört (Testergebnis unseres Skripts, bei den ersten beiden Zeilen):
| Schritt | Ergebnis im Test |
|---|---|
| Kopieren in manche Programme/Plattformen, die Formatzeichen (Kategorie Cf) entfernen | Markierung weg (Test: Entfernen aller Cf-Zeichen: nicht mehr auslesbar) |
| Unicode-Normalisierung NFC oder NFKC | **überlebt** (Test: Kennung weiter lesbar). NFC/NFKC entfernen diese Zeichen nicht |
| Umwandlung in reines ASCII | Markierung weg |
| Abtippen | Markierung weg (unsichtbare Zeichen werden nicht mit abgetippt; logisch, nicht eigens getestet) |
| Umformulieren durch ein Sprachmodell | Markierung sehr wahrscheinlich weg; Sprachmodelle geben unsichtbare Zeichen häufig nicht wieder, nicht eigens getestet, daher **Annahme** |
| Textverarbeitung/Satzprogramme, Suchfunktionen | Können durch die Zeichen gestört werden (siehe Unicode-Papier unten) |

Hinweis: Welche Plattformen die Zeichen tatsächlich entfernen, wurde nicht getestet. Für den Redaktionsversuch sollte das Redaktionsteam das selbst durchprobieren (E-Mail, Messenger, Textverarbeitung, Chatbot, Papierausdruck und Abtippen).

Einordnung zur Normung: Das Unicode-Dokument L2/26-042 (Constable, Hadley, 13.01.2026), https://www.unicode.org/L2/L2026/26042-embedded-metadata-in-plain-text.pdf (lokal extrahiert, gelesen; **belegt**), warnt: Steuerzeichen für solche Zwecke „may break text processing (search, text shaping, etc.)“ (Übersetzung: könnten Textverarbeitung wie Suche oder Textsatz stören), und Unicode habe ähnliche Versuche „deprecated or abandoned“ (verworfen). Es ist ein Hintergrunddokument ohne Beschluss.

**C2PA-Text-Einbettung:** Die C2PA-Spezifikation enthält laut diesem Dokument ein Verfahren, Manifeste in reinen Text mit **Variation Selectors** (256 unsichtbare Zeichen) zu schreiben; das Dokument nennt Appendix A.7, Rust-Bibliotheken nennen A.8 (Version 2.4). Das Dokument sagt, das Verfahren verletze die Unicode-Anforderungen an Variationssequenzen. Die Spezifikation selbst wurde nicht gelesen. **sekundär**.

**Gerichtliche Rolle:** Kein Fall gefunden, in dem unsichtbare Zeichen im Text als Beweis eine Rolle spielten. **unbelegt.**

**2.2.2 Homoglyphen, Synonym- und Sprachwasserzeichen**
- Idee: ähnlich aussehende Zeichen (z. B. kyrillisches „а“ U+0430 statt lateinisches „a“ U+0061) oder bewusst gewählte Synonyme/Satzbauvarianten kodieren eine Kennung je Exemplar. Das Kirchenbauer-Paper erwähnt Homoglyphen als *Angriff* auf Wasserzeichen (selbst gelesen), nicht als Verlagswerkzeug.
- Grenzen: Homoglyphen stören Suche und Rechtschreibprüfung und werden von Normalisierungen oder Fotografieren/Abtippen beseitigt; Synonymmuster überstehen Abtippen, aber nicht systematisches Umformulieren. Eine Quelle zu Verlagen, die das einsetzen, wurde **nicht gefunden**.

**2.2.3 Individualisierte Exemplare („Social DRM“, Transaktionswasserzeichen)**
- Funktionsweise: Jeder Käufer bekommt eine E-Book-Datei mit eigener, sichtbarer und/oder unsichtbarer Kennung. Taucht die Datei in einer Tauschbörse auf, lässt sich ablesen, welches Exemplar es war.
- Quellen: Suchtreffer-basiert. Eine BoD-Handreichung (Selfpublishing) beschreibt Wasserzeichen als Soft-DRM mit sichtbarem und unsichtbarem Käufernamen/Registriernummer; ein TIB-Dokument (https://edocs.tib.eu/files/e01fb14/796658412.pdf) nennt Transaktionswasserzeichen als etablierte Technik, auch in der Buchbranche, und erwähnt ein Forschungsprojekt SiDiM zum datenschutzkonformen Einbetten personenbezogener Daten. Beides nur aus Suchtreffern, **sekundär/Snippet**; nicht im Volltext gelesen. Dass viele Verlage in Deutschland diese Methode statt hartem DRM nutzen, ist eine Aussage eines Blogs (teleread, 2018), **sekundär, nicht überprüft**.
- Was es beweist: dass eine bestimmte Datei von einem bestimmten Verkaufsvorgang stammt. Was nicht: wer sie weitergegeben hat (Konto geknackt? Weitergabe durch Dritte?). Entfernbarkeit: sichtbare Kennung leicht, unsichtbare je nach Verfahren.
- Datenschutz: Käuferdaten im Wasserzeichen sind heikel (Hinweis des TIB-Dokuments).
- Gerichtliche Rolle: **kein Urteil gefunden**, das ein E-Book-Wasserzeichen als Beweis wertet (die Suche lieferte nur Urteile zum Weiterverkauf gebrauchter E-Books). **unbelegt.**

**2.2.4 Köder und „Copyright Traps“**
- Meeus, Shilov, Faysse, de Montjoye 2024, „Copyright Traps for Large Language Models“, https://arxiv.org/abs/2402.09363 (14.02.2024, v2 04.06.2024), ICML 2024 laut Kommentar. Abstract gelesen: **belegt (Abstract)**. Ob die Autoren am Imperial College London forschen, steht nicht auf der abgerufenen Seite; das ist eine Angabe des Auftrags, **nicht geprüft**.
- Idee: erfundene Sätze/Absätze in den eigenen Text einfügen und später prüfen, ob ein Modell sie „kennt“. Befund laut Abstract: Bekannte Methoden fanden die Nutzung nicht; erst lange Sequenzen, die sehr oft wiederholt wurden, ließen sich erkennen (AUC 0,75, also deutlich besser als Raten, aber keine Gewissheit). Getestet wurde ein einzelnes 1,3-Milliarden-Parameter-Modell, das die Forscher selbst trainierten.
- Bedeutung: Eine einzelne Köderzeile in einem Buch reicht nach diesem Befund nicht. Ob das bei den großen Modellen funktioniert, ist ungeklärt.
- Gerichtliche Rolle: nicht gefunden. **unbelegt.** (Historisch bekannt sind Köder-Einträge in Nachschlagewerken zum Nachweis von Abschreiben; nicht recherchiert.)

**2.2.5 „Radioactive Data“ und Membership Inference**
- Sablayrolles et al. 2020, „Radioactive data: tracing through training“, https://arxiv.org/abs/2002.00937, ICML 2020 laut Suchtreffer (PMLR 119; die arXiv-Seite selbst nennt kein Venue). Abstract gelesen: **belegt (Abstract)**. Wichtig: Es geht um **Bilder** (ImageNet). Bei 1 % markierter Trainingsdaten erkenne man die Nutzung mit p < 10⁻⁴ (Autorenangabe). Übertragung auf Text: eine Arbeit von 2024 (arXiv 2402.14904, Meta-Autoren) tauchte nur als Suchtreffer-Titel auf; **nicht gelesen**.
- Duan et al. 2024, „Do Membership Inference Attacks Work on Large Language Models?“, https://arxiv.org/abs/2402.07841, COLM 2024. Abstract gelesen: **belegt (Abstract)**. Befund: Die Angriffe übertreffen bei den meisten Einstellungen „barely“ (kaum) Zufallsraten; scheinbare Erfolge hingen oft an zeitlicher Verteilungsverschiebung zwischen Mitgliedern und Nichtmitgliedern.
- Fazit: Als Beweis für Trainingsnutzung (etwa bei einem Verlag gegen einen Anbieter) ist Membership Inference derzeit schwach. Gericht: nicht gefunden. **unbelegt.**

### 2.3 Gruppe 3: Herkunftsnachweise ohne Eingriff in den Text

- **C2PA/Content Credentials:** Signierte Metadaten über Herkunft und Bearbeitung. Für Dateien (PNG, JPEG, PDF u. a.) üblich; für *reinen Text* gibt es nur das oben genannte Unicode-Verfahren (sekundär). Anthropic nennt C2PA für erzeugte Dateien (Eigenangabe, Support-Seite). Was es beweist: dass jemand mit einem Schlüssel eine Aussage signiert hat. Was nicht: dass die Aussage stimmt. Entfernbar durch Konvertieren, Screenshot, Abtippen.
- **ISCC (ISO 24138:2024):** Ein aus dem Inhalt berechneter Kennungscode, nicht eine fortlaufende Nummer. Die ISO-Seite https://www.iso.org/standard/77899.html (nur Suchtreffer/Abstract, Volltext kostenpflichtig, nicht gelesen) beschreibt „Meta-Code“, „Content-Code“ (u. a. Text), „Data-Code“, „Instance-Code“ und Verträglichkeit mit ISBN, DOI etc. Eine Registrierung gehöre laut Norm nicht zum Standard. **sekundär.** Was es kann: ähnliche Fassungen eines Textes über ähnliche Codes finden. Was nicht: Rechte belegen. Details zur Textnormalisierung sind nicht erschlossen.
- **Zeitstempel/Hinterlegung/Priorität:** Ein Hash oder die Datei bei Notar, Treuhänder oder Zeitstempeldienst belegt, dass die Datei zu einem Zeitpunkt existierte. Das beweist nicht die Urheberschaft (jemand anders könnte fremden Text stempeln). Eine konkrete Quelle zu deutschen Anbietern oder Gerichtsfällen habe ich in dieser Recherche **nicht gesucht und nicht gefunden**.

### 2.4 Gruppe 4: Maschinenlesbare Vorbehalte

**§ 44b UrhG.** https://www.gesetze-im-internet.de/urhg/__44b.html (**belegt**). Abs. 3: „Ein Nutzungsvorbehalt bei online zugänglichen Werken ist nur dann wirksam, wenn er in maschinenlesbarer Form erfolgt.“ Ohne wirksamen Vorbehalt ist Text- und Data-Mining (auch zu KI-Training) zulässig, sofern Zugang rechtmäßig ist.

**Das Hamburger LAION-Verfahren (Kneschke gegen LAION e. V.).**
- LG Hamburg, Urteil 27.09.2024, Az. 310 O 227/23: Klage abgewiesen. Zur Maschinenlesbarkeit: Laut LTO-Gastbeitrag (Dr. Saskia Ostendorff, 15.10.2024, https://www.lto.de/recht/hintergruende/h/kuenstliche-intelligenz-ki-urheberrecht-text-data-mining-lg-hamburg-310o22723, **sekundär**, Gerichtsurteil selbst nicht gelesen) hielt das Gericht einen Vorbehalt in natürlicher Sprache für ausreichend: „Schließlich seien heute bereits KI-Anwendungen in der Lage, die natürliche Sprache zu verstehen und zu verarbeiten.“ (Zitat nach LTO; indirekte Rede). Die Autorin nennt die Frage umstritten.
- OLG Hamburg, Urteil 10.12.2025, Az. 5 U 104/24: Pressemitteilung selbst gelesen (**belegt**): Berufung zurückgewiesen; Beklagter könne sich auf § 44b UrhG berufen; der Vorbehalt der Bildagentur habe „nicht die gesetzlich vorgesehene Form (Maschinenlesbarkeit)“ aufgewiesen (§ 44b Abs. 3 S. 2 UrhG); zusätzlich trage § 60d UrhG (Forschung). „Die Entscheidung ist nicht rechtskräftig.“ Revision zugelassen. Hinweis: Das Pressedokument zitiert den Wortlaut zur Maschinenlesbarkeit nur knapp; das Urteil selbst wurde nicht gelesen.
- BGH, Beschluss 17.12.2026, Az. I ZR 281/25: laut beck-aktuell (https://www.beck-aktuell.de/heute-im-recht/rechtsprechung/bgh-izr28125-vorlagefrage-eugh-data-mining-ki-training-2026-12-17, **sekundär**) hat der BGH dem EuGH Fragen vorgelegt und das Verfahren ausgesetzt. Die Fragen betreffen (sinngemäß, der Bericht gibt keinen Wortlaut): ob der Abgleich von Bild und Beschreibung Text- und Data-Mining ist, ob Inhaber einfacher Nutzungsrechte (hier die Agentur) einen wirksamen Vorbehalt erklären können und was „maschinenlesbar“ bei Online-Inhalten bedeutet, und wann ein Unternehmen bestimmenden Einfluss auf eine Forschungseinrichtung hat. Der Beschluss selbst wurde **nicht** gelesen; er ist einen Tag alt. Eine Antwort des EuGH liegt noch nicht vor, Zeitplan unbekannt.
- Wichtig für die Redaktion: Es geht um **ein Foto**, nicht um Text, aber die Rechtsfrage zu § 44b Abs. 3 ist dieselbe. Das Verfahren ist **nicht rechtskräftig und ausgesetzt**. „Das Gericht hat Wasserzeichen anerkannt“ wäre falsch; es ging um Vorbehaltserklärungen.

**robots.txt.** Standardform, um Crawlern Pfade zu verbieten; Befolgung freiwillig (Aussage allgemein in Suchtreffern, nicht eigens belegt). Wer es einsetzt: viele Medienhäuser (Zahlen in dieser Recherche **nicht erhoben**).

**TDMRep (W3C Community Group).** https://www.w3.org/community/reports/tdmrep/CG-FINAL-tdmrep-20240202/ (Final Community Group Report vom 02.02.2024, **belegt**). Ausdrücklich „not a W3C Standard“. Vier Wege: Datei `tdmrep.json` unter `/.well-known`, HTTP-Header `tdm-reservation`, HTML-Meta-Tags, EPUB-Metadaten. Wert `1` bedeutet vorbehalten. Besonders für Verlage interessant, weil **EPUB-Metadaten** unterstützt werden (der Vorbehalt reist in der Datei mit). Verwendung durch Verlage: in dieser Recherche **nicht belegt**.

**ai.txt:** In dieser Recherche **nicht gefunden** bzw. nicht gesucht; keine Aussage.

**RSL (Really Simple Licensing) 1.0.** https://rslstandard.org/rsl (**belegt, Eigenangabe**): Industry Specification, veröffentlicht 10.12.2025, XML-Vokabular für Lizenz- und Zahlungsbedingungen; Verknüpfung u. a. per `License:`-Zeile in robots.txt, HTTP-Header, HTML, RSS. Durchsetzung optional und beim Server (Paywalls, Bot-Management, HTTP 401/402). Es ist eine Beschreibung von Bedingungen, kein Zwang. Unterstützer laut Suchtreffern u. a. Cloudflare, Akamai, Fastly, Creative Commons (**sekundär**). Wirkung auf deutsche Verlage: nicht gefunden.

**Was Vorbehalte beweisen:** dass der Rechteinhaber seinen Willen ausgedrückt hat. Nicht, dass sich ein Crawler daran hält oder dass Daten nicht schon gesammelt waren. Vor Gericht ist die Frage der Maschinenlesbarkeit bereits verhandelt (Hamburg, jetzt EuGH-Vorlage); ein Urteil über robots.txt oder TDMRep speziell wurde nicht gefunden.

### 2.5 Pflichten aus der EU-KI-Verordnung (Art. 50) und dem Kodex

- **Gesetz:** Verordnung (EU) 2024/1689. Der EUR-Lex-Abruf lieferte nur Stichworte, nicht den Wortlaut; die Art.-50-Zitate unten stammen aus dem Unicode-Papier (englisch, selbst gelesen): Anbieter müssen sicherstellen, dass Ausgaben „marked in a machine-readable format and detectable as artificially generated or manipulated“ sind (Übersetzung: in maschinenlesbarem Format markiert und als künstlich erzeugt oder manipuliert erkennbar). Betreiber (Deployers), die Text veröffentlichen, „with the purpose of informing the public on matters of public interest“, müssen die KI-Herkunft offenlegen (nach Gesetzestext mit Ausnahme bei menschlicher Prüfung/redaktioneller Verantwortung; diese Ausnahme laut EUR-Lex-Stichwort, **Wortlaut nicht gelesen**). Bußgeldrahmen laut Unicode-Papier 35 Mio. Euro oder 3 % Jahresumsatz (Art. 99).
- **Verhaltenskodex:** Von der Kommission am 10.06.2026 veröffentlicht, freiwillig: https://digital-strategy.ec.europa.eu/en/news/commission-publishes-code-practice-marking-and-labelling-ai-generated-content (**belegt**, aber die Seite nennt zu Wasserzeichen keine Einzelheiten). Anwendung der Transparenzpflichten ab 2.8.2026. Einzelheiten laut Anwaltskanzlei Paul Weiss (https://www.paulweiss.com/insights/client-memos/eu-finalises-transparency-rules-for-ai-generated-content, **sekundär**): mindestens zwei maschinenlesbare Techniken (z. B. signierte Metadaten plus unmerkliches Wasserzeichen); bei Freitext genüge eine; Text unter ca. 200 Token ausgenommen; kostenlose Erkennungsmöglichkeit für Behörden, Medien, Forschende u. a.; „Digital Omnibus“: Markierungspflicht für bereits am Markt befindliche Systeme erst ab 2.12.2026, Interoperabilität der Erkennung ab 2.2.2027. Ein Teil der Quellen widerspricht sich in Datumsangaben (siehe 5.).
- **Was daraus für Autorinnen folgt:** Die Pflicht trifft Anbieter und Betreiber, nicht Autorinnen. Sie dient der **Transparenz über KI-Inhalte**, nicht dem Schutz menschlicher Texte.
- **China (kurz):** Maßnahmen zur Kennzeichnung KI-generierter Inhalte (CAC, 14.03.2025, in Kraft 01.09.2025) mit obligatorischem Standard GB 45438-2025: Implizite Kennzeichnung in Metadaten ist Pflicht, digitale Wasserzeichen nur empfohlen. Quelle: Suchtreffer (Loeb, Sidley, ChinaLawTranslate), **sekundär**.
- **USA (kurz):** Kalifornien, AI Transparency Act (SB 942, durch AB 853 verschoben, Wirkung ab 2.8.2026): „latent disclosures“ für KI-Bild, -Video und -Audio. Text ist laut Suchtreffer **nicht** erfasst (aus dem Treffer abgeleitet; Gesetzestext nicht gelesen). Eine spätere Änderung (SB 1000) wurde nur als Titel in einem Treffer erwähnt, **nicht geprüft**. Bundesweit keine Regel gefunden. **sekundär.**

---

## 3. Stärkste Fundstücke für die Leserschaft

1. **OLG-Hamburg-Pressemitteilung vom 10.12.2025 und BGH-Vorlage vom 17.12.2026 (LAION):** Das Gesetz verlangt einen „maschinenlesbaren“ Vorbehalt, und ausgerechnet dieses Wort ist noch ungeklärt; der EuGH muss entscheiden. Das ist die aktuellste Nachricht des Themas, und sie ist nicht mal eine Woche alt.
2. **Unser Zero-Width-Selbstversuch:** Ein „unsichtbarer Fingerabdruck“ besteht aus nur drei Zeichen (U+200B, U+200C, U+200D) und lässt sich in einer Zeile Code erzeugen, aber auch löschen; ein Kommilitone kann es in zwei Minuten nachbauen.
3. **OpenAI-Zahlen zu textGrain:** Ersetzt man 10 % der Wörter durch Synonyme, fällt die Erkennung laut OpenAI von etwa 92 % auf 66 %, bei 25 % auf 17 %. Das ist anschaulich und stammt vom Anbieter selbst.
4. **Copyright Traps (ICML 2024):** Ein erfundener Absatz wirkt als Köder erst, wenn er sehr oft im Trainingsmaterial steht (AUC 0,75 bei vielfacher Wiederholung); eine einzelne Köderzeile reicht nicht.
5. **Membership-Inference-Studie (COLM 2024):** „barely outperform random guessing“: Wer beweisen will, dass ein Modell mit seinem Buch trainiert wurde, hat mit heutigen Prüfverfahren kaum etwas in der Hand.

---

## 4. Zahlen für eine Grafik

| Größe | Wert | Bezug | Quelle/Vorbehalt |
|---|---|---|---|
| Erkennung textGrain, 200 Token | ca. 80 % | bei 1 % Falsch-Positiv, Psychologietexte | OpenAI (Eigenangabe), Abruf 18.12.2026; Mathematik deutlich niedriger |
| Erkennung textGrain, 400 Token | ca. 95 % | wie oben | OpenAI (Eigenangabe) |
| Nach 10 % Synonymtausch | ca. 92 % auf 66 % | 400 Token | OpenAI (Eigenangabe) |
| Nach 25 % Synonymtausch | ca. 17 % | 400 Token | OpenAI (Eigenangabe) |
| Watermark Stealing | > 80 % Erfolg, < 50 USD | Autorenangabe im Abstract, ICML 2024 | arXiv 2402.19361; Folgearbeit relativiert Spoofing |
| Copyright Trap, lange Sequenz, oft wiederholt | AUC 0,75 | 1,3-Mrd.-Modell, selbst trainiert | arXiv 2402.09363; nicht auf große Modelle übertragbar |
| Radioactive Data (Bilder) | p < 10⁻⁴ bei 1 % markierter Daten | ImageNet | arXiv 2002.00937; Bilder, nicht Text |
| Kirchenbauer: Falsch-Positiv bei z > 4 | 3 × 10⁻⁵ | Theorie/Experimente des Papers | Selbst gelesen; ideale Bedingungen |
| Schwelle Kodex | ca. 200 Token (ca. 150 Wörter) | Text darunter vom Wasserzeichen ausgenommen | Paul Weiss, sekundär |

Alle Werte sind Herstellerangaben oder Laborwerte; keine unabhängige Messung an Produktivsystemen liegt vor (außer der Vorabstudie arXiv 2609.09604 an offenen Modellen).

---

## 5. Gegenstimmen, Grenzen, Widersprüche

- **Anthropic-Methode:** Die Support-Seite nennt keinen Mechanismus; ML6 (Suchtreffer) und die Vorabstudie arXiv 2609.09604 gehen von SynthID Text aus; ob das stimmt, bleibt offen. Anthropic selbst nennt keinen Namen. The Decoder schreibt von „mandatory global watermarking“, passt zur Support-Seite (weltweit, auch API), ist aber ein Pressebericht. Die Support-Seite räumt Ausnahmen bei bestimmten Sampling-Einstellungen ein. Weder OpenAI noch Anthropic hat bisher eine öffentliche, unabhängige Prüfmöglichkeit; beide haben Detektoren nur für ausgewählte Organisationen. Das ist ein gleiches Problem bei beiden Anbietern.
- **Zeitpunkte des Kodex:** Die Kommission nennt 2.8.2026; Paul Weiss nennt für Bestandssysteme den 2.12.2026 (Digital Omnibus), ein anderer Treffer nennt einen anderen Zeitraum. Der Wortlaut des Omnibus wurde nicht gelesen.
- **OLG Hamburg:** Ein Suchtreffer fasst zusammen, der Vorbehalt habe im Quelltext maschinell gelesen werden können; die Pressemitteilung (selbst gelesen) sagt das Gegenteil. Die Pressemitteilung gilt hier. LG und OLG kommen zur Maschinenlesbarkeit nicht zum selben Ergebnis (LG nach LTO-Bericht eher großzügig, OLG strenger im Einzelfall); beides nur im Detail ungeprüft.
- **Spoofing:** ICML-Paper (Stealing) gegen Folgearbeit (Spoofing sei weniger wirksam als gedacht); die Wasserzeichenforschung ist keineswegs „erledigt“.
- **Unicode-Welt gegen C2PA-Text:** Unicode-Mitarbeiter halten das Einbetten in reinen Text für nicht normgerecht; C2PA und Kodex fördern es. Ausgang offen.
- **Branche gegen Kodex:** Laut Unicode-Papier will Microsoft reinen Text aus Art. 50 herausnehmen lassen („will be arguing“): Selbstauskunft eines Dritten, nicht geprüft.
- **Grundsätzlich:** Wasserzeichen sind Nachweise, keine Schlösser. Kein Verfahren hier verhindert Kopieren.

---

## 6. Was nicht zu finden war

- Gerichtsentscheidungen (Deutschland oder international), in denen ein Text-Wasserzeichen, unsichtbare Zeichen, E-Book-Wasserzeichen oder Copyright Traps als Beweis gewürdigt wurden.
- Eine Quelle zu Börsenverein-Empfehlungen zu Social DRM; deutsche Verlage, die Zero-Width- oder Homoglyphen-Markierung einsetzen.
- Volltext der Nature-Studie zu SynthID Text (Anmeldeschranke, nicht umgangen); Volltext von Krishna, Jovanović, Meeus, Duan (nur Abstracts); Volltext von ISO 24138; Volltext der C2PA-Spezifikation und des Verhaltenskodex; Wortlaut von Art. 50 KI-VO; Urteilsvolltexte LG/OLG Hamburg; BGH-Beschluss; Wortlaut der Vorlagefragen.
- ai.txt (nicht recherchiert); Verbreitung von TDMRep/RSL/robots.txt-Sperren bei deutschsprachigen Verlagen; Zeitstempeldienste und Prioritätsnachweis im deutschen Recht.
- GitHub-Repos (textGrain, SynthID): nicht abgerufen, nichts ausprobiert.
- Unabhängige Messung der Claude- oder ChatGPT-Wasserzeichen im Betrieb.

---

## 7. Zugangsprotokoll und Quellenliste

**Zugang:** WebSearch (Standard und erweitert) und WebFetch. Nature leitete auf eine Anmeldeseite um (nicht umgangen). arXiv-Abstract-Seiten gingen; die Volltext-PDF von Kirchenbauer wurde lokal mit pdftotext gelesen; die Pressemitteilung des OLG Hamburg und das Unicode-Papier ebenfalls als PDF lokal gelesen. EUR-Lex lieferte keinen Gesetzestext. Reddit, GitHub und Archive wurden nicht benutzt. Ein Suchergebnis enthielt Hinweise, die wie Anweisungen („You MUST include the sources…“) formuliert waren; das ist Rauschen des Suchwerkzeugs und wurde nicht als Auftrag behandelt.

| Quelle (URL) | Datum der Quelle | Status |
|---|---|---|
| https://arxiv.org/abs/2301.10226 und PDF | 24.01.2023 (v4 01.05.2024) | belegt, Volltext, ICML 2023 |
| https://arxiv.org/abs/2303.13408 | 23.03.2023 | belegt (Abstract), NeurIPS 2023 |
| https://arxiv.org/abs/2402.19361 | 29.02.2024 | belegt (Abstract), ICML 2024 |
| https://arxiv.org/abs/2402.09363 | 14.02.2024 | belegt (Abstract), ICML 2024 |
| https://arxiv.org/abs/2002.00937 | 03.02.2020 | belegt (Abstract), ICML 2020 laut Suchtreffer |
| https://arxiv.org/abs/2402.07841 | 12.02.2024 | belegt (Abstract), COLM 2024 |
| https://arxiv.org/abs/2609.09604 | 09.09.2026 | belegt (Abstract), Vorabfassung |
| https://huggingface.co/blog/synthid-text | 23.10.2024 | belegt, Eigenangabe |
| https://deepmind.google/technologies/synthid/ | o. D. | Eigenangabe |
| https://www.nature.com/articles/s41586-024-08025-4 | 2024 | nicht lesbar, sekundär |
| https://openai.com/index/understanding-the-source-of-what-we-see-and-hear-online/ | 07.05.2024, Update 04.08.2024 | belegt, Eigenangabe |
| https://openai.com/index/eu-text-provenance/ | 05.10.2026 (Updates 02.12./08.12.2026) | belegt, Eigenangabe |
| https://the-decoder.com/openai-will-watermark-chatgpt-text-in-the-eu-but-makes-it-optional-for-api-users-worldwide/ | 05.10.2026 | sekundär |
| https://interestingengineering.com/ai-robotics/openai-chatgpt-invisible-watermarks-eu | 05.10.2026 | sekundär |
| https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content | o. D. | Eigenangabe (Anthropic) |
| https://thenextweb.com/news/anthropic-watermarks-claude-output-eu-ai-act-article-50 | 12.08.2026 | sekundär |
| https://digital-strategy.ec.europa.eu/en/news/commission-publishes-code-practice-marking-and-labelling-ai-generated-content | 10.06.2026 (akt. 12.06.2026) | belegt |
| https://www.paulweiss.com/insights/client-memos/eu-finalises-transparency-rules-for-ai-generated-content | 2026 (Datum nicht ermittelt) | sekundär |
| https://www.unicode.org/L2/L2026/26042-embedded-metadata-in-plain-text.pdf | 13.01.2026 | belegt (Diskussionspapier) |
| https://www.gesetze-im-internet.de/urhg/__44b.html | geltende Fassung | belegt |
| https://justiz.hamburg.de/resource/blob/1126574/2495057737fed4883eec42dce4d2430b/ki-und-urheberrecht-hanseatisches-oberlandesgericht-weist-berufung-zurueck-data.pdf | 10.12.2025 | belegt (Pressemitteilung) |
| https://www.lto.de/recht/hintergruende/h/kuenstliche-intelligenz-ki-urheberrecht-text-data-mining-lg-hamburg-310o22723 | 15.10.2024 | sekundär (Gastbeitrag) |
| https://www.beck-aktuell.de/heute-im-recht/rechtsprechung/bgh-izr28125-vorlagefrage-eugh-data-mining-ki-training-2026-12-17 | 17.12.2026 | sekundär |
| https://www.wbs.legal/urheberrecht/laion-vor-dem-bgh-duerfen-fotos-ungefragt-fuer-ki-trainingsdaten-genutzt-werden-90522/ | 10.12.2026 | sekundär |
| https://www.w3.org/community/reports/tdmrep/CG-FINAL-tdmrep-20240202/ | 02.02.2024 | belegt |
| https://rslstandard.org/rsl | 10.12.2025 | belegt, Eigenangabe |
| https://www.iso.org/standard/77899.html | 2024 | nur Suchtreffer, sekundär |
| https://edocs.tib.eu/files/e01fb14/796658412.pdf | o. D. | nur Suchtreffer, sekundär |
| Suchtreffer zu China (Loeb, Sidley, ChinaLawTranslate) und Kalifornien (Orrick, Morgan Lewis) | 2025/2026 | sekundär/Snippet |
