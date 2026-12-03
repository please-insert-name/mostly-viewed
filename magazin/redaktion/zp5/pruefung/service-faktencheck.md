# Faktencheck: Preprint und Repo-Schau (preprint.tex, repos.tex)

Stand 3. Dezember 2026. Geprüft gegen arXiv-API (id_list, alle neun IDs abgerufen) und GitHub-READMEs (raw.githubusercontent.com). Dossier `recherche/03-arxiv-github.md` nur zur Orientierung.

Urteile: **B** bestätigt, **K** korrigiert, **G** gestrichen, **O** offen.

## Zählung

| | Anzahl |
|---|---|
| Geprüfte Behauptungen | 75 |
| Bestätigt (B) | 55 |
| Korrigiert (K) | 10 |
| Gestrichen (G) | 0 |
| Offen (O) | 10 |

## Offene Punkte

- **GitHub-Metadaten für alle zehn Repos (Sterne, Sprache, Lizenz, Gründung, letzter Push, archiviert) sind nicht geprüft.** `gh api repos/...` und `curl api.github.com/repos/...` liefern 403 („GitHub access to this repository is not enabled for this session“). Nicht umgangen. Die Angaben stammen unverändert aus dem Dossier (Stand 3.12.2026). Die Sternzahlen im Text wurden auf „rund/gut“ gerundet, ohne sie gegen den aktuellen Stand prüfen zu können. Ob ein Repo archiviert ist, ist ungeprüft. Nachholen, sobald der Zugriff freigegeben ist (add_repo).
- Bevy: GitHub-Lizenzfeld „Apache-2.0“ nicht prüfbar; README sagt MIT/Apache-2.0 doppelt lizenziert.
- Godot AI: README nennt „3,200+“ Sterne (Stand Oktober 2026), Text 3.860 passt in der Größenordnung, ist aber nicht bestätigt.
- Arbeiten wurden nur über Abstracts geprüft, wie im Text offengelegt; Volltexte nicht gelesen.
- Nicht geändert, da Stil: „KI solle dort eingesetzt werden, was Spieler:innen brauchen“ (A6, grammatisch schief).

## Tabelle

