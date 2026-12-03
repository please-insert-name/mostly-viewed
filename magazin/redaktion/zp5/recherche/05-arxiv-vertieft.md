# Recherche ZP5: Preprint, vertiefte arXiv-Suche

**Magazin „Mostly Viewed“, Ausgabe Zero Point Five (Gaming und KI), Stichtag 3. Dezember 2026**
**Abrufe: 3. Dezember 2026.** Alle Daten, Zahlen und Zitate wurden an diesem Tag an der Quelle (arXiv-API, arXiv-HTML bzw. PDF) gelesen.

Bezug: Vergleichsmaßstab sind `03-arxiv-github.md` (12 Kandidaten) und `tex/zp5/artikel/preprint.tex` (8 gedruckte Notizen). Nichts davon wird wiederholt, außer im Vergleich (Abschnitt 3).

## Lesehinweise

- **Kennzeichnung der Quelle:** **(A)** = steht im Abstract (per API gelesen). **(V)** = steht im Volltext (arXiv-HTML, bei zwei Arbeiten im PDF). Wo beides gilt, steht (A+V). Was ich nicht gelesen habe, steht nicht da.
- **Tiefe der Volltext-Lektüre:** Ich habe die Volltexte gezielt gelesen (Einleitung, Methode, Ergebnisse, Grenzen/Limitations, Kostenangaben, Anhänge mit Versuchsaufbau), nicht jede Seite. Bei GameReplica, AAAWorld und RAID ist (V) nur teilweise belegt; das ist dort vermerkt.
- **Datum** ist das Einreichdatum der ersten Version (v1, Feld `published`), auch wenn die aktuelle Version neuer ist.
- **Modellnamen** (GPT-6, Opus 5.5, Gemini 4 Argon, Qwen3.8 usw.) stehen so in den Papers; ich habe sie nicht unabhängig geprüft.
- **Preprints sind nicht begutachtet**, sofern der arXiv-Kommentar nichts anderes sagt (vermerkt: Imitation Game = CHI '26, Game Coaching = CHI PLAY 2026, RAID = Workshop RLC 2026, LLM-NPC-Studie = „under review“).
- Nichts wurde nachgerechnet, kein Code ausgeführt, keine Demo gespielt. Selbstangaben der Autor:innen (Kosten, Nutzerzahlen) sind nicht überprüft.

---

# 1. Suchprotokoll

## 1.1 Vorgehen

- **72 verschiedene Abfragen** gegen `https://export.arxiv.org/api/query`, jeweils `sortBy=submittedDate&sortOrder=descending&max_results=100`, mit 3 Sekunden Pause zwischen den Abfragen. Felder: `all:`, `cat:` (cs.AI, cs.HC, cs.SE, cs.GR, cs.CL, cs.CY, cs.MA, cs.LG), Boolesche Verknüpfungen.
- **Erster Lauf gescheitert:** Der erste Durchgang (28 Abfragen) lieferte bis auf zwei Abfragen leere Antworten, weil die Anführungszeichen in der URL unkodiert waren. Alle Abfragen wurden mit korrekt kodierter URL neu gestellt; die Tabelle zeigt nur den gültigen Lauf.
- **Ausbeute insgesamt:** 3.131 eindeutige arXiv-Einträge geladen (mit Abstract), davon 1.638 aus 2026 und 1.200 seit 1. Juli 2026.
- **Sichtung:** 541 Einträge (Juli bis Dezember 2026) passten grob auf Spiele-Stichwörter; nach einem engeren Filter (Spielbegriffe im Titel oder mehrfach im Abstract, ohne Spieltheorie) habe ich 269 Titel einzeln überflogen. Dazu 117 Titel aus Januar bis Juni 2026.
- **Abstracts vollständig gelesen: 59** (Liste unten). **Volltexte gezielt gelesen: 18** (16 HTML, 2 PDF; Liste unten).
- **Grenzen der Suche:** Bei breiten Abfragen (Q04, Q08, Q30, Q32, Q34, Q53, Q55, Q56, Q64, Q66, Q68) hat die API nur die 100 jüngsten Treffer geliefert, ältere stehen nicht in der Tabelle. Einige Abfragen ohne Klammern (Q51, Q53, Q55, Q64, Q66, Q68) haben wegen der Operatorreihenfolge der API viel Rauschen erzeugt. Die Abdeckung der Themen Arbeitswelt/Labor und Marketing ist dünn (siehe 1.3).

## 1.2 Abfragen und Trefferzahlen

„Treffer gesamt“ = von der API gemeldete Gesamtzahl; „geladen“ = tatsächlich abgerufen (max. 100); „davon 2026“ = Einreichdatum 2026 unter den geladenen.

| Nr. | Abfrage (search_query) | Treffer gesamt | geladen (max. 100) | davon 2026 |
|---|---|---|---|---|
| Q01 | `all:"game development" AND (all:LLM OR all:"language model" OR all:agent)` | 91 | 91 | 36 |
| Q02 | `all:playtesting AND (all:LLM OR all:agent OR all:"language model")` | 42 | 42 | 22 |
| Q03 | `all:"procedural content generation" AND (all:LLM OR all:diffusion OR all:generative)` | 193 | 100 | 17 |
| Q04 | `all:"world model" AND (all:game OR all:playable OR all:interactive)` | 1540 | 100 | 100 |
| Q05 | `all:"playable video generation" OR all:"game generation" OR all:"interactive video generation"` | 211 | 100 | 75 |
| Q06 | `all:NPC AND (all:LLM OR all:"language model" OR all:dialogue)` | 65 | 65 | 24 |
| Q07 | `all:"game design" AND (all:LLM OR all:generative OR all:"language model")` | 200 | 100 | 37 |
| Q08 | `all:"level generation" AND (all:LLM OR all:diffusion OR all:generative)` | 665 | 100 | 100 |
| Q09 | `(all:"game asset" OR all:"game art" OR all:sprite OR all:"3D asset") AND all:generation AND all:game` | 62 | 62 | 21 |
| Q10 | `all:game AND (all:"voice acting" OR all:"game audio" OR all:"sound effects" OR all:"game music") AND (all:generative OR all:AI)` | 25 | 25 | 9 |
| Q11 | `all:players AND all:"generative AI" AND (all:games OR all:gaming)` | 40 | 40 | 13 |
| Q12 | `all:"AI disclosure" AND all:game` | 6 | 6 | 3 |
| Q13 | `all:"game developers" AND (all:interviews OR all:survey OR all:"semi-structured")` | 35 | 35 | 5 |
| Q14 | `all:"game industry" AND (all:layoffs OR all:labor OR all:workers OR all:employment) AND all:AI` | 0 | 0 | 0 |
| Q15 | `all:Steam AND (all:reviews OR all:marketing OR all:wishlist OR all:"store page")` | 50 | 50 | 15 |
| Q16 | `all:"game marketing" OR all:"game trailer" OR all:"game publishing" OR all:"game publisher"` | 26 | 26 | 3 |
| Q17 | `all:streaming AND all:Twitch AND (all:game OR all:games)` | 16 | 16 | 2 |
| Q18 | `all:benchmark AND all:"video games" AND (all:LLM OR all:VLM OR all:agents)` | 86 | 86 | 22 |
| Q19 | `all:benchmark AND all:"game" AND (all:"build games" OR all:"game creation" OR all:"game generation" OR all:"game engine")` | 75 | 75 | 41 |
| Q20 | `all:"vibe coding" AND all:game` | 2 | 2 | 2 |
| Q21 | `all:cheating AND (all:games OR all:"online games" OR all:anti-cheat)` | 141 | 100 | 26 |
| Q22 | `all:toxicity AND (all:games OR all:"online games" OR all:moderation) AND all:gaming` | 51 | 51 | 14 |
| Q23 | `all:"serious games" AND (all:LLM OR all:"generative AI" OR all:education)` | 92 | 92 | 16 |
| Q24 | `all:"game-based learning" AND (all:LLM OR all:"generative AI")` | 4 | 4 | 3 |
| Q25 | `all:companion AND all:agent AND (all:game OR all:games OR all:roleplaying)` | 41 | 41 | 21 |
| Q26 | `all:"strategy game" AND (all:LLM OR all:agent OR all:"language model")` | 110 | 100 | 14 |
| Q27 | `all:"Minecraft" AND (all:LLM OR all:agent OR all:benchmark)` | 239 | 100 | 52 |
| Q28 | `all:Pokemon AND (all:LLM OR all:agent OR all:"language model")` | 17 | 17 | 7 |
| Q29 | `cat:cs.HC AND (all:game OR all:games OR all:gaming) AND (all:"generative AI" OR all:LLM OR all:"AI-generated")` | 229 | 100 | 68 |
| Q30 | `cat:cs.CY AND (all:game OR all:games OR all:gaming) AND (all:AI OR all:"generative")` | 497 | 100 | 100 |
| Q31 | `cat:cs.SE AND (all:game OR all:games) AND (all:LLM OR all:agent OR all:AI)` | 145 | 100 | 69 |
| Q32 | `cat:cs.MA AND (all:game OR all:games) AND all:LLM` | 255 | 100 | 100 |
| Q33 | `cat:cs.GR AND (all:game OR all:games) AND (all:generative OR all:generation OR all:LLM)` | 247 | 100 | 44 |
| Q34 | `cat:cs.CL AND (all:"video game" OR all:"video games" OR all:"game")  AND (all:agent OR all:benchmark)` | 992 | 100 | 100 |
| Q35 | `cat:cs.LG AND (all:"video games" OR all:"video game") AND (all:LLM OR all:"language model")` | 31 | 31 | 8 |
| Q36 | `all:"game developers" AND (all:"generative AI" OR all:"AI tools" OR all:"AI adoption")` | 21 | 21 | 6 |
| Q37 | `all:"AI-generated" AND (all:"game art" OR all:"concept art" OR all:artists) AND all:game` | 1 | 1 | 0 |
| Q38 | `all:"text adventure" OR all:"interactive fiction" OR all:"narrative game" OR all:"visual novel"` | 79 | 79 | 13 |
| Q39 | `all:"game balancing" OR all:"game balance" OR all:"difficulty adjustment" OR all:"dynamic difficulty"` | 112 | 100 | 28 |
| Q40 | `all:"bug detection" AND (all:game OR all:games) AND (all:video OR all:VLM OR all:LLM)` | 12 | 12 | 3 |
| Q41 | `all:"glitch" AND all:game AND (all:video OR all:VLM OR all:detection)` | 16 | 16 | 4 |
| Q42 | `all:"game engine" AND (all:Unity OR all:Unreal OR all:Godot) AND (all:LLM OR all:agent)` | 36 | 36 | 13 |
| Q43 | `all:"AI agents" AND all:"video games" AND (all:"fail" OR all:"cannot" OR all:"struggle" OR all:"far from")` | 3 | 3 | 1 |
| Q44 | `all:esports AND (all:LLM OR all:"language model" OR all:AI)` | 24 | 24 | 7 |
| Q45 | `all:"game mechanics" AND (all:LLM OR all:"language model" OR all:generation)` | 72 | 72 | 15 |
| Q46 | `all:"Dungeons" AND (all:LLM OR all:"language model") AND (all:"game master" OR all:"Dungeon Master" OR all:roleplay)` | 5 | 5 | 1 |
| Q47 | `(all:"player modeling" OR all:"player experience" OR all:"player behavior") AND (all:LLM OR all:"language model")` | 26 | 26 | 13 |
| Q48 | `all:"persona" AND all:"player" AND all:simulation AND all:game` | 8 | 8 | 4 |
| Q49 | `all:"game reviews" OR all:"Steam reviews" OR all:"player reviews"` | 15 | 15 | 9 |
| Q50 | `all:"mobile game" AND (all:LLM OR all:generative OR all:monetization OR all:advertising)` | 53 | 53 | 7 |
| Q51 | `all:"live service" OR all:"game live ops" OR all:"game analytics" OR all:"telemetry" AND all:game` | 82 | 82 | 38 |
| Q52 | `all:"sound" AND all:"video game" AND (all:model OR all:LLM OR all:deaf OR all:accessibility)` | 28 | 28 | 6 |
| Q53 | `all:accessibility AND all:game AND (all:LLM OR all:VLM OR all:agent OR all:generative)` | 1095 | 100 | 100 |
| Q54 | `all:"blind" AND all:game AND (all:agent OR all:LLM OR all:VLM)` | 68 | 68 | 40 |
| Q55 | `all:"real-time strategy" OR all:StarCraft OR all:"4X" OR all:"Civilization" AND (all:LLM OR all:agent)` | 2021 | 100 | 100 |
| Q56 | `all:"text-to-game" OR all:"prompt to game" OR all:"game from text" OR all:"generate games"` | 477 | 100 | 72 |
| Q57 | `all:"game jam" OR all:"indie developers" OR all:"indie game"` | 24 | 24 | 4 |
| Q58 | `all:copyright AND (all:game OR all:games) AND (all:generative OR all:AI)` | 31 | 31 | 6 |
| Q59 | `(all:"game discovery" OR all:"game recommendation" OR all:"app store" OR all:"discoverability") AND (all:game OR all:games)` | 37 | 37 | 13 |
| Q60 | `all:"perceived" AND all:"AI-generated" AND (all:game OR all:games) AND all:players` | 3 | 3 | 2 |
| Q61 | `all:"voice actors" OR all:"voice acting" OR all:"video game voice" OR all:"game localization" OR all:"game translation"` | 44 | 44 | 13 |
| Q62 | `all:"game testers" OR all:"QA testers" OR all:"quality assurance" AND (all:game OR all:games) AND (all:industry OR all:practitioners)` | 13 | 13 | 3 |
| Q63 | `all:"game industry" AND (all:practitioners OR all:professionals OR all:developers) AND (all:survey OR all:interview OR all:sentiment)` | 17 | 17 | 2 |
| Q64 | `all:"hearing" OR all:"audio" AND all:agent AND (all:"video game" OR all:games) AND (all:LLM OR all:multimodal)` | 1926 | 100 | 100 |
| Q65 | `all:"AI-native game" OR all:"AI native game" OR all:"generative game" OR all:"infinite game"` | 450 | 100 | 64 |
| Q66 | `all:"Slay the Spire" OR all:"Balatro" OR all:"Baba Is You" OR all:"NetHack" OR all:"Crafter" OR all:"Zelda" OR all:"Mario" AND (all:LLM OR all:agent)` | 643 | 100 | 100 |
| Q67 | `all:"game trailer" OR all:"game description" OR all:"store description" OR all:"game title" AND all:generation` | 67 | 67 | 11 |
| Q68 | `all:modding OR all:"game mods" OR all:"user-generated content" AND all:game AND (all:LLM OR all:generative)` | 5922 | 100 | 100 |
| Q69 | `all:"play-testing" OR all:"automated testing" AND all:game AND (all:"reinforcement learning" OR all:LLM OR all:agent) AND all:bugs` | 37 | 37 | 13 |
| Q70 | `all:"game engine" AND all:"world model" AND (all:"neural" OR all:"learned" OR all:"replace")` | 14 | 14 | 11 |
| Q71 | `all:"creative" AND (all:"game designers" OR all:"game design") AND (all:"human-AI" OR all:co-creation OR all:"co-design")` | 6 | 6 | 1 |
| Q72 | `all:"gamers" AND (all:AI OR all:"generative AI") AND (all:attitudes OR all:survey OR all:perception OR all:acceptance)` | 2 | 2 | 1 |

## 1.3 Themenabdeckung und Lücken

| Themenfeld | Abfragen | Ergebnis |
|---|---|---|
| Game Development + LLM/Agenten | Q01, Q19, Q31, Q42, Q56, Q65 | sehr dicht (dutzende Benchmarks, Harnesses); die meisten sind „x-te Benchmark“ |
| Playtesting/QA | Q02, Q40, Q41, Q62, Q69 | mittel; interessant: RAID (EA), Glitch-Erkennung |
| PCG/generative Modelle | Q03, Q08, Q45 | viel, wenig überraschend |
| Weltmodelle/spielbare Videogenerierung | Q04, Q05, Q70 | sehr dicht (Matrix-Game, Waypoint, GameWM u. a.), überwiegend technische Berichte; **nicht vertieft** |
| NPC/Dialog/Companion | Q06, Q25, Q46 | gut; PUBG Ally und LLM-NPC-Experiment sind Funde |
| Game Design/Level | Q07, Q71 | mittel |
| Art/Asset/Animation/3D | Q09, Q37 | dünn |
| Audio/Musik/Stimme | Q10, Q52, Q61, Q64 | dünn; Chiptune-Musik, Video-zu-Musik, Sounddesign-Bewertung |
| Spieler:innen-Studien, Akzeptanz, Offenlegung | Q11, Q12, Q60, Q72, Q49 | wenige, aber gute (Imitation Game) |
| Entwickler:innen/Arbeitswelt | Q13, Q14, Q36, Q57, Q63 | **Lücke:** nur Indie-Startups (10 Interviews), Game Coaching (20 Interviews); keine Studie zu Entlassungen/Gewerkschaft/Synchronsprecher:innen im Zeitraum gefunden (Q14 = 0 Treffer) |
| Marketing/Community/Streaming/Steam | Q15, Q16, Q17, Q50, Q51, Q59, Q67 | **Lücke:** nur Game-Discovery-Papier (Fund) und Steam-Genre-Topologie; nichts Belastbares zu Trailern/Store-Seiten/Wishlists mit KI |
| Benchmarks Spielen/Bauen | Q18, Q19, Q26, Q27, Q28, Q43, Q55, Q66 | sehr dicht |
| Vibe Coding | Q20 | nur 2 Treffer (Q20), Rest unter Game-Dev |
| Cheating/Moderation | Q21, Q22 | Datensatz, Anti-Cheat (TPM-Attest), Toxizität (Otome); wenig KI-spezifisch |
| Bildung/Serious Games | Q23, Q24 | viel, wenig auffällig |
| Kategorien | Q29 (cs.HC), Q30 (cs.CY), Q31 (cs.SE), Q32 (cs.MA), Q33 (cs.GR), Q34 (cs.CL), Q35 (cs.LG) | alle abgedeckt; cs.AI über die Themenabfragen |

## 1.4 Gelesene Abstracts (59)

2607.25010, 2610.22319, 2610.33845, 2610.06004, 2609.12695, 2606.27689, 2607.24749, 2604.10107, 2602.14254, 2605.02842, 2610.27670, 2611.38800, 2611.33457, 2609.33678, 2611.41733, 2609.22308, 2609.18996, 2609.36308, 2610.08076, 2611.38394, 2609.31810, 2607.25921, 2607.29218, 2610.30499, 2610.34523, 2609.08009, 2609.13718, 2610.16776, 2610.08621, 2610.33106, 2609.39045, 2611.36378, 2612.02332, 2611.36517, 2610.21525, 2605.08093, 2610.26447, 2608.16196, 2609.29837, 2609.18935, 2606.06013, 2607.07498, 2609.20909, 2611.28713, 2610.12341, 2611.32765, 2610.31162, 2609.25525, 2606.14376, 2603.27896, 2602.11103, 2610.02563, 2607.03525, 2606.21171, 2605.09767, 2611.29673, 2609.23043, 2610.16166, 2609.03122.

## 1.5 Volltexte gezielt gelesen (18)

Per HTML: 2610.33845, 2611.32765, 2611.28713, 2610.22319, 2602.14254, 2611.41733, 2609.22308, 2609.29837, 2610.27670, 2611.38800, 2612.02332, 2607.07498, 2606.27689, 2602.11103, 2611.28745 (RuleCraft, bisheriger Pick), 2611.31974 (Coding4Games). Per PDF (HTML nicht vorhanden, 404): 2607.25010, 2604.10107.
Nicht als Volltext gelesen, obwohl in der Shortlist: 2609.12695 (Game Coaching), nur (A).

---

# 2. Shortlist: 15 Kandidaten

## Überblick

| Rang | arXiv-ID | Kurztitel | Passung zum Heft | Note |
|---|---|---|---|---|
| 1 | 2610.33845 | AutoTavern „Build, Don't Play“ | KI als Entwickler | 1,5 |
| 2 | 2611.32765 | EviCraft (Agenten sehen durch Wände) | KI kann nicht sehen | 1,5 |
| 3 | 2611.28713 | hexfolk „Legal Is Not Good“ | KI und Strategiespiel | 2 |
| 4 | 2610.22319 | Vier Agenten besiegen Minecraft | KI als Entwickler/Spieler | 2 |
| 5 | 2611.41733 | GameRecreationBench | baut Spiel, sieht/hört nur teils | 2 |
| 6 | 2602.14254 | Imitation Game (Wahrnehmung schlägt Herkunft) | Spieler:innen, Offenlegung | 2 |
| 7 | 2609.29837 | PUBG Ally (Sprach-Teamkamerad) | Publisher, NPC/Companion | 2 |
| 8 | 2607.25010 | Game Discovery, Überangebot | KI als Publisher/Marketing | 2,5 |
| 9 | 2604.10107 | LLM-NPCs erhöhen die kognitive Last | Spieler:innen, NPC | 2,5 |
| 10 | 2612.02332 | Lumine 2 (Cyberpunk 2077 in 23,7 h) | KI spielt AAA | 2,5 |
| 11 | 2611.38800 | AAAWorld | KI als Entwickler | 3 |
| 12 | 2609.22308 | GameReplica | KI baut Spiel aus Screenshots | 3 |
| 13 | 2607.07498 | RAID (EA, NHL 26) | Playtesting in der Industrie | 3 |
| 14 | 2609.12695 | Game Coaching auf Gig-Plattformen | Arbeitswelt | 3,5 |
| 15 | 2610.27670 | Sounddesign mit „tauben/blinden“ Agenten | hören | 3,5 |

Notenskala: 1 = Perle (überraschend, konkret, in drei Sätzen erzählbar, direkt relevant, belastbar), 6 = unbrauchbar.

---

### 1. 2610.33845 · Build, Don't Play: Self-Improving LLM Research Agents Develop a Hearthstone Battlegrounds AI That Rivals Top Players

- **Autor:innen:** Changlian Ma, Limin Wang (Nanjing University, Shanghai AI Laboratory laut Titelseite (V))
- **Datum / Kategorie:** 24.10.2026 · cs.AI · 20 Seiten; Code und Benchmark sollen unter github.com/MCG-NJU/AutoTavern veröffentlicht werden (Ankündigung, nicht geprüft)
- **Kernaussage (A):** Ein Team spezialisierter LLM-Forschungsagenten baut in 20 Tagen TavernGym, einen Nachbau von Hearthstone Battlegrounds, und 23 Versionen von TavernAgent (PPO-Training). Der Agent spielt auf der Live-Rangliste selbst: Rating von 6.000 auf etwa 15.000; seine letzten 20 Partien im Schnitt Platz 1,60 mit 80 % Siegen, besser als die zehn bestplatzierten Spieler des Servers (2,34; 59 %). Auf TavernBench (960 Aufgaben, 40 Szenarien) löst er 91 % der Spielaufgaben, Frontier-LLMs höchstens 63 %, und entscheidet in 0,03 s, wo LLMs bis zu 26 s brauchen. Fazit der Autor:innen: LLM-Agenten bauen viel besser, als sie spielen.
- **Details:**
  1. (V) Autonomie in Zahlen: rund 10.000 registrierte Experimente, 63.000 Zeilen Rust-Engine, 375 Regelprüfungen, 184 Korrekturen aus Live-Partien. Der Mensch schrieb 418 Nachrichten, das sind 0,6 % aller Nachrichten; davon 42 % Nachfragen nach Fortschritt, 24 % Ziele setzen, 5 % Entscheidungen zu unklaren Spielregeln.
  2. (V) Live-Partien: Solomodus, Konto der Autor:innen, Tage 5 bis 18 des Projekts; 392 Partien aus den Verlaufsanzeigen ausgelesen (388 mit gültiger Platzierung), Rating-Kette von 6.000 bis 14.007. Die KI entscheidet jede Operation und benennt sie; **ein Mensch drückt die zugehörige Tastenkombination** („making no decision of their own“).
  3. (A+V) Kontrast Bauen gegen Spielen: Der von den Agenten gebaute Spieler (0,03 s pro Entscheidung) schlägt die LLMs, die es bauten bzw. ersetzen sollten.
- **Grenzen/Vorbehalte:** Ein Spiel, ein Patch (V). Der Mensch führt die Züge mechanisch aus, die Partien laufen auf dem Konto der Autor:innen (V). Rangliste und Vergleich mit den Top-10 sind an deren eigener Maßzahl gemessen (letzte 20 Einträge). Preprint, nicht begutachtet; Open-Source-Veröffentlichung nur angekündigt.
- **Warum Perle:** Das Gegenstück zur Frage „Kann KI Spiele spielen?“: Sie baut die Welt und den Spieler, und der Spieler schlägt die Menschen und die Sprachmodelle, die ihn gebaut haben.
- **Note: 1,5**

### 2. 2611.32765 · EviCraft: Can Minecraft Agents Find What They Cannot See?

- **Autor:innen:** Wenyou Yi, Lantian Zhang, Guanlin Chen, Xingqiu Xu, Haiyang Sun, Minrui Huang u. a. (10 Autor:innen; letzter: Zhou Zhao)
- **Datum / Kategorie:** 24.11.2026 · cs.AI · 27 Seiten; Code und Benchmark auf github.com/AllenReder/EviCraft
- **Kernaussage (A):** Übliche Minecraft-Werkzeuge für Agenten (etwa `mineBlock`) wählen ihr Ziel aus dem geladenen Weltzustand, **ohne Sichtlinienprüfung**; ein vergrabenes Erz, das der Agent nie gesehen hat, ist „einen Aufruf entfernt“. Erzwingt man, dass Agenten nur nutzen dürfen, was sie sehen (Regime G), erreichen drei mittelgroße Agenten den Diamanten in 32 bis 40 % der Läufe, im üblichen Regime (L) in 76 bis 94 %. Der stärkste Agent unter G schneidet schlechter ab als jeder der drei unter L. Allein die Sichtlinienprüfung zu entfernen, erklärt bei zwei Modellen 93 bis 96 % der Lücke.
- **Details:**
  1. (V) Sechs Modelle im selben Referenz-Agenten (der pro Zug ein Programm schreibt): DeepSeek v4.1 Flash, Qwen 3.8 Flash, GLM 5.3 Flash, Qwen 3.8 27B, Qwen 3.5 9B, Kimi K3.1 Pro.
  2. (V) Zehn eingefrorene Minecraft-1.21.1-Welten (Seeds 100 bis 109), je 5 Wiederholungen pro Modell, Welt und Regime; Effekte als Differenz je Welt mit Bootstrap-Intervallen. Außer Diamant-Suche gibt es eine „Entdeckungsbreite“: Der Vorteil von L konzentriert sich auf Gegenstände, die von Untergrund oder Mobs abhängen.
  3. (V) Der Beitrag von Faldor et al. (Nr. 4 dieser Liste) wird zitiert; die Mineflayer-Helfer laufen in einem Client, der die geladenen Chunks erhält, daher stammt L aus „Standard-Werkzeugstapeln“.
- **Grenzen/Vorbehalte:** Referenz-Harness ohne Voyager-Fertigkeitsbibliothek oder Odyssey-Planer; isolierte Teilstufen mit nur einer Welt und zwei Agenten (V). Mittelgroße und „Flash“-Modelle, keine Spitzenmodelle. Preprint.
- **Warum Perle:** Viele Minecraft-Erfolgsmeldungen messen womöglich, wie gut ein Agent durch die Wand schauen darf, nicht wie gut er sucht.
- **Note: 1,5**

### 3. 2611.28713 · Legal Is Not Good: A Pre-Registered Benchmark of Low-Cost Language and Decision Models on a New Strategy Game

- **Autor:innen:** Federico Lucca (Einzelautor)
- **Datum / Kategorie:** 21.11.2026 · cs.CL · 14 Seiten; Engine und Harness auf github.com/federicolucca/hexfolk (Tag bench-v1)
- **Kernaussage (A):** Der Autor schreibt ein eigenes kleines Zwei-Personen-4X-Spiel (hexfolk), damit kein Modell Regeln oder Stellungen kennt. Zwei kleine offene Sprachmodelle (8B, 3B) verlieren **jedes** Spiel gegen einen Regelspieler aus wenigen Zeilen; im Freitext sind 98 % ihrer Entscheidungen ungültig. Auf legale Züge beschränkt, spielen sie nie ungültig, verlieren aber gegen den Zufallsspieler (das 8B-Modell gewinnt 10,0 % [4,3; 21,4]). Eine kostenlose Suche mit 60 ms pro Zug ohne Modellaufruf schlägt jedes bezahlte Modell.
- **Details:**
  1. (V) Vorab registriertes Protokoll: Fragen und erwartete Antworten wurden vor den Spielen committet; Test-Seeds 100001 bis 100100, einmal gespielt, gespiegelte Sitze, 95-%-Wilson-Intervalle; der Schiedsrichter korrigiert nie einen ungültigen oder zu späten Zug (wird durch „Zug beenden“ ersetzt).
  2. (V) Die bezahlten Agenten machen 30 bis 136 Modellaufrufe pro Spiel (etwa 146.661 bzw. 299.405 Eingabe-Token pro Spiel bei den beiden Entscheidungsmodellen, Median rund 350 ms pro Aufruf); „Legalität gibt es sicher, Stärke nur manchmal“.
  3. (V) Die Erwartung des Autors, kleine Modelle würden den Zufallsspieler schlagen, wurde widerlegt (und im Protokoll als widerlegt ausgewiesen); das Ergebnis hält auch bei gemischter Reihenfolge der Antwortoptionen.
- **Grenzen/Vorbehalte:** (V) **Kein Frontier-Modell** (Budget); bezahlte Paarungen nur 50 Spiele, Intervalle bis etwa 13 Punkte, „nicht unterscheidbar“ ist dort schwacher Beleg; volle Information und deterministischer Kampf, also Planung statt Schätzen; ein einziges Spiel; ein Autor, kein Review. Der Titel meint: „legal“ (regelkonform) ist nicht „gut“.
- **Warum Perle:** Schräg und erzählbar: Ein Sprachmodell kann die Regeln eines neuen Strategiespiels befolgen und verliert trotzdem gegen den Zufall, während 60 Millisekunden gewöhnliche Suche alle schlagen.
- **Note: 2** (Abzug: nur kleine und „billige“ Modelle; nicht auf Spitzenmodelle übertragbar)

### 4. 2610.22319 · A team of Gemini 4 Argon agents beats Minecraft

- **Autor:innen:** Maxence Faldor, Satinder Singh, Roberta Raileanu
- **Datum / Kategorie:** 15.10.2026 · cs.AI
- **Kernaussage (A):** Vier Gemini-4-Argon-Agenten spielen in einer Minecraft-Überlebenswelt über die Bibliothek Mineflayer und koordinieren sich per Chat und gemeinsamem Speicher; niemand weist Rollen zu oder schreibt Spiellogik. Das Team schreibt 2.783 Programme und besiegt den Enderdrachen nach 27 Stunden 14 Minuten, dabei 605 Tode; nach Angabe der Autor:innen die erste vollständig autonome Durchspielung durch KI-Agenten mit nur der Standardbibliothek, ohne vorab erkundete Seeds oder spielspezifische Menschen-Werkzeuge.
- **Details:**
  1. (V) Kosten: etwa 1,35 Mrd. Eingabe-Token (91 % aus dem Cache), 16 Mio. Ausgabe-Token, rund 24.000 Modellaufrufe; zum (Einführungs-)Listenpreis etwa **520 US-Dollar** (1.040 zum Standardpreis); Selbstschätzung, nicht die Betriebskosten des Anbieters.
  2. (V) Triangulation: Ein Agent wirft zwei Enderaugen von verschiedenen Orten, tastet die Flugbahn alle 50 ms ab und rechnet den Schnittpunkt aus: 1,3 km vom Dorf, **43 m neben dem tatsächlichen Portalraum**. Im Ende tötete der Drache sie 69-mal; die Agenten notierten sich Regeln („nur nähern, solange er sitzt“).
  3. (V) Vorläufer: Zwei Community-Projekte hätten Drachensiege schon gemeldet, eines mit 37 vorgefertigten übergeordneten Minecraft-Werkzeugen auf „Normal“, eines auf festem Speedrun-Seed im Friedlichen Modus.
- **Grenzen/Vorbehalte (V):** **Ein einziger Lauf** (der erste Start), also keine Aussage zur Zuverlässigkeit; Schwierigkeit „Easy“; Mineflayer liefert Blöcke hinter Fels und den inneren Zustand des Drachens, also Informationen, die Menschen nicht oder nur durch Sehen haben (die Autor:innen schreiben das selbst); Vorwissen des Modells über Minecraft; 22 % der Programme endeten mit Fehler; Server sechsmal neu gestartet.
- **Warum Perle:** Vier Agenten ohne Anweisungen spielen über einen Tag Minecraft durch, und die Autor:innen schreiben selbst dazu, dass sie dabei durch Gestein sehen.
- **Note: 2**. Zusammen mit Nr. 2 ein Doppelstück („Sie gewinnen, aber sehen sie?“).

### 5. 2611.41733 · GameRecreationBench: Can Multimodal Coding Agents Recreate Games through Interactive Play?

- **Autor:innen:** Lidong Lu, Lidong Zou, Tong Lu, Guo Chen
- **Datum / Kategorie:** 30.11.2026 · cs.CV
- **Kernaussage (A):** 100 Open-Source-Spiele (48 in 3D). Agenten spielen über Bildschirmbilder, Tastatur und Maus und müssen ein eigenständiges Godot-Remake liefern, ohne Quellcode und ohne Bewertungsraster. Das beste von sieben Systemen kommt auf 55,12 von 100. Es erreicht 69,9 % der Punkte im Eröffnungsszenario, aber nur 45,7 % in Szenarien, die weiteres Spielen verlangen. Die führenden Agenten bauen etwa 90 % dessen nach, was sie im Spiel erreicht haben, aber ihr Spielen erreicht höchstens ein Viertel des Spielinhalts.
- **Details:**
  1. (V) 10.630 verdeckte Kriterien; 7 Modell-Harness-Systeme ergeben 700 Remakes (plus zusätzliche Harness-Läufe); der Video-Judge ist GPT-6.1-Sol, ein zweiter Judge (Gemini 4 Argon) stimmt bei einer Stichprobe von 70 Remakes in 90,0 % der 7.341 Kriterien überein (gewichtetes Kappa 0,84), ist aber im Schnitt 6,4 Punkte milder; die Rangfolge der Systeme bleibt gleich.
  2. (V) „Kosten ordnen nicht nach Güte“: Claude Opus 5.5 kostet pro Spiel ein Drittel mehr als GPT-6-Astra (bestes System) und ist schlechter.
  3. (V) **Ton wird nicht bewertet:** „Internal file names, algorithms, audio, and engines are never scored, and a behavior that never appears on screen earns no points.“
- **Grenzen/Vorbehalte:** Der Hauptjudge ist ein Modell aus derselben Familie wie eines der getesteten Systeme (V; Zweitjudge dämpft das). Nur Remakes bekannter Open-Source-Spiele, in Godot. Preprint.
- **Warum Perle:** Direkt zum Heftthema: Die KI kopiert, was ein Spiel in der ersten Minute zeigt, und verliert, was erst später kommt, und der Ton zählt nicht einmal.
- **Note: 2**

### 6. 2602.14254 · Playing the Imitation Game: How Perceived Generated Content Shapes Player Experience

- **Autor:innen:** Mahsa Bazzaz, Seth Cooper (dieselben wie bei der gedruckten Steam-Notiz)
- **Datum / Kategorie:** 15.02.2026 (also außerhalb des Hauptzeitraums) · cs.HC · CHI '26 (laut arXiv-Kommentar)
- **Kernaussage (A):** Umfrage mit Super Mario Bros. und Sokoban: prozedural erzeugte gegen von Menschen gestaltete Level. Spieler:innen konnten den Urheber nicht zuverlässig erkennen, doch ihr Erleben hing am **geglaubten** Urheber, nicht am wahren: Was sie für menschengemacht hielten, fanden sie spaßiger und schöner, was sie für KI hielten, frustrierender und schwerer.
- **Details:**
  1. (V) 154 Prolific-Teilnehmende, 142 gültig, 6 Level pro Person aus 60 Leveln (852 Durchgänge); Treffer beim Erkennen **53 %** (430 von 812), nicht signifikant gegen Zufall (p = 0,099).
  2. (V) **Selten Spielende erkannten den Urheber besser als häufig Spielende** (Effekt des Spielhintergrunds p = 0,014): Viele Vielspieler:innen urteilen nach Erwartungen, wie ein Level „aussehen sollte“. Dieselben Hinweise („zu chaotisch“, „zu gemein“) wurden von verschiedenen Personen als Beleg für Mensch wie für KI gedeutet.
  3. (V) Die erzeugten Level stammen von 6 Verfahren aus der PCG-Literatur, ausdrücklich unverändert nachgenutzt.
- **Grenzen/Vorbehalte (V):** Beobachtend, **Kausalrichtung offen** (Erwartung prägt Erleben, oder Erleben prägt die Vermutung „das war KI“); nur zwei kurze 2D-Spiele; Einzel-Items auf Likert-Skala; Crowd-Stichprobe; keine LLMs als Erzeuger. Eine KI-Offenlegung wurde nicht experimentell variiert.
- **Warum Perle:** „Man merkt es nicht, aber man bestraft es trotzdem“, und das passt als Erklärungsbaustein zur gedruckten Steam-Auswertung (Spiele mit KI-Offenlegung erhalten schlechtere Bewertungen).
- **Note: 2**

### 7. 2609.29837 · PUBG Ally: A Conversational Embodied Agent as an AI Teammate

- **Autor:innen:** PUBG Ally Team (25 Autor:innen laut arXiv-Kommentar, alphabetisch; Projektleitung Kangwook Lee und Hyunseung Kim); Bezug zu KRAFTON im Text (V)
- **Datum / Kategorie:** 24.09.2026 · cs.AI
- **Kernaussage (A):** Ein sprachfähiger KI-Teamkamerad für PUBG: BATTLEGROUNDS, der Spielgeschehen wahrnimmt, autonom handelt und auf Zuruf spricht. Trainiert mit Daten aus knapp 39.000 Sitzungen mit echten Spieler:innen, läuft per Kompression und Kontextverdichtung auf dem Spielerrechner. In einer Live-Beta-Umfrage in 141 Ländern übersteigen bei bestätigten Nutzer:innen die positiven die negativen Antworten auf „würden Sie Ally empfehlen“ um 25,1 Prozentpunkte.
- **Details:**
  1. (V) Ein gesprochener Austausch dauert im Mittel etwa 1,6 s on-device gegen 3,4 s in der Cloud-Variante; zweiwöchige Live-Beta in Englisch, Koreanisch und Chinesisch.
  2. (V) 18,5 % der Befragten nennen Ally „Teammate“, 31,5 % „Companion“, zusammen 50 %; 5.723 Umfrageantworten wurden für die Freitext-Auswertung herangezogen.
  3. (V) Zwei Ebenen: Das Sprachmodell wählt Aktionen auf hohem Niveau, ein Verhaltensbaum (System 1) übernimmt Bewegung und Kampf, weil das Sprachmodell „nicht in der Latenz-kritischen Schleife“ liegen darf.
- **Grenzen/Vorbehalte:** (V) Befragte haben sich **selbst ausgewählt** (spielten den Modus und beantworteten die Umfrage); kein Kontrollvergleich; Firmen-Papier mit eigenem Produkt; die Netto-Empfehlung sagt nichts über Dauerbindung oder Umsatz.
- **Warum Perle:** Eine seltene belegte Fallstudie eines kommerziellen Live-Service-Spiels mit sprechendem KI-Teammitglied, mit Latenzzahlen und Spielerurteil statt Demo.
- **Note: 2**

### 8. 2607.25010 · The AI Wave and the Reinvention of Game Discovery: Oversupply, Structural Correction, and Agentic Player-Game Matching

- **Autor:in:** Brian Dean Madanamootoo (Einzelautor; University of Silicon Valley laut Titelseite (V)). Erster Autor auch bei der gedruckten Notiz „20.000 Spiele, 300 Treffer“ (2608.07825).
- **Datum / Kategorie:** 27.07.2026 · cs.HC
- **Kernaussage (A):** KI-gestützte Produktion senkt Kosten und Teamgröße; Steam sehe etwa 60 Neuerscheinungen pro Tag (zitierte Schätzung). Der Autor berechnet Aufmerksamkeitskonzentration (Gini 0,96 bei Spielzeit; die obersten 1 % der Titel absorbieren 73,5 % aller Spielstunden), vergleicht mit dem Crash von 1983 und schlägt Persona-basiertes Matching vor: ein Pilot trifft bei vorenthaltenen Titeln in 31,2 % der Fälle unter den Top 10 (2,7-fach über Zufall).
- **Details:**
  1. (V) **Die Konzentrationszahlen stammen aus einem Datensatz von Mitte der 2010er** (200.000 Interaktionen, 12.393 Nutzer, 5.155 Spiele), also vor dem KI-Schock; der Autor nennt sie selbst eine „Untergrenze“. Median-Titel: etwa 15 Spielstunden in der gesamten Stichprobe.
  2. (V) Steam-Veröffentlichungen aus den Metadaten (93.073 Titel, Stand Oktober 2024): 268 (2010), 4.169 (2016), 8.853 (2020), 16.939 (2024); SteamDB nennt 20.017 für 2025.
  3. (V) „Frühindikator“: Generative Asset-Modelle auf Hugging Face (Stichprobe): einstellig 2023, 18 (2024), 56 (2025), über 130 in den ersten sieben Monaten 2026; der Autor schreibt selbst, bei vier Jahreswerten lasse sich kein Zeitverzug schätzen („candidate indicator“).
- **Grenzen/Vorbehalte:** Einzelautor; die Auszahlungs-Simulation (Median pro Titel etwa 250 US-Dollar gegen 1.400 bis 2.900 Dollar bei Umverteilung) ist ausdrücklich „illustrativ“; Hugging-Face-Zahlen stammen aus API-Suche, keine Vollerhebung; die gezeigten Zahlen sind kein Beleg für KI als Ursache.
- **Warum Perle:** Der Publisher-Blickwinkel in einem Satz: Wenn jeder Spiele bauen kann, ist die Sichtbarkeit der Engpass, und schon vor dem KI-Boom gingen drei Viertel der Spielzeit an das oberste Prozent.
- **Note: 2,5** (Mehrwert gegenüber der gedruckten 20.000/300-Notiz; Datenalter und Eigenmodell drücken die Note). **Doppelung mit gedruckter Notiz prüfen** (derselbe Autor).

### 9. 2604.10107 · The Double-Edged Sword of Open-Ended Interaction: How LLM-Driven NPCs Affect Players' Cognitive Load and Gaming Experience

- **Autor:innen:** Ting-Chen Hsu, Wenran Chen, Jiangxu Lin, Fei Qin, Zheyuan Zhang
- **Datum / Kategorie:** 11.04.2026 (aktuelle Version v3) · cs.HC · „Under review at IEEE Transactions on Games“ (arXiv-Kommentar)
- **Kernaussage (A):** Randomisiertes Between-Subject-Experiment (N = 130) in einem selbstgebauten Prototyp: LLM-gesteuerte NPCs mit freier Texteingabe gegen geskriptete NPCs mit Antwortauswahl. Die LLM-Bedingung erzeugt mehr kognitive Last (p < 0,001), **keinen signifikanten Gewinn** am Gesamterleben (p = 0,195), mehr wahrgenommene Autonomie, aber weniger Nutzbarkeit und Vertrauen.
- **Details:**
  1. (V) Effektstärken (Cohen d): Ausdrucksaufwand +0,884, Autonomie +0,620, Antwortunsicherheit +0,527, Nutzbarkeit −0,866, Vertrauen −0,412.
  2. (V) Mediation: Autonomie wirkt positiv auf das Erleben (+0,16), Vertrauen (−0,19) und Nutzbarkeit (−0,40) wirken negativ, sie heben sich im Gesamterleben auf.
  3. (V) Am stärksten steigt die Last in offenen Modulen (Inhalte erstellen, Beziehungen aufbauen); die Befragten halten freies Gespräch für Plauderei geeignet, Optionsmenüs für „Ermitteln“ und „Verhandeln“.
- **Grenzen/Vorbehalte (V):** Nur GPT-4.1-mini; selbst entwickelter Prototyp („Campus Culture Week“); einmalige Sitzung; feste Reihenfolge der Module (Reihenfolge-/Ermüdungseffekte möglich); verglichen werden zwei Pakete (freie Eingabe plus LLM gegen Menüs), nicht die LLM-Wirkung allein; Rekrutiert wurden laut Methodenteil Studierende bzw. junge Menschen.
- **Warum Perle:** Das Ergebnis läuft gegen die Werbebotschaft: Freies Gespräch mit einer KI-Figur macht nicht automatisch ein besseres Spiel, es macht Arbeit.
- **Note: 2,5**

### 10. 2612.02332 · Lumine 2: An Open Generalist Agent for Completing Full-Length AAA Games

- **Autor:innen:** Weihao Tan, Zhiyuan Hu, Bairen Yi, Longtao Zheng, Yuze Ma u. a. (17 Autor:innen)
- **Datum / Kategorie:** 01.12.2026 · cs.AI · Projektseite lumine2-ai.org
- **Kernaussage (A):** Ein offener Agent, der aus Pixeln Tastatur und Maus steuert, spielt vollständige AAA-Hauptgeschichten in Echtzeit auf einer Verbraucher-GPU (RTX 5090). Trainiert mit über 10.000 Stunden Spiel aus 134 Titeln. Er beendet laut Autor:innen als Erster die Hauptstory von Cyberpunk 2077 (23,7 h) und Marvel's Spider-Man 2 (etwa 23 h) und die Erweiterung Phantom Liberty, die im Training nicht vorkam. Laut Autor:innen sei der Engpass nicht mehr die Steuerung, sondern multimodales Gedächtnis und Lernen im Kontext.
- **Details:**
  1. (V) Cyberpunk-Lauf: Corpo-Lebensweg, **leichter Schwierigkeitsgrad**, Ende „The Devil“, 43 Quests (31 Haupt-, 12 Nebenquests), 24 Tode, Vergleichswert 27,3 Stunden durchschnittliche Spielzeit laut howlongtobeat; Autoladen nach Fehlschlägen selbstständig.
  2. (V) Wirksames Gedächtnis „nur etwa die letzten Minuten“: Der Agent verliert angefangene Questfäden (Beispiel: springt nach einem Anruf von Panam von Rogues Nebenauftrag weg und kehrt nicht zurück, was ein anderes Ende hätte öffnen können).
  3. (V) Basis ist ein Qwen3.5-9B-Modell; veröffentlicht werden Modellgewichte, 8.788 Stunden Spieldaten, Trainingsrezept und Inferenz-Engine.
- **Grenzen/Vorbehalte:** Im gelesenen Material pro Spiel offenbar ein dokumentierter Lauf (ob wiederholt, habe ich nicht gefunden); ausgewählte Spiele und Schwierigkeit; Preprint, sehr frisch. Setzt die gedruckte Aussage „Mensch behält das Heimrecht“ (Coding4Games) in einen anderen Zusammenhang, ist aber ein anderes Verfahren (Pixel-zu-Aktion statt Programm schreiben).
- **Warum Perle:** Ein Agent spielt Cyberpunk 2077 in 23,7 Stunden durch, vergisst dabei aber nach ein paar Minuten, was er gerade angefangen hat.
- **Note: 2,5**

### 11. 2611.38800 · AAAWorld: How Far Are We From Generating AAA Games With a Single Prompt?

- **Autor:innen:** Pengfei Zhou, Yixing Ma, Weidong Tang, Hexin Wang u. a. (51 Autor:innen)
- **Datum / Kategorie:** 28.11.2026 · cs.AI · 27 Seiten, Projektseite bench.cardinal-agi.com/aaaworld
- **Kernaussage (A):** 1.001 Steam-referenzierte Spiele in 15 Hauptgenres; Menschen spielen erst, bewerten dann („play-before-judge“); 11.794 qualifizierte Bewertungen zu 979 spielbaren, von Modellen erzeugten Versionen; Spielerfeedback verbessert Spiele stärker als automatische Berichte; das Modell mit der besten menschlich bewerteten Qualität hat nicht die besten automatischen Checklistenwerte.
- **Details:**
  1. (V) Mittelwerte: menschlich bewertete „Reference Attainment“ 39,86 % gegen 84,84 für die automatische Checkliste (Rangkorrelation schwach); die Auto-Checks filtern kaputte Builds, sagen aber wenig über Spielgefühl. (Skalen sind nicht identisch; so im Paper berichtet.)
  2. (V) Beste Referenzerreichung GPT-6 Astra: 46,61 % (leicht), 48,21 % (mittel), 42,71 % (schwer); 63 aktive Annotator:innen aus über 1.000 Freiwilligen; innerhalb der Aufgaben hat „Spielbarkeit“ das größte Gewicht, Optik gleicht schwaches Gameplay nicht aus.
  3. (A) Ein trainierter „Game Reviewer Agent“ liegt näher an Menschenurteilen als eingefrorene Basismodelle (mittlerer Fehler 6,92/7,45 auf Entwicklungs-/Testsatz).
- **Grenzen/Vorbehalte:** (V) teilweise gelesen; Browser-Szenen, Startbuilds mit einem Flash-Modell; die Benchmark-Familie ist dicht besetzt; Modelle stark benannt, aber Namen schwer prüfbar.
- **Warum Perle:** „Läuft“ und „macht Spaß“ sind verschiedene Welten: Die Automatik gibt 85, die Menschen geben 40.
- **Note: 3** (guter Befund, aber wieder ein Benchmark)

### 12. 2609.22308 · GameReplica: A Benchmark for Black-Box Visual Game Replication by Vision-Language Agents

- **Autor:innen:** Boyu Qiao, Zixin Tang, Kaige Li, Xiaoshuai Hao, Dongyu She, Xiaochun Cao
- **Datum / Kategorie:** 15.09.2026 · cs.CV · Demos auf qqqqqqby.github.io/GameReplica
- **Kernaussage (A):** 25 Webspiele, fünf Mechanikfamilien, fünf Schwierigkeitsstufen (125 Instanzen). Der Agent sieht das Spiel nur über Aktion und Screenshot und muss ein lauffähiges Replikat samt Regel-Checkliste liefern. Bestes Modell (Claude Opus 4.8) 71,6 %, die anderen 4,0 bis 43,0 %. **Alle Modelle sind bei visueller Treue am besten und bei Regeltreue am schlechtesten**: Aussehen ist leichter als Mechanik. Schwächere Modelle scheitern meist beim Erkunden, bevor Code entsteht.
- **Details:**
  1. (A) Von Stufe 1 bis 5 verlieren die vier schwächeren Modelle relativ 33 bis 63 %, das stärkste unter 5 %.
  2. (V) Zugang nur über HTTP-Schnittstellen für Screenshot, Klick und Tastatur in einer abgeschotteten Container-Umgebung (keine Tonspur); sechs Modelle: Claude Opus 4.8, GPT-5.5, Grok v4.5, GLM-5.3-Flash, Kimi K3, Deepseek-Flash.
  3. (V) Gesamtwert = gleichgewichtetes Mittel aus Regeltreue, Implementierungstreue und visueller Treue.
- **Grenzen/Vorbehalte:** Volltext nur teilweise gelesen; Webspiele, kleine Spiele; Ergebnisse stark vom Modell, kaum vom Agenten-Laufzeit-Gerüst abhängig (A).
- **Warum Perle:** Die Schwesterstudie zu Nr. 5: Was die KI sieht, kann sie nachbauen; was erst durch Ausprobieren sichtbar wird, nicht.
- **Note: 3** (inhaltlich nah an Nr. 5; eine der beiden reicht fürs Heft)

### 13. 2607.07498 · Reward-Adaptive Iterative Discovery: A Case Study on Automated Game Testing for NHL26

- **Autor:innen:** Florian Fuchs, Jessy Gosselin-Grant, Boris Skuin, Michele Petteni, Alessandro Sestini, Joakim Bergdahl, Amir Baghi, Linus Gisslén (Affiliation Electronic Arts laut Titelseite (V))
- **Datum / Kategorie:** 08.07.2026 · cs.LG · Workshop „Reinforcement Learning and Video Games“ der RL Conference 2026
- **Kernaussage (A):** Playtester suchen in einer Entwicklerversion von EA SPORTS NHL 26 Schwächen der Torwart-KI. RAID trainiert iterativ eine Population von Torschuss-Agenten, damit der Verstärkungslernalgorithmus nicht auf eine einzige Lösung zusammenfällt. In einem Experiment fand RAID sechs Exploit-Strategien, qualitativ ähnlich denen, die Playtester in stundenlangen manuellen Sitzungen gefunden hatten.
- **Details (V, teilweise):**
  1. Stürmer gegen Torwart (1 gegen 1), Aktionen sind Tasten und „Dekes“ (Täuschungsbewegungen); Rendering auf das Minimum reduziert, um zu beschleunigen.
  2. Standard-RL kollabiert auf wenige, hochbelohnte Verhaltensweisen; Folge: Entwickler müssten erst einen Fehler beheben, dann neu trainieren, um den nächsten zu finden.
  3. Das Diversitätsmaß soll für Playtester ohne RL-Wissen einstellbar sein; die gefundenen Exploits waren im verwendeten älteren Stand noch nicht behoben.
- **Grenzen/Vorbehalte:** Ein einzelnes Experiment, „qualitativ ähnlich“ statt gemessener Übereinstimmung, keine Zeitersparnis beziffert; Vorab-Entwicklungsstand; Workshop-Beitrag; Firmenpapier.
- **Warum Perle:** Echtes Industrie-Playtesting: eine KI, die so lange Tore schießt, bis sie die Torwart-Schwächen findet, die Menschen stundenlang suchen.
- **Note: 3**

### 14. 2609.12695 · Understanding Game Coaching on Gig Platforms

- **Autor:innen:** Hwijoon Lee, Saiph Savage
- **Datum / Kategorie:** 11.09.2026 · cs.HC · CHI PLAY 2026 (angenommen, laut arXiv-Kommentar)
- **Kernaussage (A):** 20 halbstrukturierte Interviews mit erfahrenen Freelance-Coaches auf Fiverr zu 17 Wettbewerbsspielen. Gemeinsame Praxis ohne formale Ausbildung (Rapport, individuelle Diagnose, anpassbares Feedback); zwei Strukturbedingungen: „dual precarity“ (instabile Plattform und kurzlebige Live-Service-Spiele) und „earned authority“ (Legitimität nur durch sichtbare Wettkampferfolge). **Die Coaches begrüßen KI für Verwaltung und Analyse, lehnen sie aber im Live-Coaching ab.**
- **Details:** Nur (A); Volltext nicht gelesen.
- **Grenzen/Vorbehalte:** 20 Interviews, nur Fiverr; Aussagen zu KI sind Einstellungen, keine Messungen.
- **Warum Perle:** Eine Seite der Arbeitswelt rund ums Spiel, die sonst niemand betrachtet, mit klarer Haltung zur KI.
- **Note: 3,5** (Perle für Arbeitswelt-Spalte, weniger für Heftthema; Volltext fehlt)

### 15. 2610.27670 · Reusing Multimodal Agents: Efficient Evaluation of Sound Designs in Games

- **Autor:innen:** Thai Nguyen Van, Ibrahim Khan, Mury Fajar Dewantoro, Pratch Suntichaikul, Hai Van Pham, Ruck Thawonmas
- **Datum / Kategorie:** 20.10.2026 · cs.AI · Code: github.com/thainv0212/tog-reusing-agents
- **Kernaussage (A):** Sounddesign wird bewertet, indem „blinde“ Agenten (nur Ton) das Spiel spielen: Ein multimodaler Encoder wird je Sounddesign feinjustiert, die Strategie bleibt fest. Die Methode erkennt verschlechterte oder veränderte Sounds und spart gegenüber Neutraining Rechenaufwand.
- **Details:**
  1. (V) Drei Spiele (PENDULUM, HYPERHOT, VizDoom), je vier Sounddesigns (Basis, gleichwertige Variante, zwei schlechtere); Signifikanz per Mann-Whitney-U-Test.
  2. (V) Bei schlechten Designs sinkt die Ähnlichkeit der Ton- und Bild-Darstellungen deutlich; in PENDULUM liegt sie bei guten Designs fast bei 1,0.
  3. (V) Der Ansatz ist deutlich stichprobeneffizienter und braucht weniger trainierbare Parameter als Neutraining von Grund auf.
- **Grenzen/Vorbehalte (V):** Misst die **funktionale Informativität** von Ton, nicht Klangqualität oder Emotion; einfache Forschungsumgebungen; keine Studie mit Spieler:innen.
- **Warum Perle:** Ton als Test: Ein Agent, der nur hört, prüft, ob der Ton dem Spiel Information liefert.
- **Note: 3,5** (nette Randnotiz zu „hören“)

---

## Weitere Funde (nicht in der Shortlist)

Jeweils ein Satz; (A) = nur Abstract gelesen, wenn nicht anders vermerkt.

- **2607.29218 MirrorCraft** (Gao et al., 31.07., cs.AI): Dieselbe Gruppe wie die gedruckte RuleCraft-Notiz; Minecraft-Regeln werden heimlich geändert (8.640 Episoden), um zu sehen, ob Agenten sich anpassen. Gute Ergänzung zum Pick, wenn RuleCraft bleibt. (A)
- **2602.11103 GameDevBench** (Chi et al., 11.02., cs.AI): 333 Godot-Aufgaben aus Tutorials; bestes System 53,8 %; **Bild-/Videorückmeldung hebt GPT-5.4 von 41,1 % auf 52,0 %**. (A+V teilweise) Passt zum Thema „KI sieht ihr Spiel“, ist aber vom Februar.
- **2609.18996 Compiled Agency** (Huang, Xiao; cs.AI): Coding-Agenten bauen Spielbots ohne Modellaufrufe zur Laufzeit, StarCraft-II-Steuerungen schlagen alle fairen eingebauten KIs, Civilization-Steuerungen gewinnen durch Eroberung. (A) Inhaltlich nahe bei Nr. 1 und der gedruckten Coding4Games-Notiz.
- **2606.27689 Baldur's Gate 3, wahrgenommene Täuschung** (Yang, 26.06., cs.CY): 160.835 Steam-Rezensionen, 54 Patches, Effekt etwa 0,4 Prozentpunkte. (A+V) **Nicht empfohlen:** „KI-Täuschung“ meint NPC-Täuschungsmechaniken, nicht generative KI; Effekt winzig (95,6 % der Rezensionen positiv).
- **2610.06004 Experimentation in Indie Game Startups** (Bjarnason et al.; cs.SE): 10 Interviews zu Experimentieren und Playtesting in der Vorveröffentlichung. (A) Arbeitswelt, aber ohne KI-Bezug.
- **2609.13718 PEARL** (Li et al.; cs.HC): RAG-Spielassistent; in der Studie (N = 10) minimierten oder verließen 5 von 10 das KI-Werkzeug; Spieler zogen eine Visualisierung vor. (A) Nützliche Gegenstimme zu Nr. 7.
- **2607.24749 „Game AI Not Fun?“** (Ito, cs.HC): Meta-Analyse, Gegner, die als Computer wahrgenommen werden, mindern den Spaß (mittlerer bis großer gepoolter Effekt aus 9 Studien). (A) Passt zu Nr. 6.
- **2609.20909 TPM-Attest** (Gedela, Yaswanth; cs.CR): Anti-Cheat ohne Kernel-Treiber für Linux, 100 % Erkennung bei 500 konstruierten Manipulationen. (A) Gegenstück zur im Dossier genannten Tirith-Arbeit; Eigenmessung.
- **2606.06013 Cheating-Datensatz für Mehrspieler** (Bertin et al.; cs.CR): erster Datensatz mit protokollierten Netzwerk-Cheats (A).
- **2610.34523 Think-Aloud auf ARC-AGI-3** (Liu et al.; cs.AI): 144 Menschen-Verläufe, 64 Teilnehmende; qualitative Repräsentationen bei erfolgreichen Verläufen 50,0 % gegen 14,3 % bei LLMs (A; schon im Dossier als Reserve).
- **2609.33678 SWE-Game / 2610.02563 OpenGameEval / 2607.03525 GameEngineBench / 2606.17861 GameCraft-Bench / 2610.35980 UnityBench**: Benchmarks für Spielentwicklung (Godot, Roblox Studio, Unreal, Unity); beste Systeme lösen jeweils nur etwa die Hälfte (SWE-Game unter 60/100; OpenGameEval 51,7 %; GameEngineBench 46,4 %). (A) Gute Hintergrundzahlen, keine Einzelnotiz wert.
- **2610.16776 Game-Creation-Agents, 2610.08621 Recursive Game Creator, 2610.33106 VibeGame, 2609.39045 RSIGame, 2611.36378 PlayCompass, 2611.33457 Play2Evolve**: Agenten-Harnesses für „Spiel aus einem Satz“, jeweils mit Bestwert auf GameCraft-Bench. (A) Austauschbar; für einen Überblickssatz.
- **2609.18935 Long-Lived Characters** (Xu; cs.CL): Gedächtnis-Pflege für lokale Spiel-NPCs (A), technisch.
- **2610.26447 PATCH FIGHTER** (Torii et al.; cs.HC): Ein LLM schreibt während des Spielens per Zuruf 91 Spielparameter um; 27 Paare, gemeinsames Spielen am schönsten. (A) Kleine, sympathische Studie.
- **2609.08009 Toxizität in Otome-Communities** (Zhang et al.; cs.CR): 620.045 Posts; 22,20 % toxisch auf Weibo gegen 3,71 % auf Reddit; 64,4 % der Koordinations-Cluster zielen auf Entwickler:innen. (A) Community/Moderation-Beitrag.
- **2611.38394 / 2609.31810 Chiptune- und Video-zu-Musik-Generierung** (cs.SD): NES-Musik und SNES-Gameplay-zu-Soundtrack (217,6 h Video, Hörstudie N = 96). (A) Audio-Abdeckung.
- **Weltmodelle (nicht vertieft):** 2611.19247 GameWM, 2610.27999 Matrix-Game 4.0, 2609.37107 Waypoint-1.5, 2607.14076, 2607.12592 WanToFight, 2609.25652 GameDirector. Technische Berichte; für eine eigene Notiz bräuchte es eine Vertiefung, die ich hier nicht geleistet habe.

---

# 3. Vergleich mit den acht gedruckten Notizen

## 3.1 Beurteilung jeder gedruckten Notiz

Vergleichsmaßstab: Überraschung, Konkretheit, Relevanz, Passung zu den Heftthemen, Belastbarkeit. Für Nr. 1 und 2 habe ich zusätzlich die Volltexte gelesen (V).

| Nr. | Gedruckt | Urteil | Begründung | Ersatz |
|---|---|---|---|---|
| 1 | RuleCraft (2611.28745) | **behalten** | Volltext bestätigt Abstract und liefert Nennbares (V): sechs Modelle sind DeepSeek-V4.1-Flash, Qwen3.8-Max/-Flash, Doubao-Seed-2.1-Pro/-Lite, GPT-6.1-Sol; GPT-6.1-Sol beantwortet alle harten passiven Regeln im Text richtig, vom nackten Bild aber nur 37,4 %; die zwei weiteren Spiele sind Terraria und Stardew Valley (Benennen des Spiels hebt dort um 29 bis 45 bzw. 28 bis 38 Punkte). Starkes Bild („Tourist, der auf der falschen Straßenseite fährt“). | kein Ersatz; **Zusatz:** Nebensatz zu MirrorCraft (2607.29218, dieselbe Gruppe) und Verweis auf EviCraft möglich |
| 2 | Coding4Games (2611.31974) | **behalten, mit Einschränkung** | (V) 15 Spiele sind benennbar (u. a. Black Myth: Wukong, Sekiro, Balatro, Slay the Spire, Forza Horizon 5, TrackMania, Overcooked! 2, Palworld), 12 Coding-Agenten; Mensch schlägt alle Agenten in 10 Spielen, das beste Programm je Spiel schlägt den Menschen in 3 und gleicht in 2 aus. Die Aussage „Mensch hat Heimrecht“ wird durch Lumine 2 (Nr. 10 der Shortlist) relativiert, das ein anderes Verfahren verwendet (Pixel zu Aktion, kein Programm). Reiner Benchmark. | **Ersetzen durch AutoTavern**, wenn Platz knapp ist: gleiche Idee (KI schreibt sich selbst den Spieler), aber mit klarerem Befund und besserer Geschichte |
| 3 | Buddy / Playtesting (2611.31570) | **ersetzen (empfohlen)** | Abstract ohne eine einzige Zahl (Spiel, Modelle, Erfolgsquote unbekannt); im Gedruckten selbst als Schwäche vermerkt. | **RAID/NHL 26 (2607.07498)**: Industrie-Playtesting mit konkretem Ergebnis (6 Exploits), allerdings nur Note 3; alternativ Buddy behalten, wenn der Gedanke „Spur in Regressionstest umwandeln“ gewünscht ist |
| 4 | LLM-NPC Mapping Study (2611.05427) | **ersetzen (empfohlen)** | Literaturübersicht (42 Arbeiten) ohne Spielerbefund; Zahlen (2,6 bis 15 s, Gedächtnis) kommen aus Forschungsprototypen. Ersatz belegt, wie es echten Spieler:innen damit geht. | **PUBG Ally (2609.29837)**, ersatzweise **LLM-NPC-Experiment (2604.10107)** (auch als Gegenstimme in derselben Notiz kurz erwähnbar) |
| 5 | Steam-Rezensionen (2608.11539) | **behalten und ergänzen** | 508.192 Rezensionen sind griffig. Neu: Dieselben Autor:innen (Bazzaz, Cooper) haben mit **2602.14254** gezeigt, dass Spieler:innen den Urheber nicht erkennen (53 %), aber nach der Vermutung urteilen. Das liefert die Erklärung zum gedruckten Befund. | Im Text die Zweitstudie (Wiesinger et al., 2610.30178) gegen **2602.14254** tauschen oder um sie ergänzen |
| 6 | 20.000 Spiele, 300 Treffer (2608.07825) | **ersetzen (empfohlen)** | Zahlen stammen teils aus dem Log einer KI-Produktionsplattform; mögliche Verbindung der Autor:innen zu dieser Plattform bleibt ungeklärt; Titel suggeriert Demokratisierung. Derselbe Autor hat mit 2607.25010 eine sorgfältigere Fassung des Engpassarguments (Sichtbarkeit) vorgelegt, die ihre Datenlücken benennt. | **2607.25010 Game Discovery**; bei Übernahme den Datenaltersvorbehalt (Konzentrationsdaten von Mitte der 2010er) und den Autor-Bezug zur gedruckten Notiz nennen |
| 7 | Autoethnografie (2611.09623) | **ersetzen** | Ein Fall, 73 Tage, keine Zahl, kein Spiel, keine Werkzeuge im Abstract; die schwächste Notiz der Rubrik. | **EviCraft (2611.32765)** oder **hexfolk (2611.28713)** |
| 8 | Minecraft-Seed/Quanten (2610.33139) | **behalten nur als Kuriosum, sonst ersetzen** | Spaßig und sauber formuliert („Kassensturz, kein Durchbruch“), aber ohne Bezug zu Spieler:innen, Entwickler:innen oder zum Heftthema; ein Quantenpapier mit Spiel als Prüfstand. | **hexfolk (2611.28713)** (schräg und thematisch passend) |

## 3.2 Vorschlag für die acht Notizen

**Variante A (mutig, sechs Tausche):** RuleCraft (behalten) · **AutoTavern (neu, Pick)** · **EviCraft (neu)** · **hexfolk (neu)** · **PUBG Ally (neu)** · Steam-Rezensionen (behalten, ergänzt um Imitation Game) · **Game Discovery (neu)** · **GameRecreationBench (neu)**.
Streicht: Coding4Games, Buddy, NPC-Mapping, 20.000/300, Autoethnografie, Quanten-Seed. Deckt die Heftthemen: KI als Entwickler (AutoTavern, GameRecreationBench), KI als Publisher/Marketing (Game Discovery, PUBG Ally), „KI baut ein Strategiespiel und kann es nicht sehen oder hören“ (hexfolk, EviCraft, GameRecreationBench, RuleCraft).

**Variante B (konservativ, drei Tausche):** Streicht nur Autoethnografie, Quanten-Seed (Kuriosum notfalls behalten) und 20.000/300; Ersatz: AutoTavern, EviCraft, Game Discovery. Coding4Games, Buddy und NPC-Mapping bleiben.

Meine Empfehlung: **Variante A, wenn der Herausgeber „echte Perlen“ wirklich so meint**; sonst B. Unabhängig davon sollten die zwei ältesten Schwächen behoben werden: Mehrere gedruckte Notizen enthalten den Satz „Der Abstract nennt weder X noch Y“; für RuleCraft und Coding4Games lässt sich das jetzt aus dem Volltext füllen (siehe 3.1).

**Ausgewogenheit:** In Variante A sind vier von acht Arbeiten Benchmarks (AutoTavern, EviCraft, hexfolk, GameRecreationBench). Das ist zu viel „x-ter Benchmark“, wenn man streng ist; ersetzbar: GameRecreationBench durch LLM-NPC-Experiment (2604.10107, Spieler:innenstudie).

## 3.3 Empfehlung für den „Pick“

**Neuer Pick: 2610.33845 „Build, Don't Play“ (AutoTavern, Ma und Wang, Nanjing).**
Drei Sätze: *In 20 Tagen bauen LLM-Agenten den Simulator und den Spieler für Hearthstone Battlegrounds; der Spieler erreicht auf der Live-Rangliste im Schnitt Platz 1,60 mit 80 % Siegen, besser als die zehn besten Spieler des Servers. Die Sprachmodelle, die ihn gebaut haben, spielen selbst deutlich schlechter (91 % gegen höchstens 63 % der Aufgaben, 0,03 s gegen bis zu 26 s). Der Mensch schrieb nur 0,6 % der Nachrichten.*
Gründe: trifft „KI als Entwickler“ direkt, hat konkrete und im Volltext geprüfte Zahlen, ist erzählbar, und hat eine eingebaute Pointe. Gegenüber dem bisherigen Pick (RuleCraft) ist es klar besser auf das Heftthema zugeschnitten; RuleCraft bleibt als gleichrangig gute Notiz im Heft.

**Pflicht-Vorbehalt im Text:** Ein Spiel, ein Patch; ein Mensch drückt die Tastenkombination, die die KI benennt; Platzierung nach der eigenen Maßzahl der Autor:innen (letzte 20 Partien); nicht begutachtet.

**Zweiter Pick (wenn der Herausgeber „sehen und hören“ betont):** 2611.32765 EviCraft, optional im Doppel mit 2610.22319 („Vier Agenten besiegen Minecraft, durch Wände sehend“).

---

## Schlussbemerkung zur Belastbarkeit

- Alle 15 Kandidaten sind über die arXiv-API gefunden; Titel, Autor:innen, Datum und Kategorie stammen aus einer `id_list`-Abfrage vom 3.12.2026 (17 IDs geprüft); Abstracts aus der Suche.
- (V)-Details habe ich im jeweiligen Volltext gesehen, aber **nicht gegengerechnet** und nicht anhand von Code oder Daten geprüft.
- Offene Prüfpunkte vor Druck: (1) AutoTavern: Hinweis, ob der Open-Source-Code inzwischen erschienen ist; (2) PUBG Ally: Verhältnis des Papers zum Spielehersteller (Affiliation nur indirekt aus dem Text); (3) Game Discovery: Verhältnis des Autors zur Plattform der 20.000/300-Arbeit; (4) Lumine 2: ob die 23,7 Stunden ein einzelner oder mehrere Läufe sind; (5) alle Zahlen vor Zitat im Heft erneut an der Quelle gegenprüfen (v1/v2-Unterschiede).
