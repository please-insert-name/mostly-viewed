# Wie geht KI mit Flow um? Recherche-Dossier für „Zero Point Five“ (Dez. 2026)

Stand: 4. Dezember 2026. Die Psychologie (Csíkszentmihályi usw.) bleibt ausgeklammert, sie liegt beim Kollegen.

**Kennzeichnung:** (O) = Originalquelle selbst gelesen, (B) = seriöser Bericht gelesen, (S) = nur Suchsnippet. Bei arXiv-Arbeiten steht zusätzlich, ob ich nur das Abstract oder auch den Volltext gelesen habe. Alle arXiv-Nummern habe ich gegen die arXiv-API (export.arxiv.org) geprüft: Nummer, Titel, Autor:innen und Datum stimmen überein. Stars bei GitHub-Projekten wurden nicht geprüft, weil die GitHub-Seiten selbst gesperrt sind. Reddit habe ich nicht aufgerufen.

## Kurzfassung

- Gut belegt: KI kann **Schwierigkeit von Levels schätzen**, wenn sie mit menschlichen Daten kalibriert wird (King, Rovio/Aalto). Auch **Bugs und Abstürze** findet sie, und sie kann **Balance** per Selbstspiel abstimmen.
- Schwach bis ungeklärt: **Flow, Langeweile, Engagement** aus Videobildern. Sprach-/Bildmodelle liegen dabei nur knapp über einfachen Baselines oder darunter.
- Offen und mit Zahlen belegt als Lücke: **Tempo, Bewegung, Zeitwahrnehmung.** Aktuelle Bild-Sprach-Modelle (VLMs) liegen bei zeitlichen Fehlern in Spielvideos nahe am Zufall. Bei Bewegungsrichtung in Atari-Spielen liegen sie zwischen 47 und 74 %. Das passt zur Beobachtung des Auftraggebers.

---

## 1. arXiv: Kandidaten

### 1.1 Die fünf wichtigsten, ausführlich

**A. Roohi et al. (Rovio/Aalto): „Predicting Game Difficulty and Churn Without Players“ – arXiv:2008.12937, 29.08.2020**
Autor:innen: Shaghayegh Roohi, Asko Relas, Jari Takatalo, Henri Heiskanen, Perttu Hämäläinen. Gelesen: Abstract **und Volltext** (O).
- Aufbau: Ein Deep-RL-Agent spielt Levels von *Angry Birds Dream Blast*. Seine Ergebnisse dienen als Schwierigkeitsschätzung. Dazu kommt eine einfache Simulation der Spielerpopulation mit Fähigkeit, Ausdauer und Langeweile, die über die Levels abwandert.
- Datenbasis: 168 Levels, 95.266 menschliche Spieler. Abbruchrate („Churn“) = Anteil, der danach mindestens sieben Tage pausiert.
- Befund: Der Agent allein sagt die menschliche Erfolgsquote vor allem in späten, schweren Levels schlecht voraus. Die Populationssimulation verbessert die Vorhersage deutlich: Gibt man der Simulation die echte menschliche Erfolgsquote als Schwierigkeit, sinkt der Churn-Fehler (MSE) um 71 %. Bei zurückgehaltenen Levels liegt der Fehler bei 0,01003 (Erfolgsquote) bzw. 0,00003 (Churn) gegenüber 0,01073 bzw. 0,00016 der Baseline.
- Grenze (wörtlich im Paper): Das Modell sei „not yet validated in actual game design work“. Es ist also nicht im Praxiseinsatz geprüft. Dieser Satz steht im Abschnitt „Limitations and Future Work“ (sinngemäß, nach dem Volltext).
- Bedeutung für Flow: Das ist die klarste Form von „KI schätzt Über-/Unterforderung ohne Menschen“. Gemessen wird aber nur Schwierigkeit und Abbruch, nicht Flow.

**B. Roohi et al.: „Predicting Game Engagement and Difficulty Using AI Players“ – arXiv:2107.12061, 26.07.2021**
Autor:innen: Shaghayegh Roohi, Christian Guckelsberger, Asko Relas, Henri Heiskanen, Jari Takatalo, Perttu Hämäläinen. Gelesen: Abstract **und Volltext** (O).
- Aufbau: Deep RL wird mit Monte-Carlo-Tree-Search (MCTS) kombiniert. Die Merkmale kommen vom *besten* Lauf des Agenten statt vom Durchschnitt.
- Zahlen: Spearman-Korrelation zwischen Agenten-Erfolgsquote und menschlicher Erfolgsquote ρ = 0,80 (gemittelt über 1.000 Läufe). Der Anteil verbleibender Züge liegt bei ρ = 0,74, der Anteil erreichter Ziele bei ρ = 0,60. Der Vorhersagefehler der Erfolgsquote sinkt von etwa 0,0189 (DRL, 16 Merkmale) auf etwa 0,0142 (Variante mit MCTS und drei Merkmalen). Daten: wieder 95.266 Spieler, 168 Levels.
- Fazit der Autor:innen: Kombinieren lohnt sich, und bei schweren Levels lohnt der Blick auf die besten Läufe.

