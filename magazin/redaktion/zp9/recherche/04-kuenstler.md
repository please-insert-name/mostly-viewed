# Dossier 04: „Bin ich noch Künstler?“ – Eigenanteil, wenn ein Agent die Umsetzung steuert

Stand: 9. Dezember 2026. Abrufdatum aller Quellen: 9. Dezember 2026 (alle Abrufe am selben Tag).

**Lesehinweis zu den Status-Angaben.** *belegt* = Originalquelle selbst gelesen. Bei Webseiten lief das über WebFetch, das eine Zusammenfassung durch ein kleines Modell liefert; wörtliche Zitate daraus habe ich mit „(WF)“ markiert und würde sie vor Druck noch einmal gegen die Seite prüfen. „Volltext lokal“ heißt: PDF heruntergeladen und mit pdftotext selbst gelesen, hier ist der Wortlaut sicher. *sekundär* = nur Bericht Dritter oder Suchsnippet. *Eigenangabe* = Hersteller/Projekt über sich.

**Interessenkonflikt.** Die Redaktion arbeitet mit Claude. Mehrere Fundstücke stammen von Anthropic selbst (Lernstudie, „Claude for Creative Work“, Rick Rubins „The Way of Code“, Claude-Code-„Learning“-Stil). Das ist jeweils vermerkt, Alternativen anderer Hersteller sind genannt (Cursor, Codex, ChatGPT; Derivatives TDMCP und Jamu sind modellunabhängig bzw. nicht von Anthropic).

---

## 1. Kurzfassung

1. Rechtlich trägt in Deutschland, der EU und den USA derselbe Kern: Geschützt ist nur, was ein Mensch erkennbar gestaltend bestimmt hat; Prompts allein reichen nach dem US Copyright Office „bei heutiger Technik“ nicht, und deutsche Instanzgerichte (AG München, OLG Düsseldorf 2026) folgen dem im Ergebnis. Ein höchstrichterliches Urteil dazu fehlt; Allen v. Perlmutter ist nach meinem Stand unentschieden.
2. Empirisch trägt: Wer sich beim Lernen vom Assistenten die Lösung geben lässt, versteht danach weniger (Anthropic/Shen & Tamkin: 52 Personen, d = 0,74; Bastani et al. PNAS), und wer ohnehin schwach ist, wird von der KI eher getäuscht (Prather et al., ICER 2024). Wer fragt und selbst entscheidet, schneidet besser ab. Alle diese Studien sind klein, kurz und betreffen Chat-Assistenten, nicht Agenten.
3. Nicht trägt: Die Behauptung „Agenten machen Erfahrene langsamer“ (METR 2025: +19 % Zeit) ist von METR selbst 2026 relativiert worden; für Kunst und Gestaltung gibt es keine der genannten Studien direkt.
4. Die Lehre reagiert vor allem mit Transparenz und Dokumentation (Ernst Busch, Kunstuniversität Linz, CCS Detroit) und mit dem Leitbegriff „intellektuelle Souveränität“ (Wissenschaftsrat, Juli 2026); konkrete Kunsthochschul-Curricula zu „parallel lernen“ habe ich nicht gefunden.
5. Die stärksten Stimmen aus der Praxis (Hobbs, Akten, McCormack/Krol) sagen übereinstimmend: Das Entscheiden bleibt beim Menschen, und es kommt aus Übung. Gegenposition (Idee zählt, Autorschaft war immer verteilt) ist historisch gut belegt (LeWitt, Cohen, Becker), wird aber vom Copyright Office für Prompts ausdrücklich zurückgewiesen.

---

## 2. Befunde

### 2.1 Stimmen aus der Praxis 2025/2026

