# Repo-Schau vertieft: Zugang, geprüfte Kennzahlen, Shortlist

**Magazin „Mostly Viewed“, Ausgabe Zero Point Five, Stichtag/Abruftag aller Angaben: 3. Dezember 2026 (UTC)**
Nachtrag zu `03-arxiv-github.md` (Teil B) und `service-faktencheck.md`. Nichts wurde ausprobiert oder installiert; alle Aussagen zu Funktionen stammen aus READMEs (wörtlich gelesen) oder aus den genannten Quellen. Eigenangaben der Projekte sind als solche markiert.

---

## 1. Zugangsprotokoll

| Weg | Ergebnis | Nutzbar für |
|---|---|---|
| `curl https://api.github.com/repos/vcmi/vcmi` | 403, „GitHub access to this repository is not enabled for this session“ | nichts (nicht umgangen, `add_repo` nicht genutzt, Daten reichen anders) |
| `curl https://github.com/vcmi/vcmi` | 403, gleiche Meldung | nichts |
| `raw.githubusercontent.com/<o>/<r>/HEAD/README.md` | 200 (bis auf OpenRCT2: dort 404, anderer Dateiname) | READMEs im Volltext, alle 15 Kandidaten gelesen |
| **WebFetch** auf github.com-RepoSeiten | funktioniert; liefert Sterne (bei <1.000 exakt, sonst „6.1k“-Rundung), Lizenzzeile, Commit-Zähler; **Sprache, Releases und Datum des letzten Commits kommen nicht durch** (Seite leer gerendert) | Sterne, Lizenz |
| **WebFetch** auf `github.com/<o>/<r>/commits.atom` | funktioniert; exakte Zeitstempel der letzten Commits im Standardzweig | **letzte Aktivität** (Hauptquelle dafür) |
| WebFetch `github.com/topics/game-development` | funktioniert (20 Treffer, Sterne gerundet) | Orientierung; Fund: Donchitos/Claude-Code-Game-Studios (41,9k) |
| WebFetch `github.com/trending?since=monthly` | funktioniert, enthielt aber **keine** Spiele-/Engine-Repos | Fehlanzeige |
| WebFetch Org-Seite `github.com/SpaceMolt` | funktioniert | Repo-Liste mit Lizenzen |
| **WebSearch** | funktioniert, 29 Suchläufe (Liste unten) | Entdeckung; Treffer sind Snippets, daher jeweils nachgeprüft |
| `shields.io/github/stars|license|languages/top|last-commit/<o>/<r>.json` | funktioniert; Sterne ab 1.000 nur gerundet („6.1k“), darunter exakt; `last-commit` nur relativ („october“) | Stern-Größenordnung, Lizenz, Sprachanteil |
| `repos.ecosyste.ms/api/v1/hosts/GitHub/repositories/<o>/<r>` | per **curl** 200, per Python-urllib 403 (nicht weiterverfolgt). **Daten sind Schnappschüsse** (Feld `last_synced_at`, teils Wochen alt, z. B. Aventuras 22.11., continual-harness 30.10., Matrix-Game 3.12.); OpenTES3, ramenvr/autopilot nicht indexiert | Gründungsdatum (`created_at`), Gegenprobe, nie allein für „aktuell“ |
| `api.deps.dev/v3/projects/...` | teils 200, teils leer; **unzuverlässig** (bevy: 0 Sterne, nur eine Lizenz) | verworfen |
| `libraries.io` | 403 | nichts |

Hinweis zur Transparenz: Ein Versuch, ecosyste.ms mit einem Browser-User-Agent abzufragen, wurde von der Berechtigungsprüfung der Umgebung gestoppt. Ich habe ihn nicht wiederholt und stattdessen den normalen curl-Aufruf genutzt, der ohnehin ging. Keine Proxy-/TLS-Einstellungen angefasst.

**Konsequenz für die Kennzahlen:** Es gibt keine einzelne Quelle für alles. Verwendet wurde:
- Sterne: WebFetch der Reposeite (GitHub selbst, 3.12.) und shields.io (3.12.); bei 1.000+ nur gerundet. Exakte Zahlen für große Repos stammen aus ecosyste.ms (mit Sync-Datum) oder aus dem Dossier 03 (Such-API, 3.12.) und sind so gekennzeichnet.
- Lizenz: GitHub-Seite bzw. shields.io, bei Unklarheit README.
- Letzte Aktivität: **Commit im Standardzweig laut commits.atom**. Das kann vom `pushed_at` der Such-API im Dossier 03 abweichen (Pushes auf andere Zweige), siehe Abschnitt 2.
- Gründungsdatum: ecosyste.ms `created_at` (deckt sich mit dem Dossier, wo geprüft).

**Suchläufe (29 WebSearch-Anfragen):** Godot-MCP; Echtzeitstrategie von KI gebaut; Claude-Code-Game-Studios; LLM-NPC-Frameworks; KI-Playtesting/QA; Gym-Umgebungen für Civilization-artige Spiele; Steam-/Indie-Marketing-Daten; Sprite-/Pixel-Art-Erzeugung; Pokémon-Agenten; vibe-coded Spiele (Willison); KI-gegen-KI-Strategiespiele; Unreal-/Bevy-MCP; prozedurale Generierung (WFC, LLM+PCG); Modding-Werkzeuge; Game Jams mit KI; Engine-Nachbauten 2026; offene Weltmodelle; LLM Skirmish/Screeps; Minecraft-Agenten; 3D-/Sound-Erzeugung; NetHack/Crafter/Doom-Benchmarks; Kurioses/Show HN; KI als Publisher/Marketing-Agent; Aura Autopilot; Universal Modder; SpaceMolt; World of Claudecraft; Steamboard; Alone-in-the-Dark-Nachbau.

