# Faktencheck Preprint (ZP5), zweiter Durchgang

Stand 3.12.2026. Quellen: arXiv-API (export.arxiv.org), Abstract-Seiten, HTML-Volltext (arxiv.org/html/...vN); für 2604.10107 nur PDF (HTML 404). Das Recherchedossier wurde nicht als Quelle benutzt. GitHub war aus der Prüfumgebung nicht erreichbar (403), Code-Repositories daher nicht prüfbar.

Ergebnis in Zahlen: 10 Metadatensätze und 47 inhaltliche Behauptungen geprüft; 34 bestätigt, 13 korrigiert oder abgeschwächt (Vorspann, Rating-Zusatz, Ranglistenfenster, Code, RuleCraft-Hauptsatz, Level-Verfahren, Kosten, EviCraft-Grenzen, hexfolk-Suche, Judge-Stichprobe, 141 Länder, KRAFTON/Publisher, NPC-Zuschreibung und Begutachtungsstatus); nicht prüfbar: Lesestatus (Redaktionsangabe) und AutoTavern-Repository.

## Metadaten (alle bestätigt)

| Arbeit | Titel | Autor:innen | Datum (v1) | Kategorie | Anmerkung |
|---|---|---|---|---|---|
| 2610.33845 | ok | Ma, Wang | 24.10.2026 | cs.AI | 20 S., Link im Kommentar |
| 2611.28745 | ok | Gao, Chen, Li, Zhang | 21.11.2026 | cs.CL | |
| 2608.11539 | ok | Bazzaz, Cooper | 12.8.2026 | cs.HC | HTML-Volltext existiert (Redaktion las nur Abstract, Zahlen stimmen mit Abstract) |
| 2602.14254 | ok | Bazzaz, Cooper | 15.2.2026 | cs.HC | Kommentar: CHI '26 |
| 2610.22319 | ok | Faldor, Singh, Raileanu | 15.10.2026 | cs.AI | |
| 2611.32765 | ok | Yi, Zhang, Chen et al. (10) | 24.11.2026 | cs.AI | |
| 2611.28713 | ok | Lucca | 21.11.2026 | cs.CL | Independent researcher |
| 2611.41733 | ok | Lu, Zou, Lu, Chen | 30.11.2026 | cs.CV | |
| 2609.29837 | ok | PUBG Ally Team (25 Namen) | 24.9.2026 (v2 25.9.) | cs.AI | 25 Autor:innen stimmt |
| 2604.10107 | ok | Hsu, Chen, Lin, Qin, Zhang | 11.4.2026 (v3 18.10.) | cs.HC | Kommentar: Under review at IEEE Trans. on Games |

Vorspann: acht Notizen, zehn Arbeiten (stimmt); neun Notizen-Arbeiten tragen "Volltext" (Zählung "neun von zehn" intern konsistent, Steam-Studie nur Abstract). Nachgerechnet hat die Redaktion nichts; Kosten- und Nutzerzahlen sind Selbstangaben (Paper-Tabellen, Abschnitte "Cost"/Umfrage).

## Protokoll

