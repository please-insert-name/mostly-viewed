# Dossier 03: Eigener Schreibassistent in VS Code, von einem Agenten gebaut

Stand: 9. Dezember 2026. Abrufdatum aller Quellen: 2026-12-09. Nichts wurde installiert oder ausprobiert; alle Aussagen beruhen auf gelesenen Seiten. Interessenkonflikt: Die Redaktion arbeitet mit Claude (Anthropic). Anthropic-Angaben sind daher als Eigenangaben markiert, Alternativen anderer Hersteller sind genannt.

Hinweis zu Datumsangaben: Die VS-Code-Doku-Seiten zeigten beim Abruf „12/9/2026“. Das ist ein mehrdeutiges Format (9. Dezember oder 12. September) und vermutlich das Abruf- oder Renderdatum, kein verlässliches Änderungsdatum. Ich führe sie deshalb als „Abruf 2026-12-09“.

## 1. Kurzfassung

1. Der Weg „Chat-Participant mit Slash-Befehlen“ ist Stand heute offiziell veraltet: VS Code stuft Chat Participants als deprecated ein, das Local-Harness wird im Februar 2027 entfernt. Wer jetzt neu baut, sollte darauf nicht setzen.
2. Für Befehle wie „/extract NPCs“ genügt in vielen Fällen ohne eigene Extension eine Markdown-Datei: ein Skill (oder älter: Command) in `.claude/skills/<name>/SKILL.md` bzw. `.claude/commands/<name>.md`, mit `$ARGUMENTS`. Das ist laut Doku der kürzeste Weg und läuft auch im VS-Code-Panel von Claude Code.
3. Eine eigene Extension lohnt erst, wenn man Oberfläche will, die Skills nicht liefern: Figurenliste in der Seitenleiste (TreeView), Befehle auf markierten Text im Editor (Code Actions), eine Taste statt Tippen, oder direkten API-Aufruf ohne Agenten-Sitzung. Das Gerüst (Node, `yo code`, `vsce package`, `.vsix`) ist dokumentiert und ohne Marketplace installierbar.
4. Kosten pro 10.000 Wörter sind bei API-Nutzung gering (nach eigener Rechnung im Cent- bis niedrigen Dezimbereich pro Durchlauf), Datenschutz und Urheberschaft sind die eigentlichen Hürden: Manuskripte verlassen den Rechner, und Studien zeigen Homogenisierungseffekte.
5. Verbände und Hochschulen verlangen Transparenz; verbindlich ist für Studierende die jeweilige Prüfungsordnung, nicht ein Verbandspapier.

## 2. Befunde

### 2.1 Technische Wege in VS Code

**Befehlspalette (klassische Extension).** `contributes.commands` definiert Titel, optional Symbol, Kategorie und Aktivierungszustand; Befehle erscheinen standardmäßig in der Befehlspalette, mit der Kategorie als Präfix. Über `contributes.menus` lassen sie sich in Editor, Explorer usw. platzieren, über `when`-Bedingungen z. B. nur bei Markierung (`editorHasSelection`).
Quelle: https://code.visualstudio.com/api/references/contribution-points, Abruf 2026-12-09, belegt (Seite zu 96 % gelesen, letzte 4.457 Zeichen nicht).

**Chat Participants und Slash-Befehle der Chat-API: veraltet.** Wörtlich: „Chat participants are deprecated and are not supported in the Copilot harness.“ (Übersetzung: Chat Participants sind veraltet und werden im Copilot-Harness nicht unterstützt.) Sie bleiben nur für das Local-Harness verfügbar; es gibt keine automatische Umstellung. Empfohlene Ersatzwege laut Seite: Agent Plugins (Skills plus MCP-Server), MCP-Tools, MCP Apps, Custom Agents, Extension Tools, Chat-Kontext-Anhänge.
Quelle: https://code.visualstudio.com/api/extension-guides/chat, Abruf 2026-12-09, belegt.
Bestätigung, ebenfalls belegt: „Chat participants, including extension-provided `@participant` integrations, are deprecated“; das Local-Harness werde im Februar 2027 entfernt. https://code.visualstudio.com/docs/agent-customization/migrate-customizations
Datierter Vorgang: GitHub-Changelog vom 16. November 2026: „The Local harness will be removed in February 2027.“ (Das Local-Harness wird im Februar 2027 entfernt.) VS Code 1.146 stuft es als veraltet ein, das Copilot-Harness ist seit 1.143 Standard. https://blog.github.com/changelog/2026-11-16-vs-code-retires-the-local-harness-in-february-2027/ (belegt; Hinweis: die Seite erwähnt Chat Participants nicht ausdrücklich, das tut die Migrationsseite).