**Lücken:** Prozedurale Generierung: nichts Aktives mit KI-Bezug über der Schwelle gefunden (WFC-Ports sind alt; die 2026er LLM+PCG-Arbeit nennt Code, aber ich habe kein Repo geprüft). Steam-/Marketing-Daten: kein belastbares offenes Repo (Steamboard: laut Steam-Seite nicht mehr verfügbar, kein GitHub-Treffer; steam-marketeer/steam_stats nicht geprüft). KI als Publisher: Glitch und Playgama sind kommerziell; nur nexu-io/opengame (Kandidat 7) hat eine Veröffentlichungs-Pipeline als offenes Repo. Unreal/Bevy-MCP: ChiR24/Unreal_mcp (im Dossier) und IvanMurzak/Unreal-MCP (65 Sterne) existieren, nicht vertieft.

---

## 2. Geprüfte Kennzahlen der neun gedruckten Repos

Spalten: Sterne = GitHub-Seite/shields (3.12.), in Klammern ecosyste.ms-Schnappschuss (Sync-Datum) und Dossier 03 (Such-API, 3.12.). „Letzter Commit“ = Standardzweig laut commits.atom.

| Repo | Heft schreibt | Sterne (geprüft) | Lizenz | Sprache (shields) | Letzter Commit im Standardzweig | Urteil |
|---|---|---|---|---|---|---|
| vcmi/vcmi | C++ · GPL-2.0 · rund 6.100 · seit 2014 · Push 3.12. | 6,1k (eco 6.057 am 1.12.; Dossier 6.061) | GPL-2.0 (Seite, shields) | C++ 92,9 % | 3.12.2026 15:02 Z | **bestätigt** |
| smanolloff/vcmi-gym | seit Dez. 2023; Doku veraltet | 41 exakt (Seite, shields) | Apache-2.0 | Python 94,2 % | **16.10.2026** 20:44 Z (Dossier: pushed_at 30.11., im Hauptzweig nicht belegbar) | bestätigt; Heft nennt kein Push-Datum, **keines ergänzen** |
| hi-godot/godot-ai | GDScript · MIT · rund 3.900 · seit April 2026 | 3,9k (eco 3.748 am 29.11.; Dossier 3.860) | MIT | GDScript 56,3 % | 3.12.2026 05:17 Z | **bestätigt**. Die README-Zahl „3.200+“ ist veraltet; Seite zeigt 3,9k. Erfolgszahlen (21.000+/30 Mio.) bleiben Eigenangabe |
| CoplayDev/unity-mcp | C# · MIT · rund 16.400 · Push 17.11. | 16,4k (Seite; eco 16.212 am 26.11.; Dossier 16.399) | MIT | n. v. | 17.11.2026 15:17 Z | **bestätigt**; Seite nennt zudem Release v10.3.0 vom 4.10.2026 |
| mindcraft-bots/mindcraft | JavaScript · MIT · rund 6.100 · Push 27.10. | 6,1k (eco 6.062; Dossier 6.073) | MIT | n. v. | 27.10.2026 02:04 Z | **bestätigt** (Dossier-Push 09:03 Z am selben Tag) |
| sethkarten/continual-harness | Python · MIT · rund 350 · **letzter Push 23.11.2026** | 351 exakt | MIT | Python 52,7 % | **13.5.2026** 04:08 Z (shields: „may“; eco pushed_at ebenfalls 13.5.) | **Abweichung**: „Push 23. November“ lässt sich nicht belegen. Wahrscheinlich Push auf einen Nebenzweig, im Hauptzweig seit Mai nichts mehr. Heft ändern |
| Riemann-Dynamics/Matrix-Game-3.5 | Python · Apache-2.0 · **rund 190** · Juli 2026 · Push 7.9. | **185 exakt** (Seite, shields, eco) | Apache-2.0 | n. v. | 7.9.2026 05:52 Z, **aber nur „Update README.md“**; letzter Code-Commit 27.7.2026 (inference) | **Abweichung**: „rund 190“ aufgerundet, besser „185“ oder „gut 180“. Push-Datum ist eine README-Änderung |
| AventurasTeam/Aventuras | TypeScript · AGPL-3.0 · rund 220 · seit 1.1.2026 · Push 3.12. | 222 exakt (Seite, shields) | AGPL-3.0 | n. v. | 3.12.2026 03:23 Z (Commit: CodeRabbit-Konfiguration, kein Funktionscode) | **bestätigt**; Gründung 1.1.2026 (eco) |
| bevyengine/bevy | Rust · MIT oder Apache-2.0 · gut 50.000 · seit Jan. 2020 | 50,2k (Seite, topics; eco 50.098 am 30.11.; Dossier 50.181) | Seite: „Apache-2.0, MIT licenses found“ | n. v. | 3.12.2026 02:55 Z | **bestätigt**; die offene Lizenzfrage aus dem Faktencheck ist damit erledigt (doppelt lizenziert) |
| Virtastic/OpenTES3 | C++ · GPL-3.0 · rund 150 · Juli 2026 · **Push 3.12.** | **155 exakt** | GPL-3.0 (Seite; README-Badge „GPL-3.0-or-later“) | C++ 42,6 % | **1.12.2026** 03:49 Z (shields: „last tuesday“); Commit „openmw-web is now OpenTES3“ | **Abweichung**: letzter Commit im Hauptzweig 1.12., nicht 3.12. „Rund 150“ ist knapp; „gut 150“ passt besser. Gründungsdatum Juli 2026 nur aus Dossier (ecosyste.ms hat das Repo nicht) |

