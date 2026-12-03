# Faktencheck 2: Repo-Schau (repos.tex), Stand 3.12.2026

Quellen: README über raw.githubusercontent.com (R), GitHub-Repo-Seite per WebFetch (G), shields.io (S), commits.atom (A), ecosyste.ms per curl (E, Schnappschuss), Blogpost simonwillison.net/2026/Oct/20/battledrones/ (B), Websuche zur Pressemitteilung (P). api.github.com/github.com per curl nicht versucht/umgangen. Reddit nicht abgerufen. Nichts ausprobiert.

| Projekt | Behauptung | Quelle | Ergebnis | Eingriff |
|---|---|---|---|---|
| Vorspann | „Sieben der neun nennen Claude oder Anthropic“ | R aller neun | **Falsch.** mindcraft nennt Anthropic (API-Tabelle: `anthropic`, `ANTHROPIC_API_KEY`). Treffer: battledrones, godot-ai, unity-mcp, mindcraft, CCGS, autopilot, universal-modder, sprite-gen = 8. vcmi-README und vcmi-gym-README nennen weder Claude noch Anthropic | „Sieben“ zu „Acht“ |
| Vorspann | 9 Projekte, Sterne/Aktivität zum 3.12. | s. u. | bestätigt | – |
| battledrones | Echtzeit-Strategie im Stil von Command & Conquer | R, B | bestätigt | – |
| battledrones | KI-Anteil: „fast nur von KI geschrieben“, 321 Commits im Wesentlichen von Claude Code | B: „321 commits by coding agents, mainly Claude Code“, Autor schrieb keinen Code, „reviewed almost none“ | bestätigt. Aber: „nur aus einem Zweitbericht“ ist überholt, die Zahl steht im Blogpost selbst; die Repo-Seite zeigt heute 346 Commits (main) | Zweitbericht-Halbsatz ersetzt durch „(Stand 20. Oktober; heute 346)“, kürzer als zuvor |
| battledrones | läuft im Browser, zu zweit per Einladungslink | R („Play it here“, „Send your friend the invite link“) | bestätigt | – |
| battledrones | Replays, KI-Modelle gegeneinander | R (Tabelle u. a. GPT-6 Luna, Claude Opus 5.5, Gemini 4 Argon); Namen Eigenangaben | bestätigt | – |
| battledrones | 73 Sterne, Apache-2.0 | S, G (73; Apache-2.0). README/Blog nennen keine Lizenz | bestätigt | – |
| battledrones | letzter Commit Hauptzweig 24.10.2026 | A: 2026-10-24 03:57 Z | bestätigt | – |
| battledrones | Willison: fast keinen Code geprüft | B | bestätigt | – |
| vcmi | C++, GPL-2.0, rund 6.100, seit 2014, letzter Commit 3.12. | G (6.1k, GPL-2.0), A (3.12. 15:02 Z), E (2014-04-06) | bestätigt. Beschreibung „Neuimplementierung der Engine von HoMM III“ passt zur Repo-Seite | – |
| vcmi-gym | Apache-2.0, 41 Sterne, RL, MMAI seit VCMI 1.7.0 experimentell, Doku veraltet/Installation funktioniert nicht, letzter Commit 16.10. | R, G, A | bestätigt (README: „documentation is outdated and the installation instructions will not work“). Stärke von MMAI: README macht keine Angabe, Text sagt das richtig | – |
| godot-ai | GDScript, MIT, rund 3.900, seit April 2026, letzter Commit 3.12. | G (3.9k, MIT), E (2026-04-12), A (3.12. 05:17 Z) | bestätigt | – |
| godot-ai | Claude Code/Codex/Cursor, MCP, 46 Werkzeuge, über 120 Operationen, Signale usw. | R | bestätigt | – |
| godot-ai | 21.000+ Installationen, 30 Mio. Aufrufe, bis 25.10., anonyme Telemetrie; README-Altzahl 3.200 Sterne | R (Zeitraum 27.7. bis 25.10.) | bestätigt, als Eigenangabe gekennzeichnet | – |
| unity-mcp | C#, MIT, rund 16.400, letzter Commit 17.11., Release 10.3.0 vom 4.10. | G (16.4k, MIT, v10.3.0 2026-10-04), A (2026-11-17 15:17 Z) | bestätigt | – |
| unity-mcp | Clients, Unity 2021.3 LTS bis 6.x, Git-URL, Funktionen | R | bestätigt | – |
| unity-mcp / autopilot | Aura als Sponsor und Betreuer; gleiche Firma hinter autopilot | R unity-mcp („sponsored and maintained by Aura“); autopilot-R „By the developers of Aura“, Logo „Aura by Ramen“ | bestätigt | – |
| mindcraft | JS, MIT, rund 6.100, seit Aug. 2023, letzter Commit 27.10., Minecraft bis 1.21.11, Node, OpenAI Standard, Profile, Ollama, Mineflayer, Code-Ausführung aus | G (6.1k, MIT), E (2023-08-16), A (2026-10-27), R | bestätigt. „Seit über einem Monat ohne Änderung“ stimmt (37 Tage). Nennt Anthropic (s. Vorspann) | – |
| CCGS | rund 42.000 Sterne, MIT, Shell | G (41.9k, MIT), S (42k) | bestätigt (Sterne nicht unabhängig geprüft, wie im Text steht) | – |
| CCGS | 49 Agenten, 75 Skills, /prototype, Browserspiel, Studio-Modus mit Designdokumenten und Sprints | R, G-Beschreibung | bestätigt. Enthält Vorlage (Agenten-Definitionen, Skills); Spiele werden laut README bewusst nicht mitgeliefert | – |
| CCGS | drei Spielideen, ein Spiel über sechs Stories, Engine-Weg „not yet shown“, „Not yet played by a person“ | R wörtlich | bestätigt | – |
| CCGS | seit Februar 2026, letzter Commit 9.11. | E (2026-02-12), A (2026-11-09, Release 1.3.0) | bestätigt | – |
| autopilot | Python, Apache-2.0, 921 Sterne | S, R (Apache 2.0) | bestätigt | – |
| autopilot | Unreal, Unity, Godot, Roblox Studio; quelloffen; Playtesting | R, P | bestätigt | – |
| autopilot | per MCP mit Claude Code und Codex | R | bestätigt | – |
| autopilot | „suboptimal“ am Anfang, „später bessere es sich mit jedem Durchlauf“ | R: „Expect some suboptimal behavior for the first few harness attempts“; spätere Läufe brauchen kürzere Zeit | zu stark formuliert („mit jedem Durchlauf“) | „spätere Läufe brauchten weniger Zeit“ |
| autopilot | Aura kommerziell; Plugin von deren Website (tryaura.dev/autopilot); eigener API-Schlüssel oder Aura-Konto | R | bestätigt | – |
| autopilot | „dreimal schneller“ = ungeprüfte Herstellerangabe | Steht nicht im README, nur in der Ramen-Pressemitteilung (laut Websuche: dreimal schneller als der frühere Verification Agent). Pressemitteilung selbst nicht gelesen | Einordnung als Herstellerangabe richtig, Fundstelle fehlte | Zusatz „nur in der Pressemitteilung“ |
| autopilot | letzter Commit 30.11. | A (2026-11-30 22:44 Z) | bestätigt | – |
| universal-modder | rund 10.000 Sterne, MIT, Python | S („10k“), R | bestätigt (Rundung; Wachstum schnell, am Drucktag neu prüfen) | – |
| universal-modder | „fast jedes PC-Spiel, das man besitzt“ als Ziel laut README | R („mod almost any PC game you own“) | bestätigt | – |
| universal-modder | Installation per Plugin-Befehl in Claude Code; Codex, Gemini CLI, Cursor | R | bestätigt | – |
| universal-modder | Asset-Erzeugung „über den bezahlten Dienst fal“ | R: nur Sprixen und Voidless als „separate paid service“ bezeichnet; fal braucht Schlüssel, „paid“ steht dort nicht | nicht belegt | „bezahlten“ gestrichen |
| universal-modder | „für 3D braucht es Blender“ | R: Blender nur für 3D-zu-Sprite-Renders (`um render3d`) | zu pauschal | „für 3D-Sprite-Renders“ |
| universal-modder | Bilder, 3D, Ton, Test im laufenden Spiel | R | bestätigt | – |
| universal-modder | Nutzungsbedingungen/Anti-Cheat „nicht geprüft“ | R: lehnt Anti-Cheat-Umgehung und Cheats ausdrücklich ab; Nutzungsbedingungen nicht erwähnt | Aussage bleibt wahr | – |
| universal-modder | seit 30.9.2026, letzter Commit 19.11. | E (2026-09-30), A (2026-11-19 02:28 Z) | bestätigt | – |
| sprite-gen | Python, Apache-2.0, rund 4.500 | S, R | bestätigt | – |
| sprite-gen | Skill für Codex und Claude; ein Bild; Atlas Zeile für Zeile mit manifest.json | R | bestätigt | – |
| sprite-gen | Grok Imagine, ffmpeg, Grok-Login oder XAI_API_KEY | R | bestätigt | – |
| sprite-gen | „can be wrong even at high confidence“ (Blickrichtung) | R | bestätigt | – |
| sprite-gen | Autor bewirbt eigenes Steam-Spiel | R (Dungeon Sookuma, Wishlist) | bestätigt | – |
| sprite-gen | seit 12.5.2026, letzter Commit 1.12. | E, A (2026-12-01 04:39 Z) | bestätigt | – |

