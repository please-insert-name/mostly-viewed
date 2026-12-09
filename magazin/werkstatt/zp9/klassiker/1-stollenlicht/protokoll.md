# Protokoll: Stollenlicht (Prompt 1)

## Annahmen (was der Prompt offen ließ)
- Ich-Perspektive als Pseudo-3D: Wände als Trapeze, Tiefe in drei Stufen (eigenes Feld + zwei Felder voraus, danach schwarzer Nebel). Bei sinkendem Lampenöl schrumpft die Sicht auf ein bzw. null Felder.
- Stollen = feste, zufällig erzeugte Labyrinth-Karte (Seed fest, jedes Spiel gleich), Start Feld 1/1, Ziel Feld 12/12.
- "Jeder Tastendruck": Pfeil hoch/runter = ein Feld vor/zurück, links/rechts = 90 Grad drehen. Gehaltene Taste (Auto-Repeat) wird ignoriert, damit ein Druck genau eine Aktion ist.
- Gegner blockieren das Feld; es gibt nur Nahkampf auf das Feld direkt vor der Gruppe. Gegner greifen aus jeder Richtung an (auch von hinten/seitlich), man muss sich drehen.
- Abklingzeit 2 s gilt je Figur (Schlag und Zauber teilen sie). Angriff per Klick auf den Gegner (gewählte Figur) oder Knopf "Schlag" je Figur. Figur wählen per Klick auf ihre Karte.
- Fertigkeiten: Hauen, Runenkunde, Heilkunde je Figur; je 10 erfolgreiche Anwendungen +1 Stufe. Zählt nur, wenn die Handlung wirklich ausgeführt wurde (nicht bei Abbruch/Abklingzeit/kein Ziel; verpuffte Zeichenpaare zählen nicht).
- Hunger je Figur, Lampenöl für alle. Kein Zeitlimit, Hunger 0 = Lebenspunktverlust.
- Gegenstände: aufnehmen per Klick im Bild (eigenes oder nächstes Feld), Benutzen per Klick im Beutel an der gewählten Figur.
- Zauber: sechs Zeichen (Sal, Tor, Wim, Neb, Quar, Lut), drei Paare ergeben Zauber, alles im Zauberbuch sichtbar. Reihenfolge der zwei Zeichen egal.
- Alle Namen erfunden (Quendelrode, Hohlbrunn-Stollen, Moderschlurf, Tropfgeist, Figuren).

## Umfang
index.html: siehe Zeilenzahl unten (716 Zeilen, einzelne Datei, kein Netz). Tests in test/t1.js (Kriterien) und test/t2.js (Bilder).

## Korrekturrunden: 2 (innerhalb des Limits)
1. Gegner/Gegenstände wurden von der Geometrie nähergelegener Felder übermalt (Moderschlurf oben abgeschnitten). Sprites werden jetzt in einem zweiten Durchgang gezeichnet.
2. Der Nebel-Block am Gangende lag über den Sprites und verdeckte Gegner fast vollständig. Reihenfolge geändert. Danach Bild 2 geprüft: Gegner vollständig sichtbar.
(Tippfehler im Starttext "Süden Osten" nebenbei behoben.)

## Testkriterien
1. Jeder Tastendruck bewegt genau ein Feld: **erfüllt**. Geprüft per Playwright: 40 gemischte Tastendrücke ohne Pause, nach jedem Druck Positionsdifferenz höchstens 1 und Drehungen ohne Positionsänderung, 0 Verstöße; gehaltene Taste (7 down-Ereignisse) bewegt nur 1 Feld.
2. Angriff erst nach 2 s Abklingzeit wiederholbar: **erfüllt**. Klick auf Gegner bei 0 s (Treffer), 0,5 s und 1,8 s (kein Treffer), 2,2 s (Treffer).
3. Fertigkeit steigt nach zehn Anwendungen um einen Punkt: **erfüllt**. Zehn Angriffe in Folge (Abklingzeit per Skript zurückgesetzt): Zähler 1..9, beim zehnten Stufe 3 auf 4, Zähler 0. Das Zurücksetzen der Abklingzeit ist ein Testhilfsmittel; nicht automatisiert geprüft: Steigen über Zauber und Kräuter (Code analog).
Nicht automatisiert durchgespielt: kompletter Weg bis zum Ziel und Sieg-/Niederlagenbildschirm (nur Code-Sichtprüfung, nicht gestartet).

## Bildschirmfotos (ehrlich)
- bild-1: Gang nach Osten, vorn Ölflasche (eigenes Feld) und Brotlaib dahinter, Wasserboden, Salzkristalle, Minikarte, Beutel, Zauberbuch. Gegner im Hintergrund durch die Sichtweite nicht zu sehen.
- bild-2: Moderschlurf direkt vor der Gruppe, nach Schlag von Torvin (Schadenszahl, Lebensbalken, Abklingzeit 1,7 s auf der Karte).
- bild-3: Szene mit leerer Wand, Lampe nach Auffüllen, Nachricht "Lenke füllt Öl nach", Hedda verletzt. Wenig spektakulär: keine Gegner im Bild, und die Szene ist teils per Skript herbeigeführt (Positionen gesetzt, Spielzustand manipuliert). Alle drei Bilder sind inszeniert, nicht organisch erspielt.

## Was beim Spielen stört oder fehlt
- Gegner sind comichaft schlicht, nur zwei Formen. Wände wirken flach, kaum Textur; die Salzoptik ist nur Farbe und Punkte.
- Offene Seitengänge sind nur dunkle Flächen, schlecht als Abzweigung erkennbar. Der Gang wirkt wie ein Tunnel aus Kisten.
- Nur Sichtweite 2 Felder voraus; Gegner kommen "aus dem Nichts" und greifen von hinten an, ohne Ton oder Vorwarnung außer einer Textzeile.
- Kein Ton, keine Pause, kein Speichern. Balance nur grob geschätzt, nicht durchgespielt; ob die Spielzeit bis zum Ziel mit Hunger/Öl aufgeht, ist ungeprüft. Die Zeichenpaare sind offen sichtbar, also kein Rätsel.
- Bei Kleinbildschirmen skaliert die Oberfläche, Texte werden klein; Touch nicht berücksichtigt.
- Etwas Textüberlappung ("LP 22/22" ragt ins Porträt).
- Das Labyrinth ist bei jedem Spiel dasselbe.

## Änderungsvorschläge am Prompt
1. Festlegen, ob die Abklingzeit je Figur oder für die ganze Gruppe gilt und wie ein "Angriff" ausgelöst wird (Klick, Taste, Knopf).
2. Eine konkrete Sichtweite in Feldern nennen und angeben, ob die Karte zufällig oder fest ist.
3. Ein sichtbares Gewinn- und Verlustkriterium sowie einen vierten Test (kompletter Weg zum Ziel) in die Fertig-Bedingung aufnehmen.

## Übernahme aus bestehenden Spielen
Keine bewusste Übernahme. Namen, Zeichen, Zauber, Gegner und Texte sind selbst erfunden. Das Genre (Gitter-Dungeon in Ich-Sicht) kommt vom Prompt vorgegeben, der Aufbau mit Figurenkarten unten und Beutel rechts ist genretypisch und nicht einem konkreten Spiel nachgebaut.
