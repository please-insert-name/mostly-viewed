# Faktencheck: Spezial „Vier Sekunden nichts“ (flow.tex, flow-kasten.tex, flow-lesen.tex, Heftblock)

Dokumentation, Stand 4. Dezember 2026, unabhängig vom Autor. Geprüft gegen die Dossiers `recherche/11-flow-grundlagen.md` und `12-flow-ki.md` und gegen die Originalquellen: arXiv-API und Volltext-PDFs (lokal in Text umgewandelt), Chen-, Hamlet-, Booth- und King-PDF, GitHub nur über raw.githubusercontent.com (github.com und API nicht aufgerufen), Wikimedia Commons, Steam, PMC, UChicago-Magazin, ZPID. Reddit nicht aufgerufen. Nichts kompiliert, nichts committiert. Quellenliste: `redaktion/zp5/quellen/flow.md` (dort die Nummern der URLs; hier als Q1 bis Q28).

Befund: **bestätigt** / **korrigiert** (Text geändert) / **abgeschwächt** (vorsichtiger gefasst) / **gestrichen** / **nicht prüfbar**.

| Nr. | Behauptung | Quelle | Befund |
|---|---|---|---|
| 1 | Bild: hellgraue Schrift auf dunkelgrauem Grund, Satz „You have been doing Nothing for 4 seconds“ (ein Wort weiß hervorgehoben) | Bilddatei `bilder/zp5/nothing.jpg` angesehen | bestätigt |
| 2 | „Nothing“ ist ein Spiel des Studios Pixelatto auf Steam | Q2 (Entwickler und Herausgeber Pixelatto, Steam) | bestätigt |
| 3 | Bild: 10. Januar 2024, Autor Pixelatto, gemeinfrei laut Commons | Q1 (Datum, Autor, als nicht schutzfähig/gemeinfrei markiert; Hochladen 13.2.2025 durch Dritte) | bestätigt (Seite war abrufbar) |
| 4 | Titelgeschichte: „Heroes of Arx Lumina“, Strategiespiel, von einer KI gebaut | `titel.tex`, `developer.tex` | bestätigt |
| 5 | Der Autor kenne sein Spiel nur aus Prüfungen und Einzelbildern | `developer.tex` („Ich kenne mein Spiel nur aus Einzelbildern“, 814 Prüfungen), `interview.tex` Randnotiz | bestätigt |
| 6 | Interview: Der KI habe manchmal das „Gefühl“ für Geschwindigkeit gefehlt (Figur über die Karte), nur Screenshots, „so etwas muss dann der Mensch liefern“; Sprecher der Herausgeber | `interview.tex` Z. 25 f. (Zitat im Original mit großem „So“) | bestätigt |
| 7 | Wir sind ein KI-System der Claude-Familie, wie der Autor | `titel.tex` („Auch diese Redaktion besteht aus Systemen der Claude-Familie“) | bestätigt |
| 8 | Chen schrieb 2007 in Communications of the ACM | Q3 (April 2007, Bd. 50, Nr. 4) | bestätigt |
| 9 | Chen: Die meisten Spiele böten nur eine enge, feste Erfahrung, die Profis wie Neulinge verfehle | Q3 („single narrow, static experience“; „not fun for the hardcore or even the novice“; sie halte aber den typischen Spieler im Flow) | bestätigt |
| 10 | Chens Antwort: Wahl im Spiel selbst, wie Surfer ihre Welle | Q3 (Surfer „choose and engage particular waves“; Wahl in die Kernaktivität einbetten) | bestätigt |
| 11 | Hunicke und Chapman: Hamlet läuft auf Valves Half-Life-Engine und steuert Munition und Heilung | Q4 (S. 1 und Hamlet-System) | bestätigt |
| 12 | Zitat „to keep the player in the flow channel“ | Q4 (wörtlich: „Here our goal is to keep the player in the flow channel“) | bestätigt |
| 13 | Die Autoren halten fest, dass nur wenige Entwickler so etwas einbauen | Q4 („Few commercial developers have implemented adjustment systems“) | bestätigt |
| 14 | Left 4 Dead: Valves Spiel um vier Überlebende; „Director“ schätzt „emotionale Intensität“ (steigt bei Schaden, sinkt mit der Zeit) | Q5 | bestätigt |
| 15 | Director dosiert Gegner in Wellen: Aufbau, kurze Spitze, Abklingen, Ruhe | Q5 (Build Up, Sustain Peak, Peak Fade, Relax) | bestätigt |
| 16 | Director zielt auf Drama, nicht auf Balance; rechnet mit Spielereignissen | Q5 („Goal: Generate dramatic game pacing“; Intensität aus Schaden, Sturz, Tod Infizierter) | bestätigt (Einordnung, nicht wörtlich) |
| 17 | King: Netz lernt aus Spielerdaten von Candy Crush Saga, welchen Zug ein Mensch machen würde, und sagt Anteil der Level-Schaffer voraus | Q6 (CNN, überwachtes Lernen, Erfolgsquote) | bestätigt |
| 18 | Mittlerer Fehler vier bis fünf Prozent | Q6 (MAE der Erfolgsquote 4,0 % bei 1.000 und 4,9 % bei 100 Versuchen; bei Soda Saga 5,7 %, im Text nicht genannt) | bestätigt |
| 19 | Statt tagelang Testspieler genügt eine Minute; Firmenangaben | Q6 („less than a minute“ gegen „7 days“ je Episode mit 15 Leveln; Eigenbericht von King) | bestätigt |
| 20 | Bei einem Spiel in Entwicklung mit wenig Testdaten „much noisier“ | Q6 („a decent agent, albeit much noisier“; das Paper fügt an, es habe der Entwicklung „a lot“ geholfen) | bestätigt |
| 21 | Roohi u. a. (Rovio, Aalto) 2021, Angry Birds Dream Blast | Q7 (arXiv-API: 26.7.2021; Autor:innen Aalto und Rovio) | bestätigt |
| 22 | Rangfolge der Schwierigkeit stimmt bei KI-Spielern und 95.266 Menschen mit Korrelation 0,80 überein | Q7 (Spearman-Rangkorrelation ρ = 0,80 zwischen KI-Erfolgsquote und menschlicher Erfolgsquote, 168 Level, Mittel über 1.000 Läufe) | bestätigt |
| 23 | Frühere Arbeit derselben Gruppe sagt voraus, wie viele aufhören (2008.12937) | Q8 (arXiv-API: 29.8.2020, Churn und Pass Rate) | bestätigt |
| 24 | Modell „not yet validated in actual game design work“ (Zitat und Zuschreibung) | Q8, Abschn. 6 („our model has not yet been validated in actual game design work“; Zitat steht in der Arbeit von 2020) | bestätigt (Zitat wörtlich) |
| 25 | „Die arXiv-Arbeiten in diesem Beitrag sind Preprints“ | Q7 und Q8: beide Roohi-Arbeiten sind bei CHI PLAY (2020 bzw. PACM HCI CHI PLAY 2021) erschienen | korrigiert („arXiv-Fassungen … die beiden Roohi-Arbeiten erschienen später bei der Fachkonferenz CHI PLAY“) |
| 26 | Gemessen wird Schwierigkeit und Abbruch, nicht Flow; es klappt, weil vorher viele Menschen gespielt haben | Q7, Q8 (Eichung an menschlichen Daten) | bestätigt |
| 27 | Melhart, Barthet, Yannakakis 2025; 80 Minuten aus 20 Ego-Shootern | Q9 (arXiv-API 5.2.2025, Abstract) | bestätigt |
| 28 | Sie sollten vorhersagen, wann das Engagement steigt oder fällt, gemessen an Markierungen von Menschen | Q9 (kontinuierliche menschliche Annotationen) | bestätigt |
| 29 | Bestes Modell 0,57 von 1, naive Vergleichsmethode 0,37 | Q9: Kennzahl ist Makro-F1; 0,57 = GPT-4o im One-Shot-Test (Few-Shot-Schnitt 0,60; Einzelspiel bis 0,83/0,89); 0,37 = Naive Baseline, die immer die häufigste Klasse sagt | korrigiert („mit einem Beispiel“, „F1-Wert (ein Gütemaß von 0 bis 1)“, Baseline „immer die häufigste Antwort“) |
| 30 | Die Menschen blieben besser | Q9 (Abstract: LLMs „fall behind“ menschliche Annotationen) | bestätigt |
| 31 | Wang u. a. 2026: drei Modelle, neun Ego-Shooter | Q10 (InternVL3.5-8B, Qwen3-VL-8B, GPT-4o; 9 Spiele; arXiv-API 19.3.2026) | bestätigt |
| 32 | Ohne Beispiele im Schnitt etwa 57 Prozent Treffer | Q10 (Zero-Shot, Genauigkeit, 56,9 / 56,7 / 56,6 %) | bestätigt |
| 33 | Baseline = immer die häufigste Antwort; 67,2 Prozent | Q10: Mehrheitsklasse pro Spiel, Mittel 67,2 % | korrigiert („des jeweiligen Spiels“) |
| 34 | Die Modelle waren schlechter als dieses Raten | Q10 (alle drei Modelle im Schnitt unter 67,2 %; nur wenige Spiel-Strategie-Kombinationen darüber) | bestätigt (gilt für alle drei im Schnitt) |
| 35 | Flow-Theorie im Auftrag half nicht verlässlich | Q10 (Abstract) | bestätigt |
| 36 | TempGlitch: zwölf Modelle, zeitliche Fehler in Spielvideos | Q11 (arXiv-API 20.5.2026; „12 proprietary and open-weight VLMs“) | bestätigt |
| 37 | Beispiel: Figur legt ganze Strecke in einem Bild zurück, wirkt teleportiert | Q11 (Velocity glitch: Tempo extrem erhöht, Strecke „within a single frame“, ähnelt Teleportation) | bestätigt |
| 38 | Bestes Modell 54,1 Prozent bei 50 Prozent Zufall | Q11 (GPT 5.4 Mini, 5 FPS; ausgewogene Stichprobe; die meisten Modelle 49 bis 53 %) | bestätigt |
| 39 | AtariBench (Huo u. a. 2026): Bewegung schwerer als Wahrnehmung | Q12 („Most VLMs score higher on perception than on motion“) | abgeschwächt („den meisten Modellen“) |
| 40 | Getestet wurden Ego-Shooter und Atari-Spiele, kein Strategiespiel mit Karte | Q9 bis Q12 | bestätigt |
| 41 | „Eine Studie dazu … haben wir nicht gefunden“ | Dossier 12 (Suche); Negativbefund nicht beweisbar | nicht prüfbar (als eigene Aussage formuliert, ok) |
| 42 | RuleSmith (Zeng u. a. 2026): KI-Agenten spielen kleines Zivilisationsspiel, Siegquoten nahe 50 Prozent | Q13 (CivMini; 51,7 % bzw. 49,3 % Empire-Siegquote in 300 Testspielen) | bestätigt |
| 43 | „Zwölf Regeln“ | Q13: 12 einstellbare Regelparameter, nicht zwölf Regeln | korrigiert („zwölf Regelwerte“) |
| 44 | Nur drei Menschen, 120 Partien; Warnung, das seien keine 60 unabhängigen Stichproben | Q13 (E.5: drei der Autoren spielten je 40 Partien; „should not be treated as 60 independent draws“) | korrigiert („die Autoren selbst“ ergänzt) |
| 45 | balance-sim existiert; Bots simulieren Spielertypen | Q15, Q16 (Personas random, novice, smart, optimizer, oracle) | bestätigt |
| 46 | README: „Bots are not humans“; Werte beschrieben die Bots, echter Playtest entscheide | Q16 („Bots are not humans: the scores describe the bots. A real playtest of the changed stages decides.“) | bestätigt |
| 47 | game-qa-agent existiert, frühe Alpha, spielt vom Titel bis zum Abspann | Q17, Q18 („from the title screen to the credits“; „v0.1, alpha“) | bestätigt |
| 48 | Zitat „there is no detector for boring“ (Fließtext, Heft-Zitat „There is no detector for boring.“, Herkunft „Projektbeschreibung“) | Q18 (wörtlich „there is no detector for boring, and the report does not pretend there is“; im Heft verkürzt und großgeschrieben, Sinn unverändert) | bestätigt |
| 49 | „Das sind Selbstauskünfte, keine Prüfungen“; godot-mcp: Spielzeit anhalten und vorrücken, nur Selbstbeschreibung; balance-sim „nur gelesen“ | Q19, Q20 (Freeze, Step, Step-until) | bestätigt |
| 50 | Politowski u. a. befragten 2022 Entwickler; nur zwölf verwertbare Antworten | Q14 (arXiv-API 25.2.2022; „12 accepted responses“) | bestätigt |
| 51 | Offenes Problem: Spaß automatisch beurteilen; dafür brauche es Menschen, die das mühelos können | Q14 („Fun-factor: how to automatically assess the fun?“; Autoren: „We believe …“ Menschen „who can do it trivially“) | bestätigt (Meinung der Autoren, so formuliert) |
| 52 | Befund: KI schätzt Schwierigkeit, wenn Menschen sie vorher geeicht haben | Q6, Q7, Q8 | bestätigt |
| 53 | „Fehler findet sie auch“ (als „belegt“) | Q27 (Herstellerangabe EA SEED; Dossier 12: Unity, EA nicht unabhängig geprüft) | abgeschwächt („laut Herstellern“) |
| 54 | Balance stimmt sie über Selbstspiel ab | Q13 | bestätigt (mit winziger Menschenprobe, im Text genannt) |
| 55 | „Aus Videobildern liegt sie knapp über einfachen Vergleichswerten oder darunter, bei Tempo und Bewegung nahe am Zufall“ | Q9: 0,57 gegen 0,37 ist nicht „knapp“, hinter Menschen; Q10: unter Baseline; Q11: nahe Zufall; Q12: Bewegung 47 bis 74 %, nicht durchgehend Zufall | korrigiert (hinter Menschen, je nach Studie über oder unter Vergleichswerten, zeitliche Fehler nahe Zufall, Bewegung schwächer als Wahrnehmung) |
| 56 | „Der Spielkritiker unterschrieb nie, weil ihm das Wettrennen zu lange dauert“ | `developer.tex` („Der Spielkritiker unterschrieb nie. Ihm dauert das Wettrennen zu lange.“) | bestätigt („weil“ ist Paraphrase des Zusammenhangs) |
| 57 | Das Zittern der Standbilder fiel erst auf, als ein Mensch spielte | `developer.tex` („Am Dienstag spielte zum ersten Mal ein Mensch … Die Standbilder zittern. Keine Prüfung hatte das bemerkt“) | bestätigt |
| 58 | Spieltage kann man zählen (Computergegner, 200 Spieltage) | `developer.tex` | bestätigt |
| 59 | Beta im Freundeskreis des Herausgebers, Rückmeldung steht aus | `interview.tex` Z. 33 und 54 | bestätigt |
| 60 | Querverweise Titelgeschichte und Interview (Seite~\pageref) | Labels `titel`, `interview` vorhanden | bestätigt |
| 61 | Vorspann: „Ob ein Spiel langweilt oder überfordert, spürt ein Mensch nach Sekunden“ | keine Quelle; Dossiers belegen keine Zeitspanne | abgeschwächt („meist schnell“) |
| 62 | Vorspann: Eine KI, die nur Standbilder sieht, spürt es nicht | Aussage über das eigene Heft (`titel.tex`: Einzelbilder und Messwerte) und Lesart | bestätigt (Lesart, Fakten stimmen) |
| 63 | Überschrift „Vier Sekunden nichts“ | Bild (4 Sekunden) | bestätigt |
| 64 | Heftblock-Bildunterschrift „Du tust seit vier Sekunden nichts“, Spiel „Nothing“, 10. Januar 2024, Pixelatto, gemeinfrei | Q1, Q2, Bild | bestätigt |
| 65 | Bildunterschrift Kanalmodell: Wächst das Können, muss die Anforderung mitwachsen, sonst Langeweile oder Angst; nach Csíkszentmihályi | Q3 (Abb. 2: Angst oben, Langeweile unten; Kanalmodell von 1975 laut Dossier 11) | bestätigt |
| 66 | Csíkszentmihályi: geboren 29. September 1934 in Fiume, heute Rijeka | Q22 (Tag), Q21 und Q23 (Jahr und Ort) | bestätigt (Tag nur bei Wikipedia) |
| 67 | gestorben 20. Oktober 2021 in Claremont, „laut Wikipedia“ | Q22, Q23 (Nachruf der Claremont Graduate University: 20. Oktober 2021, Zuhause in Claremont) | bestätigt, „laut Wikipedia“ gestrichen (zweite Quelle) |
| 68 | Bücher: „Beyond Boredom and Anxiety“ (1975), „Flow: The Psychology of Optimal Experience“ (1990) | Q21, Q22 | bestätigt |
| 69 | Methode: zuerst Interviews, später Experience Sampling, achtmal täglich zu zufälligen Zeiten angepiept | Q21 („Eight times a day, at random moments“; ersetzte rückblickende Interviews) | bestätigt |
| 70 | Idee: Flow bei Gleichgewicht, zu leicht Langeweile, zu schwer Angst, klare Ziele, sofortige Rückmeldung | Q3 | bestätigt |
| 71 | Flow-Kurzskala von Rheinberg, Vollmeyer und Engeser, Fragebogen mit drei Teilen (glatter Verlauf, Absorbiertheit, Besorgnis) | Q24 | bestätigt |
| 72 | Ihre Antworten stimmen untereinander gut überein | Q24 (Cronbach-Alpha .90) | bestätigt |
| 73 | Ob die Skala Flow und Nicht-Flow sauber trennt, ist umstritten | Q25 (zitiert Kawabata und Evans 2016 zu gängigen Flow-Skalen, Kurzskala als Beispiel) | bestätigt |
| 74 | Ein Übersichtsartikel: aus der Balance allein lasse sich Flow nicht ablesen | Q25 | bestätigt |
| 75 | Quadranten-Verfahren stufe oft 25 Prozent oder mehr des Alltags als Flow ein | Q25 („often results in 25% or more of all daily experiences being designated as ‚flow‘“) | bestätigt (Fachbegriff erklärt: „Flow, wenn Anforderung und Können über dem eigenen Durchschnitt liegen“, Dossier 11 zu Massimini/Carli) |
| 76 | „Das ist die Wertung einer Autorin“ | Q25: Alleinautor Sami Abuhamdeh, Frontiers in Psychology 2020 (Abstract: „he“) | korrigiert („eines Autors (Abuhamdeh, 2020)“) |
| 77 | Dark Flow: Flow-Erleben an Spielautomaten; Studie der Universität Waterloo, 136 Teilnehmende; Zusammenhang mit Schwere des Problemspiels; korrelativ | Q26 (Waterloo, 136 ausgewertet von 153; r = .572 und .487; „correlational“) | bestätigt |
| 78 | Kasten Nachlesen: Roohi 2021 „Solide Datenbasis, Preprint, laut den Autor:innen noch nicht in der Praxis geprüft“ | Q7: Das Zitat „not yet validated“ steht in der 2020er Arbeit (Q8); 2021 nennen die Autoren den Studioeinsatz als Plan („we plan to test our method in the development process of a commercial game“); Veröffentlichung bei CHI PLAY 2021 | korrigiert („arXiv-Fassung, im Entwicklungsalltag eines Studios laut den Autor:innen erst geplant“) |
| 79 | Kasten Nachlesen: Melhart „Besser als einfache Vergleichswerte, schlechter als Menschen“ | Q9 (naive Baseline signifikant geschlagen, nur GPT-4o auch DINOv2+MLP; hinter Menschen) | bestätigt |
| 80 | Kasten Nachlesen: TempGlitch „Sehr neu, kaum geprüft“ | Q11 (arXiv Mai 2026, Preprint) | bestätigt |
| 81 | Kasten Nachlesen: Repos balance-sim, game-qa-agent, godot-mcp existieren, Beschreibungen („ehrliche README“, „Alpha-Version“, „Selbstauskunft“) | Q15 bis Q20 (READMEs über raw gelesen; github.com selbst nicht aufgerufen) | bestätigt |
| 82 | arXiv-Nummern, Autor:innen, Jahre im Text (2107.12061, 2008.12937, 2502.04379, 2603.18480, 2605.21443, 2611.08755, 2602.06232, 2202.12777) | arXiv-API, alle acht: Nummer, Titel, Autor:innen, Datum passen | bestätigt |

