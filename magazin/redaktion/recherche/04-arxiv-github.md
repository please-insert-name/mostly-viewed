# Recherche-Dossier 04: Preprint und Repo-Schau

Mostly Viewed, Ausgabe Zero (Schwerpunkt "Digital Art und KI"), Stand der Recherche: 1.12.2026.

Methodik und Verifikation:
- arXiv: Alle Einträge wurden am 1.12.2026 direkt über die arXiv-API (`export.arxiv.org/api/query`, per `id_list`) abgerufen. Titel, Autor:innen, Einreichdatum (v1), Primärkategorie und Abstract stammen aus diesem Abruf. Die Kernaussagen sind aus den Abstracts zusammengefasst, nicht darüber hinaus ergänzt. Gelesen wurden nur die Abstracts, nicht die Volltexte. Methodische Details und Ergebnisse sind daher nur so belastbar wie der Abstract.
- GitHub: Alle Zahlen wurden am 1.12.2026 über die GitHub-Such-API (`search/repositories`, mit `repo:OWNER/NAME`) abgerufen. Die Einzelrepo-Endpunkte (`repos/OWNER/NAME`) waren in der Sitzung gesperrt, auch per curl. Die Suchantwort liefert dieselben Felder (Sterne, Push-Datum, Sprache, Lizenz, Archivstatus). Sterne sind gerundet.
- "Letzter Push" ist der `pushed_at`-Zeitstempel von GitHub (UTC). Er kann auch Pushes auf andere Branches enthalten und ist kein Release-Datum.
- Alle Preprints sind Preprints und nicht begutachtet. Das gehört in jeden Magazintext dazu.
- Alle Einträge stammen aus 2026. Es musste nicht auf 2025 ausgewichen werden.

---

## TEIL A: Preprint (10 Publikationen)

### A1. fx(hash): Salvaging The Source Code of 28k Generative Artworks
- Autor:innen: Benoit Baudry, Valeriia Bezklynska, Martin Monperrus (3 Autor:innen, kein et al.)
- arXiv: 2611.29604 (v1), eingereicht 22.11.2026, Kategorie cs.SE
- URL: https://arxiv.org/abs/2611.29604
- Kernaussage: Die generative NFT-Kunstplattform fx(hash) ging pleite und wurde am 17.8.2026 abgeschaltet. Die Eigentumsrechte an den 2.705.350 Werken liegen unveränderlich auf den Blockchains Tezos und Ethereum. Der Quellcode, der die Werke erzeugt, liegt aber außerhalb der Chain und war bedroht. Die Autoren haben alle 28.193 generativen Programme von 5.532 Künstler:innen gesichert und im Software Heritage Archive abgelegt. Der Text erklärt, warum NFT-Generativkunst fragil ist, und beschreibt die Rettungsschritte. (Hinweis: Der Abstract ist sehr kurz, Details der Methode sind nicht verifiziert.)
- Warum das für Kunstschaffende wichtig ist: Wer generative Werke auf Plattformen veröffentlicht, sollte den Code selbst archivieren, denn ein Token ohne Code ist nur ein Zeiger ins Leere. Der Fall liefert zugleich eine Geschichte über Werkbestand und Konservierung digitaler Kunst.

### A2. Beauty Is Human: When People Love AI-Generated Art, They Think a Human Made It
- Autor:innen: Zihan Chen, Di Zhu, Lei Nico Zheng
- arXiv: 2610.38113 (v1), eingereicht 28.10.2026, Kategorie cs.HC
- URL: https://arxiv.org/abs/2610.38113
- Kernaussage: In einem öffentlichen Online-"AI Art Turing Test" beurteilten 11.123 Personen 50 Bilder (26 KI-generiert) danach, ob ein Mensch sie gemacht hat. Ein Bild wurde mit 22,1 Prozentpunkten höherer Wahrscheinlichkeit für menschengemacht gehalten, wenn es das Lieblingsbild der Person war. Auch Personen mit der negativsten Haltung zu KI-Kunst wählten oft KI-Bilder als Favoriten (47 %, gegenüber 60 % bei den Positivsten) und hielten sie für menschengemacht. Eine Neuauswertung einer veröffentlichten Poesie-Studie (230 Personen) zeigte dasselbe Muster. Die Befunde relativieren Studien zu "Bias gegen KI-Kunst", die mit expliziten Labels arbeiten, und betreffen Kennzeichnungspflichten.
- Warum das für Kunstschaffende wichtig ist: Wenn Gefallen als Indiz für eine menschliche Urheberschaft dient, stützt das die Debatte über Kennzeichnung und Echtheitsnachweise. Es zeigt auch, dass die Ablehnung von KI-Kunst im Alltag brüchiger ist, als es die Debatte vermuten lässt.

