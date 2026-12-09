# Dossier 01: Kreativprogramme aus der Ferne steuern (Stand 9. Dezember 2026)

Rechercheur:in für „Mostly Viewed“, Ausgabe Zero Point Nine. Abrufdatum aller Quellen: 9.12.2026. Es wurde nichts installiert und nichts ausprobiert; alle Angaben stammen aus Seiten, READMEs und Berichten.

**Interessenkonflikt:** Die Redaktion arbeitet mit Claude (Anthropic). Anthropic ist hier selbst Akteur (Blender-Spende, Creative-Connectors). Erfolgsangaben von Anthropic sind deshalb als Eigenangabe markiert; Alternativen anderer Hersteller stehen gleichberechtigt im Text.

**Statuslegende:** belegt = Originalquelle selbst gelesen; sekundär = Bericht Dritter bzw. nur Suchsnippet; Eigenangabe = Hersteller/Projekt über sich; unbelegt = nicht gefunden. Wo der Fetch-Dienst eine Seite nur zusammengefasst hat, ist das nicht „wörtlich gelesen“; die Zitate unten stammen aus dieser Wiedergabe der Originalseiten und sind als belegt (über Seitenabruf) geführt.

## 1. Kurzfassung

1. Der Weg „Agent steuert Programm“ läuft fast immer über MCP oder über die Skriptsprache des Programms (Blender: Python, Resolve: Python/Lua, Reaper: Lua). Der Stand ist sehr ungleich: Blender, Cinema 4D, Unreal, Unity, Figma und ComfyUI haben jetzt Angebote der Hersteller selbst, Adobe lokal erst als Vorschau für 2027.
2. Am weitesten für Laien trägt der offizielle Blender-Connector in Claude Desktop (laut Anthropic auch im Gratis-Plan). Alles Community-Zeug (Ableton, Reaper, Max, Houdini, Resolve) setzt Terminal, Python/uv oder Node voraus.
3. Fast jeder Server kann beliebigen Code im Zielprogramm ausführen; die Projekte warnen selbst deutlich („wie eine Shell auf deinem Rechner“). Speichern vor dem Start ist überall der Rat.
4. MCP gehört seit 9.12.2025 der Agentic AI Foundation unter der Linux Foundation; Anthropic hat es abgegeben.
5. Ungeklärt bleiben Wartung (viele Projekte sind Wochen alt oder Ein-Personen-Projekte), Versionsangaben (mehrere Widersprüche, s. Abschnitt 5) und der Nutzen für Anfänger ohne Zeitmessung: Belastbare Studien dazu wurden nicht gefunden.

## 2. Befunde

### 2.1 MCP in drei Sätzen für Laien (Redaktionsvorschlag, Fakten belegt)

MCP (Model Context Protocol) ist ein offener Standard, der festlegt, wie ein KI-Assistent mit anderen Programmen „spricht“, ähnlich wie USB-C ein Steckerstandard ist: Das Programm bietet eine Liste von Befehlen an (etwa „Würfel anlegen“, „Spur erzeugen“), die KI darf sie aufrufen. Dadurch kann derselbe Blender-Zugang mit Claude, ChatGPT oder anderen Assistenten funktionieren, sofern diese MCP können. Der Standard wurde von Anthropic entwickelt und am 9. Dezember 2025 an die Agentic AI Foundation (AAIF), einen Fonds unter dem Dach der Linux Foundation, abgegeben.

- Trägerschaft: MCP-Projektblog, 9.12.2025, https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/ — belegt (gelesen am 9.12.2026). AAIF mitgegründet von Anthropic, Block und OpenAI; unterstützt von Google, Microsoft, AWS, Cloudflare, Bloomberg. Weitere Gründungsprojekte: goose (Block), AGENTS.md (OpenAI). Zitat: „Anthropic is donating MCP to the newly formed Agentic AI Foundation under the Linux Foundation“ (Anthropic gibt MCP an die neu gegründete AAIF unter der Linux Foundation). Governance: Die Maintainer entscheiden weiter über die technische Richtung; die Linux Foundation „will not dictate the technical direction of MCP“ (wird die technische Richtung nicht vorgeben). Kennzahlen im Beitrag: über 97 Mio. monatliche SDK-Downloads, 10.000 aktive Server (Eigenangabe des Projekts).
- Bestätigung durch Suche: Linux-Foundation-Pressemitteilung und Anthropic-Seite erschienen in den Treffern, aber nur als Snippet gesehen — sekundär. Eine Meldung nennt „Skepsis“ (Protokoll erst ein Jahr alt, Google gab A2A ebenfalls an die Linux Foundation) — sekundär.
- Ob sich die Trägerschaft seit Dezember 2025 geändert hat, habe ich nicht gefunden; die Suchergebnisse vom Dezember 2026 nennen weiter die AAIF — sekundär.

