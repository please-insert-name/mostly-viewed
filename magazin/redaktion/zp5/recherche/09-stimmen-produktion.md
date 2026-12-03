# 09 – Stimmen aus der Spieleproduktion (ohne Reddit) zum Report „Von zwei bis acht“

Stand: 3. Dezember 2026. Reddit wurde nicht versucht (siehe 07), auch nicht über Spiegel oder Archive. Ergebnis: **18 Funde, alle Status L** (Wortlaut im Volltext der Seite gelesen), **6 davon als stärkste markiert**. 8 Funde sind namentliche Stimmen mit Funktion (alle über Journalismus vermittelt, siehe unten; davon 1 deutschsprachig: F18), 9 sind Pseudonyme (nicht überprüfbar), 1 ist anonym (F15).

## Wichtig vorab: was „L“ hier heißt
- WebFetch liefert nur eine Modell-Extraktion mit Zitatkürzung (ca. 125 Zeichen). Deshalb habe ich den Volltext per Bash (curl/Python, über den Agent-Proxy) geholt: Hacker-News-Algolia-API (`/items/<id>`), Godot-Forum (Discourse-JSON), Seiten von GamesRadar, PC Gamer, GamesWirtschaft als Rohtext. „L“ heißt: Wortlaut dort selbst gelesen, Zeichen für Zeichen aus dem Rohtext übernommen (typografische Apostrophe wie im Original).
- **GamesRadar, PC Gamer und GamesWirtschaft sind Vermittlung.** Die Zitate stehen im Artikel in Anführungszeichen; die Primärquellen (Interviews, X-Posts, Pedercinis Blog, Gamesindustry.biz-Original zu InnoGames) habe ich nicht gelesen. Im Heft als „sagte gegenüber GamesRadar“ o. Ä. ausweisen. Vor Druck jeden Treffer einmal im Browser gegen die Seite prüfen.
- Hacker News und Godot-Forum: Pseudonyme. Rolle und Alter sind Selbstauskunft und nicht überprüfbar. Übersetzungen sind von mir.
- Keine Zitate, die Dritte namentlich beschuldigen: Bei F2 (dustbunny) enthält der Kommentar solche Sätze über namentlich genannte Personen. Sie sind weder zitiert noch übersetzt; nur die zwei markierten Sätze verwenden.

## Zugangslage
**Zugänglich (Volltext):** HN-Algolia-API (Suche und Items), Godot-Forum (JSON), GamesRadar, PC Gamer, GamesWirtschaft (inkl. Tag-Feeds), PCGH, mein-mmo.de, 80.lv, Computerwoche, Unreal-Forum-JSON (Suche aber unergiebig).
**Nicht zugänglich:** Unity Discussions (403), gamedev.net inkl. News-Seiten (403), TIGSource (403), Polycount (keine Verbindung), itch.io-Community (429), Bluesky-Suche (403), Mastodon-Suche (leer, braucht Login). Kotaku lädt per Rohabruf ohne Artikelkörper.
**Nicht ausgewertet:** Mastodon-Tag-Timelines sind erreichbar, aber nicht durchsucht (Zeitbudget). GDC-Vault nicht geprüft.
**Nicht gefunden:** Erfahrungsberichte aus erster Hand von QA-Tester:innen, Synchronsprecher:innen und Concept Artists in frei lesbaren Foren (siehe Lücken).

