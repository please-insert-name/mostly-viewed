# Protokoll: Nebelmarkt (Prompt 2)

## Annahmen (was der Prompt offen ließ)
- Namen frei erfunden: Mara (Kriegerin), Linde (Sängerin), Tobin (Schütze), Oswin (Heiler); Stadt „Nebelhafen“; Gegner Ratte, Moderpilz, Rostknecht; Endgegner Aschenbart. Die „vier Klassen“ sind die vier Figuren, je eine Klasse.
- „Eine Stadt, ein Keller“ = zwei feste 12x12-Karten, ein Weg zwischen ihnen (Luke in der Stadt, Treppe im Keller). Keller: Zufallskämpfe (ab 4 Schritten, 16 % je Schritt) und der Endgegner auf einem festen Feld.
- Zusätzlich erfunden: Herberge (heilt alle), eine NPC-Zeile, Wache als Handlung, Wiedererwachen mit 25 % LP nach gewonnenem Kampf. Siegbild nach dem Endgegner (Schlegel muss nicht zurückgetragen werden).
- Reihenfolge: Linde handelt immer zuerst, dann die übrigen Figuren, dann die Gegner. Das Lied wirkt über einen Takt-Schritt direkt nach Lindes Zug.
- Lieder: Marschlied +50 % Schaden; Wiegenlied: jeder Gegner setzt mit 50 % (Endgegner 30 %) aus; Weckruf: +6 LP je lebender Figur und Runde. Das Lied bleibt auch über Kämpfe hinweg gesetzt, endet bei neuem Lied oder wenn Linde ausfällt (Zähler = Takte).
- „Handelt genau einmal“ gedeutet als: wer zu seinem Zug lebt, handelt einmal (auch ein Aussetzen zählt als Zug). Stirbt ein Gegner vor seinem Zug, handelt er nicht; endet der Kampf mitten in der Runde, bleiben die übrigen Züge aus.
- Der Prompt sagt nichts zu Fliehen, Erfahrung, Gegenständen, Gleichgewicht: nicht gebaut.

## Umfang
index.html: 643 Zeilen (inkl. Titel-/Endbild, Zeichencode, Prüfzugang `window.NM`).

## Korrekturrunden: 2
1. Textfehler in den Kampfzeilen (Gegnername wurde kleingeschrieben, „trifft der Moderpilz“ statt „den“); zudem ein Fehler im Testpfad (Weg zur Luke in der Stadt war durch Häuser blockiert, nur Test, nicht Spiel). Außerdem fehlte ein Marker `complete` je Runde, damit die Prüfung unvollständige Schlussrunden von echten Fehlern trennt.
2. Bildschirmfoto-Problem: der Trefferblitz (weiße Silhouette, 0,25 s) war in zwei Fotos zu sehen; Wartezeit im Testskript verlängert. Am Spiel nichts geändert.

## Testkriterien
1. Lied wirkt ohne neue Wahl und endet beim Wechsel: **erfüllt**. Geprüft per Tastatur: Runde 1 Marschlied gewählt, Runden 2 danach Linde wählt „Stimmstich“, Lied bleibt (Zähler steigt 1, 2); Wechsel auf Wiegenlied/Weckruf setzt Zähler neu; je Runde genau ein Takt (`test/test.js`). Ausfall Lindes beendet das Lied (Kontrolle in `test/shots.js`: Song = 0). Nur Spielzustand geprüft, nicht der Effekt jedes Liedes statistisch (Wiegenlied-Aussetzen sah ich im Log, Weckruf-Heilung nur im Code gelesen/als Takt gezählt).
2. Jede lebende Figur und jeder Gegner handelt genau einmal je Runde: **erfüllt** (nach meiner Deutung oben). 300 zufällig gespielte Kämpfe (davon jeder zehnte gegen den Endgegner, Zufallstasten) per `test/test2.js`; je vollständiger Runde: keine Doppelzüge, Teilnehmerliste = Lebende zu Rundenbeginn, Zug = lebend. 0 Abweichungen. Einschränkung: die Zählung in `all` enthält Duplikate (Verlauf wird erst bei Neustart geleert), die absoluten Rundenzahlen im Testlauf sind deshalb nicht verlässlich. Unvollständige Schlussrunden (Kampfende mitten in der Runde) sind laut Deutung ausgenommen; wer das streng liest, sieht dort Figuren, die nicht handeln.
3. LP bleiben beim Wechsel Stadt/Keller erhalten: **erfüllt**. Mit gesetzten LP (41/17/0/30) per echten Pfeiltasten in den Keller und zurück: identisch. Die LP sind ein gemeinsames Objekt; es gibt keine Kopie je Karte. Ausnahme gewollt: Herberge heilt.

## Was beim Spielen stört oder fehlt
- Spielbalance ungeprüft. Zufallstasten gewinnen den Endgegner kaum; ob ein Mensch ihn schafft, weiß ich nicht. Ein menschlich gespielter Durchlauf von Anfang bis Sieg wurde nicht gemacht; die Siegesbildschirm-Strecke ist nicht per Foto geprüft.
- Zufallskämpfe im Keller sind nur per Code-Aufruf getestet, nicht durch Laufen bis zum ersten Kampf.
- Heilen kann Ausgefallene nicht beleben; Weckruf (+6) ist schwach. Keine Flucht: wer unterliegt, startet von vorn.
- Kampfreihenfolge (Linde zuerst) wird nicht angezeigt; Kampftext läuft automatisch (0,55 s je Zeile), Enter beschleunigt.
- Nebel in der Stadt verdeckt die Hälfte der Karte, Häuser außerhalb des Lichtkreises sind kaum erkennbar. Keine Töne, keine Speicherung, kein Touch.
- Stadt ist nur eine Luke, eine NPC, eine Herberge: dünn.
- Im Code liegt `window.NM` als Prüfzugang (Schummelmöglichkeit über die Konsole).

## Änderungsvorschläge am Prompt
1. Zahlen vorgeben (LP, Schaden, Lied-Stärken, Trefferquote) und sagen, ob Aussetzen als „handeln“ zählt und ob Kämpfe sichtbar auf der Karte oder zufällig stattfinden.
2. Den Spielablauf als Zielzustand nennen („Sieg: Schlegel gefunden und zum Markt zurückgebracht“) und sagen, wie Heilung und Niederlage laufen.
3. Das dritte Kriterium konkret fassen („nach Abstieg und Aufstieg stimmen alle vier LP-Werte“), damit es sich ohne Deutung prüfen lässt.

## Übernahmen aus bestehenden Spielen
Keine bewusst. Namen, Liedernamen, Gegner und Formen sind eigene. Allgemeine Genre-Begriffe (Marschlied, Wiegenlied, Weckruf stammen aus dem Prompt selbst).