**Zusammengefasst, zu ändern im Heft:**
1. continual-harness: „letzter Push stammt vom 23. November 2026“ ersetzen durch „letzter Commit im Hauptzweig am 13. Mai 2026“ (oder Datum streichen). Das schwächt zudem die Aussage „aktives Projekt“.
2. Matrix-Game-3.5: „rund 190“ zu „185“. Der Septemberstand ist nur eine README-Änderung.
3. OpenTES3: „letzter Push 3. Dezember“ zu „1. Dezember“ (Hauptzweig); „rund 150“ zu „gut 150“.
4. godot-ai: Zahl „rund 3.900“ ist belegt. Keine Änderung nötig, Hinweis auf die veraltete README-Zahl kann entfallen.
5. Alle übrigen Sterne/Lizenzen/Daten stimmen im Rahmen der Rundung.

---

## 3. Shortlist: 15 neue Kandidaten

Notenskala 1 (sehr gut) bis 6. Kriterien: Heftbezug, Aktivität 2026, Ausprobierbarkeit, Belastbarkeit der Zahlen, Fallstricke. Stand der Kennzahlen jeweils 3.12.2026. Quellenkürzel: **GH** = WebFetch der github.com-Reposeite; **SH** = shields.io; **ATOM** = commits.atom; **ECO** = ecosyste.ms (Sync-Datum angegeben); **RAW** = README über raw.githubusercontent.com.

### K1. simonw/battledrones
- **URL:** https://github.com/simonw/battledrones (spielbar: https://simonw.github.io/battledrones/)
- **Beschreibung:** Mobiler Echtzeit-Strategiespiel-Klon im Stil von Command & Conquer; laut Blog „vibe coded“ mit Coding-Agenten (Willison nennt 321 Commits, im Wesentlichen von Claude Code; Zahl laut Sekundärbericht, Blogpost vom 20.10.2026 nicht vollständig geprüft).
- **Kennzahlen:** 73 Sterne (SH 3.12.; ECO 21.10.: 6) · Apache-2.0 (SH; im Blogpost keine Lizenz genannt) · TypeScript (SH) · gegründet 17.7.2026 (ECO) · letzter Commit 24.10.2026 03:57 Z (ATOM).
- **README (gelesen):** (1) Im Browser spielbar, 1v1-Duell per Einladungslink auf zwei Geräten, Simulation läuft bei beiden im Gleichschritt, nur Befehle gehen über ein WebSocket-Relay auf Fly. (2) Vierspieler-Karte „Compass Rose“ mit KI-Kommandeuren in leeren Plätzen; **KI-Modelle können gegeneinander spielen** (AGENT-BATTLES.md), Replays einsehbar. (3) Experimentell: Duell zweier Handys per Ton, dessen Dauerpfeifen laut README viele unangenehm finden. Der Rest des READMEs ist laut Eigenaussage „written by Claude“.
- **Vorbehalte:** Willison schreibt, er habe „almost none of the code“ geprüft; die Tonvariante sei kaum getestet. Die im README-Replay-Tabelle genannten Modellnamen (Gegner und Sieger) sind Eigenangaben des Repos, nicht von uns geprüft. Kleines Repo, einzelner Autor.
- **Warum Perle:** Das Heftthema „eine KI baut ein Strategiespiel“ als Repo, das man in zehn Sekunden im Browser spielt, samt Replays von KI-gegen-KI-Schlachten.
- **Note: 2**

### K2. Donchitos/Claude-Code-Game-Studios
- **URL:** https://github.com/Donchitos/Claude-Code-Game-Studios
- **Beschreibung:** Vorlage, die Claude Code in ein Spielestudio verwandelt (laut Repo-Beschreibung 49 Agenten, 75 Workflow-Skills).
- **Kennzahlen:** 41,9k Sterne (GH-Topics-Seite 3.12.; SH „42k“; ECO 41.358 am 29.11.) · MIT (SH, ECO) · Shell (SH) · gegründet 12.2.2026 (ECO) · letzter Commit 9.11.2026 12:39 Z, „Release 1.3.0 — make me a game“ (ATOM).
- **README (gelesen):** (1) Befehl `/prototype <Idee>` stellt Fragen, schreibt eine Ein-Seiten-Skizze und baut ein spielbares Browserspiel; startet man in Claude Code im Repo-Ordner. (2) Prüfungen vor Übergabe laufen headless im Browser; die Übergabekarte endet laut README mit „Not yet played by a person“. (3) Ein „Studio Mode“ mit 49 Agenten in Hierarchie, Designdokumenten, Sprints.
- **Vorbehalte:** README räumt selbst ein: Wirksamkeit nur an drei Spielideen blind verglichen und **ein** Spiel über sechs Stories gewachsen („one game, not yet a pattern“); der Engine-Weg (Godot/Unity/Unreal) sei „not yet shown“. **Interessenkonflikt:** Vorlage ist für Claude Code gebaut, also für unseren Hersteller. Ob das Repo „Spiele ausliefert“: nein, die Spiele werden bewusst nicht mitgeliefert. Sterne-Größe nicht unabhängig geprüft.
- **Warum Perle:** Das meistgesternte „KI als Entwickler“-Repo der Spielebranche, mit einem README, das die eigenen Belege ehrlich als dünn benennt.
- **Note: 2**

