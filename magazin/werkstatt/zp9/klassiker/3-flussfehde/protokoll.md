# Protokoll: Flussfehde (Prompt 3)

Ergebnis: `index.html`, eine Datei, Canvas + JavaScript, keine externen Ressourcen. Bilder: `bild-1.png` (Brückenduell läuft), `bild-2.png` (Runde 4, Landstrich Wehrbruch gewählt, Nachbarn umrandet), `bild-3.png` (Meldung "Sieg!" nach sechs Landstrichen). Tests in `test/`.

## Annahmen (was der Prompt offen ließ)
- Start: je Haus 2 zufällig verteilte Landstriche, je 1 Trupp, 0 Gold. Gold wird zu Rundenbeginn gutgeschrieben und bleibt erhalten.
- Neu gekaufte Trupps erscheinen in einem vom Spieler gewählten eigenen Landstrich und dürfen sofort ziehen. Jeder Trupp zieht pro Runde einmal.
- "Zwischenspiel" ist nicht erklärt. Ich habe daraus einen Zwischenbildschirm am Rundenende gemacht (Landstriche und Trupps je Haus, letzte Eroberungen, Kurztext). Es ist kein Minispiel.
- Kampf: Beide Seiten verlieren min(Angreifer, Verteidiger) Trupps. Stärke = Truppzahl vor dem Kampf, Angreifer +2 bei Duelltreffer. Stärker hält den Landstrich, bei Gleichstand der Verteidiger. Die Reste der Verliererseite sind verloren. Folge: Mit Bonus kann der Angreifer einen Landstrich mit 0 überlebenden Trupps übernehmen (leere Landstriche kommen oft vor, siehe bild-2).
- Karte: 10 Landstriche als verzerrte Voronoi-Flächen, Nachbarschaft aus gemeinsamen Grenzen berechnet (Karte ist fest, nur Besitz zufällig).
- Das Duell kommt vor jedem Angriff. Nur wenn der Spieler beteiligt ist, wird es angezeigt. Bei Computer gegen Computer wird es ohne Anzeige mit derselben Zonenprüfung ausgewürfelt (Computer trifft mit 40 %). Greift der Computer den Spieler an, läuft das Duell sichtbar, der Spieler kann aber nichts tun (Bonus geht nur an den Angreifer).
- Computer: kauft alle Trupps im Landstrich neben dem schwächsten Feind, greift den schwächsten Nachbarn an, wenn er mehr bereite Trupps hat (bei Gleichstand 40 %), höchstens 3 Angriffe je Runde, zieht Trupps aus dem Hinterland an die Front.
- Ein Haus ohne Landstriche scheidet aus. Verliert Salweide alles, endet das Spiel ebenfalls mit einer Meldung (Niederlage).
- Bedienung: Landstrich anklicken wählt ihn; Klick auf Nachbarn zieht/greift an; Klick auf den gewählten Landstrich hebt die Wahl auf. Knopf "Ziehen" schaltet zwischen allen bereiten Trupps und einem Trupp um.

## Umfang
553 Zeilen in index.html (ca. 26 KB), dazu 4 Testskripte.

## Korrekturrunden: 2
1. Grenzlinien-Kodierung vertauscht (links/rechts, oben/unten): Umrandung saß an der falschen Seite. Behoben.
2. Nach Sicht auf bild-2: Der Knopf "Nächste Runde" überdeckte Ereignistext im Zwischenspiel, und die Seitenknöpfe wurden über dem Dunkelschleier der Fenster hell gezeichnet. Behoben (Fenster größer, nur Fensterknöpfe über dem Schleier). Das Titelfenster lag zudem über dem Seitenfeld und wurde auf die Karte zentriert.
Keine Konsolenfehler in allen Läufen.

## Testkriterien
1. Trupps nur in Nachbarlandstriche: **erfüllt**. Geprüft: alle 90 Paare (a, b) mit `moveTroops` (Bewegung gelingt genau bei Nachbarn, 36 Paare), Mausklicks auf Nicht-Nachbarn bewegen nichts, Angriffe laufen über dieselbe Nachbarprüfung (`doAttack`), auch beim Computer. Die Prüfung ist per Skript, nicht jeder Mausweg wurde einzeln getestet.
2. Leertaste im Grünen immer +2, außerhalb nie: **erfüllt**. 240 Duelle über echte Tastaturereignisse, Markerposition vorher gesetzt: 120 innerhalb (Ränder exakt, Zufall) alle +2, 120 außerhalb (Ränder ±0,0001, Zufall) alle 0. Ein echter Tastendruck im laufenden Spiel ergab ebenfalls +2. Einschränkung: Läuft das Duell 6 Hin-und-Her-Läufe ohne Taste, gibt es Bonus 0. Eine genaue Marker-Zeitsteuerung per Hand wurde nicht gemessen.
3. Spielende mit Meldung bei sechs von zehn: **erfüllt**. Läufe mit passivem Spieler und mit Bot-Spieler (14 + 12 Partien): jede beendete Partie endete mit Meldung genau bei sechs Landstrichen (Sieg- und Niederlagetext, bild-3). Einzelne Partien dauerten bis Runde 30. Einmal wurde eine Partie nach 150 Schleifen abgebrochen (kein Hänger, Spiel lief weiter), die Endlosigkeit ist nicht ausgeschlossen.

## Was beim Spielen stört oder fehlt
- Der Computer überrollt einen passiven Spieler in 3 bis 5 Runden. Bot-Spielen mit Dauer-Treffer gewann Salweide nur etwa 4 von 14 Partien. Balance ungetestet durch echte Menschen.
- Sehr viele leere Landstriche (0 Trupps) wegen der Kampfregel; wer 0 hält, wird sofort überrannt.
- Kein Rückgängig, keine Bestätigung bei "Zug beenden", keine Einzelauswahl von Truppzahlen außer "alle/einer".
- Wer eine Nachbarregion eigenhändig auswählen will, während der gewählte Landstrich bereite Trupps hat, muss zuerst abwählen (Klick wäre ein Zug).
- Computerzüge sind lang (ca. 1 bis 2 s je Haus), Duellanzeige bei Angriffen auf den Spieler lässt sich nicht überspringen.
- Karte hat sichtbar treppige Grenzen (2-Pixel-Raster), Landstriche haben kein eigenes Bild außer Büscheln. Kein Ton. Mobil/Touch nicht bedacht. Keine Spielstand-Speicherung.
- Das "Zwischenspiel" ist nur eine Übersicht.

## Änderungsvorschläge für den Prompt
1. Kampfregel exakt festlegen: Stärke bei Gleichstand, ob Reste der Verliererseite überleben und ob ein Landstrich ohne Trupps besetzt bleibt.
2. "Zwischenspiel" definieren (z. B. "Übersichtsbildschirm am Rundenende ohne Eingabe") und Startaufstellung nennen (Trupps, Gold, Verteilung).
3. Zug des Computers und Dauer eines Duells nennen (sichtbar auch bei Computerangriffen? Tempo?), damit Balance und Spieldauer gesichert sind.

## Übernahme aus bestehenden Spielen
Nein. Namen (Flussfehde, Salweide, Erlenstein, Kiebitz, Rotfurt, Aschenbach, Brachwasser, Landstrichnamen) und Formen sind selbst erfunden; Karte entsteht aus Rauschen und Voronoi. Die im Prompt genannten ausgeschlossenen Begriffe kommen nicht vor. Hinweis: "Brückenduell" stammt aus dem Prompt selbst.
