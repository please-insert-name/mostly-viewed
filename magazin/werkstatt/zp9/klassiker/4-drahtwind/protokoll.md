# Protokoll: Drahtwind (Prompt 4)

## Annahmen (was der Prompt offen ließ)
- Kein Wort zu Schaden, Tempo, Tankgröße, Trefferradius, Gegner-KI: alles selbst festgelegt (Schild 100, Tank 100, Bolzen 7 Schaden, Rammen 15, Boje +40 Treibstoff).
- "Ihn" bei den Tankbojen gelesen als Treibstoff, nicht Schild.
- Schub = Schubstufe 0..100 %, die W/S verstellen und die stehen bleibt. Verbrauch proportional zur Stufe, bei Stufe 0 kein Verbrauch.
- Bei Treibstoff 0 wird die Stufe auf 0 gezwungen und W wirkt nicht. Der Gleiter gleitet mit Mindesttempo 20 weiter, sonst wäre man ohne Sprit festgefahren. Der Prompt sagt dazu nichts.
- Pfeil hoch = Nase hoch (nicht invertiert). Kein Rollen.
- "Treffer": Hitscan entlang der Nase gegen Kugel (Drohne, Radius 9) bzw. Kapsel (Mast, Radius 6). Dieselbe Funktion färbt das Fadenkreuz rot, die Anzeige entspricht also dem Schuss.
- Drohne 1 Treffer, Mast 3 Treffer bis "abgeschaltet". Masten sind passiv. Nur Drohnen schießen und rammen.
- Kein Schildaufladen zwischen den Wellen. Radar, Zeiger zum nächsten Ziel, kleine Töne (WebAudio) und Titelbild sind meine Zugaben.
- Sieg bei null aktiven Masten und null Drohnen in Welle 3.

## Umfang
517 Zeilen index.html (Tests: test/test.js, bot.js, shots.js).

## Korrekturrunden
0 durch Testfehler ausgelöste. Eine Aufräumrunde vor dem ersten Test: in der Linienkappung an der Nahebene hatte ich beim Schreiben wirren Code stehen lassen (der Fall "zweiter Punkt hinter der Kamera" war unsauber), und eine unsinnige Boden-Verdeckungsabfrage in der Zielerfassung. Beides entfernt. Im Browser trat danach kein Konsolenfehler auf. Ein Syntaxfehler im Testskript (Objektschlüssel "1500ms") war mein Fehler, nicht der des Spiels.

## Testkriterien
1. Schuss trifft genau dann, wenn Ziel im Fadenkreuz: **erfüllt (im definierten Sinn)**. Geprüft per page.evaluate: Drohne in 200 m, Seitenversatz 0/3/6/8 -> Treffer und Drohne weg; 12/20/40 -> kein Treffer. Mast auf Augenhöhe -> Treffer (hp 3 auf 2); Kamera 200 m hoch -> kein Treffer. Zusätzlich Bot mit Tastatureingabe (Pfeile/W/S/Leertaste über G.K, 60 Schritte pro Sekunde): 3 von 3 Läufen gewonnen, 39 Treffer in 120 bis 154 Schüssen. Grenze: Tests stellen Ziele künstlich auf, "Fadenkreuz" ist die Bildmitte. Gegen den sichtbaren Drahtumriss ist der Radius nur ungefähr abgestimmt (Flügelspitzen der Drohne ragen etwa so weit wie der Radius).
2. Treibstoff sinkt nur bei Schub, bei null fällt der Schub aus: **erfüllt**. Echte Tastatur: 2 s ohne Taste -> Tank 100 exakt; W gehalten -> Tank sinkt; Stufe nach S auf 0 -> Tank konstant. Tank auf 1 gesetzt, W gehalten: Tank 0, Stufe 0, Tempo fällt auf 20, W bringt keine Stufe mehr, Warnung "SCHUB AUSGEFALLEN" (Bild 2). Hinweis: Wer W loslässt, verbraucht weiter, weil die Stufe stehen bleibt. Das ist Absicht, aber nicht im Prompt.
3. Schild null -> Ende mit Meldung: **erfüllt**. Schild auf 5 gesetzt, hurt(5) -> Modus "over", Meldung "SCHILD BEI NULL" (Bild 3). Schaden durch echte Bolzen und Rammen im Bot-Lauf nie ausgelöst (der Bot wurde nie getroffen), also nur der Pfad über hurt() getestet.

## Was beim Spielen stört oder fehlt
- Zu leicht für eine perfekte Zielhilfe: der Bot gewinnt in rund 35 s Spielzeit ohne einen Schadenspunkt. Wie schwer es für Menschen ist, habe ich nicht getestet (kein Mensch beteiligt).
- Drohnen kreisen nur um einen Punkt am Spieler und weichen nicht aus. Masten sind wehrlos, es gibt keinen Druck außer den Drohnenbolzen.
- Tankbojen waren im Bot-Lauf nie nötig (Tank blieb über 55 %). Die Treibstoffmechanik trägt im Spielverlauf kaum.
- Wellenwechsel ändert nur Tempo und Feuerrate der Drohnen, Masten stehen neu und zufällig.
- Der Gasriese am Himmel (Drahtkugel) sieht eher wie gestapelte Ringe aus. Die Warnzeile "SCHUB AUSGEFALLEN" überdeckt in Bild 2 Drohnen.
- Der Mündungsstrahl war im Screenshot 1 nicht zu sehen (nur 0,09 s lang). Bild 1 zeigt dafür die Trümmer der zerstörten Drohne und die Meldung.
- Weder Tastenbelegung für Pause noch Touch/Maus. Keine Höhenwarnung am Boden (man wird nur bei 2,5 m geklemmt).
- Bilder sind inszeniert: Zustände wurden per page.evaluate gesetzt (Ziele, Tank 0, Schild 4), nicht erspielt.

## Änderungsvorschläge am Prompt
1. Schreibe Schaden, Gegnerverhalten und Schwierigkeit hinein (z. B. "Drohnen weichen aus und feuern; ein ungeübter Spieler soll Welle 3 nur mit Tankboje schaffen").
2. Lege fest, was bei Treibstoff null passiert (Gleitflug oder Stillstand) und ob Schub eine Stufe oder eine gehaltene Taste ist.
3. Definiere "im Fadenkreuz" (Pixel- oder Winkelradius), damit das erste Kriterium messbar ist.

## Übernahme aus bestehenden Spielen
Nichts bewusst übernommen. Namen (Drahtwind, Orrin, Rostdrohne, Funkmast, Tankboje, Wartungsgleiter) stammen aus dem Prompt oder sind eigen. Radar und Fadenkreuz sind Allgemeingut, keine Nachbildung eines konkreten Spiels. Ein "Zeiger zum nächsten Ziel" habe ich selbst entworfen.
