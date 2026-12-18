# Mostly Viewed – das Magazin

Monatsmagazin für digitale Kultur, gesetzt mit LuaLaTeX.

- **Ausgabe One Point Zero (erste Version vom 18. Dezember 2026, noch nicht abgenommen):** `Mostly-Viewed-Ausgabe-One-Point-Zero.pdf` (52 Seiten, Illustrationen mit Higgsfield generiert, Schwerpunkt „KI und Verlagswesen“). Titelessay „Wer macht das Heft?“, Report „Wo KI im Verlag arbeitet“, Report „Wer darf mit Texten lernen?“ mit Zeittafel, Technik „Wasserzeichen für Texte“ mit Selbstversuch (21 Versuche), Service „KI-Helfer beim Schreiben“ mit Übersicht und acht Steckbriefen, dazu „Was in diesem Heft fehlt: Menschen“. Satz: `tex/ausgabe-one-point-zero.tex`, Seiten und Beiträge unter `tex/opz/`, Bilder unter `bilder/opz/`. Redaktion unter `redaktion/opz/` (Heftplan, Stilbuch, Dossiers, Quellen, Faktenchecks, Nachkontrolle, je zwei Runden Mr AI-nativ, Miss Marketing und Leserpanel). Selbstversuch mit Programmen und Protokoll unter `werkstatt/opz/wasserzeichen/`. Bauen: `cd tex && lualatex ausgabe-one-point-zero.tex` (mehrmals, bis die Füllbilder stehen).
- **Ausgabe Zero Point Nine (Entwurf vom 9. Dezember 2026, noch nicht abgenommen):** `Mostly-Viewed-Ausgabe-Zero-Point-Nine.pdf` (60 Seiten, Illustrationen mit Higgsfield generiert, Schwerpunkt „KI und Software“). Essay „Bin ich noch Künstler?“ mit acht Fragen an den Herausgeber und seinen Antworten, Report „Wenn die KI die Regler bedient“, Anleitung „Der eigene Schreibassistent“, Werkbank „Fünf Klassiker, fünf Prompts“, Service „KI im Vorstellungsgespräch“, Report „Zwei Sätze, geprüft“. Satz: `tex/ausgabe-zero-point-nine.tex`, Seiten und Beiträge unter `tex/zp9/`, Bilder unter `bilder/zp9/`. Redaktion unter `redaktion/zp9/` (Dossiers, Quellen, Faktenchecks, je zwei Runden Mr AI-nativ, Miss Marketing und Leserpanel). Werkstatt unter `werkstatt/zp9/` (fünf Spiele, Schreibbefehl mit Auswertung, Bildprogramme); Download-Paket `Mostly-Viewed-Zero-Point-Nine-Werkstatt.zip`. Bauen: `cd tex && lualatex ausgabe-zero-point-nine.tex` (zweimal).
- **Ausgabe Zero Point Five (vom Herausgeber abgenommen am 4. Dezember 2026):** `Mostly-Viewed-Ausgabe-Zero-Point-Five.pdf` (48 Seiten, Schwerpunkt „Gaming und KI“, gesetzt im Designsystem 2: größere Schrift, zwei Spalten mit freier Randspalte, Infografiken, Steckbriefe im Service, Kalender mit Kennzeichen). Titelgeschichte „Nie gesehen, nie gehört“ (Bericht einer Entwickler-KI, mit Originalaufnahmen aus dem Spiel), Reports „Von zwei bis acht“ und „Das Spiel, das es nicht gibt“, Interview mit dem Herausgeber, Spezialbeitrag über Flow, Zahlen, Preprint, Repo-Schau, Kalender 2027. Satz: `tex/ausgabe-zero-point-five.tex`, Seiten und Beiträge unter `tex/zp5/`, Bilder unter `bilder/zp5/`, Designsystem 2 in `tex/zp5/design.tex`, Regeln dazu im Editorial Design Manual `redaktion/designmanual.md`. Redaktion unter `redaktion/zp5/` (Heftplan, Stilbuch-Nachtrag, Dossiers, Quellen, Prüfprotokolle, sieben Leserpanels, drei Runden der Gestaltungsprüferin „Miss Marketing“, Rolle in `redaktion/pruefer/miss-marketing.md`). Bauen: `python3 werkzeug/quellen-zp5.py && cd tex && lualatex ausgabe-zero-point-five.tex` (zweimal).
- **Fassung 4:** `Mostly-Viewed-Ausgabe-Zero-v4.pdf` (37 Seiten) und `Mostly-Viewed-Issue-Zero-EN-v2.pdf` (38 pages). „Ist das Kunst?“ zeigt vier gemeinfreie, KI-erzeugte Bilder unbeschnitten (Fälle 01, 03, 07; Dateien in `bilder/werke/`, Nachweis im Impressum) und verweist bei den übrigen Fällen per QR-Code auf YouTube, Wikimedia Commons und Wikipedia. Definiert in `tex/werkbilder.tex`.
- **English edition:** `Mostly-Viewed-Issue-Zero-EN.pdf` (37 pages; translation of version 3, same layout). Sources: `tex/ausgabe-zero-en.tex` and `tex/en/`; translation brief in `redaktion/uebersetzung-en.md`, review log in `redaktion/pruefung/en-gegenlesen.md`. Build: `cd tex && lualatex ausgabe-zero-en.tex` (twice).
- **Fertiges Heft, Fassung 3:** `Mostly-Viewed-Ausgabe-Zero-v3.pdf` (36 Seiten; wie Fassung 2, zusätzlich mit einem Gespräch mit dem Auftraggeber)
- **Fassung 2:** `Mostly-Viewed-Ausgabe-Zero-v2.pdf` (Ausgabe Zero, Dezember 2026, Schwerpunkt „Digital Art und KI“, 34 Seiten A4; erzählerisch neu geschriebene Beiträge)
- **Fassung 1:** `Mostly-Viewed-Ausgabe-Zero.pdf` (unverändert aufbewahrt; die zugehörigen Texte liegen unter `redaktion/v1-texte/`)
- **Satz:** `tex/ausgabe-zero.tex` (Heft), `tex/mostlyviewed.cls` (Dokumentklasse), `tex/seiten/` (Cover, Editorial, Inhalt, Zahlen, Werkstatt, Impressum, Rückseite), `tex/artikel/` (Beiträge)
- **Bilder:** `bilder/` (generiert mit Higgsfield)
- **Redaktion:** `redaktion/stilbuch.md`, `redaktion/recherche/` (Dossiers), `redaktion/quellen/` (Quellenlisten je Beitrag), `redaktion/pruefung/` (Protokolle von Faktencheck und Lektorat)

