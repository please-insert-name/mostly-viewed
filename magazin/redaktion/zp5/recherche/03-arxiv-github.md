# Recherche-Dossier ZP5: Preprint & Repo-Schau

**Magazin „Mostly Viewed“, Ausgabe Zero Point Five (Gaming und KI), Dezember 2026**
**Abrufdatum: 3. Dezember 2026** (alle Daten und Zahlen an diesem Tag an der Quelle abgerufen)

## Methode und Vorbehalte

- **Teil A (arXiv):** Abfragen der arXiv-API (`export.arxiv.org/api/query`, sortiert nach Einreichdatum absteigend) per curl, mit Pausen von mindestens 3 Sekunden und Wiederholung bei leeren Antworten. Gesucht wurde u. a. nach „video game“+„language model“, „game development“+LLM, playtesting, „world model“+game, „procedural content generation“, NPC+„large language model“, Pokemon, Minecraft+LLM, Esports, cheating/anti-cheat, „Steam reviews“, „game developers“+generative AI, „game agents“+benchmark. Aus den Treffern wurden 12 Kandidaten gewählt und **per `id_list`-Abfrage einzeln verifiziert**: Titel, Autor:innen, ID, Einreichdatum v1 (Feld `published`), Primärkategorie und Abstract stammen aus dieser Abfrage. Die Abstracts stehen im Wortlaut (Whitespace normalisiert).
- **Nur Abstracts gelesen.** Volltexte wurden nicht geöffnet. Alle Aussagen zu Methoden und Ergebnissen sind daher Aussagen des Abstracts, nicht überprüfte Befunde. Preprints sind in der Regel nicht begutachtet (sofern nicht der arXiv-Kommentar anderes sagt, dann ist es vermerkt).
- Bei Einträgen mit mehreren Versionen ist der Abstract der jeweils aktuellen Version zitiert, das Datum ist v1.
- **Teil B (GitHub):** Suche über die GitHub-Such-API (`gh api search/repositories`, nach Sternen sortiert, mit Filter `pushed:`). Die Einzelrepo-Endpunkte sind für diese Sitzung gesperrt (HTTP 403), daher wurden die Metadaten jedes Kandidaten über `q=repo:OWNER/NAME` in der Such-API abgerufen (Sterne, Sprache, Lizenz, `pushed_at`, `created_at`, archiviert, Beschreibung). READMEs wurden über `raw.githubusercontent.com` gelesen; bei VCMI (README-Dateiname dort nicht abrufbar) über WebFetch der GitHub-Seite (zusammengefasste Wiedergabe, nur Einleitung, Anforderungen, Lizenz).
- Kennzeichnung: **(L)** = README gelesen, **(S)** = nur Repo-Beschreibung. Hier ist bei allen 12 Kandidaten (L) vermerkt; bei VCMI nur über eine WebFetch-Zusammenfassung (L, eingeschränkt).
- **Nichts wurde ausprobiert**: Es wurde keine Software installiert oder ausgeführt, keine Demo gespielt, keine Behauptung der READMEs (Nutzerzahlen, Leistung) überprüft.
- Sternzahlen sind Momentaufnahmen vom 3.12.2026 und ändern sich.
- Zeiten sind UTC.

---

# TEIL A: Preprint (arXiv)

Zwölf Kandidaten, aus denen die Redaktion 8 auswählt. Sortierung: erst Agenten/Benchmarks, dann Menschen und Branche, dann Weltmodelle, Kurioses, Cheating. Anschließend fünf Reserve-Treffer (verifiziert, aber nur kurz).


## A1. Multimodal LLMs Know the Game but Assume the Real World

- **arXiv-ID:** 2611.28745 (aktuelle Version 2611.28745v1)
- **Link:** https://arxiv.org/abs/2611.28745
- **Autor:innen:** Jianxin Gao, Bohan Chen, Runze Li, Qi Zhang (4)
- **Einreichdatum v1:** 2026-11-21 (letzte Aktualisierung 2026-11-21)
- **Primärkategorie:** cs.CL
- **arXiv-Kommentar:** 32 pages, 12 figures, 26 tables. Code: https://github.com/GaoJianXin05/RuleCraft ; data and model answers: https://huggingface.co/datasets/GGjx/RuleCraft

**Zusammenfassung (nach Abstract):** Die Autor:innen stellen RuleCraft vor: 1.240 Bildfragen zu 155 Minecraft-Regeln, deren Ergebnisse in der Spiel-Engine verifiziert wurden. Jede Frage wird dreifach gestellt (als Text, am Bild mit genanntem Spiel, am nackten Bild). Sechs „weit verbreitete“ multimodale Modelle kennen laut Abstract die Regeln und erkennen das Spiel, beantworten das nackte Bild aber nach der Physik der realen Welt. Das Nennen des Spiels erhöht die Genauigkeit bei Regeln, in denen das Spiel von der Realität abweicht, um 8,2 bis 19,8 Punkte (Hauptsatz) bzw. 33,8 bis 52,7 Punkte (schwieriger Stresstest-Satz). Das Muster tritt auch in zwei weiteren Spielen auf; ein neutraler Satz, der nach den Regeln der gezeigten Welt fragt, schließt einen großen Teil der Lücke.

**Was der Abstract NICHT sagt:** Nennt die sechs Modelle nicht; keine absoluten Genauigkeitswerte; nicht, welche zwei weiteren Spiele; nicht, wie die Fragen ausgewählt wurden. Nur Abstract gelesen.

**Warum das für Laien interessant ist:** Ein KI-Modell „weiß“, dass in Minecraft anderes gilt als in der Wirklichkeit, und rechnet trotzdem mit Schwerkraft und Co., sobald es nur ein Bild sieht.

**Abstract (Original):**

> Multimodal large language models can state the rules of a video game, but do they apply them when they only see the game? We introduce RuleCraft, 1,240 image questions over 155 Minecraft rules with outcomes verified in the game engine, each asked in text, on the image with the game named, and on the bare image. Six widely used models know the rules and recognize the game, yet answer the bare image by real-world physics: naming the game raises their accuracy on rules where the game departs from reality by 8.2-19.8 points on a main set and by 33.8-52.7 on a hard stress-test set. Their errors pick the real-world outcome, the gap is largest where the game leaves a scene unchanged, and reasoning traces state the game's rule, then answer by reality. On the main set, naming the game mostly swaps the real-world default for the game's. The pattern holds with reasoning, recurs in two more games, and persists on questions the models themselves take to be about the game; one neutral sentence asking for the rules of the world shown recovers much of the gap. Evaluations that name the game measure knowledge of its rules, not world selection.

---

## A2. Coding4Games: Can Modern Coding Agents Play Modern Video Games?

- **arXiv-ID:** 2611.31974 (aktuelle Version 2611.31974v1)
- **Link:** https://arxiv.org/abs/2611.31974
- **Autor:innen:** Shifang Zhao, Haoyu Wang, Yuyang Yin et al. (13 Autor:innen insgesamt)
- **Einreichdatum v1:** 2026-11-24 (letzte Aktualisierung 2026-11-24)
- **Primärkategorie:** cs.AI
- **arXiv-Kommentar:** Project Page: https://coding4game.github.io/

**Zusammenfassung (nach Abstract):** Coding4Games ist ein Benchmark, der prüft, ob Coding-Agenten eigenständige Programme entwickeln können, die moderne Spiele über visuelle Beobachtungen und Standardeingaben spielen, und zwar ohne Sprachmodell-Aufrufe während des Spiels. Er umfasst 15 Spiele, trennt Entwicklung (Sandbox, iterative Programmentwicklung) und Test (eingefrorenes Programm) und bewertet Ergebnis und Prozess. Das beste Programm je Spiel übertrifft die stärkste GUI-Baseline in 13 der 15 Spiele und gleicht sie in einem aus; der menschliche Spieler schlägt alle Agenten in 10 Spielen. Zusätzlich wird der Einfluss von Entwicklungsbudgets untersucht.

**Was der Abstract NICHT sagt:** Nennt weder die 15 Spiele noch die getesteten Agenten/Modelle, keine Punktzahlen, keine Angabe zum Menschen (wie viele, wie geübt). Nur Abstract gelesen.

**Warum das für Laien interessant ist:** Statt bei jedem Zug neu zu „denken“, schreibt die KI sich einen Spielbot, und am Ende gewinnt in 10 von 15 Spielen trotzdem noch der Mensch.

**Abstract (Original):**