## Zählung

Geprüft: 44 Einzelbehauptungen (Tabellenzeilen). Bestätigt: 38. Korrigiert: 6 Zeilen mit 6 Eingriffen (Vorspann-Zahl, battledrones-Quellenhinweis, universal-modder zweimal, autopilot-Formulierung, autopilot-Fundstelle). Nicht unabhängig prüfbar: Sterne der schnell wachsenden Repos am Drucktag (nur gerundet), „dreimal schneller“ (Pressemitteilung nicht gelesen), Detailzahlen der Telemetrie bei godot-ai (Eigenangabe).

## Offene Zweifel

- Zählung im Vorspann: Nach README sind es 8. Das vcmi-Repo enthält allerdings einen Ordner `.claude/skills/vcmi-code-review` (laut Repo-Seite), das README selbst nennt Claude nicht. Wer das mitzählt, käme auf 9; wir zählen nach README.
- Commit-Zahl battledrones: Willison nennt 321 (Stand Blog 20.10.), die Seite zeigt 346; „Stand“-Klammer im Text trägt das.
- Gründungsdaten stammen aus ecosyste.ms-Schnappschüssen (Sync-Daten teils Wochen alt), Sterne dort nicht als Quelle verwendet.
- Sterne ab 1.000 liegen nur gerundet vor („rund“ im Text korrekt).
- Der gesamte Text enthält die Sätze „Unsere Lesart“ (Meinung), die nicht prüfbar sind.