| Notiz | Behauptung | Quelle | Ergebnis | Eingriff |
|---|---|---|---|---|
| Vorspann | "In 20 Tagen" bauen KI-Programme Spiel nach plus Spieler, der "die besten Menschen übertrifft" | 2610.33845 Abstract/Abschn. 6, D | 20 Tage bestätigt. "Übertrifft" überzogen: Agent liegt laut Paper in den Top 100, schlägt die Top-10 nur im Fenster der letzten 20 Ranglisteneinträge; Titel des Papers: "rivals" | "übertrifft" zu "mit den besten Menschen mithält" |
| Vorspann | arXiv = unbegutachtete Preprints; Volltext 9/10, nur Abstract bei Steam | Redaktionsangabe | Nicht prüfbar (intern konsistent) | keiner |
| AutoTavern | 20 Tage | Abschn. 4.2, Tabelle 1 | bestätigt | |
| AutoTavern | Rating 6.000 auf "etwa 15.000" | Abschn. 6 / App. D | Paper nennt beides: Abstract/Tab. 11 "about 15,000", aber das protokollierte Rating (392 Partien, Tage 5-18) endet bei 14.007. Zuschreibung "laut Ma und Wang" war vorhanden | Zusatz "(Log: 14.007)" |
| AutoTavern | Platz 1,60 bei 80 % | Tab. 11 | bestätigt, aber "last 20 records" der öffentlichen Rangliste (wallii.gg), Platzierungen von der Rangliste aus Ratingänderungen geschätzt, ein Eintrag kann mehrere Partien umfassen; 80 % = "first places" | "letzten 20 Partien" zu "letzten 20 Einträgen"; Grenzensatz "gemessen an deren eigener Zahl" ersetzt durch "Platzierungen von der Rangliste geschätzt" (die Zahl stammt nicht aus eigenen Logs) |
| AutoTavern | Top-10-Menschen 2,34 und 59 % | Tab. 11 | bestätigt | Formulierung gekürzt ("zehn Bestplatzierten") |
| AutoTavern | TavernBench 960 Aufgaben; 91 % vs. höchstens 63 % | Abstract, Tab. 4 | bestätigt (GPT-6 Astra 63 %) | |
| AutoTavern | 0,03 s vs. bis zu 26 s | Abschn. 7, App. E | bestätigt (LLM-Median 1,4-26 s) | |
| AutoTavern | Mensch 0,6 % der Nachrichten | Tab. 1 | bestätigt (418 Nachrichten) | |
| AutoTavern | Ein Mensch drückte die Tasten; ein Spiel, ein Patch; Konto der Autor:innen | App. D "Setting and ethics" | bestätigt | |
| AutoTavern | "Der Code ist nur angekündigt" | Abstract/Einleitung: "We will open-source ... github.com/MCG-NJU/AutoTavern"; arXiv-Kommentar: "Code and benchmark: <Link>" | Widersprüchlich: Text kündigt an, Kommentar nennt bereits Repo-Link; Repo selbst nicht abrufbar. "nur" nicht belegbar | "Code laut Text angekündigt" |
| RuleCraft | 1.240 Bildfragen, 155 Regeln, Engine-Überprüfung, sechs Modelle | Abstract | bestätigt | |
| RuleCraft | +8,2 bis 19,8 Punkte beim Benennen | Abstract, Tab. 4 | bestätigt, gilt für den Hauptsatz (Hard-Set 33,8-52,7) | "(Hauptsatz)" ergänzt |
| RuleCraft | Terraria/Stardew Valley: Benennen hilft | Abschn. 4.4, Tab. 5 | bestätigt (+28 bis +45 bzw. +28 bis +38 Punkte, nur drei Modelle) | |
| RuleCraft | Neutraler Satz schließt "großen Teil" der Lücke | Abstract ("recovers much of the gap") | bestätigt | |
| Steam | 508.192 Rezensionen, 600 in thematischer Analyse, weniger Empfehlungen, negativere Stimmung vs. PCG, "geringe Investition" | Abstract (identisch im Volltext) | bestätigt | |
| CHI | 53 % (430 von 812), p = 0,099 | Abschn. 4.1 | bestätigt (balancierte 812 Trials) | |
| CHI | 142 gültige Teilnehmende | Abschn. 3.4 | bestätigt (154 rekrutiert, 142 gültig) | |
| CHI | nur Super Mario Bros. und Sokoban; menschengemacht gehaltene Level spaßiger; Kausalrichtung offen | Abstract, Abschn. 5 | bestätigt | |
| CHI | "Level aus älteren Verfahren statt aus Sprachmodellen" | App. A.1/A.2 | FALSCH: unter den sechs Verfahren sind je Spiel eines mit Sprachmodell (MarioGPT, Todd et al. 2023); übrige Constraint-/RL-Verfahren; Jahre 2017-2023 | "Level aus Verfahren von 2017 bis 2023 (je Spiel nur eines mit Sprachmodell)" |
| Minecraft-Team | 27 h 14 min, 2.783 Programme, 605 Tode, keine Rollen, Easy | Abstract, Abschn. 3 | bestätigt | |
| Minecraft-Team | Kosten rund 520 US-Dollar | Abschn. 6 | Teilweise: 520 $ gilt zum "introductory" API-Listenpreis bis zum Sieg; 1.040 $ zum Standardpreis; gesamte Session 810 $ (1.620 $). Schätzung aus Token-Zählern, wie im Text | Preisbasis ergänzt |
| Minecraft-Team | ein einziger Lauf; Blöcke hinter Fels und innerer Zustand des Drachens | Abschn. 8 | bestätigt ("first launch we tried") | |
| EviCraft | Übliche Werkzeuge wählen Ziel aus geladenem Weltzustand ohne Sichtlinienprüfung | Abstract | bestätigt | |
| EviCraft | 32-40 % statt 76-94 % (drei mittelgroße Modelle) | Abstract | bestätigt (Diamant-Quote, "mid-sized") | |
| EviCraft | 93-96 % der Lücke, zwei Modelle | Abstract, Abschn. 5.3 | bestätigt (Score-Lücke; DeepSeek 93 %, GLM 96 %) | |
| EviCraft | Grenzen "mittelgroße Modelle, keine Spitzenmodelle, einfacher Referenz-Agent" | Limitations | Teilweise falsch: das Paper testet auch ein stärkstes Modell (Kimi K3.1 Pro); genannte Grenzen sind Referenz-Harness ohne Voyager-/Odyssey-Komponenten, isolierte Stufen nur eine Welt und zwei Agenten | Grenzensatz neu zugeschnitten |
| hexfolk | 8B/3B verlieren jedes Spiel gegen Regelspieler; 98 % ungültig im Freitext; 8B 10,0 % [4,3-21,4] vs. Zufall | Abstract | bestätigt | |
| hexfolk | Suche mit 60 ms "schlägt jedes bezahlte Modell" | Abstract, Abschn. 4 | Überzogen: Suche und bezahlte Modelle traten nie direkt gegeneinander an; Vergleich über dieselben Gegner | "gewinnt gegen dieselben Gegner öfter als jedes bezahlte Modell (direkt traten sie nicht an)" |
| hexfolk | vorab festgelegt, widerlegte Erwartung (Q3) ausgewiesen; kein Frontier-Modell; 50 Spiele; volle Information; ein Spiel; ein Autor | Abschn. 3-4, 6 | bestätigt | |
| GameRecreationBench | 100 Spiele, 48 in 3D; sieben Systeme; 55,12 | Abstract | bestätigt | |
| GameRecreationBench | 69,9 % Eröffnung vs. 45,7 % später | Abstract | bestätigt | |
| GameRecreationBench | ~90 % nachgebaut, Spielen höchstens ein Viertel | Abstract | bestätigt | |
| GameRecreationBench | Ton nicht bewertet | Anhang ("audio ... never scored") | bestätigt | |
| GameRecreationBench | Hauptjudge aus Familie eines getesteten Systems; zweiter Judge 90,0 % | Abschn. 4.1, Tab. 3 | bestätigt (Hauptjudge GPT-6.1-Sol ist selbst ein getestetes Modell; Zweitjudge Gemini 4 Argon auf Stichprobe von 70 Remakes, 7.341 Kriterien) | "in einer Stichprobe" ergänzt |
| PUBG Ally | knapp 39.000 Sitzungen; 1,6 s vs. 3,4 s; 25,1 Prozentpunkte; 25 Autor:innen | Abstract, Abschn. 1, 8 | bestätigt (38.956 Sitzungen, im PC-Bang gesammelt; Net Recommendation +25,1 pp) | |
| PUBG Ally | "zweiwöchige Live-Beta in 141 Ländern" | Abschn. 1, 8 | Ungenau: nicht die Beta, sondern die Umfrage erreichte Spieler:innen in 141 Ländern | umformuliert |
| PUBG Ally | KRAFTON "Hersteller des Spiels"; Bezug nur indirekt | Referenzen, Abschn. 5, Danksagung | Das Paper nennt keine Affiliation. Indirekt: Bibliografie führt PUBG als "Video game, KRAFTON", "KRAFTON's responsible AI principles", "KRAFTON collected names..." (Datenschutztext), Dank an PUBG Studios. KRAFTON ist in der Quelle Publisher; "Hersteller" nicht wörtlich belegt | "Publisher" statt "Hersteller" |
| PUBG Ally | "Es ist ein Firmenpapier über ein eigenes Produkt" / "vom Hersteller selbst" | s. o. | Nicht direkt belegt (keine Affiliationsangabe) | "wohl" ergänzt (zweimal) |
| PUBG Ally | Befragte selbst ausgewählt, kein Kontrollvergleich | Abschn. 8 | bestätigt ("chose both to play the mode and to answer the survey"; PC-Bang-Vergleich ausdrücklich kein Vorher/Nachher) | |
| NPC-Studie | N = 130, randomisiert, between-subject; Prototyp; p < 0,001; p = 0,195 | Abstract (PDF) | bestätigt | |
| NPC-Studie | autonomer, weniger nutzbar, weniger Vertrauen | Abstract | bestätigt | |
| NPC-Studie | "Plauderei" vs. "Ermitteln und Verhandeln" als Volltext-Befund | Diskussion | Es sind Einschätzungen der Spieler:innen aus offenen Antworten, kein gemessener Effekt | "laut offenen Antworten ... eher" |
| NPC-Studie | nur GPT-4.1-mini, einmalige Sitzung, feste Modulreihenfolge, gebündelte Bedingungen | Diskussion/Limitations | bestätigt | |
| NPC-Studie | Rekrutierung Studierende bzw. junge Menschen | Methodik (PDF): Einschluss "students aged 18-30 or young people" | bestätigt; "offenbar" kann bleiben | |
| NPC-Studie | "eingereicht, noch nicht begutachtet" | arXiv-Kommentar "Under review at IEEE Trans. on Games" | Sinngemäß ok, aber "in Begutachtung" genauer und mit Quelle | umformuliert |