| Wer | Aussage (Original, Übersetzung) | Quelle, Datum | Status |
|---|---|---|---|
| **Tyler Hobbs** (Generative-Art-Künstler) | „Vibe coding makes the coding easier, but it doesn't make the art any easier.“ (Vibe Coding erleichtert das Programmieren, nicht die Kunst.) „The challenge of making the art is identifying all of those open questions and making strong decisions.“ „And that ability comes out of years of artistic practice.“ Ob Vibe Coding Werke erzeugen könne, die sich wie seine anfühlen: „I am very skeptical of that.“ | Right Click Save, 5.5.2026, https://www.rightclicksave.com/article/please-respond-generative-arts-exquisite-corpse-tyler-hobbs-interview | belegt (WF) |
| **Memo Akten** (Künstler, Informatiker, UC San Diego) | „I never vibe coded until very recently.“ Wendepunkt: Claude Code mit Opus 4.5 im November 2025. „I would build it function by function because I was reading every single line.“ „I can't edit the code; I can only edit the specs.“ „It's not the code that I like; it's the design.“ „But vibe-coded code is really, really bad and it worries me if people are shipping actual products that way.“ (Er liefert strenge Markdown-Spezifikationen: „this is the architecture; this is what to do.“) | Le Random, 13.7.2026, https://www.lerandom.art/editorial/memo-akten-on-rituals-as-algorithms | belegt (WF) |
| **Jon McCormack & Stephen Krol** (SensiLab, Monash) | „Just as the ability to generate an image from a prompt does not make you an artist, the ability to generate software does not necessarily make you a creative coder.“ Und: „As clay is to a potter, code is to the creative coder.“ Der Code sei Material, die Trennung von Idee und Umsetzung „false“. Erfahrene Creative Coder könnten kurzfristig profitieren; langfristig drohe Entwertung der Codierfähigkeit. | „Does AI Herald the End of Creative Coding?“, ICCC 2026, Kategorie „Debate Sparks“ (Meinungsbeitrag), https://computationalcreativity.net/iccc26/papers/ICCC26_paper_201.pdf | belegt (Volltext lokal gelesen); Art: Positionspapier, keine Empirie |
| **Rick Rubin** | „Tools will come and tools will go. Only the vibe coder remains.“ „The Way of Code“, 81 Meditationen mit interaktiven Claude-Artefakten. | a16z-Podcast, 29.5.2025, https://a16z.com/podcast/rick-rubin-vibe-coding-is-the-punk-rock-of-software/; Projekt gemeinsam mit Anthropic | Zitat belegt (WF); Projekt = **Eigenangabe/Anthropic-Kooperation**. Kritik: Irish Times 30.8.2026 („frankly bleak“, nur Snippet) |
| **Brian Eno** | „I'm fascinated by the possibility of working with it.“ „My problem with AI is the ownership of it and what I know are the moral and social values of the people who own it.“ | AP-Interview (Sian Watson), 13.10.2026, https://www.cp24.com/news/entertainment/2026/10/14/qa-brian-eno-on-relaunching-opal-records-music-for-airports-ai-and-palestine | belegt (WF); keine Aussage zu Handwerk |
| **Blinder Produzent, anonym** (Reddit-Debatte um Jamu) | „In this case the AI is not making music for you, but carrying out your specific instructions.“ Anlass: überwiegend negative Reaktionen im r/ableton-Forum auf Claude-Steuerung von Ableton. | Resident Advisor, Tom Gledhill, 17.5.2026, https://de.ra.co/news/85209 | belegt (WF); Reddit selbst nicht gelesen; Person unbenannt |
| **Derivative** (TouchDesigner-Hersteller), Autor „Jarrett“ | Offizieller TDMCP-Server (Beta, 25.9.2026) lässt Agenten wie Claude oder Codex ein laufendes Projekt lesen und bauen. Eigene Einschränkung: „TouchDesigner is a visual language, and much of what makes a network good is how it reads to a person at a glance.“ Netzwerkbau sei weniger erprobt als Code-Editieren. | https://derivative.ca/community-post/derivative-tdmcp-mcp-server-touchdesigner-beta/75406 | **Eigenangabe** (belegt als Aussage des Herstellers) |
| **Anthropic** | „Claude can't replace taste or imagination, but it can open up new ways of working.“ Connectors u. a. für Blender, Ableton (nur Dokumentationsanbindung), Adobe, Resolume Arena/Wire; Claude als „on-demand tutor“. TouchDesigner wird nicht erwähnt. Keine Künstlerzitate. | https://www.anthropic.com/news/claude-for-creative-work, 28.4.2026 (aktualisiert 1.5.2026) | **Eigenangabe** |

Lücke: Zu VJs fand ich keine eigenständige Künstlerstimme (Resolume-Connector nur Herstellerangabe). Zach Lieberman und Casey Reas: keine 2026er Aussage zu Agenten gefunden.

### 2.2 Historische Parallelen