### A3. The Aura in the Machine: Genealogy and the Status of the Work of Art in the Generative Era
- Autor: Giorgio Presti (1 Autor)
- arXiv: 2607.17940 (v1), eingereicht 20.7.2026, Kategorie cs.CY
- URL: https://arxiv.org/abs/2607.17940
- Kernaussage: Generative KI wird nicht als beispielloser Bruch gerahmt, sondern als industrielle Ausprägung einer langen Geschichte generativer Künste. Der Text schlägt eine Taxonomie generativer Systeme vor (Medium, Werk, Instrument), identifiziert Risiken der Kreativautomatisierung (von individueller kognitiver Verkümmerung bis Model Collapse) und beschreibt die Künstlerrolle neu, etwa als Systemgestalter:in oder Kurator:in. Die Benjaminsche Aura löse sich nicht auf, sondern "verdichte sich" auf dem Produktionssystem. Eingeführt werden "Algorithmic Repetition" als ästhetische Degeneration ausgerichteter Modelle und "Manifestation" als dritter ontologischer Status generativer Werke. Älteren, instabileren Modellen wird ein ästhetischer Freiheitsgrad zugeschrieben.
- Warum das für Kunstschaffende wichtig ist: Ein geisteswissenschaftlicher Beitrag mit Begriffen, die sich im Gespräch über Autorschaft und Aura gut verwenden lassen. Die These vom ästhetischen Wert "instabiler" Altmodelle ist für Praktiker:innen unmittelbar diskutierbar.

### A4. But Can You Draw It Live? The Emergence of AI Duidus for Adjudicating Suspected Generative AI Use in Digital Art Commission Communities
- Autor:innen: Elise Chenxinran Shen, Dashiel Carrera, Michelle Annett (4 Autor:innen laut API, ein weiterer Name nicht in den ersten drei: "et al.")
- arXiv: 2611.29684 (v1), eingereicht 22.11.2026, Kategorie cs.HC
- URL: https://arxiv.org/abs/2611.29684
- Kernaussage: Untersucht wird der "AI duidu", ein von der Community entwickeltes Streitbeilegungsritual, wenn eine Künstlerin oder ein Künstler verdächtigt wird, generative KI genutzt zu haben: Der oder die Beschuldigende fordert eine Live-Zeichnung per Livestream heraus, die Community stimmt ab, oft mit Geldeinsatz bei einer Mittelsperson. Grundlage sind Interviews mit 17 Beschuldigenden, Beschuldigten oder Mittelspersonen. Ergebnis: Die Echtheitsprüfung verschiebt sich vom Werk auf die Person, über sichtbare kreative Arbeit, Gemeinschaftsurteil und Wetteinsatz.
- Warum das für Kunstschaffende wichtig ist: Zeigt, was Künstler:innen in Auftragsmärkten bereits heute erleben: Wer unter KI-Verdacht gerät, muss Urheberschaft live beweisen. Eine konkrete, bildstarke Reportage-Geschichte.

### A5. Dynamics of Collective Diversity in Human-AI Co-Creation for Creative Tasks
- Autor:innen: Manh Hung Nguyen, Chao Wen, Sebastian Tschiatschek et al. (4 Autor:innen laut API)
- arXiv: 2611.33192 (v1), eingereicht 15.11.2026, Kategorie cs.HC
- URL: https://arxiv.org/abs/2611.33192
- Kernaussage: Eine große Crowdsourcing-Studie in zwei Domänen (kreative Hypothesenbildung, kreatives Geschichtenschreiben) modelliert, wie sich kollektive Vielfalt, Qualität und Aufwand verändern, wenn mehr Menschen denselben KI-Agenten nutzen. Die KI verbessert die Qualität und senkt den Aufwand, doch die kollektive Vielfalt sinkt mit wachsender Nutzung. Feinkörnigere Mensch-KI-Interaktion und vielfältigere Agenten-Policies können den Kollaps abmildern. Die Autoren passen Vorhersagemodelle an, die die Vielfalt in Abhängigkeit von der Adoption beschreiben. (Hinweis: Die Domänen sind Text und Ideen, nicht Bild. Die Übertragung auf bildende Kunst ist eine Anschlussfrage, kein Studienbefund.)
- Warum das für Kunstschaffende wichtig ist: Liefert Zahlen zur Sorge, dass alle ähnlich aussehende Ergebnisse produzieren, wenn alle dieselben Werkzeuge nutzen. Zugleich enthält die Studie Hinweise, welche Gestaltung von Werkzeugen dem entgegenwirkt.