## Suchprotokoll (chronologisch, Auszug)
1. HN-Algolia `search?tags=comment` mit „game developer AI studio“ und „I work in games AI“ (WebFetch): nur Kurzfragmente, deshalb Wechsel auf Rohabruf per curl.
2. Eigenes Skript gegen `search_by_date` (Kommentare ab 01.01.2025), Filter: Selbstauskunft-Muster plus Spiel-Begriffe plus KI-Begriffe. Anfragen u. a.: „game developer AI“, „game studio AI“, „gamedev AI art“, „Unity AI coding“, „Unreal AI“, „Godot AI“, „game QA testing AI“, „Steam AI disclosure“, „game artists AI“, „voice actors AI games“, „indie game LLM“, „game industry layoffs AI“, „I’m a QA tester games“, „concept artist laid off“, „studio forces us to use AI“, „junior game developer AI hiring“ u. a. (rund 25 Anfragen, je 2 Seiten à 50).
3. Threads komplett gezogen und nach Selbstauskunft gefiltert: „The Impact of AI on Game Dev Jobs“ (47471943), „Indie game developers have a new sales pitch: being ‘AI free’“ (46057000), „Epic Games tells employees to use AI to get Disney game done“ (50062237), „Indie Game Development with AI“ (50432523), „How do I get into the game industry“ (45036052), „AI can clone your indie game, but not its soul“ (49950288), „Epic Games Turns to AI Coding for the Unreal Engine“ (50573681), „Clair Obscur … award stripped“ (46342902), „GameMaker adopts Godot’s AI policy“ (50729675).
4. Godot-Forum-Suche (Discourse `search.json`): Threads 137567 (Vibe-Coding-Postmortem), 132109 (AI-Code beantworten), 129968 (Meinungen zu generativer KI), 147836 (LLM-Tempo-Test) gelesen. Ergebnis fast nur Hobby-Stimmen; ein Fund (F1).
5. Unreal-Forum-Suche: nur Marktplatz-/Showcase-Threads, nichts verwertbar.
6. WebSearch „GamesWirtschaft KI Arbeitsalltag“, „gamedeveloper.com Blog …“, „game QA tester AI“, „itch.io devlog …“, Blog-/Postmortem-Suchen: überwiegend Sekundärberichte. Verwertet: GamesRadar-Feature (Austin Wood, 11.06.2026), GamesRadar-Indie-Feature (19.07.2026), PC Gamer (Larian/QA, 07.11.2025; Pedercini, 24.10.2026), GamesWirtschaft-Tag-Feed (InnoGames, 23.03.2026).
7. Geprüft und verworfen: siehe „Nicht verwendet“.

---

## Stärkste 6
| Rang | Fund | Passt in Report |
|---|---|---|
| 1 | F11 Kythreotis (Sable, Shedworks): „If we automate junior roles out of existence, the industry will suffer greatly.“ | „Wer lernt noch?“, direkt hinter „Die Fleißstrecke war immer auch die Lehrzeit.“ (Pull-Quote ersetzen oder ergänzen); vor dem Franzosen aus der GDC-Umfrage |
| 2 | F12 Xalavier Nelson Jr.: „Generative AI is a can button, not a should button“ | „Null bis eins“, nach „Diesen Geschmack liefert das Modell nicht mit.“ |
| 3 | F13 Sam Barlow (über eine Kollegin/einen Kollegen): „the actual work was much harder than writing everything fresh“ | „Stimmen und Skizzen“ (Text/Dialog als Gegenstück zur Embark-Arbeitsteilung) oder Fleißstrecke als Beleg für Mehrarbeit |
| 4 | F7 HN johnnyanmac („I work in games“): „I’d spend more time optimizing what it makes than it saved.“ | „Die Fleißstrecke“, Code: als Gegenstimme zu F2/F3 (Zeitersparnis) |
| 5 | F18 Thomas Lehr, InnoGames: „Die Alternative wäre gewesen, dass wir das Spiel einstellen“ | „Wer lernt noch?“, vor dem Take-Two-Absatz: Stellenumbau mit Zahlen (25 auf 2 bis 4 Personen), einzige deutsche Stimme |
| 6 | F14 Bruce Straley: „you still need people to have taste, and you still need people to understand craft“ | „Acht bis zehn“, als Echo auf den Direktor aus Tennessee |

Nachrücker: F10 Gaider („How are we going to train up the next generation of devs …“), F6 forestrywat („Art is never the bottleneck in games.“), F1 lpshred (Vibe-Coding-Absturz, aber Hobbyprojekt).

---

## Funde

### Null bis eins / Vibe-Coding bei echten Spielen