| Parallele | Beleg | Status |
|---|---|---|
| **Sol LeWitt** | „When an artist uses a conceptual form of art, it means that all of the planning and decisions are made beforehand and the execution is a perfunctory affair. The idea becomes a machine that makes the art.“ (Planung und Entscheidungen vorab, Ausführung nebensächlich; die Idee wird zur Maschine, die die Kunst macht.) Artforum 5:10, Sommer 1967, S. 79–84. Gelesen in der Kopie https://gwern.net/doc/design/1967-lewitt.pdf (Artforum-Seite und Monoskop waren gesperrt, nicht umgangen). | belegt (Volltext lokal) |
| **Anweisung an Auftragskünstler vs. Prompt** | Das US Copyright Office zieht genau diesen Vergleich: Prompten sei ähnlich wie „providing instructions to an artist commissioned to create a work“, aber bei Menschen könne der Auftraggeber „oversee, direct, and understand“ die Beiträge (Part 2, Abschn. zu Joint Authorship). | belegt (Volltext lokal) |
| **Harold Cohen/AARON** | Cohen 1988: AARON sei besser als „expert's system“ zu beschreiben denn als Expertensystem; 1989: „It's taken me 20 years to teach AARON to draw. How can I possibly teach it to color before I die?“; 2016: AARON sei „my program, my collaborator“. CHM-Text vergleicht die Rolle mit Atelierassistenten der Renaissance (Paraphrase des Autors Chris Garcia). | https://computerhistory.org/blog/harold-cohen-and-aaron-a-40-year-collaboration/ (23.8.2016), belegt (WF). Das Zitat „most remarkable artist's assistant in history, not as an artist“ (2005) nur aus Suchsnippet: sekundär |
| **Vera Molnár** | „The computer isn't dumb.“ Der Computer „humanizes your production“; Zufall als „a sort of artificial intuition“; „machine imaginaire“ als vorgestellter Computer, bevor sie einen echten hatte (Sinn aus Interview, wörtliche Fassung des „imagined“-Zitats nur sekundär). | Right Click Save, Interview 16./17.8.2022, veröffentlicht 26.8.2022, https://www.rightclicksave.com/article/an-interview-with-vera-molnar | belegt (WF) |
| **Manfred Mohr** | „One has to create the logic of what one wants to do before one starts.“ „If you write an algorithm, and the algorithm is accepted by you, that's what it is.“ „Whatever it does now, I have to accept.“ | RCS Magazine (Aleksandra Jovanić), 9.9.2022, https://www.rightclicksave.com/article/an-interview-with-manfred-mohr | belegt (WF). Das Hyperallergic-Zitat „The content of my work is the algorithm“ (2012) nur Snippet, Seite bezahlpflichtig |
| **Fotografie-Debatte** | Baudelaire, Salon von 1859: Fotografie als „refuge of every would-be painter, every painter too ill-endowed or too lazy to complete his studies“ (Übers. J. Mayne). | Aus Snippets und Zweitseiten; Original nicht gelesen | sekundär |
| **Moholy-Nagy „Telefonbilder“** | Er habe 1922 fünf Emailbilder telefonisch bei einer Schilderfabrik bestellt; MoMA datiert EM 3 auf 1923; Artforum und Artnet halten die reine Telefon-Geschichte für fraglich. MoMA-Seite war 403. | sekundär; Vorsicht: Mythos-Verdacht |
| **Sampling** | EuGH Große Kammer, 14.4.2026, C-590/23 („Pelham II“, Metall auf Metall): Pastiche ist ein eigener EU-Begriff, verlangt „objectively recognisable artistic or creative dialogue with the source material“ und ist „no general licence for artistic appropriation“. | https://intellectual-property-helpdesk.ec.europa.eu/news-events/news/cjeu-grand-chamber-rules-music-sampling-and-pastiche-first-cjeu-hearing-generative-ai-and-copyright-2026-04-24_en, belegt (WF) |
| **Atelier/verteilte Autorschaft** | Howard Becker, *Art Worlds* (1982): Kunst als Ergebnis des „cooperative activity“ eines Netzwerks. | Nur über Zweitseiten (SAGE, Kirkus); Buch nicht gelesen | sekundär |
| **„Vibe Coding“** | Andrej Karpathy, X-Post, nach Sekundärquellen 2.2.2025. Wortlaut laut Simon Willison (19.3.2025, https://simonwillison.net/2025/Mar/19/vibe-coding/): „There's a new kind of coding I call “vibe coding”“ … „forget that the code even exists“ … „I “Accept All” always, I don't read the diffs anymore.“ Karpathy selbst: „throwaway weekend projects“. | Wortlaut belegt (WF, Zitat bei Willison); **Datum unklar**: Willison-Seite nennt laut WF „February 6th“, andere Quellen 2./3. Februar. Original auf X nicht gelesen. Redaktion sollte das Datum selbst prüfen |

### 2.3 Recht

**USA**

- **Copyright Office, Part 2: Copyrightability (Januar 2025, 29.1.2025)**, Volltext lokal gelesen, https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf. Kernsätze: „The use of AI tools to assist rather than stand in for human creativity does not affect the availability of copyright protection for the output.“ „Based on the functioning of current generally available technology, prompts do not alone provide sufficient control.“ Geschützt sind sichtbare eigene Beiträge, „creative selection, coordination, or arrangement“ und „creative modifications“. Prompts „essentially function as instructions that convey unprotectible ideas“. Ausblick: Bei mehr Kontrolle der Nutzer „a different conclusion may be called for.“ Fall-zu-Fall-Prüfung. belegt.
- **Zarya of the Dawn**, Registration VAu001480196, Entscheidung vom 21.2.2023: Kashtanova ist Autorin von Text und Auswahl/Anordnung; die Midjourney-Bilder „are not the product of human authorship“; Midjourney „generates images in an unpredictable way“. belegt (Volltext lokal).
- **Thaler v. Perlmutter**: D.C. Cir. Nr. 23-5233 (2025) bestätigte die Human-Authorship-Pflicht; Supreme Court No. 25-449, Cert. verweigert am 2.3.2026 (Docket: https://www.supremecourt.gov/docket/docketfiles/html/public/25-449.html). belegt (WF). Keine Sachentscheidung des Supreme Court.
- **Allen v. Perlmutter**, D. Colo. 1:24-cv-02665 (Midjourney, über 600 Prompts plus Photoshop): Cross-Motions für Summary Judgment, Reply laut Zweitquelle 27.2.2026. **Ein Urteil habe ich nicht gefunden**; letzte Quelle (Faegre Drinker, 28.5.2026) nennt ihn anhängig. Vor Druck PACER prüfen. sekundär.

**Deutschland/EU**

| Entscheidung | Inhalt | Status |
|---|---|---|
| AG München, 13.2.2026, Az. 142 C 9786/25 | Drei rein KI-erzeugte Logos nicht geschützt; auch ein ca. 1.700 Zeichen langer Prompt und Korrekturrunden genügten nicht, weil die Vorgaben „so allgemein“ blieben (Zusammenfassungen); nicht rechtskräftig | sekundär (beck-aktuell, Morgan Lewis 25.6.2026; Volltext bei gesetze-bayern.de existiert, nicht gelesen) |
| OLG Düsseldorf, 2.4.2026, Az. I-20 W 2/26 | KI-Bild kein Werk, daher keine freie Bearbeitung; Nutzer hatte schöpferische Entscheidungen nicht dargelegt. **Widerspruch zwischen Quellen**: beyer.law: allgemeine Prompts reichen nicht; Morgan Lewis: Frage der Prompt-Schöpfung „offen gelassen“ | sekundär; Urteilstext bei medien-internet-und-recht.de verlinkt, nicht gelesen |
| LG Frankfurt, 17.12.2025, Az. 2-06 O 401/25 | Bei Hinweisen auf KI-Einsatz muss der Kreative den Schaffensprozess darlegen; menschlich verfasste Liedtexte bleiben geschützt; Berufung anhängig | sekundär. (Eine Kanzleiseite nannte „42 O 763/25“ für diesen Fall; Morgan Lewis ordnet 42 O 763/25 GEMA gegen Suno zu: Aktenzeichen-Verwechslung in einer Quelle) |
| LG München I, 11.11.2025, Az. 42 O 14139/24 (GEMA gegen OpenAI) | Memorisierung in Modell = Vervielfältigung; betrifft Training/Output, nicht Schöpfungshöhe; Berufung anhängig | sekundär |
| OLG Hamburg, 10.12.2025, Az. 5 U 104/24 (Kneschke/LAION) | TDM-Schranke, nicht Output-Schutz; Revision BGH I ZR 281/25, Verhandlung 3.9.2026, Ergebnis nicht gefunden | sekundär |
| EuGH C-250/25 Like Company/Google | Schlussanträge Szpunar 3.11.2026, Chatbot-Nutzung von Presseveröffentlichungen kann Rechte verletzen; kein Urteil | sekundär |

Ein Urteil von BGH oder EuGH zur Schutzfähigkeit KI-gestützter Werke habe ich nicht gefunden. Zum Maßstab: § 2 Abs. 2 UrhG (persönliche geistige Schöpfung), EuGH-Formel „own intellectual creation“.

- **Europäisches Parlament**, Entschließung vom 10.3.2026, P10_TA(2026)0066 (2025/2058(INI)), Volltext lokal gelesen: Erwägung AE: Urheberrecht „remains grounded in the principles of human authorship“; Ziff. 25: vollständig KI-generierter Inhalt, der die Kriterien nicht erfüllt, solle „ineligible for copyright protection“ bleiben, Public-Domain-Status klar bestimmt; Ziff. 28: „purely AI-generated content“ klar kennzeichnen. Nicht bindend. belegt.

**EU AI Act, Kennzeichnung (Art. 50)**

- Gilt ab **2.8.2026**. Für Systeme, die vor diesem Datum in Verkehr waren, gilt für die maschinenlesbare Markierung (Art. 50(2)) eine Übergangsfrist bis **2.12.2026**, also seit einer Woche abgelaufen (Commission-FAQ, https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act, belegt WF). Die Änderungsverordnung „Digital Omnibus“ (Verordnung (EU) 2026/1744, Amtsblatt 24.7.2026, in Kraft 27.7.2026) stammt aus Kanzleiangaben: sekundär.
- Pflichten betreffen Anbieter (Markierung) und Betreiber (Deepfakes, KI-Text zu Themen öffentlichen Interesses). Bei künstlerischen, kreativen, satirischen Werken ist die Offenlegung auf eine Weise zulässig, die „does not hamper the display or enjoyment of the work“. Text mit menschlicher Prüfung und redaktioneller Verantwortung ist befreit.
- Code of Practice final am 10.6.2026, freiwillig, rund 190 Unterzeichner Ende Juli (Commission-Seite, belegt WF). **Finaler Status der Leitlinien nicht bestätigt**: die Seite nennt nur den Entwurf vom 8.5.2026.
- Konsequenz für Leser: Art. 50 verlangt von einer Studentin, die mit einem Agenten ein Visual baut, in der Regel keine Kennzeichnung ihrer Arbeit, wohl aber bei Deepfakes; das ist meine Einordnung, keine Rechtsberatung, und die Quellen behandeln den Fall „Kunstwerk mit Agent“ nicht ausdrücklich.

### 2.4 Forschung zu Kompetenz und KI

| Studie | Design / Stichprobe | Ergebnis | Grenzen | Begutachtet? |
|---|---|---|---|---|
| **Shen & Tamkin (Anthropic), „How AI Impacts Skill Formation“**, arXiv 2601.20245, 28.1.2026, v3 23.11.2026 (korrigiert numerische Fehler); Anthropic-Seite 29.1.2026 | Randomisiert, vorregistriert; 52 analysiert (26/26), Crowdworker, Python-Bibliothek Trio lernen; KI-Gruppe mit GPT-4o-Chat, Kontrolle ohne; Quiz ohne KI | Quiz-Differenz 4,15 von 27 Punkten, d = 0,738, p = 0,010; Anthropic-Seite: 50 % gegenüber 67 % (arXiv v1 nennt keine Gruppenmittel, spätere Version korrigiert, Zahlen ggf. neu prüfen). Zeit: kein signifikanter Unterschied. Größte Lücke bei Debugging. Muster mit hoher Punktzahl: „Conceptual Inquiry“ (n=7), „Hybrid Code-Explanation“ (3), „Generation-Then-Comprehension“ (2); niedrig: „AI Delegation“, „Progressive AI Reliance“, „Iterative AI Debugging“ (je 4) | Eine Aufgabe, ca. 1 Stunde, Chat statt Agent, kein Lernanreiz, Musteranalyse explorativ mit n = 2–7. **Anthropic-Studie über Anthropic-Produktfeld**, Interessenkonflikt nicht diskutiert | Vorabfassung, kein Hinweis auf Begutachtung (belegt WF) |
| **Bastani et al., „Generative AI without guardrails can harm learning“**, PNAS 122 (2025) | Feldexperiment, rund 1.000 Schüler:innen, Mathematik, Türkei | Übungsphase mit GPT-Base +48 %, mit GPT-Tutor +127 %; Prüfung ohne KI: GPT-Base −17 % gegenüber Kontrolle, GPT-Tutor ≈ Kontrolle | Eine Schule, ein Semester | begutachtet (PNAS); Zahlen nur aus Zweitquellen (Wharton, PsyPost), sekundär |
| **Prather et al., „The Widening Gap“**, arXiv 2405.17739, ICER 2024 | 21 Laborsitzungen, Beobachtung, Interviews, Eye-Tracking, Programmieranfänger mit Copilot | Wer schon Metakognition hatte, beschleunigte; Schwache blieben stecken, überschätzten sich („illusion of competence“) | klein, Labor | angenommen bei ICER 2024 (Vermerk auf arXiv-Seite), belegt WF |
| **Lee et al. (Microsoft Research, mit CMU nach Presse), CHI ʼ25**, DOI 10.1145/3706598.3713778 | Umfrage, 319 Wissensarbeiter:innen, 936 Beispiele | Mehr Vertrauen in KI geht mit weniger kritischem Denken einher, mehr Selbstvertrauen mit mehr; kritisches Denken verlagert sich auf Prüfen, Integrieren, „task stewardship“ | Selbstauskunft, Korrelation | begutachtet (CHI); Autorenliste laut Seite nur Microsoft Research, CMU-Beteiligung nur aus Presse (sekundär) |
| **Kosmyna et al. (MIT Media Lab), „Your Brain on ChatGPT“**, arXiv 2506.08872, 10.6.2025, v2 31.12.2025 | 54 Teilnehmende in Sitzungen 1–3, 18 in Sitzung 4; EEG; LLM-, Suchmaschinen-, Ohne-Gruppe | Geringste neuronale Konnektivität bei LLM-Nutzung, geringstes Eigentumsgefühl am Essay, Zitierprobleme | klein, kurz, Essays, EEG-Deutung umstritten (Scientific American, Snippet) | nicht begutachtet (kein Eintrag) |
| **METR, Becker et al.**, arXiv 2507.09089 (Juli 2025) | RCT, 16 erfahrene Open-Source-Entwickler, 246 Aufgaben, Cursor Pro mit Claude 3.5/3.7 | +19 % Zeit mit KI; Erwartung vorher −24 %, nachher gefühlt −20 % | 16 Personen, Früh-2025-Werkzeuge | Vorabfassung (belegt WF) |
| **METR-Update 24.2.2026** | 57 Entwickler, 800+ Aufgaben (10 aus Studie 1, 47 neu) | Altgruppe −18 % Zeit (KI-Vorteil; CI −38 % bis +9 %), neue Gruppe −4 % (CI −15 % bis +9 %); „only very weak evidence“; Design „unreliable“, weil viele Entwickler ohne KI nicht mehr arbeiten wollen und Aufgaben zurückhielten | Selektionsverzerrung, METR bezeichnet Mittelwert als „bad proxy“ | Blogpost, belegt WF |
| **Wadinambiarachchi et al., CHI ʼ24** (arXiv 2403.11164) | N = 60, drei Bedingungen: keine Inspiration, Bildersuche, Midjourney | KI-Gruppe fixierte stärker auf das Beispiel, weniger, weniger vielfältige, weniger originelle Ideen | Ideation-Aufgabe, kleine Gruppen | CHI-angenommen (belegt WF) |
| **Doshi & Hauser, Science Advances 10(28), 2024** | Online-Experiment Kurzgeschichten mit GPT-4-Ideen | Einzeltexte kreativer bewertet (v. a. bei weniger kreativen Schreibenden), Texte untereinander ähnlicher | Stichprobengröße nicht verifiziert | begutachtet; sekundär |

„Wer das Werkzeug beherrscht, prüft besser“: Direkt belegt ist das nur indirekt (Prather: Vorwissen/Metakognition trennt Gewinner und Verlierer; Lee: Selbstvertrauen in die eigene Fähigkeit hängt mit mehr kritischem Prüfen zusammen; Shen/Tamkin: Konzeptfragen statt Delegation). Eine Studie, die „Beherrschung eines Programms (TouchDesigner, Blender, Ableton) und Qualität der Ablehnung von Agentenvorschlägen“ misst, habe ich nicht gefunden.

### 2.5 Lehre

| Einrichtung | Was konkret | Quelle | Status |
|---|---|---|---|
| **HfS „Ernst Busch“ Berlin** (Theater) | Empfehlungen Dez. 2025 (erstellt März 2024, aktualisiert Nov. 2025; Dr. Anna Luise Kiss, Jessica Kregel-Olff, Julian Jungel/Labor für Digitalität). KI in Motivationsschreiben ausschließen; Kennzeichnung KI-generierter Werke; Rubrik „Übersicht verwendeter Hilfsmittel“; nicht-künstlerische Prüfungen um mündliche Komponenten ergänzen; Einsatz „(oder Nichteinsatz) unterliegt der künstlerischen Freiheit“; KI in künstlerischen Prüfungen nicht generell verboten, aber Regelungen sollen „die originären Leistungen der Studierenden nachvollziehbar“ machen. | https://www.hfs-berlin.de/assets/Dokumente_Studienverwaltung/KI/Empfehlungen_zur_Nutzung_von_Kuenstlicher_Intelligenz__c__HfS_Ernst_Busch_2026.pdf | belegt (Volltext lokal) |
| **Kunstuniversität Linz** | „KI – Eine Orientierung“ (PDF-Erstellung 14.10.2024, Dokumentdatum unklar): Der Einsatz „sollte möglichst transparent dokumentiert werden“, weil schwer unterscheidbar, „was die KI generiert hat und welche kreative oder intellektuelle Arbeit vom Menschen geleistet wurde“; Experimentieren in „geschützter“ Umgebung. | https://kunstuni-linz.at/fileadmin/media/KI/KI-Orientierung.pdf | belegt (Volltext lokal) |
| **College for Creative Studies, Detroit** | Richtlinie Kunst/Design 2026/27: Fokus bleibt auf Handwerk und eigenem Stil; „Students may not rely on these tools to create work for them“; weitere KI-Werkzeuge nur mit schriftlicher Genehmigung; unbearbeitete Originaldateien aufbewahren; „Die Prozessarbeit dient dazu, den eigenen Arbeitsaufwand nachzuweisen“ (sinngemäß, WF) | https://campus.collegeforcreativestudies.edu/academic-affairs/ai-guidelines-interdisciplinary-art-and-design/ | belegt (WF) |
| **Wissenschaftsrat**, „Intellektuelle Souveränität“, Drs. 3319-26, Juli 2026 (Pressekonferenz 6.7.2026) | Leitidee Selbstbestimmung, epistemische Eigenständigkeit; warnt vor Kompetenzverlust; WR-Berichterstatter Folkmar Bornemann: „Verbote sind keine gute Kategorie in diesem Zusammenhang“; bundesweite Rechtsberatungsstelle (HRK). Zur Kunst: nichts. **Eine Uni-Duisburg-Essen-Snippet-Behauptung zu „KI-freien Räumen“ konnte ich nicht bestätigen**; Forschung & Lehre erwähnt sie nicht. 113 Seiten Volltext nicht gelesen. | https://www.wissenschaftsrat.de/download/2026/3319-26; https://www.forschung-und-lehre.de/politik/wr-spricht-sich-gegen-bequeme-vereinfachung-durch-ki-aus-7781 | Kurzbeschreibung belegt, Details sekundär |
| **HFD „KI-Leitlinien im Check“** (CHE, 19.5.2026) | 30 Leitlinien aus 16 Ländern; Wandel „weg von reinen Kontrolllogiken hin zu kompetenzorientierten Formaten“; „Leitlinien dürfen keine statischen Dokumente sein“. Webtext ohne Aussagen zu Kunsthochschulen. | https://hochschulforumdigitalisierung.de/news/ki-leitlinien-check-2026/ | belegt (WF) |
| **HFD KI-Monitor 2025** | 97 % der Hochschulen befassen sich mit KI in Prüfungen (2023/24: 69 %) | nur Suchsnippet | sekundär |
| Pressemitteilung „64 Hochschulen“ (Stand 3.6.2026) | Kein vollständiges Verbot, 58 von 64 verlangen Kennzeichnung | nur Snippet einer Pressemitteilung | sekundär, schwach |

**Nicht gefunden:** KI-Leitlinien oder Studiengänge von UdK Berlin, Weißensee, HfG Karlsruhe, Burg Giebichenstein, ZHdK, Angewandte Wien (jeweils gesucht, Suche ohne Treffer); neue KI-Studiengänge an Kunst-/Designhochschulen (nur technische Masterangebote gefunden); Stellungnahmen der HRK-Senate zu KI an Kunsthochschulen. RISD/Parsons-Offenlegungspflichten stammen nur aus einem Beratungsblog (unbelegt). College Board AP Art and Design (2026–27): Ideation und Revision erlaubt, Endarbeit eigene, Offenlegung Pflicht, nur aus Zweitquelle (PDF nicht lesbar).

### 2.6 Praktische Vorschläge und Gegenpositionen

**Belegte Praktiken, Eigenanteil sichtbar zu machen**

- **Dokumentation des Mitteleinsatzes**: Ernst Busch (Hilfsmittelübersicht, angepasste Eigenständigkeitserklärung mit „steuernd gearbeitet“), Linz, CCS (Rohdateien aufbewahren, Prozessarbeit als Nachweis).
- **Schaffensprozess darlegen können**: LG Frankfurt (sekundär) verlangt das bei KI-Verdacht; das Copyright Office schützt „creative selection … arrangement“ und „modifications“. Praktisch: Entscheidungsprotokoll mit Verwerfungen (meine Ableitung aus beidem, nicht aus einer einzelnen Quelle).
- **Konzeptfragen statt Delegation** (Shen/Tamkin), **Spezifikationen selbst schreiben** (Akten), **Code lesen** (Akten: früher „every single line“; heute nur Spezifikationen, mit dem Preis, nicht mehr eingreifen zu können).
- **Lernmodus**: Claude Codes „Learning“-Stil lässt Nutzer:innen Teile selbst schreiben (`TODO(human)`), https://code.claude.com/docs/en/output-styles, **Eigenangabe**, Wirkung nicht untersucht.
- **Ablehnen können**: Derivative räumt ein, dass Agenten nicht „at a glance“ sehen, wie ein Netzwerk liest; Hobbs: Kunst heißt „open questions“ erkennen und starke Entscheidungen treffen. Beides stützt die Redaktionsthese, belegt sie aber nicht empirisch.

**Gegenpositionen**

- *Idee zählt, nicht Handwerk*: LeWitt (1967) und Akten („It's not the code that I like; it's the design“). Rechtlich gebremst: Prompts seien „instructions that convey unprotectible ideas“ (Copyright Office).
- *Autorschaft war immer verteilt*: Becker (sekundär), Cohen (Assistenzvergleich), Moholy-Nagy (fraglich). Das Copyright Office antwortet, Menschen könne man kontrollieren und verstehen, den Generator nicht (Midjourney: „unpredictable“).
- *Beschleunigung und Zugang*: Der blinde Produzent (RA); Hobbs sieht Vibe Coding als Einstieg für Künstler ohne technische Ausbildung (Paraphrase, kein Zitat).
- *Kein Beweis für Deskilling in der Kunst*: Alle Lernstudien betreffen Programmierung, Mathematik, Essays; METR 2026 zeigt, dass sich Produktivitätsbefunde schnell drehen.
- *Gegen „verbieten“*: WR (Bornemann) und HFD sind gegen reine Kontrolllogik.

---

## 3. Die stärksten Fundstücke („das würde ich einem Kommilitonen zeigen“)

1. **Copyright Office, Part 2, Zeile zu Prompts als „instructions“ und Vergleich mit dem Auftragskünstler**: Der Staat sagt in Klartext, warum LeWitts „Idee als Maschine“ bei KI nicht automatisch Autorschaft ergibt (Volltext lokal gelesen, Seite unten im Quellenverzeichnis).
2. **Tyler Hobbs, 5.5.2026**: „Vibe coding makes the coding easier, but it doesn't make the art any easier.“ Von einem Künstler, der Code beherrscht.
3. **Shen & Tamkin**: Zwei Gruppen, gleiche Aufgabe, Unterschied im Verständnis; und die Frage „Delegieren oder Fragen?“ als Handlungsanweisung. Mit Warnung: Anthropic-Studie, 52 Personen.
4. **HfS Ernst Busch, „Übersicht verwendeter Hilfsmittel“** plus Satz, dass der Einsatz „(oder Nichteinsatz)“ künstlerische Freiheit ist: Eine konkrete Vorlage zum Mitnehmen.
5. **Derivative über sein eigenes Produkt**: „…how it reads to a person at a glance“ (Hersteller räumt Grenze ein, Eigenangabe).

---

## 4. Zahlen für Grafiken

| Zahl | Bezugsgröße | Quelle | Vorbehalt |
|---|---|---|---|
| 50 % vs. 67 % Quizscore (KI vs. ohne), Differenz 4,15 von 27 Punkten, d = 0,74 | 52 Personen, eine Stunde | Anthropic-Seite 29.1.2026; arXiv 2601.20245 | Version v3 vom 23.11.2026 korrigiert Zahlen; neu prüfen. Nicht begutachtet |
| −17 % Prüfungsleistung bei unrestringierter KI; +48 % / +127 % in der Übung | ~1.000 Schüler:innen | Bastani et al., PNAS 2025 | Zweitquellen, eine Schule |
| +19 % Zeit (2025) gegen −18 % / −4 % (2026) | 16 bzw. 57 Entwickler | METR | CI-Spannen reichen über Null; METR nennt die Evidenz „very weak“ |
| 24 % erwartet, 20 % gefühlt, 19 % gemessen | 16 Entwickler | METR 2025 | zeigt Wahrnehmungslücke, nicht Kunst |
| 319 Befragte / 936 Beispiele | Wissensarbeiter | Lee et al. 2025 | Selbstauskunft |
| 97 % vs. 69 % Hochschulen mit KI in Prüfungen | Befragung hochschuldidaktischer Stellen | HFD KI-Monitor 2025 | nur Snippet |
| 460 : 71 : 88 Stimmen | EP-Entschließung 10.3.2026 | Zweitquellen | nicht bindend |

---

## 5. Gegenstimmen, Grenzen, Widersprüche

- Karpathy-Datum (2. vs. 6.2.2025): ungeklärt.
- OLG Düsseldorf: Zusammenfassungen widersprechen sich zur Prompt-Frage.
- Zarya/„Cancellation“: eindeutige Quelle, aber 2023; neuere Praxis des Copyright Office bei Registrierungen aus dem Jahr 2025/26 nicht recherchiert.
- Anthropic-Eigenstudie: Schlussfolgerung („AI assistance should enable humans to work more efficiently and develop new skills“) passt zum Produkt-Lernmodus; unabhängige Replikation nicht gefunden.
- Chat-Assistent ≠ Agent: Anthropic räumt selbst ein, dass Agenten „a more pronounced effect“ haben könnten (Seite, WF).
- Blender-Förderung: Anthropic-Seite (1.5.2026): einmalige Spende; Blender-Forum nennt Patron im Development Fund. Quellen unterscheiden sich.
- EU-Kennzeichnung: Verordnungsnummer 2026/1744 und Daten nur aus Kanzleien; Amtsblatt nicht selbst gelesen.

## 6. Was nicht zu finden war

- Studie zu „Werkzeugbeherrschung und Qualität des Ablehnens von Agentenvorschlägen“ in Blender/TouchDesigner/Ableton.
- Künstlerische Aussagen von VJs zu Resolume-Connector oder TDMCP (Derivative-Forum nicht auffindbar, Reddit nicht lesbar).
- Urteil in Allen v. Perlmutter; BGH-/EuGH-Aussage zur Schutzfähigkeit KI-gestützter Werke; Entscheidung BGH I ZR 281/25.
- Leitlinien deutscher/österreichischer/Schweizer Kunsthochschulen außer Ernst Busch und Linz; neue Kunst-KI-Studiengänge; HRK-Papier zu KI an Kunsthochschulen; Stifterverband-„KI-Monitor 2026“ zu Studierenden.
- Volltext Wissenschaftsrat Drs. 3319-26; Volltext der AG-München- und OLG-Düsseldorf-Urteile.
- Original-Tweet Karpathys auf X; Original Baudelaire; Becker-Buch; MoMA-Seiten zu Moholy-Nagy (403).
- Zitat Harold Cohen „not an artist“: nur Snippet.

## 7. Zugangsprotokoll und Quellenliste

**Zugang.** WebSearch/WebFetch. Gesperrt, nicht umgangen: artforum.com und rollingstone.com (Umleitung auf Tollbit-Zugangsdienst), monoskop.org (403), moma.org (403), whitecase.com (403), hyperallergic (Bezahlschranke), Reddit nicht versucht. GitHub nicht genutzt; Derivatives Repo nur über Suchtreffer erwähnt, nichts ausprobiert oder installiert. PDF-Quellen mit Binärinhalt wurden lokal in die Scratchpad-Ablage geladen und mit pdftotext gelesen (Copyright Office, Zarya, LeWitt, Ernst Busch, Linz, McCormack/Krol, EP-Entschließung).

| Quelle | URL | Datum | Status |
|---|---|---|---|
| Copyright Office, Part 2 | https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf | Jan. 2025 | belegt (lokal) |
| Zarya of the Dawn Letter | https://www.copyright.gov/docs/zarya-of-the-dawn.pdf | 21.2.2023 | belegt (lokal) |
| Supreme Court Docket 25-449 | https://www.supremecourt.gov/docket/docketfiles/html/public/25-449.html | 2.3.2026 | belegt (WF) |
| Holland & Knight Thaler | https://www.hklaw.com/en/insights/publications/2026/03/the-final-word-supreme-court-refuses-to-hear-case-on-ai-authorship | März 2026 | sekundär |
| Faegre Drinker (Allen) | https://www.faegredrinker.com/zh/insights/publications/2026/5/can-ai-prompting-satisfy-the-copyright-offices-human-authorship-requirement | 28.5.2026 | sekundär |
| Morgan Lewis, deutsche Rechtsprechung | https://www.morganlewis.com/de/pubs/2026/06/ai-and-copyright-judicial-landscape-in-germany | 25.6.2026 | sekundär |
| beyer.law OLG Düsseldorf | https://www.beyer.law/2026/04/20/olg-duesseldorf-keine-urheberrechtsverletzung-durch-ki-generiertes-bild/ | 20.4.2026 | sekundär |
| beck-aktuell AG München | https://www.beck-aktuell.de/heute-im-recht/rechtsprechung/ag-muenchen-142c9786-25-urheberrecht-ki-logos-kreativitaet-2026-02-18 | 18.2.2026 | sekundär (nur Snippet) |
| EP-Entschließung P10_TA(2026)0066 | https://data.europarl.europa.eu/distribution/doc/TA-10-2026-0066_en.pdf | 10.3.2026 | belegt (lokal) |
| Commission FAQ Art. 50 | https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act | 2026 | belegt (WF) |
| Commission Code of Practice | https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content | Juni/Juli 2026 | belegt (WF) |
| EU-IP-Helpdesk Pelham II | https://intellectual-property-helpdesk.ec.europa.eu/news-events/news/cjeu-grand-chamber-rules-music-sampling-and-pastiche-first-cjeu-hearing-generative-ai-and-copyright-2026-04-24_en | 24.4.2026 | belegt (WF) |
| OLG Hamburg/LAION (DLA Piper u. a.) | https://www.dlapiper.com/en/insights/blogs/mse-today/2025/robert-kneschke-v-laion | 2025 | sekundär |
| Shen/Tamkin arXiv | https://arxiv.org/abs/2601.20245 ; https://arxiv.org/html/2601.20245v1 | 28.1.2026 (v3 23.11.2026) | belegt (WF) |
| Anthropic Lernstudie | https://www.anthropic.com/research/AI-assistance-coding-skills | 29.1.2026 | belegt (WF), Eigenangabe |
| METR 2025 | https://arxiv.org/abs/2507.09089 | 12./25.7.2025 | belegt (WF) |
| METR 2026 | https://metr.org/blog/2026-02-24-uplift-update/ | 24.2.2026 | belegt (WF) |
| Kosmyna et al. | https://arxiv.org/abs/2506.08872 | 10.6.2025/31.12.2025 | belegt (WF) |
| Lee et al. CHI ʼ25 | https://www.microsoft.com/en-us/research/?p=1135061 | April 2025 | belegt (WF) |
| Prather et al. | https://arxiv.org/abs/2405.17739 | 28.5.2024 | belegt (WF) |
| Wadinambiarachchi et al. | https://arxiv.org/abs/2403.11164 | 17.3.2024 | belegt (WF) |
| Bastani et al. (PNAS) | https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html | 2025 | sekundär |
| Doshi & Hauser | https://pubmed.ncbi.nlm.nih.gov/38996021/ | 12.7.2024 | sekundär |
| HfS Ernst Busch | s. o. | Dez. 2025 | belegt (lokal) |
| Kunstuni Linz | s. o. | unklar | belegt (lokal) |
| CCS Detroit | s. o. | 2026/27 | belegt (WF) |
| Wissenschaftsrat/F&L | s. o. | 6.7.2026 | teils sekundär |
| HFD Leitlinien-Check | s. o. | 19.5.2026 | belegt (WF) |
| Anthropic Creative Work | s. o. | 28.4.2026 | Eigenangabe |
| Derivative TDMCP | s. o. | 25.9.2026 | Eigenangabe |
| RA/Jamu | s. o. | 17.5.2026 | belegt (WF) |
| Hobbs, Akten, Eno | s. o. | 2026 | belegt (WF) |
| McCormack/Krol | s. o. | 2026 | belegt (lokal) |
| LeWitt (gwern-Kopie) | https://gwern.net/doc/design/1967-lewitt.pdf | 1967 | belegt (lokal) |
| Cohen, Molnár, Mohr | s. o. | 2016/2022 | belegt (WF) |
| Karpathy/Willison | https://simonwillison.net/2025/Mar/19/vibe-coding/ | 19.3.2025 | belegt (WF), Datum unklar |
| Claude Code Output Styles | https://code.claude.com/docs/en/output-styles | 2026 | Eigenangabe |

---

## 8. Acht mögliche Gesprächspartner:innen bzw. Typen (mit Fundstelle)

1. **Tyler Hobbs**, Generative-Art-Künstler (Typ: erfahrener Creative Coder, skeptisch zu „Vibe-Art“, offen für Einsteiger): RCS-Interview 5.5.2026, Ausstellung „Please Respond“.
2. **Memo Akten**, Künstler/Informatiker, UC San Diego (Typ: Umsteiger, früher jede Zeile gelesen, jetzt Spezifikationen): Le Random, 13.7.2026.
3. **Jon McCormack und Stephen Krol**, SensiLab Monash (Typ: Forschung/Position „Code ist Material“): ICCC-2026-Paper 201.
4. **Rick Rubin** (Typ: Produzent ohne Handwerk, „Vibe“ als Methode; Achtung: Anthropic-Partner): „The Way of Code“, a16z-Podcast 29.5.2025.
5. **Derivative-Team (Autor „Jarrett“)** (Typ: Werkzeughersteller, der Grenzen des Agenten benennt): Community-Post 25.9.2026.
6. **Dr. Anna Luise Kiss / Jessica Kregel-Olff / Julian Jungel**, HfS Ernst Busch, Labor für Digitalität (Typ: Hochschule, die Dokumentation und künstlerische Freiheit verbindet): Empfehlungen Dez. 2025.
7. **Judy Hanwen Shen / Alex Tamkin** (Anthropic) oder alternativ **James Prather** (Erstautor, ICER 2024, nicht Anthropic; Hochschulzugehörigkeit nicht geprüft) (Typ: Lernforschung): arXiv 2601.20245 bzw. 2405.17739.
8. **Folkmar Bornemann**, Wissenschaftsrat-Arbeitsgruppe (Typ: Hochschulpolitik, „Verbote sind keine gute Kategorie“): Forschung & Lehre zur PK 6.7.2026. Alternativ ein:e Fachanwält:in, die zum AG München/OLG Düsseldorf publiziert (z. B. Autor:innen bei beyer.law, Kontaktaufnahme nicht geprüft).

Verfügbarkeit und Bereitschaft sind bei keiner Person geprüft.