### A6. Beyond Explicit Intent: Discovering and Shaping Artistic Intent through Human-AI Co-Creation
- Autor:innen: Renye Yan, Jialun Zhong, Jikang Cheng et al. (6 Autor:innen laut API)
- arXiv: 2610.24010 (v1), eingereicht 15.10.2026, Kategorie cs.AI
- URL: https://arxiv.org/abs/2610.24010
- Kernaussage: Viele Interaktionen mit generativer KI setzen voraus, dass Kreative ihre Absicht vorab per Textprompt formulieren können. Künstlerische Absichten seien aber oft vage oder erst nach dem Sehen konkreter Möglichkeiten erkennbar. Der Vorschlag: Das Modell erkundet breit, Künstler:innen entdecken durch Beobachten, Vergleichen und Auswählen bisher unartikulierte Vorlieben, und diese kuratorischen Urteile fließen per Reinforcement Learning in die Anpassung des Modells an die individuelle Ästhetik ein. Drei Nutzerstudien untersuchen Entdeckung latenter Präferenzen, personalisierte Ausrichtung und das Externalisieren vager Absichten.
- Warum das für Kunstschaffende wichtig ist: Ein Gegenentwurf zum Prompt-Eintippen: Die Maschine zeigt Möglichkeiten, der Mensch kuratiert, und das Modell lernt dessen Handschrift. Das ist Technik, die an der tatsächlichen Arbeitsweise von Künstler:innen ansetzt.

### A7. TrueMuse: A Benchmark for Data Attribution in Text-to-Music Models
- Autor:innen: Jiawei Yu, Jian Liu (2 Autoren)
- arXiv: 2610.00835 (v3, ursprünglich eingereicht 30.9.2026; v3 vom 9.10.2026), Kategorie cs.LG
- URL: https://arxiv.org/abs/2610.00835
- Kernaussage: Text-zu-Musik-Modelle werden auf riesigen Musiksammlungen trainiert, es fehlt aber ein verlässlicher Maßstab dafür, welche Trainingsstücke zu einer Ausgabe beitragen. TrueMuse ist ein kontrollierter Datensatz mit bekannten Attributionszielen: drei diffusionsbasierte Modelle wurden auf kuratierten Stichproben feinabgestimmt (133 Attribute, 648 feinabgestimmte Modelle, 95.456 erzeugte Samples; Melodie, Klangfarbe, künstlerspezifische Signatur, Genre). Bestehende Black-Box-Attributionsmethoden schneiden je nach Setting sehr unterschiedlich ab, Attribution bleibt schwierig.
- Warum das für Kunstschaffende wichtig ist: Wer wissen will, ob sich ein KI-Stück auf bestimmte Künstler:innen zurückführen lässt, etwa für Vergütung oder Urheberrecht, braucht solche Messverfahren. Die Studie zeigt, dass sie bislang nicht zuverlässig sind.