### 2.2 Blender

**Offizieller Connector (Blender Lab) — „MCP Server“-Add-on.**
- Was: Natürlichsprachige Schnittstelle zu Blenders Python-API. Quelle: Blender-Lab-Aktivitätsbericht Q1 2026 (Dalai Felinto, 24.4.2026), über gamedev.net-Spiegel gelesen (Original blender.org: 403, nicht umgangen): „The MCP Server offers a natural language interface with Blender's Python API.“ (Der MCP-Server bietet eine Schnittstelle in natürlicher Sprache zu Blenders Python-API.) — belegt (Spiegel), URL https://gamedev.net/news/2955-blender-lab-activity-report-q1-2026/
- Anthropic, 28.4.2026 (aktualisiert 1.5.2026), https://www.anthropic.com/news/claude-for-creative-work — belegt, aber Eigenangabe: „The Blender developers have created an MCP connector, which is now officially available for Claude.“ (Die Blender-Entwickler haben einen MCP-Connector gebaut, der jetzt offiziell für Claude verfügbar ist.) Und: „because the connector is built on MCP, it is accessible to other LLMs in addition to Claude“ (da auf MCP aufgebaut, auch für andere Sprachmodelle nutzbar). Anthropic unterstützt Blender laut Seite mit einer „one-time donation“ (einmalige Spende).
- Voraussetzungen laut Claude-Tutorial (academy.claude.com/tutorials/using-the-blender-connector-in-claude, ohne Datum, © 2026) — belegt, Eigenangabe: jeder Claude-Plan „including Free“; Claude Desktop nötig (nicht im Browser, weil Blender auf demselben Rechner laufen muss); Blender 4.2 oder neuer; Add-on per Drag-and-drop installieren (Lab-Repository erlauben, Link zweimal ziehen); MCP-Server in Blender-Einstellungen bei jeder Sitzung starten. Man müsse kein Python können, könne sich den Code aber vorher zeigen lassen. Änderungen gelten in der Sitzung, auf die Platte erst beim Speichern.
- Widerspruch: Eine Suchzusammenfassung nennt als Blender-Anforderung 5.1 oder neuer (Blender-Seite lab.blender.org/mcp-server, dort 403 beim Abruf; nur sekundär). Das Tutorial sagt 4.2. Ungeklärt, siehe Abschnitt 5.
- Kosten: Blender kostenlos; Claude-Konto nötig. Betriebssystem: Das Tutorial nennt Desktop-App; weitere Angaben unbelegt.
- Risiko: Läuft über die Python-API, also im Prinzip beliebiger Python-Code in der Szene. Ein eigener Sicherheitsabschnitt im Tutorial fehlt — belegt.

**Haltung der Blender Foundation.** Blender-Mitteilung „Upcoming Blender Development Fund and AI Policies“ (1.5.2026), https://www.blender.org/news/upcoming-blender-development-fund-and-ai-policies/ (403, nicht umgangen). Gelesen über BlenderNation (1.5.2026) und 80.lv (1.5.2026) — sekundär bis belegt über Bericht. Anthropics Mitgliedschaft im Development Fund wurde in eine reguläre Spende umgewandelt. Zitat Francesco Siddi (CEO), über zwei Berichte übereinstimmend: „Blender is a tool for artists and creators, it's made by humans for humans.“ und „No generative AI functionality is currently available or planned to be integrated in Blender.“ (Blender ist ein Werkzeug für Künstler:innen, von Menschen für Menschen. Es gibt derzeit keine generative KI-Funktion in Blender und es ist keine geplant.) Das ist kein Widerspruch zum MCP-Add-on, weil der Connector keine KI in Blender einbaut, sondern Blender von außen bedienbar macht; die Debatte in der Community war dennoch heftig (BlenderNation, sekundär).