**Language Model API (`vscode.lm`).** Extensions wählen Modelle per `vscode.lm.selectChatModels` (Filter nach vendor, id, family, version); bei keinem Treffer kommt ein leeres Array. Wörtlich: „Copilot's language models require consent from the user before an extension can use them.“ (Die Sprachmodelle von Copilot erfordern die Zustimmung der Nutzerin, bevor eine Extension sie verwenden darf.) Die Seite nennt keine Abo-Pflicht; sie warnt vor Ratenlimits und davor, dass Modelle wegfallen können. Auffällig: Die Modellliste auf der Seite (gpt-4o, o1, claude-3.5-sonnet) wirkt veraltet, und die Seite sagt, die API unterstütze keine System-Nachrichten. Welcher Copilot-Tarif nötig ist, steht dort nicht: **unbelegt**.
Quelle: https://code.visualstudio.com/api/extension-guides/language-model, Abruf 2026-12-09, belegt. API-Referenz: `lm.selectChatModels` bestätigt (https://code.visualstudio.com/api/references/vscode-api, nur Ausschnitt gelesen).
Allgemein zu Copilot: Die Übersichtsseite nennt „use your existing GitHub Copilot plan, a supported provider account, or an API key“; konkrete Tarife und Limits stehen dort nicht (unbelegt). https://code.visualstudio.com/docs/copilot/overview

**Language Model Tools.** Tools werden in `contributes.languageModelTools` deklariert und mit `vscode.lm.registerTool` registriert; „The LLM never actually executes the tool itself“ (das Modell führt das Werkzeug nie selbst aus, es erzeugt nur die Parameter). Für Extension-Tools erscheint immer ein generischer Bestätigungsdialog. Die Seite selbst trägt keinen Deprecation-Hinweis. https://code.visualstudio.com/api/extension-guides/ai/tools (belegt). Die Migrationsseite sagt: „Extension tools are available only in editor chat while the extension runs.“

**MCP in VS Code.** Extensions registrieren MCP-Server über `contributes.mcpServerDefinitionProviders` und `vscode.lm.registerMcpServerDefinitionProvider`. Ohne Extension geht es per Konfigurationsdatei: `.mcp.json` im Projektstamm oder `~/.copilot/mcp-config.json`-artig im Nutzerordner (Seite nennt `$COPILOT_HOME/mcp-config.json`); `.vscode/mcp.json` gilt als Altort des Local-Harness. MCP-Prompts (`/mcp.<server>.<prompt>`) werden in Copilot-Sitzungen nicht angezeigt; für wiederverwendbare Abläufe empfiehlt die Seite Skills in Agent Plugins. https://code.visualstudio.com/api/extension-guides/ai/mcp (belegt).

**CodeLens, Code Actions, Hover.** `languages.registerCodeLensProvider`, `registerCodeActionsProvider`, `registerHoverProvider` existieren; Ergebnisse mehrerer Provider werden zusammengeführt. Belegt als API-Existenz mit Einzeiler aus der Referenz; Beispielcode nicht gelesen. https://code.visualstudio.com/api/references/vscode-api

**TreeView für eine Figurenliste.** `TreeDataProvider` mit `getChildren` und `getTreeItem`; Views über `contributes.views`, eigener Container über `viewsContainers`; Aktualisierung über `onDidChangeTreeData`. Das offizielle Beispiel liest eine `package.json` aus dem Arbeitsbereich und listet Einträge, das Muster passt also direkt auf „Ordner `figuren/` auslesen“. https://code.visualstudio.com/api/extension-guides/tree-view (belegt).

**Webviews.** Wörtlich: „Webviews are pretty amazing, but they should also be used sparingly and only when VS Code's native API is inadequate.“ (Webviews sind großartig, sollen aber sparsam und nur eingesetzt werden, wenn die native API nicht reicht.) Sicherheitsvorgaben: Skripte nur wenn nötig, Content-Security-Policy mit `default-src 'none'`, nur https. https://code.visualstudio.com/api/extension-guides/webview (belegt). Für Anfänger: besser TreeView statt Webview.

**Minimaler Aufbau.** Node.js und Git installieren; Gerüst per `npx --package yo --package generator-code -- yo code` (Option „New Extension (TypeScript)“); mit F5 startet ein Extension-Development-Host-Fenster, dort läuft der Befehl. https://code.visualstudio.com/api/get-started/your-first-extension (belegt).
Verpacken: `npm install -g @vscode/vsce`, dann `vsce package` erzeugt eine `.vsix`. Installation ohne Marketplace: Erweiterungsansicht, „Install from VSIX…“, oder `code --install-extension name.vsix`. https://code.visualstudio.com/api/working-with-extensions/publishing-extension (belegt).

**API-Schlüssel: SecretStorage.** Nur sekundär: `context.secrets.store/get/delete`, Ablage laut Blog im Betriebssystem-Schlüsselbund; die offizielle „common capabilities“-Seite erwähnt, dass auf dem Desktop Electrons safeStorage genutzt wird. Die offizielle API-Referenz zu SecretStorage konnte ich nicht lesen (Ausschnitt zu groß). Status: **sekundär** (Suchergebnis, Snippet), https://code.visualstudio.com/api/extension-capabilities/common-capabilities.md nur im Snippet gesehen.

### 2.2 Wege ohne eigene Extension