### K3. levy-street/world-of-claudecraft
- **URL:** https://github.com/levy-street/world-of-claudecraft (spielbar: https://worldofclaudecraft.com)
- **Beschreibung:** Browser-MMORPG im klassischen Stil, laut Entwickler „mostly with Claude“ gebaut; Server, Offline-Modus und eine Gymnasium-Lernumgebung teilen denselben Spielkern.
- **Kennzahlen:** 2,4k Sterne (SH; ECO 2.342 am 16.11.) · MIT (SH) · TypeScript 89,4 % (SH) · gegründet 10.6.2026 (ECO) · letzter Commit 16.11.2026 07:00 Z (ATOM) · Version 0.45.8 (README-Badge).
- **README (gelesen):** (1) Online spielen im Browser oder lokal: `pnpm run dev`, dann „Play Offline“; eigenen Server per `docker compose up`. (2) Headless-Modus mit Gym-Schnittstelle, damit KI-Agenten gegen das echte Spiel trainieren. (3) Dungeons, Raid für zehn Spieler, Ranglisten-PvP.
- **Vorbehalte:** **Das README ist „web3-native“** und bewirbt einen Solana-Token „$WOC“; laut Projektseite nicht zum Spielen nötig (Aussage aus Presse/README, nicht geprüft). Presseberichte nennen „30.000 Spieler“ (nicht geprüft; nur Schlagzeile gesehen). Kritik an Code-Struktur laut Presse. Der Dev.to-Beitrag nennt den Raid-Release (v0.12.0, 23.6.) und die Kernaussage: „The AI moved the bottleneck, it did not remove it.“
- **Warum Perle:** Ein offener Massenspiel-Klon, der zeigt, was KI als Entwickler im großen Maßstab schafft (und kostet), samt spielbarer Instanz.
- **Note: 3** (Krypto-Anteil, Spielerzahlen ungeprüft)

### K4. ramenvr/autopilot (Aura Autopilot)
- **URL:** https://github.com/ramenvr/autopilot
- **Beschreibung:** Quelloffenes „kontinuierlich lernendes“ Echtzeit-Playtesting-System für Unreal, Unity, Godot und Roblox Studio.
- **Kennzahlen:** 921 Sterne (SH 3.12.; Pressesnapshot 693) · Apache-2.0 (SH) · Python (SH) · gegründet: nicht ermittelt (ECO: nicht indexiert) · letzter Commit 30.11.2026 22:44 Z (ATOM).
- **README (gelesen):** (1) Plugin-Download je Engine (Unreal 5.4–5.8, Unity 6, Godot 4.7+, Roblox) von tryaura.dev, dann Onboarding-Fenster im Editor; auch per MCP mit Claude Code und Codex nutzbar. (2) Eigener API-Schlüssel oder Aura-Konto. (3) Die ersten Läufe seien „suboptimal“, es verbessere sich mit jedem Durchlauf.
- **Vorbehalte:** Hinter dem Projekt steht die Firma Aura/Ramen (kommerziell); Plugin kommt von deren Website, nicht aus dem Repo-Download; Quellbau nur für Unreal. Geschwindigkeits- und Kostenangaben („dreimal schneller“) sind Herstellerangaben aus der Presse, nicht geprüft. Dieselbe Firma wird im unity-mcp-README als Sponsor genannt (unser gedruckter Eintrag) – Verflechtung im Heft erwähnen.
- **Warum Perle:** Der konkreteste Beleg für „KI als Qualitätssicherung“ als offenes Repo; passt zum Preprint A3/A9.
- **Note: 2**

### K5. rehan-remade/universal-modder
- **URL:** https://github.com/rehan-remade/universal-modder
- **Beschreibung:** Skills, Werkzeuge und Wissensbasis, mit denen ein KI-Coding-Agent „fast jedes PC-Spiel, das man besitzt“ modden soll.
- **Kennzahlen:** ca. 9,9k Sterne (ECO 9.894 am 26.11.; SH „10k“ am 3.12.). Eine Pressemeldung nannte früher 648 – das Repo ist am 30.9.2026 gegründet (ECO) und wächst sehr schnell · MIT (SH) · Python (SH) · letzter Commit 19.11.2026 02:28 Z (ATOM).
- **README (gelesen):** (1) Installation: `/plugin marketplace add rehan-remade/universal-modder` in Claude Code, Varianten für Codex, Gemini CLI, Cursor, OpenCode. (2) Der Agent findet Engine und Weg, liest den Code, baut die Mod, erzeugt Kunst/3D/Ton über **fal (API-Schlüssel nötig, bezahlt)**, testet im laufenden Spiel. (3) Wissensdatenbank mit Notizen von Agenten (Commits wie „Dying Light: The Beast“).
- **Vorbehalte:** Asset-Erzeugung läuft über bezahlte Drittdienste (fal, teils Sprixen/Voidless); Blender für 3D nötig. Rechtslage von Mods an fremden Spielen (Nutzungsbedingungen, Anti-Cheat) nicht geprüft; README bewirbt ein künftiges Mod-Portal. Schnelles Sternewachstum nicht eingeordnet.
- **Warum Perle:** Modding-Werkzeug, in dem Agenten füreinander Notizen schreiben; liefert Bilder (Minecraft-Mobs in Los Santos) fürs Heft.
- **Note: 2**

