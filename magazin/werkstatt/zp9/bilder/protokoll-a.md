# Protokoll a (Agent a): cover, kreativ, kuenstler, rueckseite

Alle vier: Canvas 2D, 2100 x 2970, mulberry32 mit Startwert 90210, `window.fertig = true`. Jedes sketch.js ist eigenstaendig (13 Zeilen gemeinsamer Vorspann + Motivcode). Die Zeilenzahlen unten sind Gesamtzeilen je sketch.js.

Nebenbei: Die Hilfsskripte (render.js, post.py) lagen anfangs im gemeinsamen Scratchpad und wurden von einem parallel arbeitenden Agenten ueberschrieben; ich habe auf eigene Dateien umgestellt. Die Datei `prelude.txt` in diesem Ordner ist mein Vorspann (Bauteil, kein Ergebnis).

## cover
- Idee: Strenge Maschinenordnung gegen eine einzige Handlinie.
- Verfahren: Etwa 230 senkrechte Linien im 9-px-Raster (Grau, Papier, Violett) plus waagerechte Schar und zwei diagonale Scharen bilden eine linsenfoermige Struktur mit auslaufenden Enden (Verlaufsstriche). Die orange Linie ist eine Catmull-Rom-Kurve durch freie Wegpunkte mit Rauschen als Zittern, schwankender Strichstaerke und Schlaufe; sie schneidet quer durch die Struktur.
- Runden: 2. Runde 1: Struktur zu schwach und klein, Handlinie zu glatt, Randlineale wirkten fremd. Danach dichter, heller, Zittern verstaerkt, Lineale durch Querschar ersetzt.
- Zeilen: 69
- Urteil: gelungen (Handlinie evtl. etwas zu unruhig, Struktur duenn gegen die Flaeche).

## kreativ
- Idee: Node-Landschaft, die von geordneten Signalbahnen verformt wird.
- Verfahren: 54 x 34 Knoten als perspektivisches Drahtgitter, von hinten nach vorn mit Hintergrundflaeche verdeckt; eine Hoehenfunktion aus neun Gauss-Baendern mit Sinus laesst von links ruhige Bahnen in Wellen uebergehen. Orange Bahnen laufen auf der Oberflaeche, helle Impulsstriche darauf, Violett in den hoechsten Tiefenkanten.
- Runden: 2. Runde 1: Bahnen ragten ueber das Gitter hinaus, Landschaft zu weit oben und zu knapp. Danach Bahnen begrenzt, Motiv tiefer gesetzt, Auslauf bis 55 % Hoehe.
- Zeilen: 97
- Urteil: gelungen.

## kuenstler
- Idee: Raster identischer Striche, eine Stelle weicht ab und die Ordnung beugt sich um sie.
- Verfahren: 36 x 27 gleiche senkrechte Striche (einzelne violette Diagonalenreihe); um die Ausnahme (leere Stelle, orange von Hand gezogener, gedrehter Strich mit Quer-Kritzel) drehen sich die Nachbarn tangential mit gaussartigem Abfall, dazu gepunktete orange Ringe. Unten blendet das Raster bei etwa 50 % aus.
- Runden: 3. Runde 1: Orange-Zeichen viel zu klein, Raster zu blass. Runde 2: Linie wirkte punktiert durch hochfrequentes Zittern; geglaettet.
- Zeilen: 52
- Urteil: brauchbar (klare Idee, aber das Raster bleibt grafisch schlicht und die Ausnahme eher klein).

## rueckseite
- Idee: Plotter, der aufhoert; Linien duennen nach oben aus.
- Verfahren: 118 wellige Linien (Rauschen plus Sinus) in Segmenten; Wahrscheinlichkeit und Laenge der gezeichneten Stuecke sinken nach oben, dazwischen bleiben Staubpunkte. Eine orange Linie endet mitten im Blatt in einem Stiftkopf. Obere 55 % per Deckflaeche dunkel.
- Runden: 2. Runde 1: Ausduennung reichte bis in die Schriftzone. Dann Beginn auf 1640 px gesetzt.
- Zeilen: 52
- Urteil: gelungen.

## Nachtrag nach Blattkritik (cover, kuenstler ueberarbeitet)
- cover v2 (2 Runden, sketch.js jetzt 66 Zeilen): Raster nun volle Breite im Band 30 bis 62 %, 10-px-Teilung, Linien 2 bis 4,4 px, Violett als Akzent; die Handlinie (8 bis 12 px mit Druckschwung, Ausschlag 25 bis 66 %) schneidet das Raster, Linien brechen ab oder weichen aus. Runde 1: Freistellung zu breit, ausgefranste Anschluesse; Runde 2 verengt. Urteil: gelungen.
- kuenstler v2 (1 Runde, 58 Zeilen): Raster bis 55 %, Striche 4 px in Papier, Ausnahme etwa 480 px lang und bis 36 px dick mit Querstrich und Haken, Stoerung greift rund 700 px weit aus. Urteil: gelungen.
