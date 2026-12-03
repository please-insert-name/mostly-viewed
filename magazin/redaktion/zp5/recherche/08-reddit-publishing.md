# 08 – Reddit stimmen zum Report „Das Spiel, das es nicht gibt“ (Publisher-Artikel)

Stand: 3. Dezember 2026. Ergebnis: **0 belastbare Funde (0 L, 0 S).** Kein Zitat in diesem Dokument, weil kein Reddit-Wortlaut zugänglich war. Nichts wurde aus dem Gedächtnis ergänzt.

## Zugangslage
- WebFetch auf www.reddit.com und old.reddit.com (Subreddit-Seite, Suche, .json-Variante): jeweils "Claude Code is unable to fetch from ...". Gesperrt.
- WebSearch mit allowed_domains reddit.com / old.reddit.com / www.reddit.com: API-Fehler 400, Domains für den Crawler nicht zugänglich.
- WebSearch mit site:reddit.com und Freitext mit "reddit r/..." : keine einzige Reddit-URL in den Treffern, auch keine Suchausschnitte aus Reddit. Treffer waren Herstellerblogs, Fachportale, itch.io-Forum.
- Keine Umgehung versucht (kein curl am Proxy vorbei, keine Spiegel-/Archivdienste), wie beauftragt.

## Suchprotokoll
1. WebFetch www.reddit.com/r/gamedev/search.json?q=AI+marketing+trailer... -> gesperrt
2. WebSearch `site:reddit.com r/gamedev "AI" marketing trailer wishlists indie "I used AI" 2026` -> keine Reddit-Treffer (Blogs: strayspark.studio, steampageanalyzer.com u. a.)
3. WebSearch `site:reddit.com r/gamemarketing AI generated ads UA creatives CPI results` -> keine Reddit-Treffer (AppsFlyer, Segwise, Playio, RevenueCat, Tenjin, pocketgamer.biz)
4. WebFetch old.reddit.com/r/gamedev/search?... -> gesperrt
5. WebSearch allowed_domains reddit -> Fehler 400 (zweimal, auch extended)
6. WebSearch `reddit r/IndieDev "AI" capsule art trailer backlash wishlists dropped` -> keine Reddit-Treffer; PC Gamer, inkl, itch.io-Posts
7. WebSearch `reddit r/gamedev "AI generated" marketing ... Steam page disclosure` -> keine Reddit-Treffer; Steam-Regelartikel
8. WebFetch www.reddit.com/r/gamemarketing/ -> gesperrt

Nicht abgearbeitet (weil Zugang fehlt, nicht weil nichts existiert): r/IndieGaming, r/SoloDevelopment, r/Steam, r/marketing, r/PPC, r/FacebookAds, r/AppBusiness, r/gamedevscreens, r/godot, r/Unity3D, deutschsprachige Subreddits (r/gamedev_de o. ä.).

## Nicht-Reddit-Spuren (nur Hinweise, KEINE Zitate, nicht gelesen im Wortlaut)
Aus Suchzusammenfassungen, ungeprüft, nur als Ausgangspunkt für eine Recherche mit Reddit-Zugang oder für Fachquellen:
- PC Gamer, "Steam week in review: a touch of AI is all it takes to trigger backlash as a promising new indie falls afoul of slop skeptics" (Fall Alive Inc, laut Zusammenfassung 100.000 Wunschlisten vor Early Access; Wishlist-Verlust nicht belegt). https://www.pcgamer.com/gaming-industry/steam-week-in-review-a-touch-of-ai-is-all-it-takes-to-trigger-backlash-as-a-promising-new-indie-falls-afoul-of-slop-skeptics/
- Zusammenfassung nennt Fall "Abandoned Sheep": Capsule Art geändert, weil Spieler:innen KI vermuteten (nicht KI). Quelle laut Ergebnis: https://www.inkl.com/news/how-should-game-developers-respond-to-ai-art-accusations
- Segwise / Substack (Matej Lancaric): behauptete CPI-Senkungen durch KI-UGC-Video (-40 %); Segwise relativiert -74 % (PURE App) als Effekt der Moloco-DSP. Herstellernah, nicht neutral.
- RevenueCat: vollständig KI-generierte Avatare scheiterten meist (Herstellerblog).
- games.gg / GameDiscoverCo (laut Zusammenfassung): Steam-KI-Hinweis bei 26,5 % der Demos im Juni-Next-Fest 2026. Nicht mit den Zahlen im Report (49,9 % Oktober, Community-Zählung) abgeglichen.
Alle Punkte vor Verwendung im Original lesen.

## Empfehlung
- Dieses Dossier nicht als Reddit-Stimmen ins Heft nehmen. Platzhalter streichen oder Hinweis im Heft: "Reddit war für unsere Recherche nicht abrufbar."
- Optionen: (a) Redakteur:in mit Browserzugang liest die genannten Subreddits manuell (Suchbegriffe siehe Auftrag) und trägt Funde mit Permalink, Datum, Rolle, Wortlaut nach; (b) Reddit-API/Data-API mit Zugang der Redaktion; (c) Ersatz durch Postmortems auf Gamedeveloper.com, GDC-Vorträge, GameDiscoverCo, Steam-Entwicklerblogs mit namentlicher Quelle.
- Platzierungsvorschläge für künftige Funde: KI-Creatives mit CPI/ROAS -> "Werbung auf Autopilot"; Wishlist/Next-Fest-Erfahrungen -> "Aufmerksamkeit ist knapp"; Review-Bombing/Steam-Offenlegung/Entschuldigung -> "Das Publikum schaut hin"; Agenten/Discord-Bots -> "Ein Quiz ohne Publikum".