| Nr. | Behauptung | Urteil | Beleg |
|---|---|---|---|
| 1 | Intro: acht Arbeiten auf arXiv; eine nennt bis zu 15 s Antwortzeit | B | A4: „response times span 2.6 to 15 seconds“ |
| 2 | A1 (2611.28745): Titel, vier Autor:innen Gao/Chen/Li/Zhang, 21.11.2026, cs.CL | B | arXiv-API id_list, 3.12.2026 |
| 3 | A1: RuleCraft, 1.240 Bildfragen, 155 Minecraft-Regeln, in der Engine verifiziert | B | Abstract |
| 4 | A1: jede Frage dreifach (Text, Bild mit Spielnamen, nacktes Bild) | B | Abstract |
| 5 | A1: sechs weit verbreitete Modelle kennen Regeln, erkennen Spiel, antworten am nackten Bild nach Realphysik | B | Abstract |
| 6 | A1: +8,2 bis 19,8 Punkte (Hauptsatz), +33,8 bis 52,7 (harter Satz) | B | Abstract |
| 7 | A1: Lücke am größten, wo Spiel Szene unverändert lässt; Denkspuren nennen erst Spielregel, dann Realität | B | Abstract |
| 8 | A1: Muster in zwei weiteren Spielen; neutraler Satz schließt großen Teil der Lücke | B | Abstract („recovers much of the gap“) |
| 9 | A1: Abstract nennt weder Modelle noch absolute Quoten | B | Abstract geprüft, nicht enthalten |
| 10 | A2 (2611.31974): Titel, Zhao/Wang/Yin et al. (13 Autor:innen), 24.11.2026, cs.AI | B | arXiv-API id_list, 3.12.2026 |
| 11 | A2: in 10 von 15 Spielen schlägt der Mensch alle Agenten | B | Abstract |
| 12 | A2: Aufgabe (eigenständiges Programm über Bildschirm und Standardeingaben, ohne Sprachmodell im Spiel), Sandbox, Programm eingefroren | B | Abstract |
| 13 | A2: bestes Programm je Spiel übertrifft stärkste GUI-Variante in 13, gleicht in 1 aus | B | Abstract |
| 14 | A2: Abstract nennt keine Spiele, Modelle, Punktzahlen, Übung des Menschen | B | Abstract geprüft, nicht enthalten |
| 15 | A3 (2611.31570): Titel, Maniar/Banatt, 23.11.2026, cs.AI | B | arXiv-API id_list, 3.12.2026 |
| 16 | A3: Buddy, 3D-Rollenspiel unbekannt, ohne Lösungsweg und Training, handelsübliche Sprachmodelle | B | Abstract |
| 17 | A3: drei Fähigkeiten (lösen, Fehlertickets, Umwandlung in geskriptete Aufgabenabläufe für Regressionstests); modular | B | Abstract (hierarchical task networks) |
| 18 | A3: Playtesting braucht bisher meist menschliche Tester | B | Abstract, Satz 1 |
| 19 | A4 (2611.05427): Titel, Mian/Bradbury/Guéhéneuc et al. (5), 2.11.2026, cs.SE; IEEE Trans. on Games (Early Access) | B | arXiv-API id_list, 3.12.2026; arXiv-Kommentar |
| 20 | A4: Antwortzeit 2,6 bis 15 Sekunden | B | Abstract |
| 21 | A4: 42 Arbeiten ausgewertet | B | Abstract (377 gesichtet, 42 analysiert) |
| 22 | A4: „Kurzzeitgedächtnis und Weltzustand fast überall eingebaut“ -> mit Zahlen 60 und 69 Prozent, „verbreitet“ | K | Abstract: 60 % und 69 %; „fast überall“ trägt die Zahl nicht |
| 23 | A4: Langzeitgedächtnis nur 31 Prozent | B | Abstract |
| 24 | A4: sechs strukturelle Hürden, im Abstract nicht genannt | B | Abstract |
| 25 | A6 (2608.11539): Titel, Bazzaz/Cooper, 12.8.2026, cs.HC | B | arXiv-API id_list, 3.12.2026 |
| 26 | A6: offengelegte generative KI: weniger Empfehlungen, negativere Stimmung als PCG-Spiele | B | Abstract |
| 27 | A6: 508.192 englischsprachige Rezensionen | B | Abstract |
| 28 | A6: thematische Auswertung von 600 Rezensionen, KI = geringe Entwickler-Investition | B | Abstract |
| 29 | A6: Fazit der Autor:innen (KI dort, wo Spieler:innen sie brauchen) | B | Abstract |
| 30 | A5 (2610.30178, Halbsatz): Wiesinger/Pirker/Helic; mehr KI-Kritik in negativen Rezensionen bei Offenlegung | B | arXiv-API id_list, 3.12.2026 |
| 31 | A7 (2608.07825): Titel, Madanamootoo/Alla, 7.8.2026, cs.CY | B | arXiv-API id_list, 3.12.2026 |
| 32 | A7: über 20.000 Releases 2025, etwa 300 über 1 Mio. US-Dollar | B | Abstract („grossed above $1 million“) |
| 33 | A7: Produktionsplanung früher Produzentenstelle; im Mittel 5,1 Min., 0,27 bis 0,58 US-Dollar pro Plan | B | Abstract |
| 34 | A7: Demokratisierung nur für eine von sieben Dimensionen (Koordinationskosten) | B | Abstract |
| 35 | A7: Log misst Plan-Erzeugung, nicht Qualität; Plattform/Verbindung nicht genannt | B | Abstract |
| 36 | A7: AAA schrumpft, Indie-Output wächst; Anzeichen struktureller Überangebote | B | Abstract („structural oversupply“) |
| 37 | A8 (2611.09623): Titel, Hannah Kim (1), 6.11.2026, cs.HC | B | arXiv-API id_list, 3.12.2026 |
| 38 | A8: 73 Tage Tagebuch, CYOA-Spiel, Autoethnografie, Bioinformatik-Lehrende, Praxisgemeinschaften, „menschliches Tempo“ | B | Abstract |
| 39 | A8: „ihr erstes Spiel“ -> „ein Spiel“ | K | Abstract sagt nur „new domain“, nicht „erstes Spiel“ |
| 40 | A8: „gebaut allein und mit Hilfe generativer KI“ -> „allein, im Zeitalter generativer KI“ | K | Abstract: solo, Titel „Era of Generative AI“; konkrete KI-Nutzung nicht belegt |
| 41 | A8: „Abstract sagt nichts zu Spiel, Werkzeugen oder Ergebnis“ -> „…zu den eingesetzten Werkzeugen oder zum fertigen Spiel“ | K | Abstract nennt das CYOA-Spiel; Widerspruch zum eigenen Text |
| 42 | A11 (2610.33139): Titel, Reeves/Sopkin/Searles, 23.10.2026, quant-ph | B | arXiv-API id_list, 3.12.2026 |
| 43 | A11: Minecraft 1.13.1, Grover-Suche, Ressourcenschätzung; Seed als Startzahl der Weltberechnung | B | Abstract (seed recovery, PCG); Erklärsatz zum Seed ist Allgemeinwissen, nicht im Abstract |
| 44 | A11: 275 statt 467 Qubits, 48.896 statt 2.038.804 CX -> ergänzt „in einer repräsentativen Konstruktion“ | K | Abstract: „representative nonzero-r folded residual-search construction“ |
| 45 | A11: verkleinerte Schaltkreise auf IBM und Quantinuum H2-1; starke Routing-Abhängigkeit | B | Abstract |
| 46 | A11: Abstract behauptet weder Quantenvorteil noch zurückgewonnenen Seed | B | Abstract geprüft, nicht enthalten |
| 47 | Intro: neun Projekte; „drei der Projekte nennen Claude oder Anthropic“ -> „fünf“ | K | READMEs: godot-ai, unity-mcp, mindcraft, continual-harness, Aventuras (OpenTES3 nur CLAUDE.md-Verweis) |
| 48 | vcmi/vcmi: Neuimplementierung der HoMM3-Engine, „neue und erweiterte Möglichkeiten“; Anleitungen Windows/macOS/Linux/Android/iOS | B | raw docs/Readme.md |
| 49 | vcmi/vcmi: Quellcode GPL 2 oder später, Assets CC-BY-SA 4.0 | B | raw docs/Readme.md, Abschnitt License |
| 50 | vcmi/vcmi: C++, 6.061 Sterne (-> „rund 6.100“), seit 2014, Push 3.12.2026 | O | GitHub-API gesperrt (403 „not enabled for this session“), Metadaten nicht prüfbar |
| 51 | vcmi-gym: Gym-Umgebung, RL für Kampf-KIs, MMAI seit VCMI 1.7.0 wählbar, Doku veraltet/Installation funktioniert nicht, VCMI-Fork nötig | B | raw README |
| 52 | vcmi-gym: Python, Apache-2.0, 41 Sterne (-> „rund 40“), seit Dez. 2023, Push 30.11.2026 | O | GitHub-API gesperrt (403 „not enabled for this session“), Metadaten nicht prüfbar |
| 53 | godot-ai: 46 Werkzeuge, 120+ Operationen, Clients Claude Code/Codex/Cursor, Funktionsliste | B | raw README |
| 54 | godot-ai: „über 30 Mio. Werkzeug-Aufrufe“ -> „in drei Monaten (bis 25. Oktober 2026)“; 21.000+ monatliche Installationen | K | README: „30M+ tool calls in the last three months“, Telemetrie bis 25.10.2026 |
| 55 | godot-ai: GDScript, MIT, 3.860 Sterne (-> „rund 3.900“), seit April 2026 | O | GitHub-API gesperrt (403 „not enabled for this session“), Metadaten nicht prüfbar (README nennt nur „3,200+“ Stand Oktober) |
| 56 | unity-mcp: Brücke KI-Assistenten/Unity, Szenen, C#-Skripte, Assets, Tests, Builds, Unity 2021.3 LTS bis 6.x, Git-URL-Installation | B | raw README |
| 57 | unity-mcp: „über 50 Einstiegspunkte“ -> „50“ | K | README: „50 focused MCP tool entrypoints“ |
| 58 | unity-mcp: Aura als Sponsor und Betreuer | B | raw README |
| 59 | unity-mcp: C#, MIT, 16.399 Sterne (-> „rund 16.400“), Push 17.11.2026 | O | GitHub-API gesperrt (403 „not enabled for this session“), Metadaten nicht prüfbar |
| 60 | mindcraft: Warnung Code-Ausführung (Standard aus), Mineflayer, Java bis 1.21.11, Node.js, Standard OpenAI, Profile, Ollama | B | raw README |
| 61 | mindcraft: JavaScript, MIT, 6.073 Sterne (-> „rund 6.100“), seit Aug. 2023, Push 27.10.2026 („über einen Monat“) | O | GitHub-API gesperrt (403 „not enabled for this session“), Metadaten nicht prüfbar |
| 62 | continual-harness: GPP-Harness schloss Blau, Gelb Legacy (hard), Kristall ab; „first AI system“ als Eigenaussage | B | raw README |
| 63 | continual-harness: Paper Karten et al. 2026, Rot und Smaragd, früher pokeagent-speedrun, PokéAgent Challenge, Harness = Prompt/Subagenten/Skills/Memory | B | raw README |
| 64 | continual-harness: „mGBA und ROM nötig“ -> „mGBA (für Smaragd)“ | K | README: mGBA nur für Emerald, Red nutzt PyBoy |
| 65 | continual-harness: Python, MIT, 351 Sterne (-> „rund 350“), Push 23.11.2026 | O | GitHub-API gesperrt (403 „not enabled for this session“), Metadaten nicht prüfbar |
| 66 | Matrix-Game-3.5: Weltmodell, 720p, Ego/Third-Person, Patch Memory, 5B-Basismodelle auf Wan2.2-TI2V-5B, destilliertes Modell, 40 GB VRAM/Linux/64 GB RAM | B | raw README |
| 67 | Matrix-Game-3.5: Python, Apache-2.0, 185 Sterne (-> „rund 190“), Juli 2026, Push 7.9.2026 | O | GitHub-API gesperrt (403 „not enabled for this session“), Metadaten nicht prüfbar |
| 68 | Aventuras: Kapitelzusammenfassungen, Lorebook, Weltzustand, Anbieterliste, Prompts editierbar, Bild-Backends, SQLite/Backup/Export | B | raw README |
| 69 | Aventuras: TypeScript, AGPL-3.0, 222 Sterne (-> „rund 220“), seit 1.1.2026, Push 3.12.2026 | O | GitHub-API gesperrt (403 „not enabled for this session“), Metadaten nicht prüfbar |
| 70 | bevy: Release alle ca. 3 Monate mit Breaking Changes, frühe Phase, dünne Doku, „refreshingly simple“, ECS, 2D/3D, MIT/Apache | B | raw README |
| 71 | bevy: „mit KI hat Bevy laut README nichts zu tun“ | B | README enthält keine KI-Erwähnung |
| 72 | bevy: Rust, Apache-2.0 laut Kopfzeile, 50.181 Sterne (-> „gut 50.000“), seit Jan. 2020, Push 3.12.2026 | O | GitHub-API gesperrt (403 „not enabled for this session“), Metadaten nicht prüfbar |
| 73 | OpenTES3: OpenMW als WebAssembly, Chrome/Chromium, Server hält Welt, Besitznachweis, Umbenennung 1.12.2026, v2 ein gehosteter Server, Patreon/Ko-fi | B | raw README |
| 74 | OpenTES3: „ohne jeden KI-Bezug“ -> „ohne KI-Funktion, auch wenn das README auf eine CLAUDE.md verweist“ | K | README Z. 166 verweist auf CLAUDE.md, Z. 61 auf AGENTS.md |
| 75 | OpenTES3: C++, GPL-3.0, 155 Sterne (-> „rund 150“), Juli 2026, Push 3.12.2026 | O | GitHub-API gesperrt (403 „not enabled for this session“), Metadaten nicht prüfbar |