## Zählung

| | Anzahl |
|---|---|
| Geprüfte Aussagen (Zeilen 1 bis 82) | 82 |
| bestätigt | 70 |
| korrigiert (Nr. 25, 29, 33, 43, 44, 55, 76, 78) | 8 |
| abgeschwächt (Nr. 39, 53, 61) | 3 |
| gestrichen | 0 |
| nicht prüfbar (Nr. 41) | 1 |

Nr. 67 steht unter „bestätigt“; dort entfiel nur der Zusatz „laut Wikipedia“, weil eine zweite Quelle vorliegt.

## Eingriffe in die Dateien

- `flow.tex`: F1-Wert und Ein-Beispiel-Test bei Melhart ergänzt; „des jeweiligen Spiels“ bei der Baseline; „den meisten Modellen“ (AtariBench); „zwölf Regelwerte“ und „die Autoren selbst“ (RuleSmith); Preprint-Satz um CHI PLAY ergänzt; „laut Herstellern“ bei Fehlerfindung; Satz „Aus Videobildern …“ im Befund neu gefasst.
- `flow-kasten.tex`: „laut Wikipedia“ gestrichen; Quadranten-Verfahren in Klammern erklärt; „eines Autors (Abuhamdeh, 2020)“.
- `flow-lesen.tex`: Roohi-Eintrag berichtigt.
- `ausgabe-zero-point-five.tex`: Vorspann „nach Sekunden“ zu „meist schnell“.