**Community-Projekt blender-mcp (Siddharth, GitHub ahujasid).**
- Repo https://github.com/ahujasid/blender-mcp (belegt, 9.12.2026): 38,1k Sterne, 3,5k Forks, GPL-3.0 (ab v2.4.0 GPLv3-or-later, früher MIT), neuester Commit 8.12.2026 („hygiene: version bump“), 298 Commits. README (belegt): „Es ist nicht mit der Blender Foundation verbunden“; das README nennt als offizielles Repo `ahujasid/mcp-for-blender`, das Paket hieß früher blender-mcp (Umbenennung).
- Funktionen (Eigenangabe): Objekte erzeugen/ändern/löschen, Materialien, Renderings zur Selbstkontrolle der KI, Python-Ausführung, Asset-Quellen (Poly Haven, Sketchfab, Poly Pizza), KI-Modellgeneratoren (Meshy, Tripo, Hyper3D Rodin, Hunyuan3D), Bild/Video über fal.ai. Genannte Clients: Claude, Cursor, Codex.
- Voraussetzungen: Blender 3.0+, Python 3.10+, uv; Windows, macOS, Linux. Grundfunktionen kostenlos; KI-Generatoren brauchen kostenpflichtige Schlüssel oder ein Premium-Angebot; fal.ai-Video grob 0,75–1,25 US-Dollar bei 480p (Eigenangabe).
- Sicherheit (README): „allows running arbitrary Python code in Blender“ (erlaubt beliebigen Python-Code); „ALWAYS save your work before using it.“ (Vorher immer speichern.) Der Socket-Server hat „no authentication or encryption“ (keine Authentifizierung oder Verschlüsselung) und soll auf localhost bleiben; optionaler Safe Mode blockt Datei-, Netzwerk- und Prozesszugriffe. Telemetrie: minimaler anonymer Datensatz standardmäßig an, abschaltbar (`DISABLE_TELEMETRY=true`); Inhalte nur per Opt-in.
- Konflikt: Offizieller und Community-Server hören laut Suchzusammenfassung auf denselben Port; einen von beiden abschalten — sekundär.

### 2.3 TouchDesigner

- **Derivative TDMCP (offiziell, Beta).** Derivative-Community-Beitrag von „Jarrett“, 25.9.2026, https://derivative.ca/community-post/derivative-tdmcp-mcp-server-touchdesigner-beta/75406 — belegt. Eine einzige .tox-Datei, läuft im gebündelten Python von TouchDesigner, 26 Tools. „TDMCP is now in beta.“ (Jetzt in der Beta.) Derivative versteht es als Referenzimplementierung („meant as a reference implementation to compare against“), ausdrücklich nicht als Ersatz für Community-Projekte. Der Autor sagt: Stärken bei Code-Bearbeitung und Analyse, der automatische Netzwerkaufbau sei weniger getestet.
- Repo https://github.com/TouchDesigner/TDMCP — belegt: 152 Sterne, 8 Forks, „Shared Use License“ (eigene Nutzung und Anpassung auch kommerziell erlaubt, Weiterverbreiten als Produkt nicht). Commits laut Atom-Feed: 1.12.2026 (1.1.60), 3.12.2026 (1.1.61), 5.12.2026 (1.1.62) — sehr aktiv. README: Claude Code, Codex, Antigravity, OpenCode, Cursor; Claude Desktop über Plugin (Node.js nötig); keine Telemetrie; macOS (Terminal) und Windows (PowerShell) beschrieben; Kosten nicht genannt.
- Risiko, README: `execute_code` führt Python mit den Rechten des Benutzerkontos aus. Zitat: „Treat a connection to it as you would a shell on your machine.“ (Behandle die Verbindung wie eine Shell auf deinem Rechner.) Authentifizierung standardmäßig an, nur localhost; Netzwerk nur mit HTTPS plus Authentifizierung.
- Widerspruch: Beitrag nennt „TouchDesigner 2025.33070 or later“, README „2025.33230 or newer“. README ist neuer (Releases bis 5.12.2026); die höhere Zahl ist vermutlich aktuell, nicht geprüft.
- Community: 8beeeaaat/touchdesigner-mcp — 651 Sterne, 64 Forks, MIT (belegt, Repo-Seite); Pantani/tdmcp — 70 Sterne, 9 Forks, MIT (belegt, Repo-Seite). Weitere (aliphi, TDPilot, td-atlas, PyPI touchdesigner-mcp) nur als Suchsnippet — sekundär. Lauf bei 8beeeaaat über Docker beschrieben (sekundär).

### 2.4 Creative Coding und Live-Coding-Musik

