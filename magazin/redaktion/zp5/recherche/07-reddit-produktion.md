# 07 – Reddit-Stimmen aus der Spieleproduktion (Report „Von zwei bis acht“)

Stand: 3. Dezember 2026

## Ergebnis in einem Satz

**Keine belastbaren Funde. 0 Zitate mit Status L, 0 mit Status S.** Reddit war über die verfügbaren Werkzeuge nicht erreichbar; aus den Suchergebnissen ließ sich kein einziger Reddit-Satz wörtlich entnehmen. Es wurde nichts aus dem Gedächtnis rekonstruiert, nichts geglättet, nichts erfunden. Die geforderten 15–20 Funde und die Auswahl der 6 stärksten gibt es deshalb nicht.

## Zugangslage

| Weg | Ergebnis |
|---|---|
| WebFetch `https://www.reddit.com/r/gamedev/` | Abruf gesperrt („unable to fetch from www.reddit.com“) |
| WebFetch `https://www.reddit.com/r/gamedev/search.json?...` (.json-Variante) | Abruf gesperrt, gleiche Fehlermeldung |
| WebFetch `https://old.reddit.com/r/gamedev/top/?t=month` | Abruf gesperrt („unable to fetch from old.reddit.com“) |
| WebSearch mit `allowed_domains: reddit.com` | Fehler 400: Domain für den Crawler nicht zugänglich |
| WebSearch ohne Domainfilter (mit „reddit“ im Suchtext) | Läuft, liefert aber nur Nachrichtenseiten, Umfragen, Foren Dritter; keine Reddit-Thread-Treffer mit Wortlaut |

Nicht versucht, bewusst: Reddit-Spiegel und Archivdienste von Dritten. In den Suchergebnissen tauchte ein solcher Spiegel auf (ein r/Games-Kommentar von April 2025, also ohnehin außerhalb des Zeitraums und nicht aus dem Produktionsbereich). Ich habe ihn nicht abgerufen, weil das die Sperre umgehen würde; der Auftrag lautet „nichts umgehen“.

## Suchprotokoll (alle Abfragen)

1. `site:reddit.com r/gamedev AI generated code cleanup studio mandated AI 2026` (WebSearch, standard). Ergebnis: keine Reddit-Treffer. Gefunden: Berichte zur Godot-Policy gegen KI-generierte Pull Requests (GamingOnLinux, Februar 2026; Creative Bloq), gamedev.net-Meldungen, zwei Forschungsarbeiten, die Reddit-Diskurs auswerten (arXiv 2603.27249; alphaxiv 2607.07980). Ein LinkedIn-Beitrag paraphrasiert einen Reddit-Post („100 Prozent KI-Coding-Pflicht ein Jahr später“), das Original war nicht auffindbar.
2. WebFetch auf www.reddit.com (Suche als .json), old.reddit.com (Top-Liste), www.reddit.com/r/gamedev/: alle gesperrt.
3. `reddit r/gamedev "I work as" game developer AI mandated at my studio` (WebSearch, extended, Domainfilter reddit.com): Fehler 400.
4. `reddit gamedev "laid off" AI concept artist game studio 2026 thread comment` (standard). Keine Reddit-Treffer. Nebenfunde: Fast Company, Creative Bloq, VGTimes, Windows Central, Godot-Forum („Layoffs in the Game Industry“), Polycount-Kommentar.
5. `reddit r/QualityAssurance game tester AI replacing QA 2026` (standard). Keine Reddit-Treffer. Nebenfunde: PC Gamer (Larian zu Square Enix), Destructoid, Outlook Respawn, Karriereseiten.
6. `reddit r/de_EDV OR r/gamedev Spieleentwickler KI Arbeitsalltag Studio Deutschland 2026` (standard). Keine Reddit-Treffer. Nebenfunde: mein-mmo.de, winfuture.de, pcgames.de, ingenieur.de, GameStar.

Die Suchwerkzeuge fassen Ergebnisse teils zusammen, statt Snippets wörtlich zu zeigen. Damit wäre Status S ohnehin nur schwer belegbar gewesen.

## Was sich nicht verwenden lässt

- Paraphrasen aus den Suchzusammenfassungen (z. B. „Entwickler sagt, Teamverlassen wegen KI fühle sich dystopisch an“, Fast Company) sind keine wörtlichen Reddit-Zitate und stammen nicht aus einem gelesenen Thread. Nicht als Zitat verwenden.
- Die Reddit-Nutzer-Auswertung zu Steam (Dexerto), die der Report schon nennt, ist Sekundärquelle und im Text bereits abgedeckt.

## Mögliche nächste Schritte (Entscheidung beim Herausgeber)

1. **Menschlicher Abruf:** Eine Person mit Browser liest die Threads und liefert Permalink, Datum, Nutzername, Wortlaut. Ich übersetze, ordne den Abschnitten zu und markiere die stärksten. Suchbegriffe pro Abschnitt:
   - Fleißstrecke/Code: r/gamedev, r/ExperiencedDevs, r/Unity3D, r/godot: „AI generated code cleanup“, „vibe coding shipped game“, „mandated AI tools studio“.
   - Fleißstrecke/QA: r/QualityAssurance, r/gamedev: „game QA AI“, „tester laid off AI“.
   - Stimmen und Skizzen: r/VoiceActing, r/conceptart, r/ArtistLounge: „AI replaced“, „lost client AI“.
   - Wer lernt noch: r/gamedev, r/gameDevClassifieds: „junior“, „entry level“, „portfolio AI“.
   - Deutschsprachig: r/de_EDV, r/spiele, r/gamedev mit „Deutschland“/„Studio“.
2. **Zugang freischalten:** Wenn die Redaktion einen offiziellen Reddit-Zugang (API, Data-API-Lizenz) hat, kann der in der Umgebung bereitgestellt werden; dann wiederhole ich die Recherche.
3. **Ersatzquellen mit echtem Wortlaut:** Die GDC-Umfrage-Freitexte, die der Report bereits nutzt, sowie Foren mit zugänglichem Text (z. B. Godot-Forum „Layoffs in the Game Industry“, Polycount, gamedev.net). Das wäre kein Reddit, ließe sich aber als „Stimmen aus Foren“ ausweisen. Nicht gelesen, nur als Fundstelle notiert; Wortlaut müsste erst geprüft werden.
4. Hinweis für das Heft bleibt: Identität und Angaben von Reddit-Nutzer:innen sind nicht überprüfbar.