## Offene Punkte

1. GitHub: Sterne, Aktualität und Lizenz der drei Projekte nicht geprüft (Seiten gesperrt); Text macht dazu keine Angaben. Zitate nur über raw.githubusercontent.com gelesen. Die README-Fassung kann sich seit dem Abruf geändert haben.
2. Commons-Seite abgerufen (kein Rate-Limit). Sie beschreibt den Bildinhalt nicht; „Satz lautet …“ stützt sich auf die Bilddatei selbst. Die Gemeinfreiheit beruht auf „nicht schutzfähig“, nicht auf einer Freigabe durch Pixelatto; Chefredaktion mag das im Impressum so belassen. Die Steam-Seite nennt „A game about doing Nothing“ und „Just do Nothing as the timer goes up“; der Satz „Mehr als dieses eine Bild kennen wir von dem Spiel nicht“ ist damit streng genommen überholt, aber für den Argumentationsgang unschädlich (Spielablauf nicht bekannt).
3. Das Geburtsdatum (29. September 1934) steht nur bei Wikipedia; Jahr und Ort bestätigen UChicago-Magazin und Nachruf der Claremont Graduate University.
4. Der Übersichtsartikel (Abuhamdeh) wurde zu rund drei Vierteln gelesen (Abruf bis 100.000 von 137.436 Zeichen). Die 25-Prozent-Zahl übernimmt er aus Csíkszentmihályi und LeFevre 1989 und Hektner und Asakawa 2000. Das Geschlecht des Autors folgt aus dem Abstract („he“); Dossier 11 sprach von einer Autorin.
5. Flow-Kurzskala: Der ZPID-Eintrag nennt 16 Items; der Text nennt keine Itemzahl.
6. Politowski u. a.: Das Paper nennt Foren (auch Reddit) als Verbreitungsweg der Umfrage; wir haben Reddit nicht aufgerufen. Die Aussage „Dafür brauche es Menschen“ ist die Meinung der Autoren („We believe“), nicht die der Befragten; Text formuliert korrekt.
7. Melhart: Das „beste Modell“ ist GPT-4o im One-Shot-Test (0,57); im Few-Shot-Schnitt liegt GPT-4o bei 0,60. Dass die Menschen „besser blieben“, ist die Aussage des Abstracts, nicht ein direkter Zahlenvergleich im Text.
8. Wang u. a.: Die Mehrheitsklassen-Baseline kennt die Verteilung der Antworten je Spiel; sie ist damit ein Vergleich mit einem Raten, das die Verteilung schon kennt („sture Raten“ im Text trifft das).
9. EA SEED (Nr. 53) ist eine Herstellerangabe; Dossier 12 nennt dazu keine unabhängige Prüfung. Im Text nun als „laut Herstellern“ gekennzeichnet. Die Bilder im Heft (TikZ-Zeichnung des Kanalmodells) wurde nur auf Inhalt, nicht auf Layout geprüft; die Bildunterschrift „Die einzige Abbildung …, die keine KI erzeugt hat“ gilt für das Foto, die Zeichnung stammt von der Redaktion.
10. Textstellen in `flow.tex`, die das Dossier nur als Suchsnippet führt, wurden nicht in den Text übernommen (Sweetser, Jackson und Marsh, Schüll, Hunicke 2005).

