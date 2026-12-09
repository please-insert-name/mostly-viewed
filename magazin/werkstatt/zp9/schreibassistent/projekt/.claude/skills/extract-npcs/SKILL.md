---
name: extract-npcs
description: Zieht Figuren aus den Kapiteln und legt Steckbriefe an.
disable-model-invocation: true
---
Du hilfst beim Schreiben einer Geschichte. Zusatz zum Aufruf, falls
vorhanden (zum Beispiel "nur Nebenfiguren"): $ARGUMENTS

1. Lies alle Dateien in kapitel/. Ändere dort nichts.
2. Finde jede Figur, die im Text handelt oder spricht.
3. Lege je Figur die Datei figuren/<name>.md an (Name kleingeschrieben,
   ohne Leerzeichen). Die Datei hat genau diese Felder:

   ---
   name: <Name wie im Text>
   rolle: <zum Beispiel Hauptfigur, Nebenfigur, Wirt>
   quelle: <Datei, in der die Figur zuerst vorkommt>
   status: entwurf
   ---
   Aussehen: <nur, was im Text steht>
   Absicht: <was die Figur tut oder will>
   Belegstellen: <wörtliches Zitat, dahinter Dateiname>

4. Erfinde nichts. Steht zu einem Feld nichts im Text, schreibe
   "nicht im Text".
5. Jede Angabe braucht eine Fundstelle. Zitiere wörtlich und kurz.
6. Gibt es die Datei schon, überschreibe sie nicht. Ergänze nur neue
   Angaben am Ende und markiere sie mit "(neu)".
7. Gib zum Schluss eine Liste aus: neu angelegt, ergänzt, unverändert.
