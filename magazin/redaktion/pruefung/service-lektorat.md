# Lektorat Service-Rubriken (Preprint, Repos)

Stand: 1.12.2026. Bearbeitet: `tex/artikel/preprint.tex`, `tex/artikel/repos.tex`. Keine Fakten geändert; Makros und Argumentzahlen unverändert.

## Gemeinsam
- Spielregel einmal in der Rubrikeinleitung (Befunde aus Abstracts bzw. Projektangaben vorn, Einordnung der Redaktion im letzten Satz). Formeln wie „Die Redaktion ordnet ein“ und „allgemeine Einordnung der Redaktion“ sind durch wechselnde Wendungen ersetzt („Unsere Lesart:“, „Für die Praxis heißt das:“, „Was wir daraus mitnehmen:“, „Interessant für alle, die …“). „Laut Abstract/Beschreibung“ steht höchstens einmal je Notiz.
- Notizen beginnen mit dem stärksten Befund. Anglizismen ersetzt, wo möglich (Community → Gemeinschaft, Samples → Klangproben, Setting → Versuchsanordnung, Visual Artists → visuell arbeitende Künstler:innen). Zusätzliche Kurzerklärungen: Attribution, Trainings-Tokens, Basis-Checkpoint, Programmierschnittstelle, clientseitig, Computer-Vision, Push, SVG, Feintuning.
- Typografie: nur „ “, kein gerades ". Geschweifte Klammern ausbalanciert (Skript). `\schluss` steht jeweils im letzten Fließtextsatz der letzten Notiz (innerhalb des Arguments, da das Makro nur im Absatzmodus wirkt); der Kasten in repos.tex folgt danach.
- Längen per Skript geprüft: Preprint-Pick 187 Wörter, Kurznotizen 84–95; Repo-Pick 144, Kurznotizen 57–68. Kurztitel höchstens 5 Wörter; Repo-Claims höchstens 63 Zeichen (Pick), 58 (Kurznotizen).

## Inhaltlich relevante Eingriffe (alle faktenneutral oder faktencheck-konform)
- Kürzungen aus Längengründen, ohne Zahlenverlust: Beauty Is Human (Satz „In jeder Meinungsgruppe nannten ein Drittel bis zwei Fünftel …“ und Nebensatz „die meist mit ausdrücklichen Kennzeichnungen arbeitet“ entfallen); Lazy Poets („obwohl sie ein großes Vokabular besitzen“ entfällt); Wasserzeichen-Notiz (Halbsatz zur Aufgabe von Wasserzeichen entfallen; Verfahren heißt jetzt direkt „Tripwire-WM“); Introspektion (Satz „die Arbeit bewertet einen bestimmten Introspektionstest“ entfallen).
- AI duidu: Abstimmung betrifft laut Faktencheck das strittige Werk, nicht die Live-Zeichnung; Formulierung entsprechend präzisiert („ob der oder die Verdächtigte das strittige Werk ohne KI schuf“).
- p5.js: „ohne Installation“ aus dem Claim gestrichen (der Faktencheck hatte die Stelle im Fließtext gestrichen, im Claim stand sie noch).
- Krita: Hinweis zu „Feintuning nötig“ nach vorn (Beschreibung), Zielgruppe in die Einordnung am Schluss. Zusatzsatz, dass die Redaktion nur Projektangaben wiedergibt, aus dem ursprünglichen Text zur Längenerfüllung beibehalten.
- Hydra im Kasten: Klammerkonstruktion „(…) (…, laut Beschreibung)“ in einen Satz aufgelöst.

## Offene Faktenfragen
- Keine neuen. Nicht gelöst, aber unverändert aus dem Faktencheck übernommen: Die Claims von ComfyUI („als Knotengraph“), cables („per Patch“, „im Browser“) und InvokeAI stützen sich auf Einordnung bzw. Allgemeinwissen, nicht auf die GitHub-Beschreibung; der Faktencheck hat sie belassen. Bei openFrameworks steht „von der Gemeinschaft getragen“ ohne Attribution wie in der Vorlage.