**F1 – lpshred, Godot-Forum** (Pseudonym; **Hobbyprojekt, kein Berufsentwickler**)
- Titel: „Post-mortem of my failed attempt to vibe-code a metroidvania game“
- URL: https://forum.godotengine.org/t/137567/1 · Datum: 23.04.2026
- Selbstauskunft: „I’m a 38 year old father of 5 who has a 15-year career in cybersecurity and who has always loved video games.“
- Original: „I spent about 40 hours over a couple of months chasing a dream fueled by AI marketing hype. Vibe-coding full projects is largely a myth and today’s models and agents aren’t able to build anything more than prototypes.“ Und: „While they might work for single page web apps, metroidvanias (and most games in general) are highly choreographed chaos running at 60fps.“
- Übersetzung: „Ich habe in ein paar Monaten etwa 40 Stunden damit verbracht, einem Traum nachzujagen, den die KI-Werbung befeuert hat. Vibe-Coding ganzer Projekte ist weitgehend ein Mythos, und heutige Modelle und Agenten schaffen nicht mehr als Prototypen.“ / „Für Einseiten-Web-Apps mag es taugen, aber Metroidvanias (und die meisten Spiele überhaupt) sind hochgradig choreografiertes Chaos bei 60 Bildern pro Sekunde.“
- Kontext: Gescheiterter Versuch, ohne Godot-Kenntnisse ein Spiel mit Gemini, Replit und Cursor zu bauen; Abbruch, als sich eine Zustandsmaschine als Mogelpackung erwies. Nüchtern bis verärgert. Nicht als „Entwickler“ ausweisen, sondern als Hobbyist mit IT-Beruf.

**F2 – dustbunny, Hacker News** (Pseudonym)
- Titel: „Jonathan Blow – If AI solved coding, why is my software still the same? [video]“
- URL: https://news.ycombinator.com/item?id=50498788 · Datum: 14.11.2026
- Selbstauskunft: „I’m a senior game developer at a large company. I work on the core of an extremely widely used game engine.“
- Original: „I have fairly concrete evidence of the insane productivity gains one can get with smart AI usage.“
- Übersetzung: „Ich habe ziemlich konkrete Belege für die wahnsinnigen Produktivitätsgewinne, die man mit kluger KI-Nutzung erzielen kann.“
- Kontext: Begeisterte Gegenstimme zu einem skeptischen Video-Vortrag; Belege liefert er im Kommentar nicht. **Nur diese beiden Sätze verwenden** (Rest beschuldigt Dritte namentlich).

**F3 – socalgal2, Hacker News** (Pseudonym)
- Titel: „Why do I lose my passion and want to do nothing?“
- URL: https://news.ycombinator.com/item?id=49505475 · Datum: 31.08.2026
- Selbstauskunft: „Similarly I made games for decades.“ (aktuelle Rolle unklar)
- Original: „LLMs have made me pick up and complete 6 projects in the last 6 months. They removed the tedium and frustration of dealing with bad docs, version breaks, etc and let me build the things I wanted to build without getting stuck in the weeds“
- Übersetzung: „LLMs haben mich in den letzten sechs Monaten sechs Projekte aufgreifen und abschließen lassen. Sie haben die Mühsal und den Frust mit schlechten Dokus, Versionsbrüchen usw. weggenommen, sodass ich bauen konnte, was ich wollte, ohne im Kleinkram stecken zu bleiben.“
- Kontext: Kommentar, in dem er zugleich sagt, Programmieren fühle sich „nicht mehr besonders“ an. Positive Stimme (Zeitersparnis bei Fleißarbeit).

### Die Fleißstrecke: Code

**F4 – vblanco, Hacker News** (Pseudonym)
- Titel: „Epic Games Turns to AI Coding for the Unreal Engine“
- URL: https://news.ycombinator.com/item?id=50575474 · Datum: 20.11.2026
- Selbstauskunft: „I develop games with them, and know other devs who also do, all of us using AI extensively.“
- Original: „None of us use the official unreal engine MCPs and similar tools, because they are simply almost useless. We all run our own, and deeply optimize the engine.“
- Übersetzung: „Keiner von uns nutzt die offiziellen Unreal-Engine-MCPs und ähnliche Werkzeuge, weil sie schlicht fast nutzlos sind. Wir betreiben alle unsere eigenen und optimieren die Engine tief.“
- Kontext: Entwickler, der intensiv mit KI arbeitet, sieht die Herstellerwerkzeuge der Engine als untauglich; ergänzt, die Hälfte seiner Bekannten wechsle zu Godot. Nüchtern bis genervt.