> Games, especially modern AAA games, challenge language models to perceive complex scenes, control actions, and make decisions over long horizons. Existing game benchmarks primarily test language models as computer-use agents that query a language model throughout play, incurring repeated inference cost and, in real-time games, acting while the environment continues to evolve. We ask whether coding agents can learn from game interaction to develop standalone game-playing programs that run without language model inference. We thus introduce Coding4Games, a benchmark for evaluating whether coding agents can develop standalone programs that play modern games through visual observations and standard game inputs. Coding4Games has three defining features: 1) Diverse Modern Games, covering 15 games with diverse visual, strategic, and control demands; 2) Development-Test Separation, in which a coding agent uses a sandbox and the standard player interface to iteratively develop a program, after which the selected program is frozen and independently tested without language-model inference; and 3) Outcome and Process Evaluation, which measures not only game performance and reliability but also how agents use feedback, revise programs, and resolve problems during development. Across 15 games, the best program per game outscores the strongest GUI baseline on 13 and ties it on one. The human player outscores all agents on 10 games. We additionally examine the effects of development budgets. Coding4Games evaluates whether coding agents can turn their understanding of complex interactive environments into programs that work reliably on their own.

---

## A3. From Watching to Playing: Auto-Playing Video Games with a Self-Constructed Code World Model

- **arXiv-ID:** 2611.35702 (aktuelle Version 2611.35702v1)
- **Link:** https://arxiv.org/abs/2611.35702
- **Autor:innen:** Yao Tong, Jiaxin Qi, Yan Cui, Yuhua Zheng, Jianqiang Huang (5)
- **Einreichdatum v1:** 2026-11-26 (letzte Aktualisierung 2026-11-26)
- **Primärkategorie:** cs.AI
- **arXiv-Kommentar:** keiner

**Zusammenfassung (nach Abstract):** PlaySmith ist ein Agenten-Gerüst, das aus visuellem Spielverlauf drei Module baut (Beobachter, Vorhersager, Controller) und so ein selbst konstruiertes „Code-Weltmodell“ erzeugt, damit nicht bei jedem Schritt ein Vision-Sprachmodell (VLM) befragt werden muss. Auf acht 2D-Browserspielen erreicht PlaySmith laut Abstract „wettbewerbsfähige“ Punktzahlen gegenüber direktem VLM-Spiel mit demselben Backbone, verbraucht in den Auswertungsepisoden keine VLM-Tokens und senkt die mittlere Latenz pro Schritt von 4,526 auf 0,293 Sekunden.

**Was der Abstract NICHT sagt:** Keine konkreten Punktzahlen, keine Spielnamen, kein Modellname für das Backbone; „wettbewerbsfähig“ ist nicht beziffert. Nur Abstract gelesen.

**Warum das für Laien interessant ist:** Die KI schaut einem Spiel zu, schreibt daraus Code, der das Spiel vorhersagt, und spielt dann fünfzehnmal schneller als mit ständigem Nachfragen.

**Abstract (Original):**

> Vision-language model (VLM) agents can play video games by selecting actions from successive screenshots, but calling a VLM at each decision step incurs prohibitive time and token costs. Compiling a VLM's game knowledge into reusable code would amortize these costs, yet raw visual gameplay entangles autonomous physics with player actions, obscuring the transition dynamics a compiled model needs. To address both challenges, we present PlaySmith, an agent harness that constructs three modules from visual gameplay. First, a visual Observer detects game objects and tracks them across frames with persistent identity. Second, action-conditioned displacement (ACD) links actions to object motion, guiding construction of a stateful Predictor that distinguishes action-driven motion from autonomous physics. Third, a controller uses the Predictor to evaluate candidate action sequences multiple steps ahead and executes the selected action. Across eight 2D browser games, PlaySmith achieves competitive scores relative to direct VLM gameplay using the same backbone, while consuming no VLM tokens during evaluation episodes per game and reducing mean per-step latency from 4.526 to 0.293 seconds. These results demonstrate that a self-constructed code world model can be more practical than direct VLM play in settings requiring repeated deployment.

---

## A4. LLM-based NPCs in Video Games: A Systematic Mapping Study

- **arXiv-ID:** 2611.05427 (aktuelle Version 2611.05427v1)
- **Link:** https://arxiv.org/abs/2611.05427
- **Autor:innen:** Dilan Mian, Jeremy Bradbury, Yann-Gaël Guéhéneuc, Fabio Petrillo, Cristiano Politowski (5)
- **Einreichdatum v1:** 2026-11-02 (letzte Aktualisierung 2026-11-02)
- **Primärkategorie:** cs.SE
- **arXiv-Kommentar:** 12 pages. Accepted manuscript. Published in IEEE Transactions on Games (Early Access)

**Zusammenfassung (nach Abstract):** Systematische Kartierung (Mapping Study) der Forschung zu NPCs (Nicht-Spieler-Figuren), die von Sprachmodellen gesteuert werden: 377 Papers wurden gesichtet, 42 analysiert, entlang von vier thematischen Achsen. Kurzzeitgedächtnis und Weltzustands-Verankerung sind fast allgegenwärtig (60 % bzw. 69 %), Langzeitgedächtnis (31 %), Reflexion (38 %) und Retrieval-Augmented Generation (14 %) selten; Antwortzeiten reichen von 2,6 bis 15 Sekunden. Die Autor:innen benennen sechs strukturelle Hürden für den kommerziellen Einsatz und geben Empfehlungen. Laut arXiv-Kommentar: akzeptiertes Manuskript, veröffentlicht in IEEE Transactions on Games (Early Access).

**Was der Abstract NICHT sagt:** Die sechs Hürden werden im Abstract nicht genannt; keine Aussage zu einzelnen Spielen oder Produkten; Zeitraum der Literatursuche nicht genannt. Nur Abstract gelesen.

**Warum das für Laien interessant ist:** Der Überblick zeigt nüchtern, wie weit sprechende Spielfiguren wirklich sind: Antworten brauchen bis zu 15 Sekunden, und ein Langzeitgedächtnis hat nur knapp ein Drittel der Systeme.

**Abstract (Original):**

> For decades, non-player characters (NPCs) have been driven by rule-based systems whose personalities and interactions are scripted before release. Large language models (LLMs) promise NPCs that converse openly, adapt to new situations, and behave in ways developers did not fully author, prompting a wave of research and commercial experimentation. Yet the field lacks a unified picture of what has been built, how well it works, and at what cost. We address this gap with a systematic mapping study of 377 papers from the academic literature, yielding 42 papers analysed against a main research question and ten sub-questions across four thematic axes. We provide the first quantitative characterisation of component adoption, latency, safety coverage, and reproducibility: short-term memory and world-state grounding are near-universal (60% and 69%), whereas long-term memory (31%), reflection (38%), and retrieval-augmented generation (14%) remain rare, and response times span 2.6 to 15 seconds. Finally, we identify six structural barriers to commercial adoption and offer evidence-based recommendations for developers and researchers.

---

## A5. Association between Player Perception and AI Disclosure on Steam: An Exploratory Study

- **arXiv-ID:** 2610.30178 (aktuelle Version 2610.30178v1)
- **Link:** https://arxiv.org/abs/2610.30178
- **Autor:innen:** Fabian Wiesinger, Johanna Pirker, Denis Helic (3)
- **Einreichdatum v1:** 2026-10-19 (letzte Aktualisierung 2026-10-19)
- **Primärkategorie:** cs.IR
- **arXiv-Kommentar:** keiner

**Zusammenfassung (nach Abstract):** Exploratorische Analyse von Steam-Rezensionen: Verglichen werden Spiele mit und ohne KI-Offenlegung (mehrere Offenlegungsgruppen) mittels Linguistikanalyse (Schlüsselwörter, Worthäufigkeiten, charakteristische Wörter). Ergebnis laut Abstract: Spiele mit KI-Offenlegung gehen mit mehr KI-bezogener Kritik in negativen Rezensionen einher. Die Autor:innen verstehen das als ersten explorativen Schritt.

**Was der Abstract NICHT sagt:** Keine Angabe zu Zahl der Spiele oder Rezensionen, Zeitraum, Effektstärken oder statistischer Signifikanz; Kausalität wird nicht behauptet („associated with“). Nur Abstract gelesen.

**Warum das für Laien interessant ist:** Ein Blick darauf, was Spieler:innen in Rezensionen sagen, wenn ein Spiel offen mit KI-Einsatz wirbt.

**Abstract (Original):**