## Offene Zweifel

1. AutoTavern-Code: Paper kündigt Open-Sourcing an, arXiv-Kommentar nennt aber schon einen Repo-Link. Ob das Repository am 3.12. öffentlich ist, konnte nicht geprüft werden (GitHub gesperrt). Vor Druck kurz im Browser testen und ggf. "Code laut Text angekündigt" auf "Code liegt vor" ändern.
2. AutoTavern-Rating: Paper selbst uneinheitlich (14.007 im Log, "etwa 15.000" im Abstract); beide Zahlen jetzt im Text. Die 80 % sind "erste Plätze" einer geschätzten Ranglistenmessung, im Text als "Siegen" geführt (in einem Achterspiel gleichbedeutend, aber kein Spielgewinn im Sinn von Top 4).
3. PUBG Ally: Zugehörigkeit der Autor:innen zu KRAFTON/PUBG Studios steht nicht im Paper; "wohl" ist die Grenze des Belegbaren. Wer es sicher haben will, muss bei den Autor:innen oder KRAFTON nachfragen.
4. Steam-Studie: HTML-Volltext ist verfügbar; die Redaktion hat nur den Abstract gelesen. Alle Zahlen im Text stehen im Abstract und stimmen.
5. NPC-Studie: Das Paper selbst warnt, dass das Maß für Gesamterleben nur grenzwertig reliabel ist (alpha 0,69); der Nullbefund (p = 0,195) ist entsprechend schwach. Im Text nicht erwähnt, nicht korrigiert.
6. GameRecreationBench: Hauptjudge ist exakt das Modell eines getesteten Systems (GPT-6.1-Sol), der Text sagt abgeschwächt "aus der Familie". Richtig, aber vorsichtig.