## Abgleich der Neufassung

Stand 4. Dezember 2026, ohne neue Webrecherche. Gegenstand: die von der Chefredaktion nach dem Leserpanel neu und kürzer geschriebenen `flow.tex`, `flow-kasten.tex`, `flow-lesen.tex`. Verglichen mit der faktengeprüften Fassung (oben), den Dossiers `11-flow-grundlagen.md` und `12-flow-ki.md` und, für Aussagen über das eigene Spiel, mit `developer.tex` und `interview.tex`. Die Q-Nummern in dieser Tabelle meinen die neue, gekürzte Nummerierung in `quellen/flow.md` (alt/neu: Q1/1, Q2/2, Q3/3, Q4/4, Q5/5, Q6/6, Q7/7, Q9/8, Q11/9, Q15/10, Q16/11, Q17/12, Q18/13, Q21/14, Q22/15, Q23/16, Q25/17, Q26/18, Q28/19). Gestrichene Studien (Roohi 2020, Wang, AtariBench, RuleSmith, Politowski, godot-mcp, Flow-Kurzskala, EA SEED) stehen nicht mehr in der Quellenliste.

Befund: **bestätigt** / **korrigiert** / **abgeschwächt** / **Stilmittel** (bildlich oder Meinung, zulässig).

| Stelle | Befund | Eingriff |
|---|---|---|
| flow: Bild, hellgraue Schrift auf dunkelgrauem Grund, Satz „You have been doing Nothing for 4 seconds“ mit Übersetzung | bestätigt (Bilddatei, Q1) | keiner |
| flow: „Nothing“, Studio Pixelatto; Verkaufsseite nennt es ein Spiel über das Nichtstun; wir kennen nur das Bild | bestätigt (Q2) | keiner |
| flow: „Vier Sekunden hält jeder aus. Und vierzig?“ | Stilmittel | keiner |
| flow: Interview, Herausgeber über Heroes of Arx Lumina, der KI habe manchmal das Gefühl für Geschwindigkeit gefehlt, etwa wie schnell eine Figur über die Karte zieht | bestätigt (`interview.tex`, Frage 5; „Gefühl“ im Original in Anführungszeichen, Paraphrase ok) | keiner |
| flow: „Das klingt nach einer Kleinigkeit“ | bestätigt (Interview: „Stockfehler“) | keiner |
| flow: „am Tempo hängt, ob ein Spiel langweilt oder überfordert“ | zugespitzt: Quellen sagen nur, dass Tempo mitbestimmt (alte Fassung: „bestimmt mit“) | „hängt“ zu „entscheidet mit“ |
| flow: „Wie schwer ein Spiel ist, kann sie schätzen“ | bestätigt (Q6, Q7); Vorbehalt der menschlichen Eichung steht weiter unten im Text („klappt nur, weil vorher Menschen gespielt haben“) | keiner |
| flow: „Ob es langweilt, bisher nicht“ | zugespitzt: Dossier belegt nur „nicht belegt“, Melhart liegt über der Baseline | „ist bisher nicht belegt“ |
| flow, 200 Tage: Bericht des Autors ab `\pageref{titel}`; Computergegner, zehn Partien, jede bis zu 200 Spieltage | bestätigt (`developer.tex`: „zehn Partien, jede bis zu 200 Spieltage lang“) | keiner |
| flow: „Um seine Regeln zu prüfen“ | ungenau: Titelgeschichte prüft eine Regel, die des Wettrennens ums Herz („Ob die Regel trägt“) | „seine Regeln“ zu „eine Regel“ |
| flow: „Keine einzige ging zu Ende“ | bestätigt: „brachten in 200 Spieltagen kein Spiel zu Ende“, dazu „sechs Gründe, warum niemand gewann“. „Einzige“ ist nur Verstärkung, in der Sache nicht mehr als „kein“. Bezug auf die zehn Partien ist die naheliegende Lesart; die Titelgeschichte sagt „kein Spiel“ ohne Zahl | keiner |
| flow: „spielten trotzdem weiter, Tag um Tag; keiner legte den Controller weg, keiner gähnte“ | Stilmittel (die Partien liefen bis zur Obergrenze von 200 Tagen) | keiner |
| flow: „Ein Mensch hätte das getan“ | Stilmittel, Spekulation erkennbar | keiner |
| flow: Als der Herausgeber spielte, fiel ihm auf, dass die Standbilder zittern | bestätigt (`developer.tex`: Dienstag, erster Mensch, sieben Anmerkungen, eine davon „Die Standbilder zittern“). Zeitliche Reihenfolge stimmt: Test der 200 Spieltage am Montag, Zittern danach; der Text behauptet keine andere | keiner |
| flow: „Keine der Prüfungen hatte das bemerkt“ | bestätigt (`developer.tex`: „Keine Prüfung hatte das bemerkt, ich auch nicht“) | keiner |
| flow: Einer der vier KI-Kritiker; der Spielkritiker fand, das Wettrennen dauere zu lange, und unterschrieb nie | bestätigt (`developer.tex`: vier Kritiker unter den Helfern, die KI-Programme sind; „Der Spielkritiker unterschrieb nie. Ihm dauert das Wettrennen zu lange.“) | keiner |
| flow: „kam der Sache am nächsten“ | Meinung der Redaktion, zulässig | keiner |
| flow: „Er urteilte nach Regeln und Zahlen“ | nicht gedeckt: die Titelgeschichte sagt nichts darüber, worauf der Spielkritiker sein Urteil stützte | „als Programm, nicht als Spieler“ (folgt aus „KI-Programme“) |
| flow: „Ob er recht hat, weiß erst, wer spielt“ | Meinung | keiner |
| flow, Kanal: Flow = in einer Aufgabe aufgehen, weder zu leicht noch zu schwer; Designer arbeiten seit Langem damit | bestätigt (Q3, Q4, Q5; Kasten) | keiner |
| flow: Chen 2007 in einer Fachzeitschrift (CACM); die meisten Spiele böten nur eine enge, feste Erfahrung, die Profis wie Neulinge verfehle | bestätigt (Q3: „single narrow, static experience“, „hardcore or even the novice“) | keiner |
| flow: Chens Vorschlag: Spieler wählen mitten im Spiel selbst, wie schwer, wie ein Surfer seine Welle | bestätigt (Q3: Wahl in die Kernaktivität eingebettet, Surfer wählen ihre Wellen) | keiner |
| flow: Hamlet, Forschungssystem auf der Technik von Half-Life, steuert Munition und Heilung; „in the flow channel“ / „im Flow-Kanal“ | bestätigt (Q4: Valves Half-Life-Engine; „Here our goal is to keep the player in the flow channel“). „Auf der Technik von“ ist die richtige Zurückhaltung (Engine, nicht Spiel) | keiner |
| flow: Left 4 Dead, Spiel um vier Überlebende; „Director“ rechnet für jeden die Belastung mit und schickt Gegner in Wellen: Aufbau, Spitze, Ruhe | bestätigt (Q5: „emotional intensity“ je Überlebendem; Build Up, Sustain Peak, Peak Fade, Relax; „Druck“ als Umschreibung, „Abklingen“ im Text zusammengezogen) | keiner |
| flow: Director und Hamlet stehen unter „Andere lassen das Spiel regeln“, ohne dass gesagt wird, dass der Director auf Drama zielt | Vorbehalt verloren: Dossier 11 und Protokoll Nr. 16 (Ziel „dramatic game pacing“, nicht Flow-Balance) | „Er zielt auf Drama, nicht auf Balance.“ ergänzt |
| flow: „Beide Systeme rechnen mit Ereignissen im Spiel. Was der Mensch vor dem Bildschirm fühlt, wissen sie nicht.“ | bestätigt für den Director (Intensität aus Schaden, Sturz, Tod Infizierter); für Hamlet Einordnung (Angebot und Nachfrage an Inventar), Lesart | keiner |
| flow, Zählen: King, „der Hersteller von Candy Crush Saga“, KI-Programm lernt aus den Zügen seiner Spieler, sagt voraus, wie viele ein neues Level schaffen | bestätigt (Q6); Firmenangabe ist genannt („Hersteller“, „Das sind Angaben der Firma“) | keiner |
| flow: mittlerer Fehler vier bis fünf Prozent; statt tagelang Testspieler genügte eine Minute | bestätigt (Q6: 4,0 und 4,9 Prozent, „less than a minute“ gegen 7 Tage je Episode); Vorbehalt „Angaben der Firma“ steht direkt dahinter. „Much noisier“ bei wenig Daten ist entfallen, ersetzt durch „klappt nur, weil vorher Menschen gespielt haben“, zulässig | keiner |
| flow: „Gemessen wird damit Schwierigkeit, nicht Flow“ | bestätigt (Q6, Dossier 12 Abschn. 5) | keiner |
| flow: Melhart, Barthet, Yannakakis 2025: KI-Modelle, die Bilder und Text verarbeiten, 80 Minuten Video aus Schießspielen | bestätigt (Q8: 20 Ego-Shooter; „Schießspiele“ deckt das) | keiner |
| flow: „sollten sagen, wann die Spannung steigt und wann sie fällt“ | ungenau: gemessen wurde Engagement, nicht Spannung | „das Engagement steigt und wann es fällt“ |
| flow: „Das beste war besser als stures Raten“ | irreführend: die Baseline ist „immer die häufigste Klasse“ (F1 0,37), nicht Raten; das beste Modell lag bei 0,57 (Q8) | „schlug eine Vergleichsmethode, die stets die häufigste Antwort gibt“ |
| flow: „Hinter den Menschen blieben die Modelle laut den Autoren zurück“ | bestätigt (Q8, Abstract „fall behind“); Zuschreibung an die Autoren ist erhalten | keiner |
| flow: „Beim Tempo sieht es am schlechtesten aus“ | vertretbare Einordnung (TempGlitch nahe Zufall, Dossier 12 „offen als Lücke“) | keiner |
| flow: TempGlitch 2026, zwölf Modelle, Zeitfehler, etwa eine Figur, die viel zu schnell über den Bildschirm springt | bestätigt (Q9: „velocity glitch“, Tempo extrem erhöht, Strecke in einem Bild); Umschreibung ungenauer als die alte, aber nicht falsch | keiner |
| flow: bestes Modell 54,1 Prozent richtig; „Ein Münzwurf schafft 50“ | bestätigt (Q9: GPT 5.4 Mini, 50-Prozent-Zufallsgrenze); 54,1 gegen 50 ist als Gegenüberstellung korrekt | keiner |
| flow: „Beide Arbeiten liegen als Vorabfassungen vor“ | bestätigt: beide verlinkt auf arXiv, Dossier 12 „Preprints“. Ob Melhart oder Yu später in einer Zeitschrift oder bei einer Konferenz erschienen sind, wurde nicht geprüft (bei Roohi war das der Fall), siehe offener Punkt 1 | keiner |
| flow: „getestet wurden Schießspiele, kein Strategiespiel mit Karte“ | für Melhart bestätigt (Ego-Shooter); für TempGlitch nennt das Dossier die Spielart nicht. „Kein Strategiespiel mit Karte“ ist für beide gedeckt (Dossier 12, offener Punkt 4) | „getestet wurde kein Strategiespiel mit Karte, sondern etwa Schießspiele“ |
| flow: „Dass es für unseren Fall gilt, ist plausibel. Gemessen hat es niemand.“ | zugespitzt: Negativbefund; Dossier 12, offener Punkt 9: Suche „breit, aber nicht erschöpfend“ | „soweit wir sehen“ ergänzt |
| flow: GitHub-Werkzeug „spielt Spiele vom Titelbild bis zum Abspann durch“; Plattform für Programmcode | bestätigt (Q12/Q13: „from the title screen to the credits“). „KI-Tester“ nicht belegt, das Dossier nennt es „Agent“ ohne KI-Angabe | „KI-Tester“ zu „Test-Agent“ |
| flow: „there is no detector for boring“, „Einen Detektor für Langeweile gibt es nicht“ | Übersetzung korrekt (Q13: „there is no detector for boring, and the report does not pretend there is“; Verkürzung ohne Sinnänderung). „Am ehrlichsten sagt es ein Werkzeug selbst“ passt: Aussage über den eigenen Bericht. Alpha-Hinweis und „Selbstauskunft“ stehen im Kasten Nachlesen | keiner |
| flow: „Unsere Lesart“ (Stoppuhr, Tempo als Felder pro Sekunde, Regeln ausspielen, 200 Spieltage, Mensch früh einbinden) | Meinung, durch Dossier 12 („meine Einschätzung“) und Titelgeschichte gestützt | keiner |
| flow: „Im Programm steht die Zeit als Zahl“; Spiel kursiert im Freundeskreis des Herausgebers | bestätigt (Interview, Randnotiz „Das Tempo“; Frage zur Beta) | keiner |
| flow: „Dort sitzen die Detektoren“ | Stilmittel | keiner |
| Kasten: Gleichgewicht von Anforderung und Können; zu leicht Langeweile, zu schwer Angst; klare Ziele, sofortige Rückmeldung | bestätigt (Q3) | keiner |
| Kasten: Csíkszentmihályi (1934 bis 2021); Bücher 1975 und 1990 | bestätigt (Q14, Q15, Q16) | keiner |
| Kasten: befragte Menschen zuerst nach Höhepunkten; später achtmal täglich zu zufälligen Zeiten angepiept, notieren Tätigkeit und Befinden | bestätigt (Q14: „eight times a day, at random moments“; Dossier 11) | keiner |
| Kasten: Übersichtsartikel von 2020: aus dem Gleichgewicht allein lasse sich Flow nicht ablesen; Wertung eines Autors, kein Konsens | bestätigt (Q17: Frontiers in Psychology 2020, Alleinautor Abuhamdeh) | keiner |
| Kasten: „Wer nur danach gehe, stufe oft ein Viertel des Alltags oder mehr als Flow ein“ | ungenau: die 25 Prozent gelten für das Quadranten-Verfahren (beide Größen über dem eigenen Durchschnitt), nicht für „Gleichgewicht“ allgemein; die frühere Klammer war entfallen | „nur auf Anforderung und Können über dem eigenen Durchschnitt achte“ |
| Kasten: Dark Flow, Versinken an Spielautomaten; Waterloo, 136 Teilnehmende; Zusammenhang mit Schwere des Problemspiels, keine Ursache | bestätigt (Q18: 136 verwertbare Teilnehmende, korrelativ) | keiner |
| Lesen: Roohi u. a. 2021, Schwierigkeit mit KI-Spielern schätzen; solide Datenbasis; arXiv-Fassung; Studioeinsatz laut Autor:innen erst geplant | bestätigt (Q7: 95.266 Spieler, 168 Level; „we plan to test our method …“) | keiner |
| Lesen: Melhart u. a. 2025, besser als einfache Vergleichswerte, schlechter als Menschen | bestätigt (Q8) | keiner |
| Lesen: Yu u. a. 2026, TempGlitch; sehr neu, kaum geprüft | bestätigt (Q9) | keiner |
| Lesen: balance-sim, „Bots are not humans“; von uns nur gelesen | bestätigt (Q10, Q11); Zitat nicht übersetzt, Aussage im Satz davor erklärt | keiner |
| Lesen: game-qa-agent, Agent spielt ein Spiel durch; Alpha-Version, Selbstauskunft | bestätigt (Q12, Q13: „v0.1, alpha“) | keiner |
| Bildunterschriften (Heftblock, nicht Gegenstand dieser Prüfung, unverändert): Bild 10. Januar 2024, Pixelatto, gemeinfrei laut Commons; Kanalmodell nach Csíkszentmihályi | bestätigt (Q1, Q3); Quellen bleiben in der Liste | keiner |