> The use of generative AI in game development is growing rapidly and is the subject of intense debate in which player reactions play a central role. This paper contributes to this discussion by analyzing Steam reviews to examine whether games with AI disclosure are associated with different review patterns. Using a dataset across multiple disclosure groups, we apply linguistic analysis including keyword-based, word frequency, and characteristic word analysis to investigate the AI-related discussion on Steam. Our results show that AI-disclosed games are associated with higher levels of AI-related criticism in negative reviews. Our findings provide a first exploratory step towards understanding how players perceive AI disclosure.

---

## A6. Player Perceptions of Generative AI in Games: A Steam Review Analysis

- **arXiv-ID:** 2608.11539 (aktuelle Version 2608.11539v1)
- **Link:** https://arxiv.org/abs/2608.11539
- **Autor:innen:** Mahsa Bazzaz, Seth Cooper (2)
- **Einreichdatum v1:** 2026-08-12 (letzte Aktualisierung 2026-08-12)
- **Primärkategorie:** cs.HC
- **arXiv-Kommentar:** keiner

**Zusammenfassung (nach Abstract):** Die Studie untersucht die Verbreitung generativer KI in Steam-Spielen, mit prozeduraler Inhaltserzeugung (PCG) als Vergleichsmaßstab, und analysiert qualitativ 508.192 englischsprachige Rezensionen. Spiele, die generative KI offenlegen, erhalten niedrigere Empfehlungsraten und eine negativere Gesamtstimmung als PCG-Spiele. Eine thematische Analyse von 600 Rezensionen zeigt: Spieler:innen sehen den Einsatz generativer KI als geringe Entwickler-Investition ins Spiel. Fazit der Autor:innen: KI solle für das eingesetzt werden, was Spieler:innen brauchen, nicht für das, was Entwicklung billiger macht.

**Was der Abstract NICHT sagt:** Keine Angabe zu Anzahl der Spiele, Zeitraum, Größe der Unterschiede; wie die 600 Rezensionen ausgewählt wurden, steht nicht im Abstract. Einreichung August 2026, also außerhalb des bevorzugten Zeitfensters. Nur Abstract gelesen.

**Warum das für Laien interessant ist:** Die Zahl 508.192 Rezensionen und die Kernaussage „wirkt wie Sparen am Spiel“ sind sofort griffig, ein guter Gegenpol zur Entwickler-Euphorie.

**Abstract (Original):**

> The rapid adoption of generative AI in game development has created large discussions among players, yet little empirical work has examined how players actually perceive AI-generated content. Employing quantitative methods, we study the adoption of generative AI in games in the Steam marketplace, using procedural content generation (PCG) as a baseline of a generative technology that was successfully integrated into games over several decades. Furthermore, using qualitative methods, we study player reception of generative AI by analyzing 508,192 English-language reviews. We found that games disclosing generative AI use receive lower recommendation rates and more negative overall sentiment than PCG games. Thematic analysis of 600 reviews shows that players perceive the use of generative AI in games as low developer investment in the game. Drawing on human-centered AI frameworks, we argue that successful generative AI adoption requires deploying generative AI for what players need, not for what makes development cheaper.

---

## A7. AI as a Democratizing Force in Indie Game Development

- **arXiv-ID:** 2608.07825 (aktuelle Version 2608.07825v1)
- **Link:** https://arxiv.org/abs/2608.07825
- **Autor:innen:** Brian Madanamootoo, Jatin Alla (2)
- **Einreichdatum v1:** 2026-08-07 (letzte Aktualisierung 2026-08-07)
- **Primärkategorie:** cs.CY
- **arXiv-Kommentar:** keiner

**Zusammenfassung (nach Abstract):** Die Arbeit betrachtet die Spielebranche 2024 bis 2026 (AAA-Schrumpfung bei gleichzeitigem Rekord an Indie-Veröffentlichungen) anhand öffentlicher Marktplatzdaten, eines Steam-Katalogdatensatzes mit KI-Offenlegungen und eines vierzehnmonatigen Logs einer agentischen KI-Spielproduktionsplattform. Genannte Zahlen: Produktionsplanung (früher Produzentenstelle, ca. 59 US-Dollar pro Stunde) wird im Mittel in 5,1 Minuten für 0,27 bis 0,58 US-Dollar pro Plan erzeugt; KI-offengelegte Veröffentlichungen stiegen in 18 Monaten auf das Achtfache; mittlere Bewertung offengelegter Spiele in einer verifizierten Teilstichprobe 85,9 Prozent positiv; Veröffentlichungen verdoppelten sich von 9.654 (2020) auf über 20.000 (2025), nur etwa 300 Titel setzten über 1 Mio. US-Dollar um. Die Autor:innen beanspruchen „Demokratisierung“ nur für eine von sieben Dimensionen (Koordinationskosten).

**Was der Abstract NICHT sagt:** Der Abstract räumt selbst ein, dass das Plattform-Log Plan-Erzeugung misst, nicht die Qualität ausgelieferter Spiele, und dass die regionale Dimension nur rechnerisch, nicht gemessen ist. Nicht genannt: welche Plattform, ob die Autor:innen mit ihr verbunden sind (möglicher Interessenkonflikt, nicht verifiziert), Größe der Teilstichprobe, Quellen der „drei Umfragen“. Nur Abstract gelesen; Zahlen vor Zitat im Heft gegenprüfen.

**Warum das für Laien interessant ist:** Zahlen zur Lage der Branche (20.000 Releases, nur ca. 300 mit über 1 Mio. Dollar) plus die Frage, ob KI Spielemachen wirklich „demokratisiert“.

**Abstract (Original):**

> The video game industry of 2024-2026 shows the deepest AAA-level contraction in its modern history alongside the largest-ever expansion of independent output. We examine AI's role in that divergence across four research questions, using public marketplace data, a title-level Steam catalog dataset cross-referenced with Steam's generative-AI disclosure records, and a fourteen-month log from an agentic AI game-production platform. RQ1 (barriers to entry): production planning, historically a salaried producer role at roughly $59 per hour, is generated in a mean of 5.1 minutes for $0.27-0.58 per plan. We operationalize "democratization" across seven dimensions and claim it for one, coordination cost, repriced by roughly four orders of magnitude; the regional dimension is argued from cost arithmetic, not measured. RQ2 (market acceptance): indie volume and unit sales expanded, AI-disclosed releases rose eightfold in eighteen months, professional sentiment collapsed across three surveys, and disclosed releases received catalog-typical reception (median 85.9 percent positive) in a verified subsample. RQ3 (a new wave): the moment resembles a third democratization wave after distribution (2008-2012) and construction (2013-2020); four pre-registered convergence tests align, and as production cost nears zero while mature-market demand contracts, the market shows preconditions of structural oversupply, forcing a new distribution paradigm. RQ4 (quality): the platform log measures plan generation, not shipped-game quality, so we compare quality signals for AI-disclosed versus non-disclosed titles; disclosure records AI use in production, not authorship. Releases doubled from 9,654 (2020) to over 20,000 (2025) while only about 300 titles grossed above $1 million, and participation in major markets fell below pre-pandemic levels; we close with implications for developers, educators, and platform design.

---

## A8. Entering a New Domain in the Era of Generative AI: An Autoethnography of Solo Game Development as a Bioinformatics Educator

- **arXiv-ID:** 2611.09623 (aktuelle Version 2611.09623v1)
- **Link:** https://arxiv.org/abs/2611.09623
- **Autor:innen:** Hannah Kim (1)
- **Einreichdatum v1:** 2026-11-06 (letzte Aktualisierung 2026-11-06)
- **Primärkategorie:** cs.HC
- **arXiv-Kommentar:** 12 pages, 1 figure

**Zusammenfassung (nach Abstract):** Autoethnografie einer einzelnen Person (Bioinformatik-Lehrende), die mit Hilfe generativer KI solo ein „Create-your-own-adventure“-Spiel entwickelt. Datenbasis: Tagebucheinträge über 73 Tage und Interaktion mit Praxisgemeinschaften. Befund: Die Autorin versuchte, in den Praxisgemeinschaften Zugehörigkeit zu finden, und deutete die Spielentwicklung durch die Brille der Bioinformatik-Lehrenden. Fazit: Obwohl generative KI Macht in die Hand gebe, vollziehe sich die Identitätsbildung „im menschlichen Tempo“.

**Was der Abstract NICHT sagt:** Ein Einzelfall (Autorin = Untersuchte); nichts zu Spiel, Werkzeugen oder Ergebnis des Spiels; nicht verallgemeinerbar. Nur Abstract gelesen.