- **Strudel:** Es gibt einen inoffiziellen MCP-Server (williamzujkowski/live-coding-music-mcp), https://github.com/williamzujkowski/live-coding-music-mcp — belegt: 254 Sterne, 37 Forks, AGPL-3.0-or-later, Beta, 28 Tools, v4.0.0, 354 Commits, „Unofficial fan project. Not affiliated with, or endorsed by, the Strudel project.“ Braucht Node.js 22+, npm 10+, Chromium (per Playwright), Audioausgabe. Letztes Commit-Datum nicht ermittelt. Weitere Strudel-Agentenprojekte (apfelstrudel, strudel-tui, param-strudels, tunegen) nur Suchsnippet — sekundär.
- **Forschung:** NIME 2026, „Multi-Agent Swarm Syntax: An Approach to Live Coding with AI“ (Hollowell, Bennett, Marshall), https://nime.org/proc/nime2026_171/ — belegt (Abstract). System auf Basis von Strudel, LLM-Agenten als sichtbare Mitspieler. Zitat: „Observations suggest that visible machine participation shifts the performer from direct creation toward curation“ (Beobachtungen deuten darauf hin, dass sichtbare Beteiligung der Maschine die Performer von direkter Schöpfung zum Kuratieren verschiebt). Evaluation: kollaborative autoethnografische Studie, also Selbstbeobachtung der Autoren. Begutachtungsstatus laut Seite nicht angegeben; Proceedings-Beitrag (Track „paper“, S. 1355–1359).
- **Hydra, Sonic Pi, TidalCycles:** Agentenintegrationen nicht gefunden. Forum-Thread bei TOPLAP („Live coding and language models“) zweifelt, ob die Ziele von Live-Coding und LLM-Coding vereinbar sind — nur als Snippet, sekundär.
- **p5.js/Processing:** Community-Server vorhanden (p5.js-Editor-Brücke mit 13 Tools, Blogpost von Adil Moujahid 2025; twelve2five/processing-mcp-server; genart-dev/mcp-server mit Claude Code, Codex CLI, Cursor) — alles nur Suchsnippet, sekundär; Sterne, Lizenz, Aktivität nicht geprüft. Für p5.js gilt: Ein Agent kann einfach eine HTML-/JS-Datei schreiben, die man im Browser öffnet; ein MCP-Server ist dafür nicht zwingend (Redaktionseinschätzung, nicht belegt).

### 2.5 Musikprogramme

- **Ableton Live:** ahujasid/ableton-mcp, https://github.com/ahujasid/ableton-mcp — belegt: 3,5k Sterne, 486 Forks, MIT, neuester Commit 28.11.2026 (Version 1.5.0). README: Live 10+ (Remote Script ab 10.1.13 aus der User Library), Python 3.8+, uv, MCP-Client (Claude Desktop, Cursor, Claude Code); macOS und Windows beschrieben; Audio-Aufnahme nur macOS. Funktionen: MIDI-/Audiospuren, Clips mit Noten, Instrumente laden, Arrangement, Transport. Warnungen: Befehle laufen nach 10 s ab, Ausgang bei Timeout unbekannt; „Always save your work before extensive experimentation“. Telemetrie standardmäßig an (ohne Inhalte), abschaltbar. Nicht von Ableton. Weitere Server (ldraney mit 260+ Tools über AbletonOSC, alaarab/livemcp, ptaczek/daw-mcp für Bitwig und Live) nur Snippet — sekundär.
- **Ableton offiziell:** Der Anthropic-Connector „grounds Claude's answers in official product documentation for Live and Push“ (stützt Antworten auf die offizielle Dokumentation) — belegt, Eigenangabe. Er steuert Live nicht; er beantwortet Fragen. Das sollte die Redaktion klar trennen.
- **Reaper:** mehrere Community-Server (xDarkzx/Reaper-MCP mit Lua-Brücke, ca. 173 Tools im Vollprofil; bonfire-systems/reaper-mcp mit 58 Tools über python-reapy; TwelveTake) — nur Suchsnippet, sekundär; Sterne und Lizenz nicht geprüft.
- **Max/MSP:** tiianhk/MaxMSP-MCP-Server, https://github.com/tiianhk/MaxMSP-MCP-Server — belegt: 290 Sterne, 34 Forks, MIT, Max 9+, Python 3.8+, uv; lässt LLMs Patches lesen und erzeugen; laut Suche nicht von Cycling '74 (sekundär). MaxMCP (C++-External) nur Snippet.
- **Bitwig, SuperCollider:** jxstanford/bitwig-mcp-server (Work in Progress, Bitwig 5.2+), Synohara/supercollider-mcp, BradA1878/mcp-wave — nur Snippet, sekundär. Für SuperCollider ist ein Weg über Code-Dateien denkbar; nicht geprüft.
- **MIDI-Wege allgemein:** Ein eigener MIDI-MCP-Weg wurde nicht gezielt gesucht — unbelegt.

### 2.6 Design