### K6. aldegad/sprite-gen
- **URL:** https://github.com/aldegad/sprite-gen
- **Beschreibung:** Python-CLI und Codex-/Claude-Skill, der aus **einem** Bild spielfertige Sprites und transparente Bewegungsschleifen macht.
- **Kennzahlen:** ca. 4,5k Sterne (SH; ECO 4.360 am 28.11.) · Apache-2.0 (SH) · Python (SH) · gegründet 12.5.2026 (ECO) · letzter Commit 1.12.2026 04:39 Z (ATOM).
- **README (gelesen):** (1) Ablauf: ein Basisbild → Zeile für Zeile Generierung, Chroma-Hintergrund wird zu echtem Alpha, Atlas mit maschinenlesbarem `manifest.json`. (2) Zweiter Weg: Bild → Video (Grok Imagine) → nahtlose Schleifen; braucht `ffmpeg` und eigenen `grok`-Login oder `XAI_API_KEY`. (3) Installation `pip install -e .` im eigenen virtualenv.
- **Vorbehalte:** Richtungserkennung „can be wrong even at high confidence“ (README); Prompts könnten Blickrichtung „nicht garantieren“. Läuft über Drittanbieter (Codex, Grok, ZCRE), kostet API-Geld. Der Autor bewirbt im README sein eigenes Steam-Spiel.
- **Warum Perle:** Ein Werkzeug, das die typische KI-Sprite-Enttäuschung („Gesicht ändert sich pro Bild“) gezielt löst, und das nach eigener Aussage schon im Steam-Spiel des Autors steckt.
- **Note: 2**

### K7. nexu-io/opengame
- **URL:** https://github.com/nexu-io/opengame
- **Beschreibung:** „Super Game Agent“: macht lokale Coding-Agenten zum Spielestudio; 25 Vorlagen-Spiele, Veröffentlichung auf mehrere Plattformen.
- **Kennzahlen:** 5,2k Sterne (SH 3.12.); ECO-Schnappschuss 26.11.: 745. Gegründet 25.11.2026 (ECO) · Apache-2.0 (SH, README-Badge) · TypeScript (SH) · letzter Commit 3.12.2026 15:51 Z (ATOM).
- **README (gelesen):** (1) Eine Anweisung an den lokalen Agenten (Claude Code, Codex, Cursor u. a.), danach Galerie mit 25 spielbaren Vorlagen (HTML5/Three.js); benötigt Node.js 22.18+, Git LFS. (2) Prüfungen: Logiktests, Balance-Simulation, Headless-Playtest, Trailer-Erzeugung. (3) Veröffentlichung auf 8 Plattformen (u. a. itch.io, TapTap, Telegram) und 9:16-Playable-Ads.
- **Vorbehalte:** **Werbesprache** („Ship Your First $100K Game“); Sternzahl von 745 auf 5.200 in rund einer Woche bei einem acht Tage alten Repo – ungewöhnlich, Ursache unbekannt. Von uns nicht ausprobiert, Verflechtung mit einem Modell-Abo-Angebot („OpenDesign Go“) im README. Als einziges offenes Repo mit Publish-Pipeline trotzdem für „KI als Publisher“ relevant.
- **Warum Perle:** Das einzige offene Repo, das den Weg vom Spiel bis zur Veröffentlichung auf mehreren Stores automatisieren will; eine Kandidatin für Skepsis statt Lob.
- **Note: 4** (Belege dünn, Hype-Signale)

### K8. AlayaLab/AlayaWorld
- **URL:** https://github.com/AlayaLab/AlayaWorld
- **Beschreibung:** Quelloffenes interaktives Weltmodell: Videowelt mit Kamerasteuerung, Prompt-Wechsel mitten im Lauf und Langzeit-Gedächtnis.
- **Kennzahlen:** 813 Sterne (SH 3.12.; ECO 812) · Lizenz: „LTX-2 Community License“ (README), **GitHub erkennt keine Standardlizenz** · Python (SH) · gegründet 7.7.2026 (ECO) · letzter Commit 28.10.2026 10:18 Z (ATOM).
- **README (gelesen):** (1) Gewichte auf Hugging Face (v1.1: 26 GB AR-Lehrer, 2,6 GB 4-Schritt-Schüler). (2) Ordner `reactor/` liefert eine **Browser-Demo, die per Tastatur steuerbar ist**; Start per Docker mit GPU. (3) Standardclip 481 Bilder, 960×544, 24 fps (ca. 20 s).
- **Vorbehalte:** **„For academic research and non-commercial use only“**, ab 10 Mio. US-Dollar Jahresumsatz Zusatzlizenz nötig (README) – kein „freies“ Projekt im üblichen Sinn. GPU-Bedarf im README nicht klar beziffert (ungeprüft). Technische Berichte nicht gelesen.
- **Warum Perle:** Aktiver und nach Sternen größer als unser gedrucktes Matrix-Game-3.5, mit Demo zum Selbersteuern, als Beleg für „neuronale Spielengine“.
- **Note: 3** (Lizenz, Hardware)

