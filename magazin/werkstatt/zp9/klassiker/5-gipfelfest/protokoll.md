# Protokoll: Gipfelfest (Prompt 5)

## Annahmen (was der Prompt offen ließ)
- Dorfnamen der Computerdörfer erfunden: Nebelstein, Fichtenrain, Haselfeld. „Wolkenhain“ und „Eibenau“ stammen aus dem Prompt.
- Rudern: „im Takt“ nicht definiert. Gewählt: Takt alle 0,4 s, Tastendruck innerhalb 0,1 s zum Takt = Vortrieb 1, sonst 0,25; Mindestabstand 0,2 s zwischen Schlägen. Dauer 20 s.
- Glockenschlag: „grüne Zone von 0,2 Sekunden“ als Zone gedeutet, die der Marker 0,2 s lang durchquert (Breite = 0,2 · Markergeschwindigkeit). Fünf Glocken, Marker wird je Runde schneller, Zone zufällig platziert, 4,5 s Zeitlimit pro Glocke. Treffer 60 bis 100 Punkte je nach Nähe zur Mitte, Fehlschuss 0.
- Kürbiswurf: Leertaste halten lädt (pendelt 0 bis 1), Loslassen wirft. Drei Würfe, bester zählt. Wind (zufällig, ±3 m/s²) selbst hinzugefügt.
- Drachenflug: Drache fliegt automatisch nach rechts, Auf/Ab beschleunigen. Ring getroffen = 80 bis 100 Punkte (mittig besser).
- „Zufällige Werte in festem Bereich“: je Disziplin ein Bereich (Rudern 40–85 m, Glocke 180–380, Kürbis 50–92 m, Drache 200–420), Gleichverteilung.
- Gleichstand: gleiche Platzierung für beide (selten, nur Gesamtwertung praktisch relevant).
- Kein Ton (Prompt verlangt keinen).

## Umfang
494 Zeilen in index.html (einschließlich HTML/CSS-Rahmen).

## Korrekturrunden: 1
- Fehler nach Sichtprüfung der Bildschirmfotos: weißer HUD-Text auf hellem Himmel/Sonne/Wolken schlecht lesbar (Kürbis, Drache), Ring 1 überdeckte den Text; in der Gesamtwertung ragte die Spalte „Summe“ über den Rand der Tafel. Behoben (Hinterlegung, Spaltenpositionen). Funktional war nichts kaputt.

## Testkriterien
1. Rudern, zwei gleiche Tasten bringen keinen Vortrieb: **erfüllt**. Per `dispatchEvent` L, L, L, dann R: Vortrieb stieg nur beim ersten L (0,25) und beim R (1,25), nicht bei den wiederholten L. Ein Bot im Takt erreichte 96 m (48 Schläge im Takt, 2 gleiche Tasten wurden abgewiesen).
2. Glockenschlag zählt genau dann, wenn Marker in der Zone: **erfüllt, mit Einschränkung**. Bot las Markerposition und Zone aus dem Spielzustand und drückte je Runde bewusst in der Zone (3-mal) bzw. weit außerhalb (2-mal): alle 5 Ergebnisse entsprachen (hit true/false). Zonenbreite/Geschwindigkeit ergibt in allen 5 Runden 0,2 s. Randfälle direkt an der Zonengrenze wurden nicht getestet (Prüfung nur mit Sicherheitsabstand), und die Auswertung nutzt die Zeit des Tastendrucks, nicht der letzten gezeichneten Position.
3. Tabelle mit Punkten und Platz nach der vierten Disziplin: **erfüllt**. Mehrere Läufe mit Bots; Tabelle zeigt Platz, Dorf, Punkte je Disziplin, Summe; Bildschirmfoto bild-3 geprüft.
Keine Konsolenfehler in den Läufen.

## Was beim Spielen stört oder fehlt
- Nur menschliches Gefühl nicht geprüft: Takt 0,4 s und Rudern-Toleranz sind ungetestet gegen echte Spieler.
- Bei Glocke, Kürbis, Drache sieht man die Computerdörfer nicht, ihre Werte erscheinen erst im Ergebnis; es wirkt wie Würfeln, nicht wie Wettkampf.
- Kürbiswurf: Kraftbalken ohne Optimum, fast immer volle Kraft und 45° optimal; Wind nur schwach spürbar.
- Rudern: Bot im Takt erreicht 96 m, Computer maximal 85, ein sauberer Spieler gewinnt fast sicher.
- Glockenzone ist groß (16 bis 24 % der Leiste), das macht die Disziplin leicht.
- Keine Pause, kein Abbruch, kein Ton, kein Tutorial außer dem Einführungsbildschirm; Zeichnung der Berge ist schlicht (Zickzackdreiecke).
- Nicht mit echten Menschen auf realer Tastatur gespielt.

## Änderungsvorschläge für den Prompt
1. Zahlen festlegen: Takt in Schlägen pro Sekunde, Zonenbreite als Anteil der Leiste, Bereiche der Computerdörfer als Zahlen je Disziplin.
2. Verlangen, dass die Computerdörfer in jeder Disziplin sichtbar mitlaufen.
3. Ein Testkriterium für Randfälle ergänzen (Druck genau am Zonenrand) und für das Aufteilen der Punkte bei Gleichstand.

## Übernahme aus bestehenden Spielen
Keine bewusst. Namen, Formen und Texte sind eigene; Disziplinen entsprechen dem Prompt (generische Sportarten).