- **Figma:** Entfernter Server https://mcp.figma.com/mcp. Figma-Entwicklerdoku „Remote server installation“, https://developers.figma.com/docs/figma-mcp-server/remote-server-installation — belegt: Claude Code per Plugin (`claude plugin install figma@claude-plugins-official`) oder manuell (`claude mcp add --transport http figma https://mcp.figma.com/mcp`), dann Anmeldung im Browser („Allow access“). Nur Clients aus dem Figma-MCP-Katalog können sich verbinden. Figma-Blog, 23.9.2025 (Kris Rasmussen): Remote-Zugang ohne Desktop-App, alles Beta, Clients werden von Figma geprüft — belegt. „Write to canvas“ (der Agent schreibt in die Datei): Suchzusammenfassung nennt es als Remote-Funktion, die Doku-Seite sagt dazu nichts — nur sekundär. Seat-/Plan-Anforderungen: Suchzusammenfassung nennt „alle Seats und Pläne“ für Remote, Dev/Full-Seat für den Desktop-Server; Forum-Beiträge berichten Zugriffsprobleme im Professional-Plan — sekundär, nicht geprüft.
- **Adobe (Cloud-Connector):** Start 28.4.2026 als „Adobe for creativity“, später umbenannt in „Adobe“; laut Anthropic „50+ tools across Creative Cloud apps including Photoshop, Premiere, Express“ — belegt, Eigenangabe. Analysen (MindStudio, Issoh, nur Snippet) sagen: arbeitet an Cloud-Kopien und Express-Ebene, nicht in offenen PSD-Ebenen — sekundär. Adobe-Hilfeseite: 403.
- **Adobe lokal:** ContentGrip, 11.11.2026 — belegt als Bericht: Adobe kündigte am 10.11.2026 (MAX) lokale MCP-Integrationen für Photoshop, Illustrator, Premiere und After Effects an, native Projektdateien bleiben editierbar; „Private Beta“ Anfang 2027; heute nicht verfügbar; Adobe veröffentlichte keine Zeitersparnis-Zahlen. Skripting als Alternative (ExtendScript/UXP) wurde nicht recherchiert — unbelegt.
- **Affinity (Canva):** laut Anthropic Stapelbearbeitung, Ebenen umbenennen, Export, eigene Funktionen erzeugen — belegt, Eigenangabe; Voraussetzungen und Preise nicht geprüft.
- **Inkscape, GIMP:** mehrere Community-Server (z. B. sandraschi/inkscape-mcp, MIT, nicht affiliiert; shriinivas/inkmcp; gimp-mcp für GIMP 3.0+) — nur Snippet, sekundär; Listen auf Aggregatorseiten teils mit Platzhalter-Links. **Krita:** kein MCP-Server in den Treffern, nicht gefunden.

### 2.7 3D, Spiele, Video, ComfyUI

- **Unreal Engine:** Epic-Doku „Unreal MCP in Unreal Editor“ (UE 5.9, ohne Datum), https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-mcp-in-unreal-editor — belegt. Zitat: „Unreal MCP is Experimental. Many features are still under development and APIs and data formats may change at any time.“ (Experimentell, Schnittstellen können sich jederzeit ändern.) Server läuft im Editor auf `127.0.0.1:8000/mcp`; „there's no authentication layer, so don't expose the server beyond the local machine“ (keine Authentifizierung, nicht über den eigenen Rechner hinaus freigeben). Clients: Claude Code, Codex, Cursor, OpenCode, Gemini (Konfigurationserzeugung), VS Code.
- **Unity:** Unity-Blog, 11.5.2026, https://unity.com/en/blog/unity-ai-mcp-how-to-get-started — belegt: offene Beta; Unity 6 (6000.0)+ mit AI-Assistant-Paket; Projekt mit Unity Cloud verbunden; aktive Testphase oder Abo der KI-Tools; 14-Tage-Test, Preise nicht genannt; Clients Claude Code, Cursor, Windsurf, Claude Desktop, VS Code/Copilot, laut Screenshot auch Codex, Gemini, Kiro. Beim ersten Verbinden muss die Anfrage in Unity mit „Accept“ bestätigt werden. Community-Server (CoplayDev, emeryporter u. a.) nur Snippet.
- **Cinema 4D:** AEC Magazine, 30.9.2026, https://aecmag.com/visualisation/maxon-automates-cinema-4d-with-mcp-server/ — belegt: eingebauter MCP-Server ab Cinema 4D 2026.4, Windows und macOS, ohne Zusatzgebühr; offiziell unterstützt Claude Desktop und ChatGPT Desktop (Konto nötig); standardmäßig deaktiviert, Zugriffstoken, Werkzeuggruppen und Python-Ausführung steuerbar. Maxon warnt, ein langsames Modell könne „eine Minute“ für einen Würfel brauchen.
- **Houdini:** nur Community (capoomgit/houdini-mcp, eetumartola u. a.), Houdini 19+ — Snippet, sekundär; nicht von SideFX.
- **DaVinci Resolve:** samuelgursky/davinci-resolve-mcp, https://github.com/samuelgursky/davinci-resolve-mcp — belegt: 4,7k Sterne, 537 Forks, MIT; Resolve 18.5+, Python 3.10+; Studio-Version für direktes externes Scripting nötig; für Free nur über eine In-App-Brücke, bestätigt nur bis 21.0.x; README nennt den Weg „supported-until-it-is-not“. Sicherheit: stdio, Netzwerk nur Loopback mit Token, Safe Mode, Audit-Log. Ein „nativer Blackmagic-MCP-Server“ in 21.1 wurde von einer Drittseite erwähnt, nicht bestätigt.
- **ComfyUI:** Comfy-Doku, https://docs.comfy.org/agent-tools/local.md — belegt: „Early Release“; Cloud-Variante unter `https://cloud.comfy.org/mcp` (empfohlen für Einsteiger), lokal `comfy-mcp` (Python 3.10+, comfy-cli 1.14+). Cloud-Generierung braucht aktives Abo, 5 kostenlose Runs für Neue; lokal: laut Doku 24 GB VRAM für die meisten Aufgaben; unter 8 GB Cloud empfohlen; Macs eher Cloud. Bekannte Grenzen: komplexe Workflows brauchen mehrere Anläufe. Community-Server (artokun, shawnrushefsky) nur Snippet.
- **Sonstige:** Resolume, SketchUp, Autodesk Fusion (Abo nötig), Splice laut Anthropic-Seite (Eigenangabe, nicht vertieft).
- **Alternative Agenten (Codex CLI, Gemini CLI, Cursor):** Epic, Unity, Derivative und Maxon nennen mehrere Clients ausdrücklich; Codex ist bei Blender-Community-Server, Unreal, Unity, TDMCP genannt, Gemini bei Unreal und Unity. Eigene Tests: keine. Gemini-CLI-spezifische Anleitungen wurden nicht gelesen — unbelegt.