**Claude Code: Skills und Commands.** Wörtlich: „Custom commands have been merged into skills. Your existing `.claude/commands/` files keep working.“ (Eigene Befehle sind in Skills aufgegangen; bestehende Dateien in `.claude/commands/` funktionieren weiter.) Orte: persönlich `~/.claude/skills/<name>/SKILL.md`, Projekt `.claude/skills/<name>/SKILL.md`, älter `.claude/commands/<name>.md`. Aufbau: YAML-Frontmatter zwischen `---` (nur `description` empfohlen; weitere Felder u. a. `name`, `argument-hint`, `arguments`, `disable-model-invocation`, `allowed-tools`), danach Markdown-Anweisungen. Argumente: `$ARGUMENTS` (alles), `$0`/`$1` (positionsweise, Anführungszeichen für mehrteilige Werte), `$name` bei deklarierten `arguments`. Ohne Platzhalter hängt Claude Code „ARGUMENTS: …“ ans Ende an. Beispielhaft ergäbe `/extract NPCs` eine Datei `.claude/skills/extract/SKILL.md` mit `$0` als Figurentyp. Quelle: https://code.claude.com/docs/en/skills und https://code.claude.com/docs/en/slash-commands, belegt (jeweils die ersten 100.000 von 112.208 Zeichen gelesen). Eigenangabe des Herstellers.
Im VS-Code-Panel: Die Seite zur Extension nennt „Commands and skills“ als „Subset (type `/` to see available)“; ob jeder eigene Skill dort erscheint, ist daraus nicht eindeutig. Voraussetzung: „Any paid Claude subscription … or a Claude Console account works, and no API key is required.“ https://code.claude.com/docs/en/vs-code (Eigenangabe, teilweise gelesen).

**VS Code / Copilot.** Prompt-Dateien (`.github/prompts/*.prompt.md`, Aufruf mit `/name`, Variablen wie `${selection}` und `${input:name}`) laufen nur im Local-Harness, das im Februar 2027 entfällt; Empfehlung: in Skills umwandeln, „For new reusable workflows, create an agent skill.“ https://code.visualstudio.com/docs/copilot/customization/prompt-files (belegt). Skills lesen Copilot-Sitzungen aus `.github/skills/`, das Claude-Harness aus `.claude/skills/`; Extensions können Skills auch über den Contribution Point `chatSkills` mitliefern. https://code.visualstudio.com/docs/agents/reference/agent-skills-reference (belegt). Skills erscheinen als Slash-Befehle; Argumente: kein formales Schema, nachfolgender Text wird als Kontext übergeben. https://code.visualstudio.com/docs/copilot/customization/agent-skills (belegt).
Tasks (tasks.json) habe ich nicht recherchiert: **nicht gefunden/nicht geprüft**.

**Ehrlicher Vergleich (Einschätzung der Recherche, kein Beleg):**

| Kriterium | Slash-Befehl/Skill als .md | Eigene Extension |
|---|---|---|
| Aufwand | Eine Textdatei | Node, TypeScript, Paketierung |
| „/extract NPCs“ legt Dateien an | Ja, der Agent schreibt Dateien (nach Rückfrage) | Ja, aber man programmiert Dateischreiben und Modellaufruf selbst |
| Kein Chat | Nein: läuft im Chatfenster/Agentensitzung | Ja möglich: Befehlspalette, Menü, Statusleiste |
| Figurenliste in Seitenleiste | Nein | TreeView |
| Reproduzierbares Format | Abhängig vom Modell; Prompt muss Format erzwingen | Code kann Frontmatter prüfen |
| Wartung | Gering | Laufende Anpassung an VS-Code-API (siehe Deprecation) |
| Kosten/Abo | Claude-Abo oder Konsole | Eigener API-Schlüssel oder Copilot-Modelle |

Fazit: Wer „nicht als Chat“ wörtlich meint, also ohne Dialogfenster, braucht eine Extension. Wer nur feste Befehle mit Argumenten will, hat mit Skills 80 % davon in Minuten.

### 2.3 Direkter Modellaufruf aus einer Extension

**Anthropic.** Offizielle SDKs u. a. für TypeScript (`@anthropic-ai/sdk`, laut Übersichtsseite Version 1.19.0). https://platform.claude.com/docs/en/cli-sdks-libraries/overview (belegt). Keine kostenlose Stufe: „The Claude API has no free tier or self-serve trial“, Mindestkauf 5 US-Dollar. https://platform.claude.com/docs/en/about-claude/pricing (belegt, Eigenangabe).
Preise laut Preisseite (pro Million Tokens, Eingabe/Ausgabe): Claude Sonnet 5.5 2/10 US-Dollar; Claude Haiku 5.5 (Prompts bis 100.000 Tokens) 0,10/0,50; Claude Opus 5.5 4/20; Claude Fable 5.2 8/40. Batch-Verarbeitung 50 % Rabatt; Prompt-Cache-Lesen deutlich billiger. Tokenizer-Hinweis: Modelle ab 4.7 erzeugen „approximately 30% more tokens for the same text“ (ca. 30 % mehr Tokens für denselben Text). Exakte API-Modell-IDs standen nicht auf der gelesenen Preisseite (dort nur Anzeigenamen); IDs bitte in der Modellübersicht prüfen: **nicht belegt**. (Mir selbst ist „claude-sonnet-5-5“ als eigene Modell-ID bekannt, das ist keine Quelle.)

**Alternativen.** VS Code erlaubt BYOK („use your own API key (BYOK) or a supported local model“) und nennt Ollama als Beispiel für lokale Modelle: https://code.visualstudio.com/docs/copilot/customization/language-models und https://code.visualstudio.com/docs/copilot/overview (belegt). Welche Tarifstufe Copilot dafür verlangt, steht dort nicht (unbelegt). Ollama: „Use open models in your desktop apps and coding agents“; Aussagen zum Datenschutz macht die Startseite nicht. https://docs.ollama.com/ (belegt). Preise und Modellnamen von OpenAI und Google habe ich **nicht recherchiert**. NovelCrafter listet als anschließbare Anbieter OpenAI, Anthropic, Google, Meta, Mistral, OpenRouter, LM Studio, Ollama (Eigenangabe, s. 2.4).