**C. Melhart, Barthet, Yannakakis: „Can Large Language Models Capture Video Game Engagement?“ – arXiv:2502.04379, 05.02.2025 (v3)**
Gelesen: Abstract **und Volltext, teilweise** (O). Die Tabellen habe ich gelesen, aber nicht jeden Abschnitt.
- Aufbau: Multimodale LLMs (u. a. GPT-4o, Qwen2.5-VL, LLaVA) sollen Veränderungen des Engagements in 80 Minuten Spielvideo aus 20 Ego-Shootern (GameVibe-Korpus) vorhersagen. Über 4.800 Experimente. Als Maßstab dienen menschliche, kontinuierliche Annotationen.
- Zahlen (Makro-F1): Naive Baseline 0,37; CNN-Baseline 0,49; DINOv2+MLP 0,45. GPT-4o One-Shot 0,57 (bestes Modell), Few-Shot im Schnitt 0,60. Bestes Einzelergebnis: Qwen2.5-VL, Few-Shot, auf dem Spiel Wolfram, F1 = 0,89. Die Streuung zwischen Spielen ist groß: am leichtesten Wolfram (0,62), Borderlands 3 (0,61), Doom (0,58), am schwersten Corridor 7, HROT und Counter-Strike 1.6 (um 0,40).
- Fazit der Autor:innen (Abstract): Die LLMs übertreffen klassische Baselines, „fall behind“ aber die menschlichen Annotationen.
- Bedeutung: Das ist die direkteste Arbeit zur Frage „sieht ein Modell, ob es spannend ist?“. Sie sagt: ansatzweise ja, aber unzuverlässig, und je nach Spiel sehr verschieden.

**D. Wang et al.: „Do Vision Language Models Understand Human Engagement in Games?“ – arXiv:2603.18480, 19.03.2026 (v2)**
Autor:innen: Ziyi Wang, Qizan Guo, Rishitosh Singh, Xiyang Hu. Gelesen: Abstract **und Volltext, teilweise** (O).
- Aufbau: Drei VLMs, neun Ego-Shooter (GameVibe Few-Shot), sechs Prompt-Strategien, darunter solche, die auf **Flow, GameFlow, Selbstbestimmungstheorie und MDA** aufbauen.
- Zahlen: Zero-Shot im Schnitt etwa 57 % Genauigkeit bei allen drei Modellen, deutlich unter der 67,2 % der Mehrheitsklassen-Baseline. Die Spanne reicht von 83,1 % (Borderlands 3, Baseline 81,4 %) bis 30,5 % (CS 1.6, Baseline 78,0 %). Mit Few-Shot und Theorie-Prompt wurden für einzelne Modelle 68,3 % (InternVL) und 74,1 % (Qwen) erreicht.
- Befund der Autor:innen: Ein reiner Flow-Prompt hilft nicht verlässlich und kann „surface-level shortcuts“ verstärken. Sie sprechen von einer Wahrnehmungs-Verstehens-Lücke („perception–understanding gap“).
- Das ist für den Beitrag wichtig: Flow-Theorie in den Prompt zu schreiben macht ein Modell nicht zum Flow-Messgerät.

**E. Huo et al.: „AtariBench: Evaluating Spatiotemporal Reasoning of Vision-Language Models in Atari Gameplay“ – arXiv:2611.08755, 05.11.2026**
Autor:innen: Mingjia Huo, Yao Fu, Bo Chang, Yaqing Wang u. a. Gelesen: Abstract **und Volltext, teilweise** (O).
- Aufbau: 20 Atari-Spiele; Modelle bekommen schnelle Bildfolgen und müssen Wahrnehmung, Bewegung und Entscheidung zeigen.
- Zahlen (Diagnosesatz, Tabelle 2 im Paper): Wahrnehmung 61–100 %, Bewegung 47–74 %, Entscheidung 48–94 %. Beispiele: GPT-5.4 (low) Bewegung 74 %, Gemini 2.5 Flash (off) 51 %, Claude Opus 4.6 (low) 65 %. Die Mehrzahl der Modelle schneidet bei Wahrnehmung besser ab als bei Bewegung. Von 106 analysierten Fehlern waren 41 (38,7 %) Bewegungs- bzw. Flugbahnfehler.
- Befund (Abstract): Modelle „often fail to infer object motion and direction“ und verlassen sich zu stark auf den Textverlauf.
- Bedeutung: Das ist die Forschungsentsprechung zum Eindruck, dass die KI das Tempo einer Figur über die Karte nicht „sieht“. Wichtiger Vorbehalt: Es sind Atari-Spiele mit Aktionsentscheidung, kein Strategiespiel mit Karte.