## 3. Stärkste Fundstücke

1. **Der Blender-Fall:** Derselbe Standard (MCP) taucht als Community-Hit mit 38.100 Sternen und als offizielles Add-on auf, und die Foundation sagt zugleich „keine generative KI in Blender“. Zeigt den Konflikt Werkzeug vs. Haltung an einem Beispiel.
2. **TDMCP-Warnsatz:** „Treat a connection to it as you would a shell on your machine.“ Ehrlichster Hinweis darauf, was die Verbindung bedeutet.
3. **Adobe lokal erst 2027:** Wer Photoshop-Ebenen per Agent bearbeiten will, hat bisher nur Cloud-Connector oder Inoffizielles; die Ankündigung ist reine Vorschau.
4. **NIME-Paper:** Live-Coding mit KI-Mitspielern verschiebe die Rolle „vom Erschaffen zum Kuratieren“ — passt zum Redaktionsthema, aber Selbstbeobachtung der Autoren.
5. **Resolve-Free-Falle:** Ein Weg, der „supported-until-it-is-not“ heißt, zeigt, wie fragil Community-Brücken sind.

## 4. Zahlen für Grafiken

Alle Sterne/Forks am 9.12.2026 von der Repo-Seite, Bezugsgröße: GitHub-Sterne (Beliebtheit, nicht Qualität). Vorbehalt: Sterne messen Aufmerksamkeit, nicht Nutzung oder Sicherheit.

| Repo | Sterne | Forks | Lizenz | Letzte Aktivität |
|---|---|---|---|---|
| ahujasid/blender-mcp | 38.100 | 3.500 | GPL-3.0 | 8.12.2026 |
| davinci-resolve-mcp (samuelgursky) | 4.700 | 537 | MIT | nicht ermittelt |
| ahujasid/ableton-mcp | 3.500 | 486 | MIT | 28.11.2026 |
| 8beeeaaat/touchdesigner-mcp | 651 | 64 | MIT | nicht ermittelt |
| MaxMSP-MCP-Server (tiianhk) | 290 | 34 | MIT | nicht ermittelt |
| live-coding-music-mcp (Strudel) | 254 | 37 | AGPL-3.0+ | nicht ermittelt |
| TouchDesigner/TDMCP (Derivative) | 152 | 8 | Shared Use | 5.12.2026 |
| Pantani/tdmcp | 70 | 9 | MIT | nicht ermittelt |

Weitere: MCP laut Projektblog über 97 Mio. monatliche SDK-Downloads, 10.000 aktive Server (Eigenangabe, Dez. 2025). Fan-Kosten: fal.ai-Video 0,75–1,25 US-Dollar pro Clip (Eigenangabe blender-mcp-README).