**F7 – johnnyanmac, Hacker News** (Pseudonym) – *stärkste 6, Rang 4*
- Titel des Threads: „Some things just take time“
- URL: https://news.ycombinator.com/item?id=47483550 · Datum: 22.03.2026
- Selbstauskunft: „Personally, I work in games.“
- Original: „Even if LLMs could code up the game, I’d spend more time optimizing what it makes than it saved. It simply doesn’t help for the kind of software I work with.“ Davor im selben Kommentar: „Theres a war of consumers and executives, and I’m trapped in the middle taking heat from both.“ (Original ohne Apostroph in „Theres“, wie im Kommentar.)
- Übersetzung: „Selbst wenn LLMs das Spiel programmieren könnten, würde ich mehr Zeit damit verbringen, das Ergebnis zu optimieren, als es gespart hat. Für die Art Software, mit der ich arbeite, hilft es schlicht nicht.“ / „Es gibt einen Krieg zwischen Kundschaft und Führungsetage, und ich sitze in der Mitte und kriege von beiden Seiten Druck.“
- Kontext: Begründung, warum LLM-Code für leistungskritischen Spielcode keine Zeit spart (Echtzeit, Hardwaregrenzen). Rolle im Studio nicht genannt. Derselbe Nutzer schrieb am 29.01.2026 (https://news.ycombinator.com/item?id=46804509): „also I work in games, and generative AI is simply trash in quality right now“. Verärgert.

### Die Fleißstrecke: Lokalisierung und Sprache

**F5 – vblanco, Hacker News** (Pseudonym; derselbe Nutzer wie F4)
- Titel: „Like digging ‘your own grave’: The translators grappling with losing work to AI“
- URL: https://news.ycombinator.com/item?id=46752219 · Datum: 25.01.2026
- Selbstauskunft: „For a indie videogame i work on, we tried a couple translation agencies, and they gave terrible output.“
- Original: „we went with freelancers for some of the languages as we couldn’t really validate the AI output on those languages.The freelancers took a month to do the translation vs the 2-3 days we ourselves took for the languages we knew and we could monitor the AI output.“ (Schreibweise wie im Original, „couldn’t“ dort mit geradem Apostroph: „couldn't“.)
- Übersetzung: „Für einige Sprachen sind wir zu Freiberuflern gegangen, weil wir die KI-Ausgabe in diesen Sprachen nicht wirklich prüfen konnten. Die Freiberufler brauchten einen Monat für die Übersetzung, gegenüber 2 bis 3 Tagen, die wir selbst für die Sprachen brauchten, die wir kannten und deren KI-Ausgabe wir kontrollieren konnten.“
- Kontext: Indie-Team baut eigene KI-Übersetzungskette, behält Menschen dort, wo es nicht prüfen kann. Die Zeitangabe ist Selbstbericht und vergleicht Äpfel mit Birnen (Freiberufler übersetzen, das Team prüft nur); als Stimmung, nicht als Messwert verwenden. Passt zu „Stimmen und Skizzen“ (Maschine skizziert, Mensch macht fertig), betrifft aber Text, nicht Sprachaufnahmen.

**F9 – bob1029, Hacker News** (Pseudonym)
- Titel: „Indie game developers have a new sales pitch: being ‘AI free’“
- URL: https://news.ycombinator.com/item?id=46058303 · Datum: 26.11.2025
- Selbstauskunft: „I’ve been working with a partner on a game“
- Original: „we decided that AI assets are acceptable to use for targeted scenarios like localization and accessibility (text-to-text, text-to-speech). The red line is AI cannot be the prime generator of content.“
- Übersetzung: „wir haben entschieden, dass KI-Assets in gezielten Fällen wie Lokalisierung und Barrierefreiheit (Text zu Text, Text zu Sprache) akzeptabel sind. Die rote Linie ist: KI darf nicht der Haupterzeuger von Inhalten sein.“
- Kontext: Zweierteam zieht die Grenze bei Eigenautorenschaft; Computerstimme nur als Barrierefreiheit. Datum 2025, knapp vor dem Zeitraum 2026. Nüchtern.

**F16 – Paolo Pedercini (Entwickler von „Future? No Thanks!“), laut PC Gamer**
- Titel: „‘I drank from the chalice of blood’: indie dev scrubs his game of AI-generated voice lines …“ (PC Gamer)
- URL: https://www.pcgamer.com/gaming-industry/game-development/i-drank-from-the-chalice-of-blood-indie-dev-scrubs-his-game-of-ai-generated-voice-lines-having-previously-described-the-technology-as-anti-human-and-anti-art/ · Datum: 24.10.2026
- Namentlich, Funktion laut Artikel: „developer of Future? No Thanks!“ (PC Gamer: „Paolo Pedercini, developer of Future? No Thanks!“). Eine wörtliche Selbstauskunft zur Rolle steht im Artikel nicht als Zitat; als Zitat nur der folgende Satz.
- Original (laut PC Gamer Pedercinis Worte): „Steam doesn’t require disclosure of generative AI for things like code assistance, so many people assume their favorite indie games don’t use AI at all just because the developers stay mum“ (im Artikel mit geraden Apostrophen).
- Übersetzung: „Steam verlangt keine Offenlegung generativer KI für Dinge wie Code-Hilfe, deshalb nehmen viele an, ihre liebsten Indie-Spiele nutzten gar keine KI, nur weil die Entwickler schweigen.“
- Kontext: Er hatte erst Computerstimmen und etwas KI-Code eingeräumt, dann Stimmen durch Menschen ersetzt, nach Anfeindungen. Der Satz stützt den Report-Hinweis, dass die 49,9 Prozent bei Steam nur sichtbare Inhalte erfassen. **Die Behauptung ist seine eigene Wertung, nicht von mir geprüft; die Regeln der Plattform nennt der Report bereits.** Primärquelle (Blog) nicht gelesen.

### Stimmen und Skizzen: Concept Art, Text, Synchron

**F6 – forestrywat, Hacker News** (Pseudonym)
- Titel: „Video game lawyer says all her clients have anti-AI contracts“
- URL: https://news.ycombinator.com/item?id=49282125 · Datum: 13.08.2026
- Selbstauskunft: „I’ve worked in the industry“
- Original: „Art is never the bottleneck in games. It’s why so much DLC is cosmetic items. Artists finish and gotta be making more stuff, but the rest of the studio is still powering through the final feature list.“ Und: „You want to spend two months on some spike to see if AI might pay off? Good luck, we’ll go bankrupt.“ (Im Original: „we'll“ mit geradem Apostroph.)
- Übersetzung: „Kunst ist in Spielen nie der Engpass. Deshalb ist so viel DLC kosmetisch: Die Künstler werden fertig und müssen weiter etwas herstellen, während der Rest des Studios noch die letzte Funktionsliste abarbeitet.“ / „Du willst zwei Monate für einen Test aufwenden, ob sich KI lohnt? Viel Glück, dann gehen wir pleite.“
- Kontext: Begründungsliste, warum Studios KI-Assets meiden; Rolle unklar („the industry“). Gut, um den Satz „63 Prozent der Offenlegungen betreffen Artwork“ zu kontrastieren: Dort, wo KI am meisten angeboten wird, sitzt laut dieser Stimme der Engpass nicht.

**F12 – Xalavier Nelson Jr., laut GamesRadar** – *stärkste 6, Rang 2*
- Artikel (GamesRadar, Autor Austin Wood): Der Seitentitel ist im Rohabruf nicht erschienen; die Unterzeile lautet „With credits ranging from Dispatch and Marvel Rivals to Uncharted and Dragon Age, over 30 devs share their thoughts on gen AI“. Der Titel muss vor Druck im Browser abgelesen werden.
- URL: https://www.gamesradar.com/games/why-so-many-game-developers-dont-want-to-use-generative-ai · Datum: 11.06.2026
- Funktion laut Artikel: „Strange Scaffold boss Xalavier Nelson Jr., a prolific dev who’s worked on over 100 games“
- Original: „Generative AI is a can button, not a should button, and every game you have loved is built off of shoulds“
- Übersetzung: „Generative KI ist ein Kann-Knopf, kein Soll-Knopf, und jedes Spiel, das du geliebt hast, ist aus Sollen gebaut.“
- Kontext: Begründung, warum KI die Kostenprobleme großer Spiele nicht löst (Umfang werde zum Selbstzweck). Verärgert/nüchtern.

**F13 – Sam Barlow, laut GamesRadar** – *stärkste 6, Rang 3*
- Gleicher Artikel wie F12 (URL und Datum dort).
- Funktion laut Artikel: „a former Silent Hill writer now known for Her Story and Immortality“
- Original (Barlow über eine Kollegin/einen Kollegen, die/der KI-Dialog „aufräumen“ sollte, zu geringerem Honorar und kürzerer Frist): „But the actual work was much harder than writing everything fresh because they had to keep trying to figure out what the original intent was or fix things that made no sense at all“
- Übersetzung: „Aber die eigentliche Arbeit war viel schwerer, als alles neu zu schreiben, weil man ständig herausfinden musste, was ursprünglich gemeint war, oder Dinge reparieren musste, die überhaupt keinen Sinn ergaben.“
- Kontext: Mehrarbeit durch KI-Text; Barlow nennt die heutigen Einsätze im Artikel „inefficient and broken“. Das Zitat steht bei Barlow, die Kollegin/der Kollege bleibt ungenannt (gut, nichts über Dritte). Barlow berichtet aus zweiter Hand: im Heft so ausweisen.

**F14 – Bruce Straley, laut GamesRadar** – *stärkste 6, Rang 6*
- Gleicher Artikel wie F12.
- Funktion laut Artikel: „a Naughty Dog veteran best known for games like Uncharted 4 and The Last of Us, and he’s now heading up Coven of the Chicken Foot as an indie“
- Original: „I’m scared, is how I feel. I’m scared for what it means for everything that I’ve learned about game development.“ und „you still need people to have taste, and you still need people to understand craft to be able to get to an end result that is worth anything“
- Übersetzung: „Ich habe Angst, so fühlt es sich an. Ich habe Angst davor, was es für alles bedeutet, was ich über Spieleentwicklung gelernt habe.“ / „Man braucht weiterhin Leute mit Geschmack und Leute, die Handwerk verstehen, um zu einem Ergebnis zu kommen, das etwas wert ist.“
- Kontext: Veteran zwischen Angst und Beharren auf Erfahrung; der zweite Satz ist fast eine Bestätigung des Tennessee-Direktors, aber unabhängig gesagt.

### QA und angeordnete Nutzung

**F17 – Michael Douse (Publishing Director, Larian), laut PC Gamer**
- Titel: „Larian publishing director balks at Square Enix’s push to replace QA workers with AI …“
- URL: https://www.pcgamer.com/gaming-industry/larian-publishing-director-balks-at-square-enixs-push-to-replace-qa-workers-with-ai-the-idea-that-qa-people-can-be-replaced-at-a-large-scale-is-stupid-they-are-a-massively-advantageous-vibe-check · Datum: 07.11.2025 (Post auf X vom 06.11.2025; Primärpost nicht gelesen)
- Funktion laut Artikel: „Larian publishing honcho Michael Douse“ / „publishing director at Baldur’s Gate 3 developer Larian“
- Original: „AI and automation is clearly integral to QA for any large scale game“ und „the idea that QA people can be replaced at a large scale is stupid because it supposes that the conversations with them can be replaced and they can’t. They are a massively advantageous vibe check.“ Im weiteren Thread nannte er laut Artikel QA-Stellen „gateways to the industry“ (Teilzitat).
- Übersetzung: „KI und Automatisierung sind für jedes große Spiel klar ein fester Teil der QA.“ / „Die Vorstellung, QA-Leute ließen sich in großem Maßstab ersetzen, ist dumm, denn sie setzt voraus, dass sich die Gespräche mit ihnen ersetzen lassen, und das geht nicht. Sie sind ein enorm vorteilhafter Stimmungstest.“ / „Tore zur Branche“.
- Kontext: **Der Report zitiert „stupid“ und „vibe check“ bereits (Überschrift-Basis).** Neu für den Report: Die Einordnung von QA als Einstiegsweg („gateways to the industry“) passt zu „Wer lernt noch?“. Datum liegt vor 2026.

**F15 – anonymer Lead Developer eines großen Studios, laut GamesRadar** (anonym, nicht überprüfbar)
- Gleicher Artikel wie F12.
- Funktion laut Artikel: „A lead developer at a large studio who wished to remain anonymous“
- Original: „we have no choice because it’s in your face“ und „it’s starting to impact how we work every day“ (beides Teilzitate im Artikel); Haltung laut Artikel: „personal feeling is also mixed“.
- Übersetzung: „wir haben keine Wahl, weil es einem ins Gesicht springt“ / „es beginnt, jeden Tag zu beeinflussen, wie wir arbeiten“.
- Kontext: Zum Thema angeordnete bzw. unvermeidliche Nutzung der einzige Beleg aus erster Hand in dieser Recherche; er ist anonym und nur in Fragmenten zitiert. Im Heft schwach, besser als Stimmungsbeleg in einem Nebensatz.

### Wer lernt noch? / Stellenumbau

**F11 – Gregorios Kythreotis (Sable, Shedworks), laut GamesRadar** – *stärkste 6, Rang 1*
- Titel: „‘It creates lesser games’: Indie game studios are supposed to love generative AI, so why do the 25 devs I spoke to avoid it?“ (Autor Austin Wood)
- URL: https://www.gamesradar.com/games/it-creates-lesser-games-indie-game-studios-are-supposed-to-love-generative-ai-so-why-do-the-25-devs-i-spoke-to-avoid-it/ · Datum: 19.07.2026
- Funktion laut Artikel: „Sable lead Gregorios Kythreotis of Shedworks“
- Original: „I also feel some of the so-called ‘easy’ or ‘mundane’ jobs that AI can automate, such as writing barks, are part of the process of authoring and making art, and provide important places for junior level staff to cut their teeth in the industry. If we automate junior roles out of existence, the industry will suffer greatly.“ (Anführungszeichen im Original einfach gesetzt.)
- Übersetzung: „Ich finde auch, dass manche der sogenannten ‚leichten‘ oder ‚banalen‘ Aufgaben, die KI automatisieren kann, etwa das Schreiben von Barks [kurzen Zurufen von Figuren], Teil des Verfassens und Gestaltens sind und für Nachwuchskräfte wichtige Orte, um sich die Zähne auszubeißen. Wenn wir Einstiegsrollen wegautomatisieren, wird die Branche stark darunter leiden.“
- Kontext: Direkte Antwort auf die Frage des Reports: Die Fleißstrecke ist die Lehrzeit, Stimme eines Leitenden aus einem Indie-Studio, das KI ablehnt (eigene Position, kein Neutraler).

**F10 – David Gaider (Summerfall Studios), laut GamesRadar** (Nachrücker)
- Gleicher Artikel wie F12 (11.06.2026).
- Funktion laut Artikel: „former Dragon Age narrative lead turned Summerfall Studios co-founder“
- Original: „How are we going to train up the next generation of devs if we eliminate every entry-level task?“ und „It’s not ready for prime time. There’s just a lot of executives who really, really want it to be.“
- Übersetzung: „Wie wollen wir die nächste Generation von Entwicklern ausbilden, wenn wir jede Einstiegsaufgabe abschaffen?“ / „Es ist nicht reif für die Hauptbühne. Es gibt nur viele Führungskräfte, die sich das sehr wünschen.“
- Kontext: Ergänzt F11; „executives“ ist allgemein, nicht personalisiert.

**F8 – fidotron, Hacker News** (Pseudonym)
- Titel: „How do I get into the game industry“
- URL: https://news.ycombinator.com/item?id=45065699 · Datum: 29.08.2025 (vor 2026, aber 2025 im Auftragszeitraum)
- Selbstauskunft: „I worked on the software dev side in the games industry for years.“
- Original: „I have never seen a worse time to be attempting to make a living doing that, it’s pure madness.“ und „To anyone wanting to make a living from the games industry I would advise simply going outside and doing something else.“ (Apostrophe im Original gerade.)
- Übersetzung: „Ich habe noch nie eine schlechtere Zeit erlebt, um zu versuchen, davon zu leben, es ist blanker Wahnsinn.“ / „Wer in der Spielebranche seinen Lebensunterhalt verdienen will, dem würde ich raten, einfach nach draußen zu gehen und etwas anderes zu machen.“
- Kontext: Antwort auf eine Einstiegsfrage; er nennt die Vision, dass Spiele „holodeck style“ aus Beschreibungen entstehen, als treibende Kraft, ohne KI als Alleinursache zu belegen. Düstere Stimme zum Einstieg.

**F18 – Thomas Lehr (Director Engineering, InnoGames), laut GamesWirtschaft** – *stärkste 6, Rang 5*
- Titel: „InnoGames lässt Sunrise Village seit einem Jahr von der KI bauen“
- URL: https://www.gameswirtschaft.de/wirtschaft/innogames-sunrise-village-ki-offensive-230326/ · Datum: 23.03.2026
- Funktion laut Artikel: „Im Oktober wurde Lehr zum Director Engineering befördert“, seit zehn Jahren bei InnoGames (Hamburg).
- Original (wörtliches Zitat im Artikel): „Die Alternative wäre gewesen, dass wir das Spiel einstellen“
- Kontext (Artikelaussagen, **nicht** Lehr-Zitate, als GamesWirtschaft-Bericht kennzeichnen): Das Aufbauspiel Sunrise Village hatte ein 25-köpfiges Vollzeit-Team; heute arbeiten laut Artikel „nur noch zwei bis vier Personen“ daran, Inhalte und Spielmechaniken entstehen mit generativer KI. Die Beschäftigten seien zum Puzzle-Spiel Cozy Coast gewechselt; ein Stellenabbau sei laut InnoGames nicht beabsichtigt. Es habe zunächst Widerstände gegeben, „weg vom Handwerk, hin zum ‚Prompt Operator‘“ (Paraphrase des Artikels). Derselbe Artikel erinnert an 70 Entlassungen vor drei Jahren. Quelle der Zahlen laut Artikel: Gamesindustry.biz (Original nicht gelesen).
- Einordnung: Sehr gute Stimme zum Stellenumbau und zur deutschen Lage, wo der Report „keine einzige Zahl“ fand. Die Zahlen sind Selbstauskunft des Unternehmens. Mobile-Spiele, deshalb laut GamesWirtschaft geringere KI-Ablehnung bei Spielenden als bei PC und Konsole.

---

## Lücken (ehrlich)
- **QA aus erster Hand:** keine frei lesbare Stimme gefunden, die selbst Tester:in ist. Nur Douse (Publisher-Sicht, F17). Der Fall des früheren EA/Respawn-Testers steht bei 80.lv ohne wörtliches Zitat (Paraphrase), deshalb nicht verwendet.
- **Synchron:** keine Stimme von Sprecher:innen. Nur Lokalisierung/Computerstimme bei Entwicklern (F5, F9, F16).
- **Concept Art:** nur F6 indirekt. Ein früherer Bungie-Künstler (Eddie Smith, FRVR/GamesRadar) hat ein starkes Zitat („AI is going to help you not finish games even more“), aber ich konnte das Datum nicht belegen; deshalb nicht aufgenommen.
- **Angeordnete KI-Nutzung:** nur F15 anonym. Die Berichte über EA (Business Insider) und Epic sind nur als Paraphrase oder Überschrift erreichbar.
- **Deutsche Stimmen:** nur F18. PCGH-Bericht zu Konrad Tomaszkiewicz (Game Director, The Blood of Dawnwalker, 26.11.2025) ist reine Paraphrase ohne Zitat; mein-mmo.de zeigt Leserkommentare (zum Beispiel „Aus Sicht eines Devs mit über 20 Jahren Berufserfahrung …“), aber ohne Nutzernamen in meinem Abruf und ohne Gewähr, dass es Spieleentwicklung ist.

## Nicht verwendet (und warum)
- HN-Kommentar von ralfd (23.09.2026), der einen Beitrag aus r/gamedev wörtlich zitiert: Reddit-Relais, laut Auftrag nicht verwenden.
- HN dpiers, veidr, kaydub, pcmaffey u. a.: Programmierer, aber keine Selbstauskunft als Spieleentwickler.
- Computerwoche (InnoGames, Volker Janz): Datum 10.10.2024, außerhalb des Zeitraums.
- Godot-Forum-Threads 132109, 129968, 147836: reine Community-Meinungen von Hobbyisten, kein verwertbarer Satz mit Berufsbezug.
- Wharton-Studie „Beyond Copy and Paste“ (20 Studios, April 2026): nur über Suchzusammenfassung gesehen, nicht gelesen.