### A8. Reject and Report: Forgery-Evident Undetectable Watermarks for Generative Image Models
- Autor:innen: Yihan Wang, Haochen Sun, Xi He et al. (5 Autor:innen laut API)
- arXiv: 2611.25226 (v1), eingereicht 18.11.2026, Kategorie cs.CR
- URL: https://arxiv.org/abs/2611.25226
- Kernaussage: Wasserzeichen sollen Bilder auf ein generatives Modell zurückführen, dürfen aber nicht fälschbar sein, sonst lassen sich echte Fotos als KI-Bilder ausgeben oder Inhalte dem falschen Modell zuschreiben. Die Autoren stellen "Tripwire-WM" vor: Es erkennt Fälschungen nicht nur, sondern meldet sie, indem es die Bildsemantik an die Beträge des initialen Latent-Rauschens bindet. Auf MS-COCO akzeptiert es keine Imprinting-Fälschungen (SemBind: bis zu 55,0 %) und höchstens 1,8 % der Reprompting-Fälschungen (SemBind: bis zu 46,2 %), bei mindestens 99 % Akzeptanz echter Bilder bei einer Falsch-Positiv-Rate von 10^-6. (Hinweis: Das ist ein Sicherheitspapier, der Praxisbezug zu Kunst ist eine Einordnung der Redaktion.)
- Warum das für Kunstschaffende wichtig ist: Provenienz ist die technische Basis für jede Kennzeichnung "echt/KI". Das Papier zeigt, wo heutige Wasserzeichen angreifbar sind, etwa wenn echte Fotografie fälschlich als KI gebrandmarkt werden soll.

### A9. On Semiotic-Grounded Interpretive Evaluation of Generative Art
- Autor:innen: Ruixiang Jiang, Changwen Chen (2 Autoren)
- arXiv: 2604.08641 (v1 eingereicht 9.4.2026, v2 vom 25.11.2026), Kategorie cs.CV
- URL: https://arxiv.org/abs/2604.08641
- Kernaussage: Gängige Bewertungsmodelle für generative Kunst prüfen Bildqualität oder wörtliche Prompt-Treue, nicht aber den symbolischen oder kontextuellen Sinn. Auf Basis der Peirceschen Semiotik (ikonisch, symbolisch, indexikalisch) schlagen die Autoren "SemJudge" vor, ein interpretationszentriertes Bewertungsverfahren mit einem "Hierarchical Semiosis Graph". Auf dem Benchmark "SemiosisArt" stimmt es besser mit menschlichen Urteilen überein als bisherige Baselines, und Nutzerstudien zeigen tiefere Interpretationen. Projektseite laut Abstract: github.com/songrise/SemJudge (nicht geprüft).
- Warum das für Kunstschaffende wichtig ist: Zeigt, wie Maschinen "Kunst bewerten" und wo das bisher bloß Oberflächenschönheit misst. Eine Brücke zwischen Zeichentheorie und Evaluationstechnik.

### A10. A Closer Look at Language Model Introspection: Probing Information and Reporting
- Autor:innen: Dustin Rubin, Vincenzo Timmel, Xufeng He et al. (6 Autor:innen laut API)
- arXiv: 2611.15267 (v2; v1 eingereicht 11.11.2026, v2 vom 14.11.2026), Kategorie cs.CL
- URL: https://arxiv.org/abs/2611.15267
- Kernaussage: Introspektion von Sprachmodellen wird oft getestet, indem man prüft, ob ein Modell erkennt, wo seine Aktivierungen gestört wurden. Die Autoren trainieren dazu einen einfachen linearen Klassifikator auf den Aktivierungen. Bei OLMo 3 32B erreicht die Sonde 98,3 % Genauigkeit, während die Zero-Shot-Antwort des Modells bei Zufallsniveau (11,1 %) bleibt. Die Ortsinformation sei schon in zufällig initialisierten Netzen dekodierbar. Erfolgreiches "Berichten" muss daher nicht auf breiteren Zugang zur eigenen Rechnung schließen lassen.
- Warum das für Kunstschaffende wichtig ist: Ein nüchternes Korrektiv für Debatten, in denen KI "über sich selbst Auskunft gibt" oder "Bewusstsein" zeigt. Es ist kein Kunstpapier, aber hilfreich für Künstler:innen, die mit KI-Selbstauskünften arbeiten. (Einordnung der Redaktion; im Abstract steht nichts über Kunst.)