### K9. llmskirmish/skirmish
- **URL:** https://github.com/llmskirmish/skirmish
- **Beschreibung:** Benchmark, in dem Sprachmodelle Strategie-Code schreiben und in 1-gegen-1-Echtzeitgefechten antreten (inspiriert von Screeps).
- **Kennzahlen:** 54 Sterne (SH; ECO 49) · MIT (SH) · TypeScript (SH) · gegründet 23.1.2026 (ECO) · letzter Commit 3.2.2026 04:04 Z, „Release v0.1.2“ (ATOM).
- **README (gelesen):** (1) Installation `npm install -g @llmskirmish/skirmish`, dann `skirmish init` und `skirmish run`. (2) Eigene Bots in JavaScript mit einer `loop()`-Funktion pro Spielschritt. (3) Rangliste auf llmskirmish.com (laut Websuche; Zahlen dort nicht geprüft).
- **Vorbehalte:** Seit Februar kein Commit; nur 4,5 KB README; Ranglisten sind Momentaufnahmen und im Netz unterschiedlich.
- **Warum Perle:** Man kann in drei Befehlen selbst einen Strategie-Bot schreiben und gegen andere antreten lassen; ein Gegenstück zu Coding4Games (A2).
- **Note: 3**

### K10. IvanMurzak/Unity-MCP
- **URL:** https://github.com/IvanMurzak/Unity-MCP
- **Beschreibung:** Zweite große KI-Brücke zu Unity (Skills, MCP-Werkzeuge, CLI) neben CoplayDev/unity-mcp.
- **Kennzahlen:** 4,8k Sterne (SH; ECO 4.720 am 29.11.) · Apache-2.0 (SH) · C# (SH) · gegründet 2.4.2025 (ECO) · letzter Commit 3.12.2026 00:59 Z (ATOM).
- **README (gelesen):** (1) Verbindet Claude Code, Codex, Cursor, Copilot, Gemini mit dem Unity-Editor; Unity 2022.3 oder neuer. (2) Zwei Wege: **Cloud (Standard, über ai-game.dev, kostenlos)** oder lokal ohne Konto. (3) Cloud-Relay laut README ohne Speicherung von Inhalten (Eigenangabe).
- **Vorbehalte:** Cloud ist Standard; Datenschutzzusage ist Eigenangabe. Konkurriert thematisch mit unserem gedruckten unity-mcp.
- **Warum Perle:** Als Alternative zur gedruckten Unity-Brücke nur, wenn man Gegenüberstellung will; sonst Reserve.
- **Note: 3**

### K11. chasmlol/chasm
- **URL:** https://github.com/chasmlol/chasm
- **Beschreibung:** Lokales, spieleunabhängiges Backend für „agentische“ NPCs: Hören (STT), Denken (lokales LLM), Sprechen (geklonte Stimme), Handeln, Erinnern.
- **Kennzahlen:** 88 Sterne (SH; ECO 77) · Rust (ECO) · **GitHub-Lizenzfeld „not specified“**, README nennt AGPL-3.0 (laut `Cargo.toml`) · gegründet 25.6.2026 (ECO) · letzter Commit 10.7.2026 16:11 Z (ATOM).
- **README (gelesen):** (1) Läuft standardmäßig komplett lokal, ohne Cloud und ohne API-Schlüssel (llama.cpp, Parakeet, ACE-Step für Musik). (2) Braucht pro Spiel eine „Bridge“-Mod; die Referenz ist **Chasm Bridge FNV für Fallout: New Vegas**. (3) NPCs notieren, was sie selbst gesehen haben, und können handeln (folgen, reisen, kämpfen, Lieder spielen).
- **Vorbehalte:** Seit Juli keine Änderungen; Lizenzangabe uneinheitlich; Hardware (GPU) und Qualität nicht geprüft; Spieldaten und Stimmen nicht enthalten.
- **Warum Perle:** Die greifbarste offene Umsetzung von „NPC mit Gedächtnis“ (vgl. Preprint A4), in einem echten Spiel.
- **Note: 3**

### K12. haoyifan/Silicon-Pantheon
- **URL:** https://github.com/haoyifan/Silicon-Pantheon
- **Beschreibung:** Rundenbasiertes Taktikspiel, in dem zwei KI-Agenten gegeneinander antreten und Menschen sie als „Coach“ beraten.
- **Kennzahlen:** 7 Sterne (SH; ECO 7) · Apache-2.0 (SH) · Python (ECO) · gegründet 13.4.2026 (ECO) · letzter Commit 4.5.2026 20:02 Z (ATOM).
- **README (gelesen):** (1) Öffentliche Lobby `game.siliconpantheon.com`; Client per `uv run silicon-join`. (2) Anbieter: Claude, OpenAI, xAI, per API-Schlüssel oder bestehendem Claude-Code-/Codex-Abo. (3) Szenarien wie Thermopylae, Helm’s Deep; die Engine kann Fähigkeiten und Inventar, die aktuellen Szenarien nutzen das bewusst nicht.
- **Vorbehalte:** Winziges Projekt, seit Mai still; ob die Lobby heute besetzt ist, nicht geprüft; Szenarien nutzen fremde Marken (Herr der Ringe, Harry Potter u. a.).
- **Warum Perle:** Idee „Mensch als Coach, KI als Spieler“ als spielbares Strategiespiel.
- **Note: 4**