**Warum das für Laien interessant ist:** Ein persönlicher Erfahrungsbericht: Mit KI kann man plötzlich Spiele bauen, zur Spieleentwicklerin wird man deshalb nicht über Nacht.

**Abstract (Original):**

> The rapid improvement of generative AI (GenAI) not only increased the efficiency of practice but also empowered individuals with capabilities to explore new domains. However, identity formation in the wake of such empowerment remains understudied. We use an autoethnography to understand identity formation in the context of solo game development as a bioinformatics educator. With the goal of developing a create-your-own-adventure (CYOA) game, we collected data for 73 days through journal entries, interacting with communities of practices. The autoethnographer had continuously reassessed the situation, and closely interacted with communities of practice. Their prior knowledge was used to provide in-game context and to uniquely interpret game development processes. These findings suggest that the autoethnographer made efforts to belong to communities of practice and engaged extensively in sensemaking through the lens of a bioinformatics educator. Although GenAI puts power at hand, attaining a new identity took place at a human pace.

---

## A9. Off-the-Shelf Autonomous Agents for Game Playtesting

- **arXiv-ID:** 2611.31570 (aktuelle Version 2611.31570v1)
- **Link:** https://arxiv.org/abs/2611.31570
- **Autor:innen:** Ayush Maniar, Eryk Banatt (2)
- **Einreichdatum v1:** 2026-11-23 (letzte Aktualisierung 2026-11-23)
- **Primärkategorie:** cs.AI
- **arXiv-Kommentar:** 13 pages, 7 figures

**Zusammenfassung (nach Abstract):** Buddy ist ein autonomer Spiel-Lösungs-Agent, der mit handelsüblichen Sprachmodell-Systemen langfristige Ziele in einem ungesehenen 3D-Rollenspiel verfolgt, ohne Lösungsweg-Anleitung und ohne Training. Demonstriert werden drei Fähigkeiten: Spiel lösen ohne Walkthrough, Bug-Tickets zu auftretenden Schwierigkeiten schreiben, und Umwandlung erfolgreicher Agenten-Spuren in geskriptete hierarchische Aufgabennetze (HTN) für Regressionstests. Das Gerüst ist modular, Sprachmodelle lassen sich austauschen.

**Was der Abstract NICHT sagt:** Nennt weder das Spiel noch die Modelle, keine Erfolgsraten, Zeiten oder Kosten; kein Vergleich mit menschlichen Tester:innen. Nur Abstract gelesen.

**Warum das für Laien interessant ist:** Ein KI-Tester, der ein unbekanntes Rollenspiel durchspielt und dabei gleich Fehlerberichte schreibt.

**Abstract (Original):**

> In playtesting games, a human operator is typically required to test most gameplay elements. In this work we present Buddy, an autonomous game solving agent which can solve long time horizon objectives in an unseen 3D role-playing game using off-the-shelf language model systems. Buddy will take actions, receive feedback on those actions, and pursue a goal across many turns. No written walkthrough or model training of any kind is required, and we show that this paradigm holds in a novel environment where the agent must discover solutions via exploration rather than recalling them from pretraining. We demonstrate three downstream capabilities: game solving with no provided walkthrough, logging bug tickets for encountered difficulties, and conversion of successful agent traces into scripted hierarchical task networks for regression testing. Unlike existing playtesting solutions, our framework is fully modular: language models and harnesses can be easily swapped out as capabilities improve over time.

---

## A10. GameWM: Toward Next-Generation Video Games with Interaction-Centric World Models

- **arXiv-ID:** 2611.19247 (aktuelle Version 2611.19247v2)
- **Link:** https://arxiv.org/abs/2611.19247
- **Autor:innen:** Bing He, Runze Wang, Fei Zha et al. (8 Autor:innen insgesamt)
- **Einreichdatum v1:** 2026-11-14 (letzte Aktualisierung 2026-11-19)
- **Primärkategorie:** cs.CV
- **arXiv-Kommentar:** 35 pages, technical report

**Zusammenfassung (nach Abstract):** GameWM ist ein Entwurf für Spiele der nächsten Generation mit klarer Arbeitsteilung: Eine Spiel-Engine (GameWM-engine) hält Regeln, Zustand, Kamera und Weltlayout exakt; ein Videomodell (GameWM-VM) erzeugt, was von Hand teuer ist (Aussehen der Welt, Details der Interaktionen). So lässt sich dieselbe Spielmechanik visuell und physikalisch unterschiedlich umsetzen, während das Ergebnis exakt der Engine entspricht. Beschrieben werden eine Datenmaschine, eine Schnittstelle für Charakterbögen, Szenenbilder und Fähigkeitsbeschreibungen sowie eine Modellfamilie von 5B bis 33B Parametern mit einer Echtzeit-Variante zum Spielen. Technischer Bericht, 35 Seiten (laut arXiv-Kommentar).

**Was der Abstract NICHT sagt:** Keine Messergebnisse, Vergleiche oder Spieldemos im Abstract; nicht, ob Modelle oder Code veröffentlicht werden. Der hier zitierte Abstract stammt von Version 2 (v2 vom 19.11.2026); Einreichdatum v1 ist 14.11.2026. Nur Abstract gelesen.

**Warum das für Laien interessant ist:** Weltmodell als Spielgrafik: Jede:r Spieler:in bekommt dieselbe Spielmechanik in eigenem Look, Regeln bleiben aber von einer normalen Engine garantiert.

**Abstract (Original):**

> For more than half a century, video games have pursued better graphics, more natural interaction, and more engaging gameplay. Generative video models (VMs) now bear on all three. Neural networks already draw most of the pixels in shipped games, and recent world models let a lightweight game engine keep the world state while a VM turns the engine's coarse proxy video into final frames. These systems, however, treat the VM as a renderer that only restyles motion the engine has already authored, which leaves most of its generative capacity unused and limits the diversity a game can offer. We present GameWM, a design for next-generation games built on a clear division of labor. The GameWM-engine keeps what must be exact: rules, state, camera, and the layout of the world, which also spares the video model from having to remember it. The GameWM-VM generates what is expensive to author by hand: the look of the world and the detail of the player's interactions. One game mechanic can then be realized in many visually and physically distinct ways, while its outcome stays exactly as the engine computed it. To realize this division of labor, we build GameWM as a complete system: a data engine centered on interactions rather than exploration, an interface through which authored character sheets, scene art, and skill descriptions enter the model, and a model family from 5B to 33B parameters with a real-time causal variant for play. Together they give every player a fresh version of the same game: each player's own character, world, and skills turn the same engine mechanics into a new experience, while every event keeps the timing and outcome the GameWM-engine computed.

---

## A11. The Cost of a Real Grover Oracle: Minecraft Seed Search from Software to Quantum Hardware

- **arXiv-ID:** 2610.33139 (aktuelle Version 2610.33139v1)
- **Link:** https://arxiv.org/abs/2610.33139
- **Autor:innen:** Evan M. Reeves, Elias Sopkin, Thomas A. Searles (3)
- **Einreichdatum v1:** 2026-10-23 (letzte Aktualisierung 2026-10-23)
- **Primärkategorie:** quant-ph
- **arXiv-Kommentar:** 32 pages, 10 figures. Supplementary material included after the appendices

**Zusammenfassung (nach Abstract):** Ressourcenschätzung für eine Grover-Suche (Quantenalgorithmus) nach dem Seed einer Minecraft-1.13.1-Welt, als Anwendung der Quantensuche auf prozedurale Inhaltserzeugung. Die spezialisierte Arithmetik senkt die Breite des Platzierungsprädikats von 6n+3 auf 4n+3 Qubits. Für die repräsentative Konstruktion nennt der Abstract 275 Schaltkreis-Qubits, 48.896 CX-Gatter, Tiefe 4.482 gegenüber 467 Qubits, 2.038.804 CX-Gattern und Tiefe 186.328 bei der ursprünglichen Basiskonstruktion. Reduzierte Schaltkreise wurden auf IBM-Prozessoren und Quantinuum H2-1 ausgeführt. Laut arXiv-Kommentar 32 Seiten, 10 Abbildungen.

**Was der Abstract NICHT sagt:** Der Abstract behauptet keinen Quantenvorteil und keine tatsächliche Seed-Rückgewinnung auf echter Hardware, nur Ressourcenschätzung und Tests reduzierter Breiten. Nur Abstract gelesen.

**Warum das für Laien interessant ist:** Kurioses: Ein Minecraft-Welt-Seed als Testfall für Quantencomputer, mit Zahlen, wie viel Rechenaufwand die Optimierung spart.