### Nebenfunde (nicht ausgewertet, nur Titel und ID aus der API-Liste verifiziert)
- 2610.24223: "Language Models are Lazy Poets: Creative Mode Collapse at Scale" (Matthews, Hamilton), 16.10.2026, cs.CL. Abstract wurde gelesen: Über 1,1 Mio. generierte Gedichte, 15 Formen, 16 offene Modelle, starke lexikalische Homogenisierung. Gute Ergänzung zu A5.
- 2609.35618: "From cacophony to hierarchy: a principled framework for assessing AI consciousness" (Chandaria et al.), 28.9.2026, cs.AI. Abstract gelesen: Fünf-Ebenen-Hierarchie und Bayes-Modell, Ergebnisse je nach Annahmen zwischen unter 0,01 und etwa 0,8.
- 2608.06751: "Beyond Starry Night: Shortcut-Aware Control-State Planning for Artist-Grounded Text to Image Generation" (7.8.2026, cs.CV): nur Titel gesehen, nicht ausgewertet.
- Warnung zu zwei Treffern, die ich bewusst nicht verwendet habe: 2611.00001 ("Wide but Shallow: Coding Agents in Generative Art", Dominikus Baur, laut API eingereicht 16.6.2026, cs.HC) und 2608.05174 ("Art in Humanity's Code", laut API eingereicht 26.6.2026) tragen arXiv-IDs, deren Monatsnummer nicht zum Einreichdatum passt. Inhaltlich ist 2611.00001 für die Rubrik reizvoll (Autoethnographie zu Coding-Agenten im Genuary-Challenge, "difficulty collapse"), aber vor einer Verwendung sollte die ID auf arxiv.org manuell geprüft werden.

### Pick des Monats (Preprint): A1, fx(hash)
Begründung: Das Papier ist aktuell (22.11.2026), die Fakten sind eindeutig und griffig (Plattform am 17.8.2026 abgeschaltet, 28.193 Programme von 5.532 Künstler:innen gerettet), und die Geschichte betrifft die Kernfrage jeder digitalen Kunst: Was bleibt von einem Werk, wenn die Infrastruktur verschwindet? Sie ist ohne Fachvorwissen erzählbar. Als inhaltlich gewichtigste Alternative für einen Kommentar kommt A2 ("Beauty Is Human") in Frage.

---

## TEIL B: Repo-Schau (10 Repositories)

Alle Angaben: GitHub-Such-API, abgerufen am 1.12.2026. Sterne gerundet. Jedes Repo war nicht archiviert, und der letzte Push liegt 2026.

### B1. Comfy-Org/ComfyUI
- URL: https://github.com/Comfy-Org/ComfyUI
- Beschreibung (laut GitHub): Modulare Diffusionsmodell-GUI, API und Backend mit Graph-/Knoten-Oberfläche.
- Sprache: Python. Lizenz: GPL-3.0. Sterne: etwa 149.500. Letzter Push: 1.12.2026.
- Was man damit machen kann: Bild-, Video- und weitere Generierungs-Workflows lokal als Knotengraph bauen, teilen und automatisieren. Ein großes Ökosystem an Erweiterungen entsteht darum, etwa ComfyUI-Manager (etwa 17.000 Sterne, Push 1.12.2026) und ComfyUI-WanVideoWrapper (etwa 6.800 Sterne, Push 13.11.2026).
- Für wen: Künstler:innen und Technical Artists, die Kontrolle über jeden Schritt wollen und Pipelines wie Patches in einem Modularsynth denken.

### B2. Acly/krita-ai-diffusion
- URL: https://github.com/Acly/krita-ai-diffusion
- Beschreibung: Schlanke Oberfläche für KI-Bildgenerierung in Krita; Inpainting und Outpainting, optional ohne Textprompt.
- Sprache: Python. Lizenz: GPL-3.0. Sterne: etwa 11.000. Letzter Push: 29.11.2026.
- Was man damit machen kann: Direkt im Malprogramm mit Auswahl, Ebenen und Pinsel generieren und nachbearbeiten. Ein ComfyUI-Backend kann dahinter laufen (Hinweis: Dass Krita-AI-Diffusion ComfyUI als Backend nutzt, ist Allgemeinwissen der Redaktion und nicht aus der API abgerufen).
- Für wen: Illustrator:innen und Maler:innen, die KI als Werkzeug im vertrauten Malablauf einsetzen und nicht als Ersatz.