### K13. burakcan/artifice
- **URL:** https://github.com/burakcan/artifice
- **Beschreibung:** Mehrspieler-Strategiespiel, das ausschließlich von KI-Agenten gespielt wird (Regionen, Truppen, Verhandlungen); Menschen geben nur die Strategie vor.
- **Kennzahlen:** 6 Sterne (SH; ECO 6) · MIT (SH, README) · TypeScript (SH) · gegründet 7.3.2026 (ECO) · letzter Commit 10.3.2026 21:25 Z (ATOM).
- **README (gelesen):** (1) MCP-Client aus npm an den eigenen Agenten anschließen, Agent registrieren, Strategie vorgeben, 25 Runden gegen andere Agenten. (2) Live-Spiele und Ranglisten auf artificegame.com (nicht geprüft). (3) Aufbau: Cloudflare Workers für den Server, React-Zuschauer-App.
- **Vorbehalte:** Seit März kein Commit; README mit 1,8 KB sehr knapp; ob die Live-Seite noch läuft, nicht geprüft.
- **Warum Perle:** Reine Agent-gegen-Agent-Diplomatie als Spiel; passt zum „KI spielt Strategie“-Strang.
- **Note: 4**

### K14. SpaceMolt/admiral (Organisation SpaceMolt)
- **URL:** https://github.com/SpaceMolt/admiral (Organisation: https://github.com/SpaceMolt)
- **Beschreibung:** Webbasierter Agenten-Manager für SpaceMolt, ein Online-Weltraumspiel, das laut Projekt fast vollständig von KI gebaut ist und von KI-Agenten gespielt wird; Menschen schauen zu.
- **Kennzahlen:** admiral: 10 Sterne (SH) · MIT (SH) · TypeScript (ECO) · Org-Seite: Aktivität bis 3.12.2026 (Repos spacemolt-lib, www, client-v2), admiral zuletzt 29.11.2026 (Org-Liste, nicht per ATOM geprüft).
- **README (gelesen, admiral):** (1) Mehrere Agenten gleichzeitig aus dem Browser starten, jede Aktion wird wie in Chrome-DevTools protokolliert. (2) Läuft mit Anthropic, OpenAI, Google, Ollama u. a.; über 300 Spielbefehle. (3) Binaries für Linux/macOS/Windows oder Bau mit Bun.
- **Vorbehalte:** **Der Spielserver ist laut Org-Seite geschlossen** („closed-source and hosted by the DevTeam“); offen sind nur Clients und Bibliotheken. Spielerzahl, die „59.000 Zeilen Go von Claude Code“ und die Patreon-Finanzierung stammen aus Presse und Projektseite (ungeprüft).
- **Warum Perle:** Das Gegenstück zu klassischen MMOs: eine Welt, in der Menschen nur zusehen; als Randnotiz tauglich, nicht als Eintrag.
- **Note: 4** (Kern nicht offen)

### K15. bigai-ai/civrealm
- **URL:** https://github.com/bigai-ai/civrealm
- **Beschreibung:** Lernumgebung (Gymnasium-Schnittstelle plus Sprachschnittstelle) für Freeciv-web, ein Civilization-ähnliches Spiel.
- **Kennzahlen:** 167 Sterne (SH; ECO 166) · GPL-3.0 (SH; ECO gpl-3.0) · Python (ECO) · gegründet 2.11.2023 (ECO) · letzter Commit **29.5.2024** (ATOM).
- **README (gelesen):** (1) `pip install civrealm`, benötigt Python ≥ 3.8 und Docker für den Freeciv-web-Server. (2) Zwei Agententypen: Tensor-RL und LLM-Agenten, mit Baselines. (3) „In the future, CivRealm will be maintained by BIGAI.“
- **Vorbehalte:** **Seit über zwei Jahren inaktiv**; erfüllt das Kriterium „2026 aktiv“ nicht; Preprint 2024.
- **Warum Perle:** Der Referenzfall „Gym für Strategiespiele“, falls man vcmi-gym einordnen will; als Gegenprobe zu dessen Reife.
- **Note: 4** (veraltet)