**Kosten grob pro 10.000 Wörter (eigene Rechnung, Annahmen offen).** Annahme (nicht belegt): 10.000 deutsche Wörter ≈ 25.000 Tokens beim neuen Tokenizer; Ausgabe bei Steckbriefen ≈ 5.000 Tokens.
- Ganzen Text lesen und Steckbriefe schreiben (25.000 ein, 5.000 aus): Sonnet 5.5 ≈ 0,05 + 0,05 = ca. 0,10 US-Dollar; Haiku 5.5 ≈ 0,005; Opus 5.5 ≈ 0,20.
- 10.000 Wörter neu erzeugen (25.000 aus): Sonnet 5.5 ≈ 0,25 US-Dollar; Haiku 5.5 ≈ 0,0125.
Die Zahlen stammen aus den oben zitierten Preisen mal meiner Tokenannahme. Wer in einer Agentensitzung arbeitet, zahlt wegen wiederholten Kontextes mehr, die Rechnung gilt nur für einzelne direkte API-Aufrufe.

**Datenschutz.** Aus Anthropic-Eigenangaben: Unter den Retentionsregeln der API gilt „Conversation content (your prompts and Claude's outputs) is not retained by default; the exception is Covered Models, which require 30-day retention“ (Gesprächsinhalt wird standardmäßig nicht gespeichert; Ausnahme: „Covered Models“ mit 30 Tagen). Als Covered Models sind die Fable- und Mythos-Reihen genannt, nicht Sonnet oder Haiku. Gesperrte oder markierte Inhalte können bis zu zwei Jahre gespeichert werden. Trainingsnutzung: „Retained data is never used for model training without your express permission.“ Verbraucher-Tarife (Free/Pro/Max) sind ausdrücklich von der Null-Speicherung ausgenommen. https://platform.claude.com/docs/en/manage-claude/api-and-data-retention (belegt, Eigenangabe). **Widerspruch zu sekundären Funden:** Suchtreffer zu älteren Seiten (30 Tage Standardspeicherung für Prompts und Antworten) passen nicht zur heutigen Seite; die aktuelle Seite ist maßgeblich. Eine DSGVO-Bewertung (Drittlandübermittlung, Auftragsverarbeitung) habe ich nicht aus einer Primärquelle gelesen. Die Datenschutzkonferenz und Landesbehörden haben Orientierungshilfen zu KI (Version 1.0 der DSK vom 6. Mai 2024, nur Snippet gelesen: sekundär); eine „Version 2.0“ der DSK fand ich nicht. Praxishinweis für die Redaktion: Fiktion enthält meist keine personenbezogenen Daten, aber echte Namen (Mitstudierende, Familie) sollten nicht in Prompts; unveröffentlichte Manuskripte verlassen bei jeder Cloud-API den Rechner; bei lokalen Modellen (Ollama) bleibt der Text auf dem Gerät, belegt ist das für Ollamas Startseite nicht, es ergibt sich aus dem Betrieb.

### 2.4 Vorhandene Schreibwerkzeuge und Vorbilder

| Werkzeug | Was es kann | Was fehlt | Quelle / Status |
|---|---|---|---|
| Foam (VS Code) | Wikilinks, Graph, Backlinks, Vorlagen, Daily Notes; MIT-Lizenz, 17,5k Sterne; letzte Aktivität 2026-12-09 | Keine KI | https://github.com/foambubble/foam (belegt; Commits-Feed gelesen). README-Rohdatei lieferte 404, Angaben von der Repo-Seite |
| Dendron (VS Code) | Notizsystem | „currently in maintenace only, active development has ceased“ | https://github.com/dendronhq/dendron (belegt) |
| BetterFountain (VS Code) | Fountain-Drehbuch: Syntaxfarben, Autovervollständigung für Figuren/Szenen, PDF-Export, Outline, Laufzeit. Kein KI-Hinweis im README. Letzter Commit 2026-09-11 | Keine KI | https://raw.githubusercontent.com/piersdeseilligny/betterfountain/HEAD/README.md, commits.atom (belegt) |
| Sudowrite | „Write“ (nächste 300 Wörter), „Rewrite“, „Describe“, „Brainstorm“, „Story Bible“; 10 US-Dollar/Monat nach Testphase | Seite nennt weder Modelle noch Datenschutz | https://www.sudowrite.com/ (Eigenangabe, belegt) |
| NovelCrafter | „Codex“ (Wiki für Figuren/Orte), Planung, eigene Prompts, Anbieter frei wählbar, auch lokal; ab 4 US-Dollar/Monat | Preisdetails nicht auf Seite | https://www.novelcrafter.com/ (Eigenangabe, belegt) |
| Obsidian-Plugins | Viele KI-Plugins mit eigenen Schlüsseln oder Ollama (z. B. Writing Buddy, Eventide Quill, Local GPT, Markpilot) | Qualität/Pflege nicht geprüft | https://community.obsidian.md/plugins/writing-buddy u. a.; nur Suchbeschreibungen: sekundär |
| Scrivener | Offiziell: „Scrivener itself contains no artificial intelligence (AI).“ | Keine KI; Forumsdebatte mit Gegenstimmen | https://www.literatureandlatte.com/blog/should-writers-use-ai-tools (nur Snippet; sekundär) |

Beobachtung: Die „Codex“-Idee von NovelCrafter (Steckbriefe, die der Assistent automatisch kennt) entspricht dem geplanten `figuren/`-Ordner. Was in der Landschaft fehlt: ein offener, dateibasierter Ansatz, bei dem alle Daten als Klartext-Markdown im eigenen Ordner liegen. Das ist eine Einschätzung, kein Beleg.

### 2.5 Forschung und Stimmen

- **Wordcraft (Coenen et al., 2021):** arXiv 2107.07430, kurzes Extended Abstract eines Editors für Fortsetzen, Füllen und Umschreiben (Google Research). Nur über Suchtreffer gelesen, **sekundär**. https://arxiv.org/abs/2107.07430
- **Ippolito, Yuan, Coenen, Burnam, „Creative Writing with an AI-Powered Writing Assistant: Perspectives from Professional Writers“:** 9. November 2022, arXiv-Preprint (cs.HC/cs.CL), nicht begutachtet erkennbar (keine Venue-Angabe). 13 veröffentlichte Autor:innen; KI nützlich für Brainstorming, Details, Weltenbau, Recherche; Zitat: „NLG technologies struggle to preserve style and authorial voice.“ (KI-Textgenerierung tut sich schwer, Stil und Autorenstimme zu halten.) https://arxiv.org/abs/2211.05030 (belegt, Abstract).
- **CoAuthor (Lee, Liang, Yang):** CHI 2022, arXiv 2201.06796; 1.445 Schreibsitzungen, 63 Schreibende, vier GPT-3-Instanzen; Datensatz öffentlich. https://arxiv.org/abs/2201.06796 (belegt, Abstract).
- **Doshi und Hauser, Science Advances 10(28), Juli 2024 (begutachtet):** 293 Schreibende, 600 Bewertende; fünf KI-Ideen steigern Neuheit um 8,1 % und Nützlichkeit um 9,0 %; Zitat: „generative AI–enabled stories are more similar to each other than stories by humans alone“ (mit KI entstandene Geschichten ähneln einander stärker als rein menschliche). Grenzen: nur achtsätzige Geschichten, nur GPT-4, Online-Probanden. https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532 (belegt, Volltext über PMC; Suchtreffer zeigte zusätzlich eine PDF mit „SciAdvances.2026“ im Dateinamen, nicht geprüft).
- **Authors Guild (USA):** Zertifikat „Human Authored“: Text muss „fully authored by one or more human beings and not generated by AI“ sein; KI für „researching, brainstorming, outlining“ ist erlaubt, nicht zum Erzeugen von Text; 10 US-Dollar pro Titel für Nichtmitglieder; Seite vom 2. März 2026. https://www.authorsguild.org/industry-advocacy/human-authored-certification/ (belegt). Das heißt: Ein Assistent, der Text umformuliert oder fortsetzt, würde dieses Siegel gefährden; reine Extraktion von Steckbriefen und Ideensammlung nach Verbandslesart nicht.
- **VS in ver.di:** Nur sekundär: Der VS gehört laut Suchtreffern zu den Mitzeichnern des Positionspapiers „KI aber fair“ (April 2023, Verbände aus Text/Lektorat/Journalismus/Grafik) und einer Stellungnahme des Netzwerks Autorenrechte (26. April 2023). Das PDF (vfll.de) war nicht lesbar (komprimierter Inhalt, Metadaten zeigen nur ein Mitzeichner-Anschreiben). Konkrete VS-Forderungen kann ich daher **nicht zitieren**. Ein eigenes aktuelles VS-Papier fand ich nicht.
- **Kennzeichnung (EU):** Nur Kanzlei-Zusammenfassungen: Art. 50 der KI-Verordnung gilt seit 2. August 2026; die Frist für maschinenlesbare Kennzeichnung (Art. 50(2)) für bereits am Markt befindliche Systeme wurde laut Berichten auf 2. Dezember 2026 verschoben; Quellen widersprechen sich teils bei Zeitplänen, einer nennt die Omnibus-Verordnung (EU) 2026/1744. Pflichten richten sich an Anbieter und Betreiber, nicht an Studierende als private Nutzer; **Status: sekundär**, Amtsblatt nicht gelesen. Beispiel: https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force (nur Snippet).
- **Hochschulen:** Es gibt keine bundesweite Regel; Hochschulen regeln über Prüfungsordnung und Eigenständigkeitserklärung. Beispiele aus Suchtreffern (sekundär, Snippets): Potsdam (Handreichung vom 28.05.2026 mit Erklärungsvorlage), Jena (generative KI unzulässig, sofern nicht ausdrücklich freigegeben), FU Berlin Jura (nur Informationsgewinnung und Sprachoptimierung). Für Studierende gilt: vorher bei Prüfenden nachfragen und Nutzung angeben.

## 3. Die stärksten Fundstücke für die Leserschaft

1. **„Chat participants are deprecated“ auf der offiziellen Seite, Local-Harness weg im Februar 2027.** Wer jetzt einer Anleitung von 2024/25 folgt, baut auf Treibsand; das spart Kommilitonen einen Fehlstart.
2. **Ein Skill ist eine Textdatei in `.claude/skills/<name>/SKILL.md` mit `$ARGUMENTS`.** Ein „/extract NPCs“ ohne eine Zeile Code ist laut Doku möglich, und VS Code liest denselben Ordner (`.claude/skills/`) im Claude-Harness mit.
3. **Doshi/Hauser: Mehr Kreativität im Einzelnen, mehr Gleichförmigkeit im Ganzen.** Das ist eine begutachtete Studie, die direkt zur Frage „Ideen ergänzen lassen“ passt.
4. **Authors Guild: Brainstormen ja, Text erzeugen nein.** Ein klarer Maßstab, den man auf die eigenen Befehle abbilden kann (Extraktion erlaubt, „formuliere um“ riskant).
5. **Die Rechnung: grob 10 Cent pro Durchlauf über 10.000 Wörter mit Sonnet 5.5.** Billig im Verhältnis zur Skepsis, aber nur bei direktem API-Aufruf, nicht in einer langen Agentensitzung (Eigenrechnung).

## 4. Zahlen für eine Grafik

| Zahl | Bezugsgröße | Quelle | Vorbehalt |
|---|---|---|---|
| 2 / 10 US-Dollar (Sonnet 5.5), 0,10 / 0,50 (Haiku 5.5), 4 / 20 (Opus 5.5) pro Million Tokens (ein/aus) | Preise Dez. 2026 | https://platform.claude.com/docs/en/about-claude/pricing | Herstellerangabe, ändert sich; Haiku nur bis 100.000 Prompt-Tokens |
| Kosten pro 10.000 Wörter: ca. 0,005 / 0,10 / 0,20 US-Dollar (Haiku / Sonnet / Opus), Eingabe 25.000, Ausgabe 5.000 Tokens | eigene Rechnung | s. 2.3 | Tokenannahme ungeprüft, nur direkter Aufruf |
| +8,1 % Neuheit, +9,0 % Nützlichkeit mit fünf KI-Ideen | Doshi/Hauser 2024 | https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532 | nur kurze Geschichten, GPT-4 |
| 13 Autor:innen / 1.445 Sitzungen, 63 Schreibende | Ippolito et al. 2022 / CoAuthor | arXiv-Abstracts | Vorabdruck bzw. CHI-Konferenz |
| Foam: 17,5k Sterne, MIT; Dendron: Wartungsmodus | GitHub, Dez. 2026 | Repo-Seiten | Sterne als Momentaufnahme |
| Fristen: Local-Harness-Ende Februar 2027; Art. 50(2) KI-VO 2. Dezember 2026 | Zeitleiste | GitHub-Changelog; Kanzleiberichte | Letzteres sekundär |

## 5. Gegenstimmen, Grenzen, Widersprüche

- Die Language-Model-API-Seite nennt Modelle wie gpt-4o und claude-3.5-sonnet, während alle anderen Seiten von aktuellen Modellen sprechen: Teile der Doku sind erkennbar nicht nachgezogen. Für Anfänger ein Warnsignal, Beispielcode des Agenten gegen aktuelle Seiten prüfen zu lassen.
- Die Language-Model-API-Seite verlangt kein Abo; die Praxis (Copilot-Zustimmung) deutet auf Copilot-Konto, aber das ist nicht belegt.
- Ältere Quellen sprechen von 30 Tagen Standardspeicherung bei Anthropic, die aktuelle API-Seite sagt: nicht gespeichert, außer bei Covered Models. Maßgeblich ist die aktuelle Seite; Tarife (Verbraucher vs. API) unterscheiden sich.
- Interessenkonflikt: Alle Aussagen zu Skills, Preisen und Datenhaltung von Claude stammen von Anthropic selbst. Vergleichbare Funktionen anderer Hersteller (Copilot-Skills, Codex-Skills in `.agents/skills/`) existieren laut VS-Code-Doku, wurden aber nicht getestet.
- Die Studien messen nicht den hier geplanten Workflow (Extraktion, Umformulierung). Übertragbarkeit offen. Doshi/Hauser: Teilnehmende konnten Prompts nicht anpassen.
- Authors Guild und ähnliche Positionen sind US-amerikanisch; für deutsche Studierende ist die Prüfungsordnung bindend.
- Skills sind nicht deterministisch: Das Modell kann Formatvorgaben ignorieren; eine Extension mit Code kann Format prüfen (Einschätzung).

## 6. Was nicht zu finden war

- Offizielle Beschreibung, welcher Copilot-Tarif für `vscode.lm` und BYOK nötig ist.
- Offizielle SecretStorage-Referenz (nur Snippets/Blogs).
- Preise und Modellnamen von OpenAI und Google; Vergleichszahlen zu Ollama-Hardware.
- API-Modell-IDs auf der Anthropic-Preisseite (nur Anzeigenamen).
- Volltext des VS-Positionspapiers „KI aber fair“ (PDF nicht lesbar); ein aktuelles VS-ver.di-Papier.
- Authors Guild „AI best practices“ (nicht gelesen).
- Amtsblatt-Text der KI-Verordnung und des Omnibus; juristische DSGVO-Prüfung.
- Bestätigung, dass jeder selbst angelegte Skill im Claude-Code-Panel von VS Code in der `/`-Liste erscheint.
- Tasks (tasks.json) als Weg: nicht recherchiert.
- Beispiel einer fertigen Schreib-Extension mit KI-Befehlen im VS Code Marketplace: nicht gefunden.
- Studien zu Wordcraft (Volltext) und CoAuthor-Ergebnissen: nur Abstracts.

## 7. Zugangsprotokoll und Quellenliste

Zugang: WebFetch und WebSearch funktionierten; github.com-Hauptseite, commits.atom und raw.githubusercontent.com erreichbar (Foam-README: 404). Der PDF-Inhalt des vfll.de-Dokuments war nicht lesbar. Reddit nicht versucht. Keine Umgehungen.

| URL | Datum Quelle | Status |
|---|---|---|
| https://code.visualstudio.com/api/extension-guides/chat | Abruf 2026-12-09 | belegt |
| https://code.visualstudio.com/api/extension-guides/language-model | Abruf 2026-12-09 | belegt |
| https://code.visualstudio.com/api/extension-guides/ai/tools | Abruf 2026-12-09 | belegt |
| https://code.visualstudio.com/api/extension-guides/ai/mcp | Abruf 2026-12-09 | belegt |
| https://code.visualstudio.com/api/references/contribution-points | Abruf 2026-12-09 | belegt (fast vollständig) |
| https://code.visualstudio.com/api/references/vscode-api | Abruf 2026-12-09 | belegt (Ausschnitt) |
| https://code.visualstudio.com/api/extension-guides/tree-view | Abruf 2026-12-09 | belegt |
| https://code.visualstudio.com/api/extension-guides/webview | Abruf 2026-12-09 | belegt |
| https://code.visualstudio.com/api/get-started/your-first-extension | Abruf 2026-12-09 | belegt |
| https://code.visualstudio.com/api/working-with-extensions/publishing-extension | Abruf 2026-12-09 | belegt |
| https://code.visualstudio.com/docs/copilot/customization/prompt-files | Abruf 2026-12-09 | belegt |
| https://code.visualstudio.com/docs/copilot/customization/agent-skills | Abruf 2026-12-09 | belegt |
| https://code.visualstudio.com/docs/agents/reference/agent-skills-reference | Abruf 2026-12-09 | belegt |
| https://code.visualstudio.com/docs/agent-customization/migrate-customizations | Abruf 2026-12-09 | belegt |
| https://code.visualstudio.com/docs/copilot/customization/language-models | Abruf 2026-12-09 | belegt |
| https://code.visualstudio.com/docs/copilot/overview | Abruf 2026-12-09 | belegt |
| https://blog.github.com/changelog/2026-11-16-vs-code-retires-the-local-harness-in-february-2027/ | 2026-11-16 | belegt |
| https://code.claude.com/docs/en/skills ; /slash-commands ; /vs-code | Abruf 2026-12-09 | belegt, Eigenangabe (teilweise gelesen) |
| https://platform.claude.com/docs/en/about-claude/pricing | Abruf 2026-12-09 | belegt, Eigenangabe |
| https://platform.claude.com/docs/en/manage-claude/api-and-data-retention | Abruf 2026-12-09 | belegt, Eigenangabe |
| https://platform.claude.com/docs/en/cli-sdks-libraries/overview | Abruf 2026-12-09 | belegt, Eigenangabe |
| https://docs.ollama.com/ | Abruf 2026-12-09 | belegt, Eigenangabe |
| https://arxiv.org/abs/2211.05030 | 2022-11-09 | belegt, Vorabfassung |
| https://arxiv.org/abs/2201.06796 | 2022-01-18 | belegt (Abstract), CHI 2022 |
| https://arxiv.org/abs/2107.07430 | 2021-07-15 | sekundär (nur Suchbeschreibung) |
| https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532 | 2024-07 | belegt, begutachtet |
| https://www.authorsguild.org/industry-advocacy/human-authored-certification/ | 2026-03-02 | belegt, Eigenangabe |
| https://www.vfll.de/documents/360/PM_Positionspapier_2023-04-04.pdf | 2023-04-03 | nicht lesbar, sekundär über Suchtreffer |
| https://github.com/foambubble/foam ; /commits.atom | 2026-12-09 | belegt, Eigenangabe |
| https://github.com/dendronhq/dendron | Abruf 2026-12-09 | belegt |
| https://raw.githubusercontent.com/piersdeseilligny/betterfountain/HEAD/README.md ; commits.atom | 2026-09-11 | belegt, Eigenangabe |
| https://www.sudowrite.com/ ; https://www.novelcrafter.com/ | Abruf 2026-12-09 | belegt, Eigenangabe |
| https://community.obsidian.md/plugins/writing-buddy u. a. | Abruf 2026-12-09 | sekundär (Suchtreffer) |
| https://www.literatureandlatte.com/blog/should-writers-use-ai-tools | Abruf 2026-12-09 | sekundär (Snippet) |
| Kanzlei-Artikel zu Art. 50 KI-VO (Goodwin u. a.), Hochschul-Handreichungen (Potsdam, Jena, FU Berlin u. a.), DSK-Orientierungshilfe | 2026 bzw. 2024 | sekundär (nur Suchsnippets) |

## 8. Bauplan (Vorschlag, nicht ausprobiert)

Dies ist ein Vorschlag der Recherche auf Basis der gelesenen Dokumentation. Nichts davon wurde gebaut oder getestet.

**Dateistruktur im Projektordner:**

```
mein-roman/
  kapitel/01-anfang.md
  figuren/mara-voss.md
  welt/orte.md
  .claude/skills/extract/SKILL.md
  .claude/skills/ideen/SKILL.md
  .claude/skills/umformulieren/SKILL.md
  .claude/skills/fortsetzung/SKILL.md
```

Steckbrief `figuren/mara-voss.md`:

```
---
name: Mara Voss
rolle: NPC
quelle: kapitel/01-anfang.md
status: entwurf
---
Aussehen: ...
Motivation: ...
Belegstellen: (Zitat aus dem Text mit Kapitel)
```

**Schritte, je mit Beispiel-Prompt an den Agenten:**

1. **Projekt und Regeln anlegen.** „Lege einen Ordner für eine Erzählung an mit kapitel/, figuren/, welt/. Schreibe eine CLAUDE.md: Alle Dateien sind Markdown auf Deutsch; Steckbriefe haben das Frontmatter name, rolle, quelle, status; du überschreibst nie Dateien in kapitel/.“
2. **Ersten Skill als Textdatei.** „Erstelle .claude/skills/extract/SKILL.md mit disable-model-invocation: true und argument-hint [Figurentyp]. Der Skill liest alle Dateien in kapitel/, findet Figuren vom Typ $0, legt je Figur figuren/<name>.md mit unserem Frontmatter an und zitiert Belegstellen. Existiert eine Datei schon, erzeuge nichts, sondern melde es.“ (Beleg Syntax: Abschnitt 2.2.)
3. **Test mit Probe-Text.** „Schreibe eine fiktive Kurzgeschichte von 600 Wörtern mit drei Figuren in kapitel/00-test.md. Führe dann /extract NPCs aus und prüfe, ob Dateien und Frontmatter stimmen.“ Testmöglichkeit: Ergebnis per Auge prüfen, Ordner per Git-Vergleich ansehen.
4. **Weitere Befehle als Skills.** „Schreibe Skills für /ideen (liefert drei Vorschläge in einer Datei ideen/<datum>.md, ändert den Haupttext nicht), /umformulieren [Datei] [Ton] (schreibt Vorschlag in eine neue Datei, nie ins Original) und /fortsetzung (drei kurze Varianten, je 100 Wörter, mit Kennzeichnung ‚KI-Vorschlag‘).“ Das setzt die Verbandslinie um: Vorschläge getrennt vom eigenen Text.
5. **Entscheiden, ob eine Extension nötig ist.** „Erkläre mir in drei Sätzen, was ich mit den Skills nicht erreiche, und ob ich eine VS-Code-Extension brauche.“ Nur bei Bedarf weiter.
6. **Extension-Gerüst.** „Erzeuge mit yo code eine TypeScript-Extension ‚schreibassistent‘. Füge die Befehle ‚Schreibassistent: Figuren extrahieren‘ und ‚Schreibassistent: Ideen ergänzen‘ in contributes.commands ein, die vorerst nur eine Meldung zeigen. Erkläre, wie ich mit F5 teste.“
7. **TreeView und Modellaufruf.** „Ergänze eine Seitenleistenansicht ‚Figuren‘ als TreeView, die figuren/*.md liest und Namen aus dem Frontmatter zeigt. Rufe das Modell über das Anthropic-TypeScript-SDK auf; speichere den API-Schlüssel in SecretStorage, nie in Dateien oder Einstellungen; zeige vor jedem Aufruf, wie viele Zeichen gesendet werden.“ (Datenschutzabschnitt 2.3 beachten.)
8. **Verpacken und aufräumen.** „Erzeuge mit vsce package eine .vsix und erkläre die Installation über ‚Install from VSIX‘. Schreibe eine README mit Datenschutzhinweis und Kennzeichnungsempfehlung für Hochschulabgaben.“

**Typische Fehler (Einschätzung, begründbar aus den Quellen):**
- Veraltete Anleitung: Chat-Participant-API nutzen, obwohl deprecated; Agenten ausdrücklich auf „aktuelle Doku, kein Chat Participant“ verpflichten.
- API-Schlüssel in Klartext in `settings.json` oder im Git-Repo.
- Skill ohne `disable-model-invocation: true`: Claude kann ihn selbst auslösen (Doku: Standard ist `false`).
- Fehlende Erste-Zeile-Regel: Frontmatter wird nur gelesen, wenn `---` die erste Zeile ist.
- Mehrteilige Argumente ohne Anführungszeichen (`$0`, `$1` brechen auf).
- Agent überschreibt eigene Kapitel: Git nutzen und Schreibschutzregel in CLAUDE.md.
- Modell erfindet Belegstellen: Zitate stichprobenartig gegen den Text prüfen.
- Realnamen und fremde Texte in Prompts; unveröffentlichtes Material an Cloud-APIs.
- Abgabe ohne Angabe der KI-Nutzung, obwohl die Prüfungsordnung sie verlangt.

**Testmöglichkeiten:** Probe-Text mit bekannten Figuren (erwartete Dateiliste vorab festlegen); F5-Entwicklungsfenster für die Extension; Git-Diff nach jedem Befehl; Token-Zählung/Kosten in der Anthropic-Konsole; die Language-Model-API-Seite rät von Integrationstests mit der API wegen Ratenlimits ab, daher Modellaufruf in Tests ersetzen (Mock).