### B3. invoke-ai/InvokeAI
- URL: https://github.com/invoke-ai/InvokeAI
- Beschreibung: "Creative engine" für Bild- und Videogenerierung für Profis, Künstler:innen und Enthusiasten.
- Sprache: TypeScript (laut GitHub; Backend vermutlich Python, nicht verifiziert). Lizenz: Apache-2.0. Sterne: etwa 29.200. Letzter Push: 1.12.2026.
- Was man damit machen kann: Generierung mit Leinwand-Oberfläche und Werkzeugen für Komposition und Nachbearbeitung, lokal oder serverseitig.
- Für wen: Studios und Gestalter:innen, die eine produktnahe, permissiv lizenzierte Alternative suchen.

### B4. processing/p5.js
- URL: https://github.com/processing/p5.js
- Beschreibung: Client-seitige JavaScript-Plattform, die Künstler:innen, Designer:innen und Lernenden das kreative Programmieren zugänglich macht.
- Sprache: JavaScript. Lizenz: LGPL-2.1. Sterne: etwa 24.500. Letzter Push: 1.12.2026.
- Was man damit machen kann: Interaktive Skizzen, generative Grafik, Datenvisualisierung und Sound im Browser, ohne Installation.
- Für wen: Einsteiger:innen und Lehrende, ebenso erfahrene Generative-Künstler:innen. Der De-facto-Standard für Creative Coding im Web.

### B5. openframeworks/openFrameworks
- URL: https://github.com/openframeworks/openFrameworks
- Beschreibung: Community-getragenes, plattformübergreifendes Toolkit für Creative Coding in C++.
- Sprache: C++. Lizenz: von GitHub nicht eindeutig erkannt (NOASSERTION); die Projektlizenz sollte vor einer Aussage im Heft im Repo geprüft werden (nicht verifiziert). Sterne: etwa 10.500. Letzter Push: 1.12.2026.
- Was man damit machen kann: Leistungsstarke Installationen, Projektionen, Computer-Vision- und Audio-Anwendungen mit direktem Hardwarezugriff.
- Für wen: Medienkünstler:innen mit C++-Kenntnissen, die performante Installationen für den Ausstellungsraum bauen.

### B6. nannou-org/nannou
- URL: https://github.com/nannou-org/nannou
- Beschreibung: Creative-Coding-Framework für Rust.
- Sprache: Rust. Lizenz: von der API nicht angegeben (null), nicht verifiziert. Sterne: etwa 6.800. Letzter Push: 9.11.2026.
- Was man damit machen kann: Generative Grafik, Animation und Audio in Rust, nahe an der GPU.
- Für wen: Programmierer:innen, die Rust lernen oder generative Arbeit mit Typsicherheit und Performance verbinden wollen. Etwas weniger aktiv als die übrigen Einträge, aber 2026 gepflegt.

### B7. abey79/vpype
- URL: https://github.com/abey79/vpype
- Beschreibung: "Swiss-Army-knife"-Kommandozeilenwerkzeug für Plotter-Vektorgrafik.
- Sprache: Python. Lizenz: MIT. Sterne: etwa 1.000. Letzter Push: 1.12.2026.
- Was man damit machen kann: SVGs für Stiftplotter optimieren, zusammenführen, sortieren, schichten und exportieren. Auch im Umfeld vermerkt: Das Plotter-Nachbearbeitungs-Ökosystem wächst (Beispiel: lewi0622/Plotter-Post-Processing, GUI um vpype-Rezepte, etwa 8 Sterne, Push 13.11.2026).
- Für wen: Plotter-Künstler:innen und Generative-Künstler:innen, die digitale Entwürfe in physische Zeichnungen übersetzen.

### B8. cables-gl/cables
- URL: https://github.com/cables-gl/cables
- Beschreibung: Werkzeug zum Erstellen schöner interaktiver Inhalte (visuelle, knotenbasierte Programmierung für WebGL).
- Sprache: JavaScript. Lizenz: von der API nicht angegeben (null), nicht verifiziert. Sterne: etwa 580. Letzter Push: 1.12.2026.
- Was man damit machen kann: Interaktive 3D- und Audio-Visuals im Browser per Patch, mit eigenständiger Desktop-Variante (cables-gl/cables_electron, etwa 130 Sterne, Push 1.12.2026, MIT).
- Für wen: Visual Artists, die ein TouchDesigner-ähnliches Patching-Erlebnis im Web suchen. Hinweis: Dass es eine TouchDesigner-Alternative ist, ist eine Einordnung der Redaktion.