**Abstract (Original):**

> We present the resource estimation of how known-constant arithmetic changes the cost of a Grover oracle for Minecraft 1.13.1 seed recovery, an application of quantum search to procedural content generation. The oracle developed here combines a structure-placement predicate with a reversible inverse transform of the linear congruential generator for the 32-bit residual search. Reduced-width arithmetic, phase marking, uncomputation, and complete Grover loops are verified against an independent Java reference, while production-width circuits are structurally audited. Direct Fourier-basis constant arithmetic reduces the placement-predicate width from 6n+3 to 4n+3 qubits and the structural scaling of the two-qubit gate counts from Theta(n^3) to O(n^2). Under backend-agnostic common-basis Qiskit level-0 {u, CX} accounting, the representative nonzero-r folded residual-search construction uses 275 circuit qubits, 48,896 CX gates, and depth 4,482, versus 467 qubits, 2,038,804 CX gates, and depth 186,328 for the original register-to-register baseline. Multi-placement conjunctions expose a width-recomputation tradeoff, and exact enumeration identifies a plateau in candidate reduction for the benchmark. We executed reduced-width placement circuits within complete Grover loops on IBM processors and Quantinuum H2-1 and show larger one-iteration increases in marked-state probability for the specialized construction than for the baseline. These results quantify the resource benefits of arithmetic specialization and show substantial routing sensitivity in the reduced-width IBM hardware experiments. Together, the results quantify the effect of specializing known-constant arithmetic within a PCG-derived oracle and show that its compiled hardware behavior strongly depends on routing and execution context.

---

## A12. You Shall Not Pass into Ring-0! A User Privacy-Friendly Anti-Cheat Architecture for Personal Computers