## 5. Gegenstimmen, Grenzen, Widersprüche

- **Blender-Version:** Claude-Tutorial 4.2+, Blender-Seite laut Suchzusammenfassung 5.1+. Offene Frage; blender.org und lab.blender.org waren nicht abrufbar (403).
- **TouchDesigner-Version:** 2025.33070 (Beitrag 25.9.) vs. 2025.33230 (README).
- **Blender-Position:** Foundation: keine generative KI geplant; zugleich Lab-Add-on für KI-Zugriff. Anthropic-Seite formuliert „officially available for Claude“; Blender-Mitteilung nur über Berichte gelesen. Die Debatte (BlenderNation, gamefromscratch „The Fallout“) nur als Titel gesehen.
- **Sicherheit:** Bei den meisten Servern gleichbedeutend mit Codeausführung; das Community-Blender-Plugin ohne Authentifizierung. Telemetrie bei blender-mcp und ableton-mcp standardmäßig an (abschaltbar), bei TDMCP aus.
- **Hersteller-Eigenwerbung:** Anthropic nennt keine Preise und keine Messung von Zeitersparnis; Adobe ebenfalls nicht. Studien zum Lernerfolg oder Zeitgewinn von Studierenden: nicht gefunden.
- **Skepsis zu MCP:** Kritik an Reife und Governance nur als Snippet (sekundär).
- **Live-Coding-Community:** TOPLAP-Thread zweifelt am Zusammenpassen von Live-Coding und LLM (Snippet).

## 6. Nicht zu finden / nicht geprüft

- Primärseiten blender.org (Mitteilung, Lab-Seite), Adobe-Hilfe: 403, nicht umgangen.
- Hydra, Sonic Pi, TidalCycles mit Agenten: nichts gefunden.
- Krita: kein MCP-Server gefunden. Reaper, Bitwig, SuperCollider, p5.js, Inkscape, GIMP, Houdini, Unity-Community-Server: nur Suchsnippets, keine README, Sterne, Lizenz oder Aktivität gelesen.
- Adobe-Skripting (ExtendScript/UXP), Affinity-Details, Figma-Tarife und Write-to-canvas-Doku, MIDI-Weg, Gemini-CLI-Praxis: nicht recherchiert oder nicht belegt.
- Praxistests und Zeitmessungen: keine; nichts wurde ausprobiert.

### Einschätzung: drei Kombinationen, die laut Quellen an einem Nachmittag möglich scheinen (nicht ausprobiert)

| Programm | Weg | Reifegrad | Hürde für Einsteiger |
|---|---|---|---|
| Blender | Offizieller Connector, Claude Desktop | offiziell, Details widersprüchlich | niedrig bis mittel: Add-on per Drag-and-drop, Server pro Sitzung starten; Versionsfrage klären |
| Figma | Remote-MCP, Claude Code (Plugin) oder Connector | offiziell, Beta | mittel: Terminal-Befehl, Figma-Konto/Seat, Schreibrechte unklar |
| ComfyUI | Comfy Cloud MCP | offiziell, Early Release | mittel: Abo für Cloud-Läufe |
| TouchDesigner | Derivative TDMCP (.tox) | offiziell, Beta | mittel bis hoch: Agent-CLI nötig |
| Cinema 4D | eingebauter Server ab 2026.4 | offiziell | mittel: C4D-Lizenz, Token |
| Unity/Unreal | Unity AI (Beta), Epic Unreal MCP | Beta/experimentell | hoch: Engine-Kenntnis |
| Ableton, Reaper, Max, Bitwig, SuperCollider | Community-Server | experimentell | hoch: uv/Python, Remote-Skripte |
| Resolve | Community-Server | experimentell | hoch: Studio-Lizenz oder fragile Brücke |
| Photoshop, After Effects, Illustrator | Adobe-Cloud-Connector; lokal erst 2027 | Cloud: offiziell; lokal: Vorschau | niedrig (Cloud), lokal nicht möglich |
| Strudel | Community-MCP-Server | Beta | hoch (Node 22, Playwright) |
| p5.js | Agent schreibt Code, Browser | etabliert (ohne MCP) | niedrig |
| Inkscape/GIMP | Community-Server | experimentell | hoch |