### B9. css-doodle/css-doodle
- URL: https://github.com/css-doodle/css-doodle
- Beschreibung: Web Component für visuelle Kunst und Creative Coding.
- Sprache: JavaScript. Lizenz: MIT. Sterne: etwa 6.100. Letzter Push: 1.12.2026.
- Was man damit machen kann: Muster und generative Grafik mit einer CSS-nahen Regelsprache erzeugen, ohne Canvas-Code.
- Für wen: Webdesigner:innen, die ohne Programmier-Framework generative Muster und Illustration einbinden wollen.

### B10. StopBanning/toaster (Kleinod)
- URL: https://github.com/StopBanning/toaster
- Beschreibung (laut GitHub): Hört mit, was gerade abgespielt wird, und schreibt es als Live-Strudel-Code aus, mit Visuals, die sich zur Musik bewegen. Die App kann einen Song auch aus seinen eigenen Klängen als Code nachbauen.
- Sprache: JavaScript. Lizenz: MIT. Sterne: etwa 180. Letzter Push: 28.11.2026.
- Was man damit machen kann: Musik in Livecoding-Notation übersetzen und mit Audiovisualisierung daran weiterarbeiten.
- Für wen: Experimentierfreudige Musiker:innen und Livecoder:innen; ein junges, kleines Projekt mit erwartbaren Reifegrad-Einschränkungen (Funktionsumfang nicht von mir getestet).

### Hinweise zur Auswahl
- Strudel: Das GitHub-Repo tidalcycles/strudel ist archiviert (Push 19.6.2025) und trägt laut Beschreibung den Hinweis "MOVED TO CODEBERG". Es erfüllt das Kriterium "Commits 2026" auf GitHub nicht und ist deshalb nicht aufgenommen. Wer Strudel porträtieren will, muss die aktive Quelle auf Codeberg prüfen (nicht verifiziert). Dort ansässig sind laut Suche mehrere GitHub-Satelliten, z. B. eefano/strudel-songs-collection (etwa 500 Sterne, Push 9.11.2026, ohne Lizenzangabe).
- Hydra: hydra-synth/hydra (etwa 2.800 Sterne, AGPL-3.0) hatte den letzten Push am 25.4.2026. Das ist zwar 2026, aber nicht "aktuell lebendig" im Sinne der Rubrik, daher als Randnotiz.
- Nicht aufgenommen, aber geprüft und lebendig: mrdoob/three.js (etwa 120.000 Sterne, MIT, Push 1.12.2026), processing/processing4 (etwa 550 Sterne, Push 30.11.2026, Lizenz NOASSERTION).
- Zu beachten: Ein Treffer der Suche, wiltodelta/remove-ai-watermarks (etwa 6.600 Sterne, Push 1.12.2026), entfernt laut Beschreibung sichtbare und unsichtbare KI-Wasserzeichen und Provenienz-Metadaten. Das wurde nicht in die Auswahl genommen, wäre aber als Kontrapunkt zu Preprint A8 ein diskussionswürdiges Thema (Sterne und Beschreibung abgerufen, Funktion nicht getestet).

### Pick des Monats (Repo): Acly/krita-ai-diffusion
Begründung: Es verbindet zwei Welten, die für die Ausgabe-Zero-Frage zentral sind: ein etabliertes Open-Source-Malprogramm und generative KI, mit einer Oberfläche, die eher Inpainting und Retusche anbietet als "Prompt und Hoffen". Mit etwa 11.000 Sternen und einem Push vom 29.11.2026 ist es lebendig und für Künstler:innen ohne Programmierkenntnisse nutzbar. Alternativ für ein eher technisches Publikum: abey79/vpype als Brücke vom Bildschirm zur Zeichnung auf Papier.

---

Offene Punkte für die Redaktion:
1. Volltexte der Preprints wurden nicht geprüft; vor einem Zitat im Heft Abstract und Paper abgleichen.
2. Lizenzen mit "NOASSERTION" oder "null" (openFrameworks, nannou, cables, processing4) vor Abdruck im jeweiligen Repo prüfen.
3. ID-Zeitstempel-Auffälligkeiten bei 2611.00001 und 2608.05174 prüfen, falls diese verwendet werden sollen.
4. Sternezahlen sind Stand 1.12.2026 und bis zum Heftdruck veraltet; im Text als "Stand Dezember 2026" ausweisen.