### 1.2 Weitere Kandidaten (kürzer)

6. **TempGlitch** – arXiv:2605.21443, 20.05.2026. Yakun Yu, Ashley Wiens, Adrián Barahona-Ríos u. a. Gelesen: Abstract **und Volltext, teilweise** (O). 12 VLMs sollen zeitliche Glitches in Spielvideos erkennen, darunter auch einen **„Velocity glitch“** (Spielergeschwindigkeit extrem erhöht, die Strecke ist in einem einzigen Bild zurückgelegt und sieht aus wie Teleportation). Ergebnis: Die beste Genauigkeit liegt bei 54,1 % (GPT 5.4 Mini, 5 FPS); die meisten Modelle liegen zwischen 49 und 53 %, bei einer 50-%-Zufallsgrenze. Mehr Bilder pro Sekunde und größere Modelle helfen nicht verlässlich. Im Vorversuch mit GPT-5 (Tabelle 1) war zeitliche Erkennung deutlich schlechter als räumliche: bei Einzelbildern 0,48 gegenüber 0,72 Trefferquote.
7. **Zeng et al.: RuleSmith** – arXiv:2602.06232, 05.02.2026. Gelesen: Abstract **und Volltext, teilweise** (O). Mehrere LLM-Agenten spielen ein Zivilisations-Minispiel (CivMini, 12 Regelparameter); Bayes'sche Optimierung stellt die Regeln auf ausgeglichene Siegquoten ein. Drei Läufe landen bei 51,7 % bzw. 49,3 % Siegquote auf 300 Testspielen. Menschliche Gegenprobe: nur 3 Teilnehmende, 120 Spiele, die Menschen gewannen gegen die Agenten in etwa 45,0 % und 43,3 % der Spiele; die Autor:innen warnen selbst, das seien keine 60 unabhängigen Stichproben aus einer breiten Population. Wichtig für unseren Fall (Strategiespiel).
8. **Chai et al.: PREFER** – arXiv:2610.19213, 13.10.2026. Gelesen: Abstract **und Volltext, teilweise** (O). LLMs bewerten Spielerlebnis über psychometrische Fragebogen-Dimensionen und verfeinern Regeln per „Persona“. Kennzahl: 9,2 % höhere mittlere Bewertung nach dem Spielen als die stärkste Baseline. Die Bewertungen stammen von einem Modell, nicht von Menschen. Ob sie mit echten Spielern übereinstimmen, ist aus dem Abstract nicht ablesbar.
9. **Gudmundsson et al. (King): „Human-Like Playtesting with Deep Learning“** – **nicht auf arXiv gefunden** (API-Suche ohne Treffer). Details unter Punkt 2.
10. **Fuchs, Gieseke, Dockhorn: „Personalized DDA – Imitation Learning Meets Reinforcement Learning“** – arXiv:2408.06818, 13.08.2024. Nur Abstract (O, nur Abstract). Ein Agent lernt, den Spieler nachzuahmen, ein zweiter, ihn zu schlagen; getestet wird in der Fighting-Game-AI-Competition als Demo. Keine Studie mit Menschen im Abstract.
11. **Cafri: DDA mit Hirnwellen** – arXiv:2504.13965, 17.04.2025. Nur Abstract (O, nur Abstract). EEG-basierter Engagement-Index passt in VR die Herausforderung an; bei 6 Teilnehmenden stieg die Engagement-Dauer um 19,79 %. Sehr kleine Stichprobe, kein Ersatz für Flow-Messung.
12. **Lopes et al.: „Closing the Loop in Affect-Driven Game Adaptation: A Systematic Review“** – arXiv:2505.01351. Nur Abstract (O, nur Abstract). 23 Studien (2015–2025) mit vollständigem Kreislauf aus Messen, Modellieren, Anpassen. Befund: Vollständige Kreisläufe sind selten, vorwiegend für Schwierigkeitsanpassung, Telemetrie dominiert, und regelbasierte Verfahren überwiegen gegenüber Machine Learning.
13. **Holmgård et al.: Procedural Personas** – arXiv:1802.06881 (19.02.2018) und **Mugrai et al. (Match-3)** – arXiv:1907.06570 (15.07.2019). Nur Abstracts (O, nur Abstract). Personas als MCTS-Agenten mit evolvierter Bewertung, um Spielstile von Testern nachzustellen. Mugrai ergänzt eine Nutzerstudie gegen menschliche Spielspuren (Zahlen im Abstract keine).
14. Weitere, nur als Hinweis: González-Duque et al., Sudoku/Roguelike, arXiv:2105.08484 (Zielschwierigkeit in unter 5 bzw. 15 Iterationen, Abstract); Kristensen et al., arXiv:2107.03305 (statistisches Schwierigkeitsmodell, *Lily's Garden*, Abstract); Taesiri et al., VideoGameQA-Bench, arXiv:2505.15952 (Abstract), und Lu et al., arXiv:2603.22706 (Präzision 0,50, Genauigkeit 0,72 bei Bug-Erkennung auf 19.738 Keyframes aus 41 Stunden Industrie-Videos, Abstract).

**Wenig ergiebig:** Zu „game feel“/„juice“ fand ich nur Pichlmair & Johansen, „Designing Game Feel. A Survey“, arXiv:2011.09201 (2020, Abstract, kein KI-Bezug). Eine arXiv-Arbeit, die ein Modell Spielgefühl oder Tempo-Empfinden messen lässt, habe ich nicht gefunden. Zur Frage „Frustration/Langeweile“ plus LLM gab die Suche nichts.

### 1.3 Einordnung nach den vier Leitfragen

**(a) KI schätzt Schwierigkeit/Spielerlebnis ohne Menschen:** Schwierigkeit ja, aber nur mit Kalibrierung an menschlichen Daten (A, B, Gudmundsson). Spielerlebnis aus Video: nur knapp über Baselines (C, D).
**(b) KI-Spieler als Ersatz für Testspieler:** Bei Match-3 gut belegt (King, Rovio). Bei Strategie gibt es RuleSmith, aber mit winziger Menschenprobe.
**(c) Anpassung zur Laufzeit:** Machbar bei Puzzle, Sudoku, Fighting-Game (González-Duque, Fuchs), aber Labor- und Demo-Niveau. Der Review (Lopes) bestätigt: Praxisreife Kreisläufe sind selten.
**(d) Grenzen bei Zeit, Tempo, Bewegung:** TempGlitch (E. 54,1 % Bestwert), AtariBench (Bewegung 47–74 %) und die Engagement-Arbeiten (C, D).

---

## 2. Forschung außerhalb von arXiv

- **Gudmundsson et al., King, IEEE CIG 2018, „Human-Like Playtesting with Deep Learning“ (O, Volltext über eine Kopie auf gwern.net).** Ein Faltungsnetz (CNN) lernt aus Spielerdaten von *Candy Crush Saga* (CCS) und *Candy Crush Soda Saga* (CCSS) den „menschlichsten“ Zug und sagt damit die Schwierigkeit neuer Levels voraus. Trainiert auf 800 Levels, getestet auf 200 ungesehenen. Mittlerer absoluter Fehler (MAE) der Erfolgsquote: CNN 4,0 % (CCS, 1.000 Versuche pro Level), 4,9 % (100 Versuche); MCTS-Agent 5,4 %. Das Paper berichtet, Schwierigkeit lasse sich in unter einer Minute schätzen, gegenüber 7 Tagen Playtesting pro Episode mit 15 Levels, und der Agent sei über ein Jahr für mehr als 1.000 neue Levels eingesetzt worden. Die Autor:innen schreiben selbst, bei einem Spiel in Entwicklung mit wenig Testdaten sei der Agent „much noisier“ gewesen (Wortlaut sinngemäß aus dem Schlusskapitel).
- **Yannakakis & Togelius, „Experience-Driven Procedural Content Generation“, IEEE Trans. Affective Computing 2(3), 2011, S. 147–161 (B: Bibliografie- und Abstract-Seite der ITU-Datenbank gelesen, nicht das Paper selbst).** Das Rahmenwerk koppelt Inhaltserzeugung an Modelle des Spielerlebnisses. Zahlen hat der Eintrag keine. Das Paper selbst habe ich nicht gelesen.
- **Holmgård et al., Procedural Personas** siehe oben (arXiv:1802.06881). Nur Abstract.
- **EA SEED, „Augmenting Automated Game Testing with Deep Reinforcement Learning“, CoG 2020 (B: Projektseite gelesen, arXiv:2103.15819 nur per Suchtreffer bestätigt; Autoren laut Seite: Bergdahl, Gordillo, Tollmar, Gisslén).** Behauptet: Deep RL erhöhe Testabdeckung, finde Exploits und teste Kartenschwierigkeit in Ego-Shootern. Die Seite nennt keine Grenzen. Das Folgepapier **Gillberg et al., „Technical Challenges of Deploying Reinforcement Learning Agents for Game Testing in AAA Games“, arXiv:2307.11105 (19.07.2023)** (nur Abstract, O): RL-System in bestehende, auf Skript-Bots beruhende Tests von *Battlefield 2042* und *Dead Space* (2023) integriert, Ziel mehr Testabdeckung. Von Flow ist nicht die Rede.
- **Unity Game Simulation, Blog vom 11.12.2020 (O, Herstellertext).** Fallstudien: *Death Carnival* schätzte Abschlusszeiten pro Waffenkombination („saving more than 600 hours of playthrough“); insgesamt knapp 40.000 Stunden automatisiertes Playtesting. Der Text nennt als Grenze nur, einfache virtuelle Spieler eigneten sich für „simple tests“. Keine unabhängige Prüfung.
- **modl.ai (Christoffer Holmgård):** Was ich belegen kann, stammt aus Suchtreffern (S): Bots sollen Bugs und Leistungsprobleme finden, Side beschreibt ein Hybridmodell mit menschlicher Prüfung. Eine Aussage von modl.ai, Bots könnten „Spaß“ nicht beurteilen, fand ich nicht.
- **Ubisoft La Forge:** Mein Treffer betraf Fehlervorhersage im Code (Commit Assistant) und NPC-Steuerung per RL (SmartBots), keine Studie zu Schwierigkeit oder Flow (S). Die zwei Trefferquoten aus den Quellen widersprachen sich (70 % bzw. 6 von 10); ich nutze sie nicht.

---

## 3. GitHub: Projekte und Werkzeuge

Gelesen habe ich jeweils die README über raw.githubusercontent.com (O für das, was die README behauptet; das sagt nichts über tatsächliche Qualität). **Sterne, Forks und letzte Commits: nicht geprüft** (GitHub-Seiten gesperrt). Lizenz nur, wenn in der README genannt.

| Projekt | Was die README behauptet | Lizenz | Einschätzung |
|---|---|---|---|
| **mirmirkedi/balance-sim** (Claude-Code-Skill) | Spielunabhängiger Balance-Simulator mit Bot-Personas (random, novice, smart, optimizer, oracle), Schwierigkeitskurve, Urteile wie TOO_EASY/HARD, SPIKE, WALL; 31 Tests | nicht genannt | Ehrlich: „Bots are not humans: the scores describe the bots.“ und „A real playtest of the changed stages decides.“ „There is no LLM-played persona yet.“ Ein Werkzeug mit klaren Grenzen, aber kein Beleg an echten Spielern. |
| **gamedev-skills/awesome-gamedev-agent-skills** | 79 Skills für 12 Engines, darunter `game-feel` (Screen Shake, Hit-Stop, Easing, Squash & Stretch); „Code examples were run or compiled on the real toolchains for 10 of the 12 engines“; 98,7 % richtiges Laden bei 366 Testanfragen | Apache-2.0 | Handwerks-Wissen für Juice, nicht Messung. Ein eigener Playtest-Skill steht laut README nicht drin. Die Prüfzahlen sind Selbstangaben. |
| **satelliteoflove/godot-mcp** | MCP-Server für Godot 4.5+: Spieluhr einfrieren und in exakten Zeitscheiben vorrücken, Eingaben einspeisen, Screenshots, Live-Zustand als JSON; 21 Tools, 86 Aktionen | MIT | Besonders relevant für Tempo: „deterministic playtesting“ erlaubt, Zeit anzuhalten und Zustände zu lesen, statt aus Bildern zu raten. Ob das Geschwindigkeit „fühlbar“ macht, sagt die README nicht. |
| **Deejmahal831/godot-ai-game-tester** | MCP-Server, startet Godot-Spiel im echten Fenster, Screenshots, Eingabe, Szenenbaum, Konsole, GIF-Aufnahme, JSON-Testsuiten für CI; Zeitskala bis 20× | nicht genannt | Praktisch, aber Screenshots sind Einzelbilder; Video wird nicht beschrieben. Das ist genau die Konstellation aus Ihrem Anlass. |
| **wjrosa/game-qa-agent** | Spielt vom Titel bis zum Abspann, prüft Balance (Treffer bis zum Tod, Sekunden bis zum ersten Treffer, Pacing), UI, Leistung (fps, p99-Frametime); Demo mit 17 eingebauten Fehlern | MIT | Version „v0.1, alpha“. Unity- und Godot-Probes „not yet run“. Wörtlich zu Spaß und Gefühl: „there is no detector for boring, and the report does not pretend there is.“ Eine sehr ehrliche README. |
| **TabletopFoundry/playtestai** | Brettspiel-Balance in tausenden Simulationen mit Random-, Greedy- und Balanced-Agenten, 141 Tests | nicht genannt | Reine Balance (Siegquoten, Kartenstärke). Zu Spielerlebnis keine Aussage. „Simplified card battler loop.“ |
| **Adonis-galaxy/RuleSmith** | Code zum arXiv-Paper (siehe 1.2): LLM-Selbstspiel plus Bayes'sche Optimierung | MIT | Forschungscode. Der Lauf aus dem Paper brauchte etwa 40 Stunden auf 8 A100-GPUs. Nichts für ein Wochenende. |
| **ysskrishna/ai-game-playtesting-agent** | Agent spielt 2048 im Browser, GPT-4o liest das Brett aus Screenshots, Bericht mit Siegquote, Stillstand, Zügen pro Minute | MIT | Demonstration an einem einzigen Spiel. „Not tuned to play optimally.“ Das Tempo-Maß (Aktionen pro Minute) beschreibt den Agenten, nicht den Spieler. |

**Gewichtung:** Erprobt im Sinne einer Studie ist davon nichts. Am glaubwürdigsten sind die Projekte, die ihre Grenzen offen benennen (balance-sim, game-qa-agent). Die Godot-Server sind Infrastruktur, damit ein Agent Zustand und Zeit steuern kann; ob das Tempo-Verständnis verbessert, ist nicht belegt. Zur Schwierigkeitsanpassung zur Laufzeit habe ich kein eigenständiges Open-Source-Projekt gefunden.

---

## 4. Praxis in Studios

- **Politowski, Guéhéneuc, Petrillo: „Towards Automated Video Game Testing: Still a Long Way to Go“, arXiv:2202.12777 (25.02.2022) (O, Volltext).** Literaturübersicht plus Entwicklerumfrage mit nur **12 verwertbaren Antworten**, verteilt über Online-Foren. Ergebnis: Entwickler sind skeptisch. Das Paper nennt als offenes Problem: „Fun-factor: how to automatically assess the fun?“ (Liste der Hürden). Die Autoren schreiben: Selbst bessere Modelle würden Unstimmigkeiten, seltsames Verhalten und das Prüfen von „fun“ erkennen müssen, und das brauche „humans, who can do it trivially“. Über Roohi et al. sagte ein Befragter: „It's also something that has more value when captured during soft launch without much effort.“ Wegen der kleinen Stichprobe ist das ein Stimmungsbild, keine Statistik.
- **Stahlke & Mirza-Babaei, Game Developer, 24.04.2018 (O).** Wörtlich: „we might still be several years away from having an AI capable of predicting the finer complexities of user experience.“ Automatisierte Tests könnten „basic frustrations like players getting lost or missing key areas“ vermeiden helfen und sollten bestehende Nutzerforschung nicht ersetzen, sondern ergänzen. Hinweis: Das ist 2018, vor LLMs.
- **Clarke, „Testing Games with AI Bots“, Game Developer, 05.10.2023 (O).** Bots erkunden und melden Abstürze. „What's left for the human QA pros is planning the tests, risk analysis, bug triage and analyzing the results.“ Spaß oder Gefühl werden nicht behandelt. Der Text nennt keinen Hersteller.
- **Redwerk (QA-Dienstleister, Blogbeitrag) (S nur Suchsnippet).** Behauptet, Spaß, Gefühl, Schwierigkeit und Balance seien subjektive Urteile, die „no current model can make reliably“. Ich habe die Seite nicht geöffnet; als Beleg taugt das nur mit Vorbehalt, zumal der Anbieter menschliches Testen verkauft.
- **GDC-Vorträge:** Ich fand per Suche keine GDC-Sitzung, die ich öffnen und zitieren konnte. Treffer waren NetEase (Rennstrecken, GDC 2022) und ein Balancing-Vortrag zu *SaGa Emerald Beyond* (S). Wörtliche GDC-Zitate liefere ich deshalb nicht.

---

## 5. Nüchterner Befund

**Belegt (mit menschlichen Vergleichsdaten):**
1. **Schwierigkeit von Puzzle-Levels schätzen.** King: MAE 4–5 % der Erfolgsquote, produktiv über mehr als 1.000 Levels (Gudmundsson, Eigenbericht der Firma). Rovio: Korrelation ρ = 0,80 zwischen Agent und Menschen (Roohi 2021). Beides gilt für Match-3-Puzzle mit großer Datenbasis und braucht Kalibrierung an echten Spielern.
2. **Abbruchverhalten vorhersagen** – ansatzweise, mit Populationsmodell und menschlichen Daten (Roohi 2020), nicht im Praxiseinsatz validiert (Eigenaussage).
3. **Bugs, Abstürze, Abdeckung.** Standard in der Industrie (EA SEED, Unity). Zahlen aus den Herstellerquellen sind nicht unabhängig geprüft; VLMs erkennen visuelle Bugs mit Präzision 0,50 und Genauigkeit 0,72 (Lu et al., 2026).
4. **Balance per Selbstspiel.** RuleSmith (Siegquoten nahe 50 %), aber Menschenprobe winzig.

**Offen oder schwach:**
1. **Flow selbst.** Keine Arbeit, die Flow direkt misst. Die nächste Näherung, Engagement aus Video, liegt bei Makro-F1 0,57–0,60 gegenüber 0,37 der Naiv-Baseline, aber unter der menschlichen Annotation (C) und teils unter der Mehrheitsklassen-Baseline (D). Ein Flow-Prompt hilft nicht verlässlich.
2. **Tempo, Bewegung, Zeitwahrnehmung.** TempGlitch: bestenfalls 54,1 % bei 50 % Zufallsgrenze; AtariBench: Bewegung 47–74 %. Das stützt die Beobachtung des Auftraggebers: Wer ein Spiel nur über Tests und Einzelbilder „sieht“, hat keine Zeitachse. Selbst mit Video zeigen die Studien, dass Modelle Bewegungsrichtung und Geschwindigkeitssprünge schlecht erfassen. Eine Studie zu „wie schnell zieht eine Figur über die Karte, und fühlt sich das richtig an?“ habe ich nicht gefunden.
3. **Spielgefühl/Juice.** Es gibt Wissen für Menschen und Agenten-Skills mit Rezepten (game-feel), aber keinen belegten automatischen Messer.
4. **Laufzeit-Anpassung in der Praxis.** Demos und kleine Studien. Der Review von 2025/26 findet vollständige Kreisläufe selten und überwiegend regelbasiert.

**Praktische Folgerung für das Magazin:** KI taugt als billiger Vorfilter für Schwierigkeit und Fehler, sofern ein Mensch sie an echten Spielern geeicht hat. Ob sich etwas zu langsam, träge oder „flüssig“ anfühlt, bleibt vorerst beim menschlichen Playtest. Als Brücke taugen Instrumentierung statt Bildern (Zahlen wie Felder pro Sekunde, Zeit bis zum Ziel loggen) und das Anhalten/Vorrücken der Spielzeit (godot-mcp). Das ist meine Einschätzung, nicht in einer der Quellen als Empfehlung belegt.

---

## Offene Punkte / Zweifel

1. **Gudmundsson (King)** ist nicht auf arXiv. Ich habe die Kopie auf gwern.net gelesen, nicht die IEEE-Fassung. Die Zahlen sind Eigenbericht der Firma. Eine Suchtreffer-Quelle (arXiv:2202.12777) beschreibt die Methode abweichend (RL statt überwachtes Lernen); das Paper selbst sagt überwachtes Lernen.
2. **Die Yannakakis/Togelius-Arbeit** habe ich nur über Abstract- und Bibliografieseite gesehen, nicht im Volltext. Sonstige Yannakakis-Arbeiten (GameVibe, Arousal-Vorhersage mit 74 % bzw. 86 %: arXiv:2110.00978) nur im Abstract.
3. **Datumsangaben bei arXiv:** Einige Nummern tragen Daten von Ende 2026 (z. B. 2611.08755, 2612.01413). Sie passen zum heutigen Datum und zu den API-Antworten; sie sind aber sehr neu, wurden kaum zitiert und nicht begutachtet. Die Einordnung als Preprints gilt für alle arXiv-Arbeiten.
4. **Atari und Ego-Shooter sind keine Strategiespiele.** Weder AtariBench noch TempGlitch noch die Engagement-Studien (nur Ego-Shooter) prüfen eine Karte mit ziehenden Einheiten. Die Übertragung auf Ihren Fall ist plausibel, aber nicht gemessen.
5. **Politowski-Umfrage:** nur 12 Antworten; nach dem Paper über Foren verteilt (darunter Reddit, das ich selbst nicht geöffnet habe). Nur als Stimmungsbild verwenden.
6. **GitHub:** Sterne, Aktualität, Forks und Lizenzen (wo nicht genannt) nicht geprüft; READMEs belegen Behauptungen, nicht Qualität. Eine Suche nach Projekten zur Laufzeit-Schwierigkeitsanpassung ergab nichts Eigenständiges.
7. **GDC-Zitate** und eine Aussage von modl.ai zu „Spaß lässt sich nicht testen“ konnte ich nicht belegen; Redwerk nur als Suchsnippet.
8. **Nicht gelesen:** Volltexte von PREFER (nur teilweise), Fuchs (nur Abstract), Cafri (nur Abstract) und der Review von Lopes (nur Abstract).
9. **Nicht geprüft:** ob es neuere (Nov./Dez. 2026) Arbeiten gibt, die Tempo-Wahrnehmung speziell in Strategiespielen untersuchen. Meine Abfragen dazu waren breit, aber nicht erschöpfend.

---

## Quellenliste

arXiv (alle über https://arxiv.org/abs/<Nummer> erreichbar; Volltext-PDFs unter https://arxiv.org/pdf/<Nummer>):
- 2008.12937 Roohi et al., Predicting Game Difficulty and Churn Without Players – https://arxiv.org/abs/2008.12937
- 2107.12061 Roohi et al., Predicting Game Engagement and Difficulty Using AI Players – https://arxiv.org/abs/2107.12061
- 2502.04379 Melhart, Barthet, Yannakakis, Can LLMs Capture Video Game Engagement? – https://arxiv.org/abs/2502.04379
- 2603.18480 Wang et al., Do Vision Language Models Understand Human Engagement in Games? – https://arxiv.org/abs/2603.18480
- 2611.08755 Huo et al., AtariBench – https://arxiv.org/abs/2611.08755
- 2605.21443 Yu et al., TempGlitch – https://arxiv.org/abs/2605.21443
- 2602.06232 Zeng et al., RuleSmith – https://arxiv.org/abs/2602.06232
- 2610.19213 Chai et al., PREFER – https://arxiv.org/abs/2610.19213
- 2408.06818 Fuchs, Gieseke, Dockhorn – https://arxiv.org/abs/2408.06818
- 2504.13965 Cafri – https://arxiv.org/abs/2504.13965
- 2505.01351 Lopes, Fachada, Fonseca – https://arxiv.org/abs/2505.01351
- 1802.06881 Holmgård et al. – https://arxiv.org/abs/1802.06881
- 1907.06570 Mugrai et al. – https://arxiv.org/abs/1907.06570
- 2105.08484 González-Duque et al. – https://arxiv.org/abs/2105.08484
- 2107.03305 Kristensen et al. – https://arxiv.org/abs/2107.03305
- 2110.00978 Melhart et al. – https://arxiv.org/abs/2110.00978
- 2505.15952 Taesiri et al., VideoGameQA-Bench – https://arxiv.org/abs/2505.15952
- 2603.22706 Lu et al. – https://arxiv.org/abs/2603.22706
- 2011.09201 Pichlmair, Johansen, Designing Game Feel – https://arxiv.org/abs/2011.09201
- 2202.12777 Politowski et al. – https://arxiv.org/abs/2202.12777
- 2307.11105 Gillberg et al. – https://arxiv.org/abs/2307.11105
- API-Abfragen: https://export.arxiv.org/api/query?search_query=...

Außerhalb arXiv:
- Gudmundsson et al. 2018 (Kopie): https://www.Gwern.net/doc/reinforcement-learning/imitation-learning/2018-gudmundsson.pdf (DOI 10.1109/CIG.2018.8490442)
- Yannakakis & Togelius 2011: https://researcher.itu.dk/en/publications/experience-driven-procedural-content-generation/
- EA SEED: https://www.ea.com/seed/news/automated-game-testing-deep-reinforcement-learning
- Unity-Blog: https://unity.com/blog/games/automate-your-playtesting-create-virtual-players-for-game-simulation
- Stahlke & Mirza-Babaei: https://www.gamedeveloper.com/design/playerless-playtesting-ai-and-user-experience-evaluation-in-games
- Clarke: https://www.gamedeveloper.com/programming/testing-games-with-ai-bots

GitHub (README-Rohdateien):
- https://raw.githubusercontent.com/mirmirkedi/balance-sim/main/README.md
- https://raw.githubusercontent.com/gamedev-skills/awesome-gamedev-agent-skills/main/README.md
- https://raw.githubusercontent.com/satelliteoflove/godot-mcp/main/README.md
- https://raw.githubusercontent.com/Deejmahal831/godot-ai-game-tester/main/README.md
- https://raw.githubusercontent.com/wjrosa/game-qa-agent/main/README.md
- https://raw.githubusercontent.com/TabletopFoundry/playtestai/main/README.md
- https://raw.githubusercontent.com/Adonis-galaxy/RuleSmith/main/README.md
- https://raw.githubusercontent.com/ysskrishna/ai-game-playtesting-agent/main/README.md

Nur Suchsnippet (S): Redwerk-Blog (https://redwerk.com/blog/ai-game-testing/), modl.ai-Treffer, Ubisoft-La-Forge-Treffer (AI Business), GDC-Vault-Treffer.