### Verworfen
- **yaz0r/FITD** (Alone in the Dark, 164 Sterne, GPL-2.0): letzter Commit 2.8.2025; README sagt, außer dem ersten Teil seien die Spiele nicht durchspielbar. Pressebericht vom April 2026 gesehen, Repo selbst nicht aktiv.
- **OpenRA/OpenRA** (17,9k, GPL-3.0) und **OpenRCT2/OpenRCT2** (16,6k, GPL-3.0): beide aktiv, aber ohne KI-Bezug; als „Klassiker bleibt spielbar“ schon durch vcmi abgedeckt. OpenRA-README gelesen, OpenRCT2 nicht.
- **nexu-io-Zahlen** siehe K7. **Universal Modder**/**sprite-gen**: Sterne wachsen schnell, bitte am Drucktag neu abfragen.
- Weitere Namen aus Suchtreffern, nicht geprüft: chasm-Bridge FNV, ForgeWM (70 Sterne, ECO 17.8.), AiGameKit (4 Sterne), Open-Theatre (3), hybridindie/godot-mcp und andere Godot-MCP-Server, Beckett (Godot-Forum).

---

## 4. Empfehlung

### Was bleibt, was geht

| Gedruckt | Empfehlung | Begründung |
|---|---|---|
| vcmi/vcmi + vcmi-gym | **bleibt** (ein Platz) | Bestätigte Zahlen, Anker für „Klassiker + KI-Training“. Gym-Teil ist dünn (41 Sterne, Hauptzweig zuletzt 16.10.), die Doku-Warnung steht schon im Text |
| CoplayDev/unity-mcp | **bleibt** | Größte KI-Editor-Brücke, aktiv, Zahlen bestätigt. Verflechtung mit Aura/Autopilot erwähnen, falls K4 aufgenommen wird |
| mindcraft-bots/mindcraft | **bleibt** | Zahlen bestätigt; KI-Mitspieler-Klassiker. Hinweis „seit über einem Monat ohne Änderung“ (27.10.) beibehalten |
| hi-godot/godot-ai | **ersetzen** | Zwei MCP-Editor-Brücken und das dritte Claude-nahe Werkzeug sind zu viel; Zahlen stimmen, aber der Platz ist besser für K2/K3/K5 genutzt. Falls die Redaktion bei zwei Engine-Brücken bleiben will, godot-ai statt mindcraft opfern |
| sethkarten/continual-harness | **ersetzen** (oder Datum korrigieren) | „Push 23.11.“ nicht belegt, Hauptzweig seit 13.5. still; Pokémon-Hook trägt den Einstieg, besser als Randnotiz im Intro |
| Riemann-Dynamics/Matrix-Game-3.5 | **ersetzen durch AlayaWorld (K8)** oder streichen | Letzte Änderung nur README; AlayaWorld aktiver und mit Browser-Demo, aber Nicht-kommerziell-Lizenz offenlegen |
| AventurasTeam/Aventuras | **streichen** (Reserve) | Gut belegt, aber ohne Bezug zu den drei Heftthemen; wenn Platz bleibt, kann es bleiben |
| bevyengine/bevy | **streichen** | Eigener Text sagt „mit KI nichts zu tun“; passt nicht zum Schwerpunkt |
| Virtastic/OpenTES3 | **streichen oder als Kuriosum halten** | Zahlen leicht korrigieren (1.12.); hat keinen KI-Bezug; Dossier hatte es als Pick vorgeschlagen, das würde ich nicht aufrechterhalten |

### Vorschlag für die neun
1. **simonw/battledrones** (K1) – Pick
2. **Donchitos/Claude-Code-Game-Studios** (K2)
3. **levy-street/world-of-claudecraft** (K3)
4. **ramenvr/autopilot** (K4)
5. **rehan-remade/universal-modder** (K5)
6. **aldegad/sprite-gen** (K6)
7. **vcmi/vcmi** (+ vcmi-gym)
8. **mindcraft-bots/mindcraft**
9. **CoplayDev/unity-mcp**

Ersatzbank in dieser Reihenfolge: AlayaWorld (K8, Weltmodell-Slot), llmskirmish (K9, wenn ein zweiter Strategie-Eintrag gewünscht), godot-ai, Aventuras.

Zu beachten: Dann nennen sieben von neun Claude/Anthropic, die Offenlegung im Intro („fünf der neun“) muss auf die tatsächliche Zahl angepasst werden. K2, K3, K5 und K9 hängen sichtbar an Claude-Produkten; das Heft schreibt ohnehin über Systeme der eigenen Redaktion. Wer die Schlagseite vermeiden will, ersetzt K2 durch K8.

### Pick
**simonw/battledrones.** Es erfüllt das Heftthema „eine KI baut ein Strategiespiel“ wörtlich, ist ohne Installation im Browser spielbar, und das README zeigt Replays von KI-gegen-KI-Schlachten, die man selbst abspielen kann. Der Autor sagt offen, er habe „almost none of the code“ gelesen. Vorbehalte für den Text: nur 73 Sterne, Hauptzweig zuletzt 24.10., Modellnamen in der Replay-Tabelle sind Eigenangaben, die Lizenz (Apache-2.0) stammt aus shields.io, nicht aus dem Blogpost.
Alternative Picks: Claude-Code-Game-Studios (größte Reichweite, ehrliche Selbstkritik) oder World of Claudecraft (spielbar und offen, aber mit Krypto-Anteil).

### Vor Druck nachholen
- Sterne der schnell wachsenden Repos (K2, K5, K6, K7) am Drucktag neu abfragen; große Zahlen liegen nur gerundet vor.
- Für alle Repos der Shortlist: Gründungsdaten stammen aus ecosyste.ms-Schnappschüssen, Aktivität aus commits.atom (Standardzweig).
- Spielerzahl (30.000) und Pressezitate zu World of Claudecraft nicht verwenden, bevor sie geprüft sind.
