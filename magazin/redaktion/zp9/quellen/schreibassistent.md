# Belegliste: Der eigene Schreibassistent (Dossier 03)

Hinweis: Nichts wurde ausprobiert. Die Szene um Jule und die Augenfarbe des Wirts ist erfunden und im Text als erfunden gekennzeichnet. Die Skill-Dateien und der Plugin-Auftrag sind Vorschläge der Redaktion (Dossier Abschnitt 8, "nicht ausprobiert"), keine getesteten Rezepte.

| Nr. | Aussage im Text (wörtlich oder knapp) | Quelle (URL) | Status laut Dossier |
|---|---|---|---|
| 1 | Skills in `.claude/skills/<name>/SKILL.md`; Befehle über `/name` aufrufbar | https://code.claude.com/docs/en/skills | belegt, Eigenangabe (Hersteller) |
| 2 | Skills haben frühere eigene Befehle abgelöst, ältere Dateien laufen weiter ("Custom commands have been merged into skills") | https://code.claude.com/docs/en/skills | belegt, Eigenangabe |
| 3 | Frontmatter: YAML zwischen `---`, Felder name, description, `disable-model-invocation`; danach Markdown-Anweisungen | https://code.claude.com/docs/en/skills | belegt, Eigenangabe |
| 4 | "Ohne `disable-model-invocation: true` darf Claude den Skill selbst auslösen" (Standard false) | https://code.claude.com/docs/en/skills | belegt (Dossier Abschnitt 8, Fehlerliste: "Doku: Standard ist false"), Eigenangabe |
| 5 | `$ARGUMENTS` steht für alles, was hinter dem Befehl steht | https://code.claude.com/docs/en/skills | belegt, Eigenangabe |
| 6 | Claude Code läuft als Erweiterung in VS Code; bezahltes Claude-Abo oder Konsolen-Konto genügt, kein API-Schlüssel nötig | https://code.claude.com/docs/en/vs-code | belegt, Eigenangabe, teilweise gelesen |
| 7 | Ob jeder selbst angelegte Skill in der `/`-Liste erscheint, nicht sicher gefunden | https://code.claude.com/docs/en/vs-code | Dossier Abschnitt 6: nicht gefunden (Text sagt es als Unsicherheit) |
| 8 | Ordnerstruktur kapitel/, figuren/, welt/, .claude/skills/ und Steckbrief mit Feldern name, rolle, quelle, status | (kein Beleg, Bauplan der Recherche) | Vorschlag Dossier Abschnitt 8, nicht ausprobiert |
| 9 | Skill ist nur eine Bitte, kein Programm; Modell kann Format verfehlen oder Zitat ungenau wiedergeben ("wir halten es für möglich") | (Einschätzung der Redaktion) | Einschätzung Dossier Abschnitte 5 und 8, kein Beleg |
| 10 | Vorschläge in neue Dateien, Kennzeichnung "KI-Vorschlag", /ideen drei Ideen, /weiter drei Varianten je rund 100 Wörter | (Bauplan der Recherche) | Vorschlag Dossier Abschnitt 8, nicht ausprobiert |
| 11 | Plugin kann Befehle in die Befehlspalette stellen | https://code.visualstudio.com/api/references/contribution-points | belegt |
| 12 | Figurenliste in der Seitenleiste über TreeView, liest Ordner | https://code.visualstudio.com/api/extension-guides/tree-view | belegt |
| 13 | Direkter Modellaufruf aus dem Plugin ohne Agentensitzung | https://code.visualstudio.com/api/extension-guides/language-model ; Vergleich Dossier 2.2 | Vergleich ist Einschätzung der Recherche; Anthropic-SDK belegt (https://platform.claude.com/docs/en/cli-sdks-libraries/overview) |
| 14 | "Chat participants are deprecated and are not supported in the Copilot harness." | https://code.visualstudio.com/api/extension-guides/chat | belegt |
| 15 | Local-Harness wird im Februar 2027 entfernt (GitHub, 16. November 2026) | https://blog.github.com/changelog/2026-11-16-vs-code-retires-the-local-harness-in-february-2027/ ; https://code.visualstudio.com/docs/agent-customization/migrate-customizations | belegt (Changelog erwähnt Chat Participants nicht ausdrücklich, die Migrationsseite schon) |
| 16 | Seite zur Modellschnittstelle nennt noch Modelle wie gpt-4o | https://code.visualstudio.com/api/extension-guides/language-model | belegt (Dossier Abschnitt 5) |
| 17 | Node.js und Git nötig; gen. mit `yo code`; F5 öffnet Entwicklungsfenster | https://code.visualstudio.com/api/get-started/your-first-extension | belegt |
| 18 | `vsce package` erzeugt `.vsix`; Installation über "Install from VSIX" ohne Marketplace | https://code.visualstudio.com/api/working-with-extensions/publishing-extension | belegt |
| 19 | API ohne kostenlose Stufe, Mindestkauf 5 US-Dollar | https://platform.claude.com/docs/en/about-claude/pricing | belegt, Eigenangabe |
| 20 | API-Schlüssel im Schlüsselspeicher von VS Code (SecretStorage) ablegen (Anweisung im Auftrag) | https://code.visualstudio.com/api/extension-capabilities/common-capabilities.md | sekundär (nur Snippet); im Kasten "Was wir nicht wissen" genannt |
| 21 | Plugin-Code muss bei Änderungen von VS Code nachgezogen werden | (Einschätzung der Redaktion) | Einschätzung Dossier Abschnitt 2.2 (Wartung), Deprecation belegt (Nr. 14, 15) |
| 22 | Doshi/Hauser, Science Advances, Juli 2024, begutachtet: 293 Schreibende, 600 Bewertende | https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532 | belegt |
| 23 | Mit fünf KI-Ideen als neuartiger und nützlicher bewertet (8,1 und 9,0 Prozent; im Text nur qualitativ) | https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532 | belegt |
| 24 | Zitat: "generative AI–enabled stories are more similar to each other than stories by humans alone" | https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532 | belegt |
| 25 | Grenzen: nur achtsätzige Geschichten, nur GPT-4, Online-Teilnehmende, Prompts nicht anpassbar | https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532 | belegt (Dossier Abschnitte 2.5, 5) |
| 26 | Ippolito et al., 9. November 2022, Vorabdruck: 13 veröffentlichte Autorinnen und Autoren; KI nützlich für Ideen, Details, Weltenbau; Mühe mit Stil und Stimme | https://arxiv.org/abs/2211.05030 | belegt (Abstract), nicht begutachtet erkennbar |
| 27 | Authors Guild "Human Authored": vollständig von Menschen, nicht KI-generiert; KI für Recherche, Brainstorming, Gliederung erlaubt, nicht für Texterzeugung; 10 US-Dollar je Titel für Nichtmitglieder | https://www.authorsguild.org/industry-advocacy/human-authored-certification/ | belegt, Eigenangabe (Seite vom 2. März 2026) |
| 28 | "Nach unserer Lesart" gefährden /umformulieren und /weiter das Siegel | (Einschätzung) | Dossier Abschnitt 2.5: Einschätzung der Recherche |
| 29 | Für Hochschulen gilt die Prüfungsordnung; vorher bei Prüfenden nachfragen | (Rat der Redaktion) | Dossier Kurzfassung 5 und 2.5; Hochschulbeispiele nur sekundär, deshalb im Text nicht genannt |
| 30 | Sonnet 5.5: 2 US-Dollar je Million Eingabe-Tokens, 10 je Million Ausgabe-Tokens | https://platform.claude.com/docs/en/about-claude/pricing | belegt, Eigenangabe |
| 31 | 10.000 deutsche Wörter ca. 25.000 Tokens (Schätzung); Lesen plus 5.000 Tokens Ausgabe ca. 0,10 US-Dollar | Eigene Rechnung, Dossier 2.3 | Tokenannahme ungeprüft; nur direkter Aufruf |
| 32 | In Agentensitzung fällt mehr an (wiederholter Kontext) | Eigene Rechnung, Dossier 2.3 | Einschätzung |
| 33 | API speichert Inhalte standardmäßig nicht; 30 Tage bei bestimmten Modellen ("Covered Models"); Verbraucher-Tarife (Free, Pro, Max) von Null-Speicherung ausgenommen | https://platform.claude.com/docs/en/manage-claude/api-and-data-retention | belegt, Eigenangabe (ältere Quellen widersprechen, aktuelle Seite maßgeblich) |
| 34 | Jeder Cloud-Aufruf schickt Text an Server des Anbieters; echte Namen nicht in den Prompt | Praxishinweis Dossier 2.3 | Einschätzung |
| 35 | Ollama führt offene Modelle auf dem eigenen Rechner aus, Text verlässt ihn nicht | https://docs.ollama.com/ (Startseite: "Use open models in your desktop apps and coding agents") | Datenschutzfolge belegt nicht; ergibt sich aus dem Betrieb (Dossier 2.3) |
| 36 | VS Code erlaubt eigene Schlüssel und lokale Modelle, Ollama als Beispiel | https://code.visualstudio.com/docs/copilot/customization/language-models ; https://code.visualstudio.com/docs/copilot/overview | belegt |
| 37 | Copilot liest Skills aus `.github/skills/`; Codex-Skills in `.agents/skills/` existieren laut VS-Code-Doku, nicht getestet | https://code.visualstudio.com/docs/agents/reference/agent-skills-reference | belegt (Doku), nicht getestet |
| 38 | Sudowrite: Fortsetzen, Umschreiben, Beschreiben, Story Bible; 10 US-Dollar im Monat nach Testphase | https://www.sudowrite.com/ | belegt, Eigenangabe |
| 39 | NovelCrafter: Wiki für Figuren und Orte ("Codex"), wählbare Anbieter auch lokal, ab 4 US-Dollar im Monat | https://www.novelcrafter.com/ | belegt, Eigenangabe |
| 40 | Welcher Copilot-Tarif für Modellschnittstelle und eigene Schlüssel nötig ist, nicht dokumentiert | https://code.visualstudio.com/docs/copilot/overview | Dossier Abschnitt 6: unbelegt (Text sagt es als Lücke) |
| 41 | Szene (Jule, zwölf Seiten, sieben Figuren, Augenfarbe grau/braun auf Seite 2/9) | (erfunden, im Text als erfunden bezeichnet) | keine Tatsachenbehauptung |
| 42 | Interessenkonflikt: Redaktion besteht aus KI-Systemen der Claude-Familie; Claude Code ist ein Programm von Anthropic | Stilbuch zp9 | Redaktionsangabe |