### Zählung

| | Anzahl |
|---|---|
| Geprüfte Aussagen (Zeilen der Tabelle) | 56 |
| bestätigt oder Stilmittel/Meinung, kein Eingriff | 45 |
| korrigiert (Eingriff) | 11 |
| davon flow.tex | 10 |
| davon flow-kasten.tex | 1 |
| davon flow-lesen.tex | 0 |

Die elf Eingriffe: „entscheidet mit“; „ist bisher nicht belegt“; „eine Regel“; „als Programm, nicht als Spieler“; „Er zielt auf Drama, nicht auf Balance“; „Engagement“; „schlug eine Vergleichsmethode …“; „kein Strategiespiel mit Karte, sondern etwa Schießspiele“; „soweit wir sehen“; „Test-Agent“ (alle flow.tex); „Anforderung und Können über dem eigenen Durchschnitt“ (flow-kasten.tex).

### Offene Punkte

1. Melhart 2025 und TempGlitch: „Vorabfassungen“ stimmt für die verlinkten arXiv-Fassungen. Ob eine begutachtete Fassung existiert, ist ohne neue Recherche nicht zu sagen. Bei Roohi war es der Fall; vor Druck eine kurze Suche nach Zeitschriften- oder Konferenzfassung.
2. TempGlitch: Spielart der Testvideos steht nicht im Dossier. Der Text sagt jetzt „etwa Schießspiele“, gedeckt ist nur Melhart.
3. game-qa-agent: Ob der Agent ein KI-Modell nutzt, ist im Dossier nicht belegt. Der Text sagt nur „Test-Agent“; im Kasten steht „Agent“.
4. Der Spielkritiker: Wie er zu seinem Urteil kam (Berichte, Bilder, Zahlen), steht nicht in der Titelgeschichte. Der Text behauptet es nicht mehr. „Kam der Sache am nächsten“ bleibt Meinung.
5. „Keine einzige ging zu Ende“: Die Titelgeschichte sagt „kein Spiel“ in den 200 Spieltagen. Die Gleichsetzung mit allen zehn Partien ist die naheliegende, nicht die wörtlich ausgesprochene Lesart. Wer es strikt will: „Keine ging zu Ende“.
6. Offene Punkte 1 bis 9 der älteren Prüfung gelten für die Neufassung nur noch, soweit die Stellen im Text stehen; GitHub-Sterne und Aktualität bleiben ungeprüft.

