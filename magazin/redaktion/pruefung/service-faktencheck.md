# Faktencheck Service-Rubriken (Preprint, Repos)

Stand der Prüfung: 1.12.2026. Quellen: arXiv-API (`export.arxiv.org/api/query?id_list=...`, frisch abgerufen) und GitHub-Such-API (`search/repositories`, `repo:OWNER/NAME`, frisch abgerufen). Geprüfte Dateien: `tex/artikel/preprint.tex`, `tex/artikel/repos.tex`.

## A. Preprints

### Rahmentext
- Geprüft: „nicht begutachtet", „nur Abstracts ausgewertet", „alle aus diesem Jahr" (alle v1-Daten 2026).
- Korrigiert: „berühren Kunst, Autorschaft oder Werkzeuge" → „die meisten berühren …". Beleg: 2611.15267 (Introspektion) hat laut Abstract keinen Kunstbezug.

### 1. fx(hash), 2611.29604
- Geprüft: Titel, Autor:innen (3, Schreibweise stimmt), 22.11.2026 (v1), cs.SE, 17.8.2026, 2.705.350 Werke, Tezos/Ethereum, 28.193 Programme, 5.532 Künstler:innen, Software Heritage. Alles deckt sich mit dem Abstract.
- Korrigiert: „sich nachträglich nicht mehr ändern lassen" → „… praktisch nicht mehr …" (Blockchain-Erklärung entschärft; Abstract sagt nur „immutable" für die Eigentumsrechte).
- Korrigiert: „Ein Token ohne Programm ist nur ein Zeiger ins Leere", die „Lehre für Kunstschaffende" und die Archivierungsempfehlung stehen nicht im Abstract → als „Die Redaktion ordnet ein" / „Empfehlung der Redaktion, kein Befund der Arbeit" gekennzeichnet.
- Hinweis: Der Abstract ist sehr kurz; Details der Rettungsschritte sind nicht belegt und werden im Text nicht behauptet.

### 2. Beauty Is Human, 2610.38113
- Geprüft: Titel, Autor:innen (3), 28.10.2026, cs.HC, 11.123 Personen, 50 Bilder, 26 KI, 22,1 Prozentpunkte, 47 % / 60 %, Poesie-Neuauswertung mit 230 Personen.
- Korrigiert: „Selbst wer KI-Kunst am negativsten sah, wählte oft ein KI-Bild … und hielt es für menschengemacht" → „… wählten 47 Prozent ein KI-Bild zum Favoriten (bei den Positivsten 60 Prozent) und hielten es häufiger für menschengemacht" plus Satz „In jeder Meinungsgruppe nannten ein Drittel bis zwei Fünftel …". Beleg Abstract: die Negativsten wählten *weniger* KI-Favoriten, hielten diese aber *häufiger* für menschengemacht; nicht alle.
- Korrigiert: „die Befunde betreffen Kennzeichnungspflichten und Echtheitsnachweise" → „relativieren Forschung zur Voreingenommenheit gegen KI-Kunst … und fließen in Überlegungen zur Kennzeichnung von KI ein". Beleg: „qualify research on bias against AI art … inform AI disclosure policy"; „Pflichten"/„Echtheitsnachweise" stehen nicht im Abstract.
- Gekennzeichnet: „Ablehnung im Alltag brüchiger" als Einordnung der Redaktion, mit „scheint".

### 3. AI duidu, 2611.29684
- Geprüft: Titel, Autor:innen (4; drei genannt + „et al." korrekt), 22.11.2026, cs.HC, 17 Interviews, Wetteinsatz bei Mittelsperson, Verschiebung vom Werk zur Person.
- Korrigiert: „Ritual" → „Streitbeilegungsverfahren" (Abstract: „dispute resolution mechanism").
- Korrigiert/ergänzt: Live-Zeichnung ist ein *neues* Werk; abgestimmt wird, ob der Künstler das strittige Werk ohne KI schuf; „beide Seiten" setzen Geld ein (Abstract: „both parties stake money").
- Korrigiert: „beschreibt, was bereits heute geschieht: Wer unter KI-Verdacht gerät, muss … beweisen" → als Einordnung gekennzeichnet und auf „in den untersuchten Gemeinschaften" begrenzt (Verallgemeinerung auf alle Auftragsmärkte nicht belegt).

### 4. Dynamics of Collective Diversity, 2611.33192 (+ 2610.24223)
- Geprüft: Titel, Autor:innen (4), 15.11.2026, cs.HC, Crowdsourcing, zwei Domänen (Hypothesen, Geschichten), Abmilderung durch feinkörnigere Interaktion und vielfältigere Agenten.
- Korrigiert: „Die KI verbessert die Qualität und senkt den Aufwand" → „Heutige KI-Agenten können …" (Abstract: „can improve … reduce").
- Lazy Poets (2610.24223, cs.CL, 16.10.2026): „starke lexikalische Homogenisierung" → „stützen sich auf wenige Wörter, Versanfänge und Reime", „über 1,1 Millionen Gedichte aus 16 offenen Sprachmodellen". Beleg: Abstract sagt „lexical homogenization differs across models and poetic forms" und „over-rely on a small number of words, opening phrases, and rhymes"; „stark" ist dort nicht quantifiziert.
- Korrigiert (Überinterpretation): „Zahlen zur Sorge vom Einheitslook" → Hinweis, dass beide Arbeiten Text betreffen und eine Übertragung auf Bildkunst nicht gezeigt ist; Rest als Einordnung der Redaktion. „Hinweise auf bessere Werkzeuge" → „wie Werkzeuge gestaltet sein könnten".

### 5. Aura in the Machine, 2607.17940
- Geprüft: Titel, Autor (1), 20.7.2026, cs.CY, Genealogie, Taxonomie (medium/artwork/instrument), Rollen (Systemgestalter, Kurator), Aura „condenses upon the productive system", ältere Modelle als „aesthetic degree of freedom".
- Korrigiert: „Verkümmerung des eigenen Denkens" → „von der Verkümmerung des individuellen Denkens bis zum ‚Model Collapse'" (Abstract nennt beides; mit Halbsatz erklärt).
- Gekennzeichnet: „Thema, das Praktiker:innen unmittelbar diskutieren können" → „nach Einschätzung der Redaktion". „Geisteswissenschaftlicher Beitrag" ist Einordnung, im Abstract nicht ausdrücklich so benannt (belassen).

### 6. TrueMuse, 2610.00835
- Geprüft: Titel, Autoren (2), v1 30.9.2026 (v3 vom 9.10.2026), cs.LG, 3 diffusionsbasierte Modelle, 133 Attribute, 648 Modelle, 95.456 Samples, vier Settings (Melodie, Klangfarbe, künstlerspezifische Signatur, Genre), „substantial variation".
- Korrigiert: „Zuverlässig sind sie [Maßstäbe] noch nicht" → „Zuverlässig sind die bestehenden [Verfahren] laut Abstract noch nicht" (Bezug war falsch: unzuverlässig sind die Attributionsmethoden, nicht der Benchmark).
- Gekennzeichnet: Vergütung/Urheberrecht als „Die Redaktion ordnet ein" (nicht im Abstract).

### 7. Reject and Report, 2611.25226
- Geprüft: Titel, Autor:innen (5), 18.11.2026, cs.CR, Tripwire-WM, MS-COCO, 55,0 %, 1,8 %, 46,2 %, mindestens 99 %.
- Korrigiert: `$10^{-6}$` → „eins zu einer Million" (Auftrag; Beleg Abstract: „10^{-6} FPR").
- Ergänzt (Bedingungen laut Abstract): „mit dem eigenen Modell des Eigners als Ersatzmodell"; „mindestens 99 Prozent echter, markierter Bilder" (Abstract: „genuine watermarked images"); SemBind als „Vergleichsverfahren".
- Ergänzt: Imprinting- und Reprompting-Fälschung je mit Halbsatz erklärt (Abstract: „imprint the watermark onto an arbitrary image or regenerate new content that carries it").
- Korrigiert: „Provenienz ist die technische Basis jeder Kennzeichnung" (Superlativ ohne Beleg) → „eine technische Grundlage für Kennzeichnungen wie ‚echt oder KI'"; Provenienz erklärt („Herkunftsnachweis").

### 8. Language Model Introspection, 2611.15267
- Geprüft: Titel, Autor:innen (6), v1 11.11.2026 (v2 14.11.2026), cs.CL, 98,3 %, 11,1 %, „randomly initialized networks".
- Korrigiert (sachlicher Fehler): 98,3 % und 11,1 % gelten für einen frühen Trainingsstand (8,4 Mrd. Trainings-Tokens; Injektion 4x Aktivierungsnorm, Layer 0, Auslesen Layer 24). Beim veröffentlichten Basis-Checkpoint liegen die Werte bei 99,1 % (Sonde) und 89,6 % (Modellantwort). Alt: „Antwort des Modells bleibt bei Zufallsniveau" ohne Einschränkung → neu mit Trainingsstand und Basis-Checkpoint-Werten.
- Korrigiert: „zu erkennen, wo die inneren Rechenwerte gestört wurden" → „den Satz zu erkennen, dessen Rechenwerte gestört wurden" (Abstract: „identify the perturbed sentence"); Sonde mit Halbsatz erklärt.
- Gestrichen: „ein nüchternes Korrektiv für alle, … die von ‚Bewusstsein' lesen". Der Abstract sagt nichts zu Bewusstsein. Ersetzt durch Hinweis, dass Kunst und Bewusstsein nicht Thema sind und die Folgerung Einordnung der Redaktion ist.
- Korrigiert: Zwischentitel „Wie verlässlich ist KI-Selbstauskunft?" (suggeriert allgemeine Aussage) → „Selbstauskunft im Test".

## B. Repos (Stand 1.12.2026 laut Such-API)

| Repo | Sprache | Lizenz | Sterne | Letzter Push | Archiviert | Ergebnis |
|---|---|---|---|---|---|---|
| Acly/krita-ai-diffusion | Python | GPL-3.0 | 10.978 | 29.11.2026 | nein | geprüft (ca. 11.000) |
| Comfy-Org/ComfyUI | Python | GPL-3.0 | 149.502 | 1.12.2026 | nein | geprüft (ca. 149.500) |
| invoke-ai/InvokeAI | TypeScript | Apache-2.0 | 29.203 | 1.12.2026 | nein | geprüft (ca. 29.200) |
| processing/p5.js | JavaScript | LGPL-2.1 | 24.469 | 1.12.2026 | nein | geprüft (ca. 24.500) |
| openframeworks/openFrameworks | C++ | NOASSERTION | 10.476 | 1.12.2026 | nein | geprüft; Lizenz im Text nicht genannt (korrekt) |
| abey79/vpype | Python | MIT | 988 | 1.12.2026 | nein | geprüft (ca. 1.000) |
| cables-gl/cables | JavaScript | null | 578 | 1.12.2026 | nein | geprüft; Lizenz im Text nicht genannt (korrekt) |
| css-doodle/css-doodle | JavaScript | MIT | 6.085 | 1.12.2026 | nein | geprüft (ca. 6.100) |
| StopBanning/toaster | JavaScript | MIT | 176 | 28.11.2026 | nein | geprüft (ca. 180) |
| tidalcycles/strudel | (leer) | AGPL-3.0 | 3.048 | 19.6.2025 | ja | Kasten bestätigt |
| hydra-synth/hydra | JavaScript | AGPL-3.0 | 2.779 | 25.4.2026 | nein | Kasten bestätigt (ca. 2.800) |

Zusatzprüfung: Comfy-Org/ComfyUI-Manager 16.995 Sterne (belegt „großes Ökosystem"); cables-gl/cables_electron existiert, MIT, 129 Sterne, Push 1.12.2026, Beschreibung „cables.gl standalone version".

### Korrekturen Repos
- krita: „mit Auswahl, Ebenen und Pinsel" (nicht aus Beschreibung) → als allgemeine Einordnung der Redaktion gekennzeichnet. „verlangt keine Programmierkenntnisse" → „nach Einschätzung der Redaktion …; laut Beschreibung ist kein Feintuning nötig" (Beschreibung: „no tweaking required"). Inpainting/Outpainting-Erklärungen und Krita als „freies Malprogramm": sachlich richtig, belassen.
- ComfyUI: Workflow-/Knotengraph-Aussage (nicht in Beschreibung; Beschreibung nennt nur „graph/nodes interface") → „Nach allgemeiner Einordnung der Redaktion". Superlative der Beschreibung („most powerful", „fastest") bewusst nicht übernommen (im Text auch nicht vorhanden).
- InvokeAI: Zitat „Creative engine" → „creative engine" (Originalschreibung klein). Leinwand-Oberfläche/lokal oder serverseitig steht nicht in der Beschreibung → als allgemeine Einordnung gekennzeichnet, mit Hinweis, dass die Beschreibung nichts zur Bedienung sagt. „großzügig lizenziert" belegt durch Apache-2.0.
- p5.js: „De-facto-Standard für Creative Coding im Web" (wertender Superlativ ohne Beleg) → „ein bekanntes Projekt … (knapp 24.500 Sterne)". „ohne Installation" gestrichen (nicht belegt). Funktionsumfang als Einordnung gekennzeichnet; die Beschreibung („client-side JS platform … code and express themselves creatively on the web") wird als solche wiedergegeben.
- openFrameworks: Funktionsumfang als allgemeine Einordnung gekennzeichnet; „wird also gepflegt" → „zeigt also aktuelle Aktivität". „C++ … nah an der Hardware": allgemein richtig, belassen.
- vpype: SVG-/Plotter-Funktionen als allgemeine Einordnung gekennzeichnet (Beschreibung nur „command-line tool for plotter vector graphics"). Stiftplotter-Erklärung richtig, belassen.
- cables: „laut Beschreibung mit visueller, knotenbasierter Programmierung für WebGL" ist FALSCH zugeschrieben (aktuelle Beschreibung: „cables is a tool for creating beautiful interactive content") → nur der erste Teil bleibt „laut Beschreibung", der Rest als Einordnung der Redaktion. „Desktop-Variante" → Verweis auf cables-gl/cables\_electron („standalone"). WebGL-Erklärung richtig, belassen.
- css-doodle: Regelsprache-Aussage als Einordnung gekennzeichnet. Web-Component-Erklärung richtig, belassen.
- toaster: „Strudel ist eine Notation zum Livecoding" → „laut GitHub eine webbasierte Umgebung zum Livecoding" (Beschreibung von tidalcycles/strudel: „Web-based environment for live coding"). „Ein junges, kleines Projekt" → „Ein kleines Projekt" („jung" nicht belegt).
- Kasten Umgezogen: Strudel archiviert, Push 19.6.2025, Beschreibung „MOVED TO CODEBERG" bestätigt. Hydra: ca. 2.800 Sterne, AGPL-3.0, Push 25.4.2026 bestätigt; ergänzt Kurzbeschreibung laut GitHub („Livecoding networked visuals in the browser"). Codeberg-Aussage („nicht geprüft") bleibt korrekt.

### Allgemeinwissen-Erklärungen (richtig, belassen)
Blockchain (mit „praktisch" entschärft), Token, Software Heritage (Archiv für Software), Stiftplotter, WebGL, Web Component, Inpainting/Outpainting, Krita, C++, Repository, Sterne, Crowdsourcing, Taxonomie.

## Verbleibende Risiken
- Nur Abstracts geprüft; Volltexte nicht. Einordnungen der Redaktion sind jetzt gekennzeichnet, bleiben aber Meinung.
- Funktionsbeschreibungen vieler Repos (ComfyUI, InvokeAI, p5.js, openFrameworks, vpype, cables, css-doodle) stützen sich nur noch auf allgemeines Wissen und sind als solches markiert, aber nicht gegen README geprüft.
- Sternezahlen und Pushes ändern sich bis zum Druck; Text weist „Stand 1. Dezember 2026" aus.
- Lizenz von openFrameworks, cables nicht eindeutig (NOASSERTION/null) und deshalb nicht genannt.
- TrueMuse: Abstract-Version ist v3 (9.10.2026); Einreichdatum 30.9.2026 bezieht sich auf v1.
- Dossier-Warnung: Arbeiten 2611.00001 und 2608.05174 (ID/Datum-Unstimmigkeit) wurden nicht verwendet und nicht geprüft.