- **arXiv-ID:** 2609.17525 (aktuelle Version 2609.17525v1)
- **Link:** https://arxiv.org/abs/2609.17525
- **Autor:innen:** Santosh Gokul Narayanan, Giovanni Paladino, Chuqi Zhang, Sangho Lee, Zhenkai Liang, Adil Ahmad (6)
- **Einreichdatum v1:** 2026-09-15 (letzte Aktualisierung 2026-09-15)
- **Primärkategorie:** cs.CR
- **arXiv-Kommentar:** 15 pages, 8 figures, 2 tables. To appear in Proceedings of the 2026 ACM SIGSAC Conference on Computer and Communications Security (CCS '26), November 15-19, 2026, The Hague, Netherlands

**Zusammenfassung (nach Abstract):** Vorgestellt wird Tirith, eine Anti-Cheat-Architektur, die ohne Kernel-Treiber (Ring-0) auskommen soll, welche Datenschutzbedenken wecken: Das Spiel läuft in einer geschützten virtuellen Maschine, und ein von Spieler:innen und Entwickler:innen als vertrauenswürdig angesehener Virtualisierungsmonitor überwacht Verhalten außerhalb der Sandbox. Dazu gehören ein sicherheitsorientierter Library-OS-Kern für Spiele und eine Grafik-Pipeline für „nahezu native“ Darstellung. Laut Abstract ohne Einbußen bei Cheat-Erkennung oder Leistung. Laut arXiv-Kommentar angenommen für die ACM CCS '26 (15.–19. November 2026, Den Haag).

**Was der Abstract NICHT sagt:** Keine Messwerte zu Leistung oder Erkennungsraten; nicht, welche Spiele oder Cheats getestet wurden; „same level of protection“ ist Behauptung der Autor:innen. Nur Abstract gelesen.

**Warum das für Laien interessant ist:** Cheating-Erkennung, ohne dass Spieler:innen tief ins eigene System eingreifende Software akzeptieren müssen (Datenschutz-Debatte um Kernel-Anti-Cheat).

**Abstract (Original):**

> Kernel-level anti-cheats are effective against malicious player behavior in competitive video games, but raise significant user privacy concerns regarding installing unverifiable components at privileged modes (i.e., ring-0 in x86). While existing research has focused on improving the effectiveness of anti-cheats, the user privacy concern has been largely ignored. Tirith is an anti-cheat architecture that addresses this problem using two key ideas. First, instead of running video games within regular processes that players (as root admins) have control over, Tirith executes video games in Protected Virtual Machines that naturally sandbox computations from untrusted admins. Second, to monitor user behavior outside the sandbox (e.g., see if they are running malicious drivers), Tirith leverages a virtualization monitor that is trusted by both players and developers. Together, these ideas remove the need to run untrusted kernel-level anti-cheats, while providing the same level of protection compared to such solutions against a wide-range of common cheating mechanisms. The main challenge we face in implementing these ideas, however, is that the existing software stack for virtual machines is not designed to run video games and creates significant security and performance problems. We address these problems by proposing a security-focused Library OS kernel for games and an efficient graphics sharing pipeline for near-native rendering and display performance. In summary, without compromising on cheating behavior detection or performance, this work makes user privacy a first-class citizen in personal computers.

---

## Reserve (verifiziert über `id_list`, nur Kurzfassung)

- **How Humans Learn Unfamiliar Worlds: A Think-Aloud Dataset on ARC-AGI-3** (2610.34523, Shuzhi Liu, Archana Warrier, Dat Nguyen, Chengqi Zheng, Kevin Ellis, Yewen Pu (6); v1 2026-10-25; cs.AI; https://arxiv.org/abs/2610.34523): Think-Aloud-Datensatz zu ARC-AGI-3: 144 Verläufe von 64 Teilnehmenden in 25 öffentlichen Spielen plus 250 Verläufe von LLM-Agenten; qualitative Repräsentationen bei erfolgreichen Verläufen häufiger bei Menschen als bei LLMs (50,0 % vs. 14,3 %). Stark für ein Menschen-gegen-KI-Stück.
- **3D GameDev Arena: Benchmarking Coding Agents That Plan, Build, and Playtest extreme Long-Horizon Browser Games** (2611.24073, Bizhe Bai, Jiliang Jian, Yuqing Yan, Tao Chen, Ying Wen (5); v1 2026-11-18; cs.AI; https://arxiv.org/abs/2611.24073): Benchmark mit 108 Spielentwicklungsaufgaben in 14 Genres; Läufe im Schnitt ca. 1.000 LLM-Aufrufe, der längste 14.407 Aufrufe, 2,13 Mrd. Tokens, 608 Assets; Befund: Code-Korrektheit allein bestimmt nicht die Spielerpräferenz.
- **DirCast: Live Esports Directing and Commentary with a Single Streaming Video-Language Model** (2610.31734, Zixian Gao, Lixin Xiu, Penghao Luo et al. (8 Autor:innen insgesamt); v1 2026-10-22; cs.CV; https://arxiv.org/abs/2610.31734): Ein Modell, das live Esports-Übertragungen inszeniert und kommentiert; Datensatz aus 27 professionellen Dota-2-Matches; Kommentar gewinnt 29,2 % der Vergleiche gegen GPT-4o.
- **Automated Smoke Testing for Multi-ending Game Quests via Large Language Models** (2611.32089, Jinyu Cai, Mingyue Zhang, Nianyu Li et al. (8 Autor:innen insgesamt); v1 2026-11-24; cs.SE; https://arxiv.org/abs/2611.32089): EndWeaver: LLM-gestütztes Smoke-Testing für Quests mit mehreren Enden, getestet in vier Umgebungen (Mini RPG, Overcooked Plus, Minecraft, PySC2); „wenige tausend Schritte“ statt Millionen bei Baselines.
- **3AGameFactory-GameBench: A Benchmark for Evaluating LLMs' Real-World Game Development Capabilities** (2612.01413, Yifan Yang, Bohan Zeng, Kaixin Zhu et al. (32 Autor:innen insgesamt); v1 2026-12-01; cs.AI; https://arxiv.org/abs/2612.01413): 3AGameFactory-GameBench: Benchmark für den gesamten Spielproduktionsprozess (White-Box-Aufbau, Assets, Playtesting); aktuelle Systeme „remain far from reliably producing complete games“. 32 Autor:innen; Abstract von v2 (v1 am 01.12.2026).

## Weitere Fundstücke (nur aus Trefferlisten, NICHT einzeln verifiziert)

Aus den Suchlisten der API (Titel/ID/Datum dort gelesen, Abstract nicht geprüft): 2611.36517 (ZETA, Agent in einem „Frontier AAA Game“), 2611.07867 (PlayGen2), 2612.04225 (DoomShift, Weltmodelle), 2612.01376 (CounterStrike-25K), 2610.35980 (UnityBench-Mini3D), 2611.33457 (Playfulness as Feedback for Agentic Game Development), 2610.11129 (GameCommBench), 2611.12324 (Lernen in unbekannten Spielen). Status: NICHT VERIFIZIERT über `id_list`.

## Lücken Teil A

- Die Suche „game players“+„generative AI“ lieferte nur 2 Treffer, die Suche „Pokemon“ keinen thematisch passenden Preprint aus dem Zeitraum (nur Treffer zu anderen Themen). Pokémon ist daher nur über GitHub (Teil B) abgedeckt.
- Keine Treffer zu KI-gestützter Cheating-Erkennung in Spielen im engeren Sinn gefunden; abgedeckt ist nur die Anti-Cheat-Architektur (A12).
- Es wurden keine Interview- oder Umfragestudien mit Entwickler:innen im Zeitraum September bis Dezember gefunden, nur A7 (Marktdaten/Umfragen sekundär) und A8 (Autoethnografie). Nicht auszuschließen, dass sie unter anderen Schlagworten stehen.
- A5 (Steam-Offenlegung) und A6 (Steam-Rezensionen) behandeln dasselbe Thema, bitte nur eine:n der beiden oder bewusst als Paar.

## Pick des Monats (Teil A)

**Empfehlung: A1 „Multimodal LLMs Know the Game but Assume the Real World“ (2611.28745).** Begründung: Aktuell (21.11.2026), kurz erzählbar („Die KI kennt die Minecraft-Regeln und rechnet trotzdem mit realer Physik“), klare Zahlen im Abstract (1.240 Fragen, 155 Regeln, sechs Modelle) und ein Aha-Effekt für Laien. Caveat: Preprint, nur Abstract gelesen, Modellnamen unbekannt.

**Alternativen:**
1. **A2 Coding4Games (2611.31974):** gut für Mensch-gegen-KI („Mensch schlägt alle Agenten in 10 von 15 Spielen“); Caveat: Spiele und Modelle im Abstract nicht genannt.
2. **A11 Minecraft-Seed/Grover (2610.33139)** als Kuriosum, oder alternativ **A5 Steam-KI-Offenlegung (2610.30178)**, falls die Spielerperspektive im Vordergrund stehen soll (A6, 508.192 Rezensionen, hat die stärkere Datenbasis, ist aber vom August).

---

# TEIL B: Repo-Schau (GitHub)

Zwölf Kandidaten, aus denen die Redaktion 9 auswählt. Alle Metadaten am 3.12.2026 über die GitHub-Such-API abgerufen. Keiner der Kandidaten ist archiviert. **Nichts ausprobiert.**

## B1. mindcraft-bots/mindcraft

- **Beschreibung laut Repo (Original):** „Minecraft AI with LLMs+Mineflayer“
- **Sterne:** 6.073 (exakt, 03.12.2026), ≈ 6,1 Tsd.
- **Sprache:** JavaScript
- **Lizenz:** MIT
- **pushed_at:** 2026-10-27T09:03:58Z
- **created_at:** 2023-08-16T06:39:59Z
- **Archiviert:** nein
- **URL:** https://github.com/mindcraft-bots/mindcraft
- **README:** L

**Was das Projekt laut README tut:** Mindcraft lässt Sprachmodelle über die Bibliothek Mineflayer als Bots in Minecraft (Java Edition, laut README bis v1.21.11) mitspielen. Man benötigt Node.js und mindestens einen API-Schlüssel eines unterstützten Anbieters (OpenAI ist Standard), öffnet eine Welt im LAN und startet `node main.js`. Modell, Name und Prompts werden pro Bot in Profilen (z. B. `andy.json`) eingestellt; für lokale Modelle wird Ollama unterstützt, das Projekt bietet eigene feinjustierte Modelle an. Das README warnt eindringlich: Code-Ausführung durch das Modell ist standardmäßig aus und sollte nie auf öffentlichen Servern aktiviert werden. Es verlinkt zudem „MineCollab“ für Aufgaben und eine Projekt-Paper-Seite.

**Warum interessant / für wen:** Der bekannte Open-Source-Weg, ein Sprachmodell in Minecraft mitspielen zu lassen, ideal für Redaktionen, die selbst eine Bot-Szene zeigen wollen. Für Technikaffine mit API-Key.

---

## B2. vcmi/vcmi

- **Beschreibung laut Repo (Original):** „Open-source engine for Heroes of Might and Magic III“
- **Sterne:** 6.061 (exakt, 03.12.2026), ≈ 6,1 Tsd.
- **Sprache:** C++
- **Lizenz:** GPL-2.0
- **pushed_at:** 2026-12-03T15:06:40Z
- **created_at:** 2014-04-06T13:42:23Z
- **Archiviert:** nein
- **URL:** https://github.com/vcmi/vcmi
- **README:** L (nur über WebFetch-Zusammenfassung der GitHub-Seite)

**Was das Projekt laut README tut:** VCMI ist laut README eine Open-Source-Neuimplementierung der Engine von Heroes of Might & Magic III, die dem Spiel „neue und erweiterte Möglichkeiten“ geben soll. Installationsanleitungen gibt es für Windows, macOS, Linux, Android und iOS. Der Quellcode steht unter GPL 2 oder später, die Projekt-Assets unter CC-BY-SA 4.0. Ob die Originalspieldateien nötig sind, geht aus der Seitenzusammenfassung nicht hervor (nicht verifiziert).

**Warum interessant / für wen:** Das Fan-Projekt als Kontrast: Ein klassisches Spiel lebt als Open-Source-Engine weiter (Repo seit 2014, letzter Push 03.12.2026). Es ist zugleich Basis des Projekts vcmi-gym (B3).

---

## B3. smanolloff/vcmi-gym

- **Beschreibung laut Repo (Original):** „Machine-learning models for VCMI (Heroes of Might and Magic III).“
- **Sterne:** 41 (exakt, 03.12.2026), 41 (exakt, nicht gerundet)
- **Sprache:** Python
- **Lizenz:** Apache-2.0
- **pushed_at:** 2026-11-30T15:35:45Z
- **created_at:** 2023-12-21T21:12:00Z
- **Archiviert:** nein
- **URL:** https://github.com/smanolloff/vcmi-gym
- **README:** L

**Was das Projekt laut README tut:** vcmi-gym will eine Gym-kompatible Umgebung für Reinforcement Learning auf Basis von VCMI samt RL-Algorithmen und Hilfscode schaffen, um Kampf-KIs für VCMI zu trainieren. Die daraus entstandene KI „MMAI“ ist laut README seit VCMI v1.7.0 als experimentelle ML-KI in den VCMI-Einstellungen wählbar. Das README räumt ein, dass die Dokumentation veraltet ist und die Installationsanleitung nicht funktioniert; ein „Journal“ auf der Autor:innen-Seite beschreibt den aktuellen Stand. Benötigt wird ein VCMI-Fork mit Änderungen fürs Training.

**Warum interessant / für wen:** Ein kleines Ein-Personen-Projekt, das zeigt, wie KI in einem klassischen Strategiespiel (Heroes of Might & Magic III) trainiert wird; für Neugierige mit Lust auf RL, nicht für Einsteiger.

---

## B4. hi-godot/godot-ai

- **Beschreibung laut Repo (Original):** „Production-grade MCP server and AI tools for the Godot engine. A Snap to install. Totally free and fun.“
- **Sterne:** 3.860 (exakt, 03.12.2026), ≈ 3,9 Tsd.
- **Sprache:** GDScript
- **Lizenz:** MIT
- **pushed_at:** 2026-12-03T07:30:30Z
- **created_at:** 2026-04-12T02:23:43Z
- **Archiviert:** nein
- **URL:** https://github.com/hi-godot/godot-ai
- **README:** L

**Was das Projekt laut README tut:** Godot AI verbindet MCP-Clients (Claude Code, Codex, Cursor u. a.) mit einem laufenden Godot-Editor. Laut README bieten 46 Werkzeuge mit über 120 Operationen die Möglichkeit, Szenen, Knoten, Skripte, Signale, UI, Materialien, Animation, Partikel, Kameras und Umgebungen zu bauen. Voraussetzung sind Godot 4.7+, uv und ein MCP-Client; installiert wird per AssetLib oder als Release. Das README nennt „21.000+ monatlich aktive Installationen“ und „30 Mio.+ Tool-Aufrufe“ aus anonymer Telemetrie (Eigenangabe, nicht überprüft; die dort genannten „3.200+ Sterne“ stammen aus älterem Stand, die API meldet heute mehr).

**Warum interessant / für wen:** Die KI-Anbindung für die Godot-Engine: für Hobby-Entwickler:innen, die per Chat Spiele zusammensetzen wollen; das Repo wurde im April 2026 angelegt und hat seither laut API 3.860 Sterne.

---

## B5. CoplayDev/unity-mcp

- **Beschreibung laut Repo (Original):** „Unity MCP acts as a bridge between AI assistants and your Unity Editor. Give your LLM tools to manage assets. control scenes. edit scripts. and automate tasks within Unity.“
- **Sterne:** 16.399 (exakt, 03.12.2026), ≈ 16,4 Tsd.
- **Sprache:** C#
- **Lizenz:** MIT
- **pushed_at:** 2026-11-17T15:17:43Z
- **created_at:** 2025-03-18T11:01:58Z
- **Archiviert:** nein
- **URL:** https://github.com/CoplayDev/unity-mcp
- **README:** L

**Was das Projekt laut README tut:** „MCP for Unity“ ist eine Brücke zwischen KI-Assistenten (Claude, Codex, VS Code, lokale LLMs) und dem Unity-Editor über das Model Context Protocol: Szenen und GameObjects anlegen, C#-Skripte bearbeiten, Assets verwalten, Tests ausführen, profilen und bauen, laut README über 50 Tool-Einstiegspunkte. Es unterstützt Unity 2021.3 LTS bis 6.x und Python 3.10+ (via uv); installiert wird über den Unity-Paketmanager per Git-URL. Das README nennt Aura als Sponsor und Betreuer und verweist auf ein weiteres Open-Source-Playtest-Tool („Autopilot“, nicht geprüft).

**Warum interessant / für wen:** Das größte Repo im Feld der KI-Editor-Anbindungen (über 16.000 Sterne), für Unity-Entwickler:innen; zeigt, wie stark „Vibe Coding“ in Spieleengines angekommen ist. Sponsoren-Verbindung zu einer Firma beachten.

---

## B6. ChiR24/Unreal_mcp

- **Beschreibung laut Repo (Original):** „A comprehensive Model Context Protocol (MCP) server that enables AI assistants to control Unreal Engine through the native C++ Automation Bridge plugin. Built with TypeScript and C++.“
- **Sterne:** 1.077 (exakt, 03.12.2026), ≈ 1,1 Tsd.
- **Sprache:** C++
- **Lizenz:** MIT
- **pushed_at:** 2026-12-03T15:31:50Z
- **created_at:** 2025-09-07T06:49:35Z
- **Archiviert:** nein
- **URL:** https://github.com/ChiR24/Unreal_mcp
- **README:** L

**Was das Projekt laut README tut:** Das README nennt das Projekt „EngineWire“: Es verbindet MCP-Clients (Claude, Cursor, VS Code u. a.) über ein natives C++-Editor-Plugin mit einem laufenden Unreal Editor, um Levels, Blueprints, UI, Materialien, Effekte und mehr zu bauen. Über 450 Fähigkeiten sind hinter einem einzigen MCP-Werkzeug gebündelt; es unterstützt Unreal Engine 5.0 bis 5.8 und bietet „Play-In-Editor“ mit synthetischer Eingabe, Screenshots und Logs, damit das Modell sein Ergebnis prüfen kann. Das README verweist auf eine Version 0.6.0 und auf Fab (Epics Marktplatz).

**Warum interessant / für wen:** Das Gegenstück für Unreal Engine; wichtig, weil die AAA-Welt ebenfalls KI-Werkzeuge anbindet. Repo-Name und Projektname weichen ab (Umbenennung in EngineWire).

---

## B7. Riemann-Dynamics/Matrix-Game-3.5

- **Beschreibung laut Repo (Original):** „Matrix-Game 3.5: Enhancing Real-Time Streaming Interactive World Models with Patch Memory“
- **Sterne:** 185 (exakt, 03.12.2026), ≈ 180
- **Sprache:** Python
- **Lizenz:** Apache-2.0
- **pushed_at:** 2026-09-07T05:52:57Z
- **created_at:** 2026-07-15T11:29:56Z
- **Archiviert:** nein
- **URL:** https://github.com/Riemann-Dynamics/Matrix-Game-3.5
- **README:** L

**Was das Projekt laut README tut:** Matrix-Game-3.5 ist laut README ein speichererweitertes, interaktives Weltmodell für 720p-Langzeit-Videogenerierung mit Kamerasteuerung, in Ego- und Third-Person-Modus. Ein „Patch Memory“ soll Langzeitkonsistenz der Szene sichern, eine destillierte Variante erzeugt in Echtzeit wenige Schritte pro Bild. Bereitgestellt werden zwei 5B-Basismodelle (auf Basis von Wan2.2-TI2V-5B) und ein destilliertes Modell auf Hugging Face. Voraussetzung: eine NVIDIA-GPU mit mindestens 40 GB VRAM, Linux, mindestens 64 GB RAM.

**Warum interessant / für wen:** Ein offenes Weltmodell, also eine KI, die eine spielbare Videowelt „halluziniert“; für alle, die das Thema „neuronale Spiel-Engines“ konkret zeigen wollen. Hohe Hardware-Hürde, daher eher zum Anschauen (Projektwebsite) als zum Mitmachen. Im Gegensatz zu bekannten älteren Projekten (z. B. DIAMOND, zuletzt gepusht Dezember 2024, deshalb nicht aufgenommen) aktuell gepflegt (letzter Push 07.09.2026).

---

## B8. sethkarten/continual-harness

- **Beschreibung laut Repo (Original):** „Official repository of the paper: Continual Harness: Online Adaptation for Self-Improving Foundation Agents and PokeAgent Speedrun Track 2“
- **Sterne:** 351 (exakt, 03.12.2026), ≈ 350
- **Sprache:** Python
- **Lizenz:** MIT
- **pushed_at:** 2026-11-23T22:14:16Z
- **created_at:** 2025-07-08T00:55:50Z
- **Archiviert:** nein
- **URL:** https://github.com/sethkarten/continual-harness
- **README:** L

**Was das Projekt laut README tut:** Referenzimplementierung zum Paper „Continual Harness“ (Karten et al., 2026): ein Rahmen, in dem ein Sprachmodell seine eigene „Harness“ (System-Prompt, Subagenten, Fähigkeiten, Gedächtnis) während des Spiels fortlaufend umschreibt, getestet an Pokémon Rot und Smaragd. Das Repo enthält zudem die Gemini-Plays-Pokémon-Harness, mit der laut README Pokémon Blau, Gelb Legacy (schwerer Modus) und Kristall abgeschlossen wurden („the first AI system to finish multiple Pokémon RPGs“, Eigenangabe des READMEs, nicht geprüft). Das Repo hieß früher `sethkarten/pokeagent-speedrun` und gehört zur „PokéAgent Challenge“. Benötigt werden u. a. mGBA und ein Spiel-ROM (Spiel-ROM nicht enthalten, vermutlich selbst zu beschaffen; README-Abschnitt „Game ROM“ nicht im Detail gelesen).

**Warum interessant / für wen:** Die „KI spielt Pokémon“-Geschichte mit Forschungsbezug, für Leser:innen, die die Streams kennen und wissen wollen, wie so ein Agent technisch aufgebaut ist.

---

## B9. AventurasTeam/Aventuras

- **Beschreibung laut Repo (Original):** „A frontend for LLM-based text adventure“
- **Sterne:** 222 (exakt, 03.12.2026), ≈ 220
- **Sprache:** TypeScript
- **Lizenz:** AGPL-3.0
- **pushed_at:** 2026-12-03T14:17:24Z
- **created_at:** 2026-01-01T15:03:20Z
- **Archiviert:** nein
- **URL:** https://github.com/AventurasTeam/Aventuras
- **README:** L

**Was das Projekt laut README tut:** Aventuras ist ein Frontend für KI-gestützte Textabenteuer und kollaboratives Schreiben, für Desktop und Android. Es kann mit zahlreichen Anbietern (OpenRouter, OpenAI, Anthropic, Google u. a.) oder lokalen Modellen (llama.cpp, LM Studio, Ollama) laufen und merkt sich Geschichte über Kapitelzusammenfassungen, ein „Lorebook“ (Figuren, Orte, Fraktionen) und Weltzustandsverfolgung Zug um Zug. Weitere Funktionen laut README: bearbeitbare Prompts, Bildgenerierung über mehrere Backends, lokale Datenhaltung (SQLite), Backup und Export.

**Warum interessant / für wen:** Die moderne Verwandtschaft von „AI Dungeon“, offen und lokal betreibbar; für Rollenspiel- und Schreibfans.

---

## B10. GAlbanese09/spritebrew

- **Beschreibung laut Repo (Original):** „AI-powered pixel art sprite sheet generator. Upload or generate characters → animate → export game-ready sheets for Unity. Godot. GameMaker. RPG Maker.“
- **Sterne:** 88 (exakt, 03.12.2026), 88 (exakt, nicht gerundet)
- **Sprache:** TypeScript
- **Lizenz:** AGPL-3.0
- **pushed_at:** 2026-12-03T15:32:48Z
- **created_at:** 2026-04-03T12:28:01Z
- **Archiviert:** nein
- **URL:** https://github.com/GAlbanese09/spritebrew
- **README:** L

**Was das Projekt laut README tut:** SpriteBrew ist eine Web-App für Indie-Entwickler:innen, die Pixel-Art-Spritesheets erzeugt: Figur aus Beschreibung, Animation aus Text oder Animation einer eigenen Figur, dazu kostenlose Werkzeuge zum Zerschneiden, Vorschauen, Bearbeiten und Exportieren (u. a. für Godot, GameMaker, RPG Maker, Aseprite). KI-Erzeugung läuft laut README über Retro Diffusion und kostet Token (15 Startguthaben, Pakete ab 4,99 Dollar). Das README nennt spritebrew.com als einzige offizielle Seite.

**Warum interessant / für wen:** Konkretes Beispiel für KI im Asset-Bereich (Pixel-Art), mit offenem Code (AGPL), aber auch mit Bezahlmodell; interessant für die Debatte um KI-Kunst in Spielen (siehe A5/A6). Hinweis: Die KI-Generierung selbst läuft über einen Drittanbieter.

---

## B11. bevyengine/bevy

- **Beschreibung laut Repo (Original):** „A refreshingly simple data-driven game engine built in Rust“
- **Sterne:** 50.181 (exakt, 03.12.2026), ≈ 50,2 Tsd.
- **Sprache:** Rust
- **Lizenz:** Apache-2.0
- **pushed_at:** 2026-12-03T03:32:17Z
- **created_at:** 2020-01-18T21:13:55Z
- **Archiviert:** nein
- **URL:** https://github.com/bevyengine/bevy
- **README:** L

**Was das Projekt laut README tut:** Bevy ist eine „erfrischend einfache“, datengetriebene Spiel-Engine in Rust (Entity-Component-System-Architektur), laut README für 2D und 3D, frei und quelloffen. Das README warnt, dass Bevy sich noch in einer frühen Entwicklungsphase befindet, Funktionen fehlen, die Dokumentation dünn ist und etwa alle drei Monate eine neue Version mit Brüchen in der Programmierschnittstelle erscheint. Doppelt lizenziert (MIT/Apache-2.0).

**Warum interessant / für wen:** Der große, quelloffene Außenseiter unter den Engines; Anker für die Rubrik als gesunde Gemeinschaft ohne KI-Fokus (aber: es wird mit KI-Werkzeugen oft kombiniert, was die Beschreibung nicht belegt).

---

## B12. Virtastic/OpenTES3

- **Beschreibung laut Repo (Original):** „OpenTES3 (formerly openmw-web): one shared Morrowind world in your browser. The OpenMW engine compiled to WebAssembly. with a server that owns the world. Play the single-player game alone or with friends.“
- **Sterne:** 155 (exakt, 03.12.2026), ≈ 160
- **Sprache:** C++
- **Lizenz:** GPL-3.0
- **pushed_at:** 2026-12-03T13:34:13Z
- **created_at:** 2026-07-02T13:33:08Z
- **Archiviert:** nein
- **URL:** https://github.com/Virtastic/OpenTES3
- **README:** L

**Was das Projekt laut README tut:** OpenTES3 (bis 01.12.2026 „openmw-web“) ist der Versuch, Morrowind in eine einzige gemeinsame Online-Welt im Browser zu bringen: Die Open-Source-Engine OpenMW (Neuimplementierung von The Elder Scrolls III: Morrowind) wird zu WebAssembly kompiliert und läuft clientseitig im Desktop-Browser (Chrome/Chromium), ein Server verwaltet die Welt. Es sind keine Spieldaten enthalten: Man muss einmal nachweisen, dass man Morrowind besitzt. Version 2 ist laut README ein einziger gehosteter öffentlicher Server (play.opentes3.com), kein Selbst-Hosting vorgesehen. Das Projekt sammelt Spenden (Patreon, Ko-fi).

**Warum interessant / für wen:** Kurioses und brandaktuell (2.0 am 01.12.2026): Ein Rollenspiel-Klassiker wird zur Mehrspieler-Welt im Browser. Vorsicht: sehr junges Projekt (seit Juli 2026), öffentlicher Server, der Betrieb liegt bei einem Anbieter; Funktion und Rechtslage nicht geprüft.

---

## Reserve

- **OpenRCT2/OpenRCT2** (Metadaten verifiziert): „An open source re-implementation of RollerCoaster Tycoon 2 🎢“, 16,648 Sterne, C++, GPL-3.0, pushed_at 2026-12-03T12:32:36Z, created_at 2014-04-01T23:32:25Z, nicht archiviert, https://github.com/OpenRCT2/OpenRCT2. README gelesen (nur Anfang): Neuimplementierung von RollerCoaster Tycoon 2, Chat über Discord. Kontrast zum VCMI-Eintrag; zugleich nicht KI-bezogen.
- **Weitere Fundstücke aus Trefferlisten (Metadaten aus Suchlisten, README NICHT gelesen, nur (S))**: nexu-io/opengame (5.183 Sterne, „The Super Game Agent“), IvanMurzak/Unity-MCP (4.775), mindcraft-Ableger wie yc-software/minecraft-agent-harness (243), JesseRWeigel/minecraft-agent-swarm (39), skygazer42/pokemon-chat (411, Pokémon-Chat-Assistent, kein Spielagent), zjunet/PTCG-Bench (24, Pokémon-Sammelkartenspiel-Benchmark), AetherLabsAI/GameAnything (95), OpenMW/openmw (6.808). Status: NICHT einzeln über `repo:` verifiziert und README nicht gelesen.

## Lücken Teil B

- **Neuronale Spiel-Engines:** Für DIAMOND (eloialonso/diamond, 2.138 Sterne) ergab die Abfrage letzten Push am 06.12.2024, also nicht „lebendig“ und ausgeschlossen. Oasis/GameNGen: keine aktiv gepflegten Repos über die Suche gefunden (nur Kleinstprojekte mit 0 Sternen). Einziger aufgenommener Weltmodell-Kandidat ist Matrix-Game-3.5.
- Kein Repo zu **KI-Playtesting** aufgenommen; Fundstücke (satelliteoflove/godot-mcp, glitchless) sind unverifiziert.
- Kein eigenes Repo für **prozedurale Generierung**; eine Suche (Wave Function Collapse, Dungeon) lieferte keine Treffer über 300 Sterne im Zeitraum.
- OpenMW wurde als eigener Eintrag nicht aufgenommen (nur über OpenTES3).
- Die in den READMEs genannten Zahlen (Installationen, Tool-Aufrufe, „erste KI“) sind Eigenangaben der Projekte.
- Stand der Sterne: nur 3.12.2026.

## Pick des Monats (Teil B)

**Empfehlung: B12 Virtastic/OpenTES3.** Begründung: brandneues Release (2.0 am 01.12.2026, Push vom 03.12.2026), starkes Bild („Morrowind als gemeinsame Welt im Browser“), klare Verbindung zur Neuimplementierungs-Szene (OpenMW), gut für Laien erklärbar. Caveats: nur 155 Sterne, junges Projekt, nicht ausprobiert, Rechtslage und Betrieb nicht geprüft; es ist ein reines Spielprojekt ohne KI-Bezug.

Falls der Pick KI-Bezug haben soll: **Alternative 1: B1 mindcraft** (6.073 Sterne, bekanntes Projekt, Sprachmodelle in Minecraft; letzter Push 27.10.2026, also älter als einen Monat). **Alternative 2: B8 continual-harness** (Pokémon-Agent mit Forschungsbezug, Push 23.11.2026; Aussagen zu „erster KI“ sind Eigenangabe).