## Bauen

Voraussetzungen: TeX Live mit LuaLaTeX (`texlive-luatex`, `texlive-latex-extra`, `texlive-fonts-extra`, `texlive-lang-german`) sowie die Schriften Inter, Inter Display und JetBrains Mono im System.

```sh
python3 werkzeug/quellen.py        # Quellenseite aus redaktion/quellen/*.md erzeugen
cd tex
lualatex ausgabe-zero.tex && lualatex ausgabe-zero.tex
```

## Redaktioneller Ablauf

Themenvorgabe → Recherche-Dossiers → Heftplan → Text → Faktencheck → Lektorat → Blattkritik (simuliertes Leserpanel) → Neufassung → erneuter Faktenabgleich → Schlusskorrektur → Bild → Satz → Schlussredaktion am PDF → Freigabe durch den Herausgeber. Details stehen im Heft unter „Werkstatt“.

## Private Demo-Ausgabe

Der Ordner `privat/` ist von Git ausgenommen. Dort liegt eine Sonderausgabe mit Abbildungen der besprochenen Werke (fremde Rechte) und Kontaktangaben. Sie wird über neutrale Haken in der Klasse eingebunden (`\mvprivatmodus`) und gehört nicht in dieses öffentliche Repository.

## Website

Der Onepager des Magazins liegt unter `web/` (statisch, zweisprachig, ohne externe Abrufe). Hinweise zum Veröffentlichen stehen in `web/README.md`.