Die drei Kombinationen, ehrlich eingeschätzt:
1. **Claude Desktop + offizieller Blender-Connector.** Laut Tutorial ohne Python-Kenntnisse, im Gratis-Plan und mit freier Software. Risiko: Versionsangabe (4.2 vs. 5.1) und eigener Rechner mit Desktop-App. Wahrscheinlich realistisch.
2. **Figma-MCP mit einem Agenten für Layout-/Code-Übergabe.** Es gibt fertige Befehle und ein Plugin, aber Terminal, Konto und Seat-Frage; zum Schreiben auf die Zeichenfläche gibt es nur sekundäre Angaben. Eher für Studierende mit etwas Terminalvertrauen.
3. **p5.js (oder Strudel) per Chat-Agent ohne MCP: Agent schreibt Code, man öffnet ihn im Browser bzw. in Strudel.** Das ist meine Schlussfolgerung, nicht aus einer Quelle belegt; der Strudel-MCP-Server selbst ist für Laien zu aufwendig. Alternativ: ComfyUI Cloud, falls das Abo bezahlbar ist.

Nicht für Einsteiger an einem Nachmittag: Ableton, Reaper, Max, Houdini, Unreal, Resolve Free.

## 7. Zugangsprotokoll und Quellenliste

**Zugangsprotokoll.** Gelungen: WebFetch auf GitHub-Repo-Seiten, raw README, commits.atom (nur wo aufgeführt), Anthropic, Derivative, Epic, Unity, Comfy, MCP-Blog, NIME, BlenderNation, 80.lv, gamedev.net, AEC Magazine, ContentGrip, Figma-Doku/Blog, academy.claude.com. Nicht gelungen (403, nicht umgangen): www.blender.org (News, Lab-Report, Mitteilung), lab.blender.org/mcp-server, helpx.adobe.com. Reddit nicht versucht. Alle Suchläufe lieferten KI-Zusammenfassungen; Aussagen daraus sind als Snippet/sekundär geführt. Nichts installiert oder ausprobiert.

**Quellen (alle abgerufen 9.12.2026).**
- https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/ (9.12.2025) — belegt
- https://www.anthropic.com/news/claude-for-creative-work (28.4.2026, akt. 1.5.2026) — belegt/Eigenangabe
- https://academy.claude.com/tutorials/using-the-blender-connector-in-claude (undatiert) — belegt/Eigenangabe
- https://gamedev.net/news/2955-blender-lab-activity-report-q1-2026/ (24.4.2026) — belegt (Spiegel)
- https://www.blendernation.com/2026/05/01/update-anthropic-joins-the-blender-development-fund/ (1.5.2026) — sekundär
- https://80.lv/articles/blender-clarifies-ai-policy-and-amends-anthropic-donation (1.5.2026) — sekundär
- https://www.blender.org/news/upcoming-blender-development-fund-and-ai-policies/ — 403
- https://github.com/ahujasid/blender-mcp, raw README, commits.atom (8.12.2026) — belegt/Eigenangabe
- https://derivative.ca/community-post/derivative-tdmcp-mcp-server-touchdesigner-beta/75406 (25.9.2026) — belegt/Eigenangabe
- https://github.com/TouchDesigner/TDMCP, README, commits.atom (5.12.2026) — belegt
- https://github.com/8beeeaaat/touchdesigner-mcp, https://github.com/Pantani/tdmcp — belegt (Repo-Seite)
- https://github.com/ahujasid/ableton-mcp, README, commits.atom (28.11.2026) — belegt
- https://github.com/williamzujkowski/live-coding-music-mcp — belegt/Eigenangabe
- https://nime.org/proc/nime2026_171/ (NIME 2026) — belegt
- https://github.com/tiianhk/MaxMSP-MCP-Server — belegt
- https://developers.figma.com/docs/figma-mcp-server/remote-server-installation — belegt; https://www.figma.com/blog/design-context-everywhere-you-build/ (23.9.2025) — belegt
- https://www.contentgrip.com/adobe-creative-cloud-mcp-agents/ (11.11.2026) — sekundär (Bericht)
- https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-mcp-in-unreal-editor (undatiert) — belegt
- https://unity.com/en/blog/unity-ai-mcp-how-to-get-started (11.5.2026) — belegt
- https://aecmag.com/visualisation/maxon-automates-cinema-4d-with-mcp-server/ (30.9.2026) — sekundär (Bericht)
- https://github.com/samuelgursky/davinci-resolve-mcp — belegt
- https://docs.comfy.org/agent-tools/local.md — belegt/Eigenangabe
- Nur Suchsnippet, sekundär: Reaper-, Bitwig-, SuperCollider-, p5.js-, Houdini-, Inkscape-, GIMP-Treffer; Linux-Foundation-Pressemitteilung; 9to5mac, MacRumors, TechRadar, RedShark (Creative Connectors); gamefromscratch (Blender-Debatte); TOPLAP-Forum.
