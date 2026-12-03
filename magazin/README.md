# Mostly Viewed – das Magazin

Monatsmagazin für digitale Kultur, gesetzt mit LuaLaTeX.

- **Fassung 4 (aktuell):** `Mostly-Viewed-Ausgabe-Zero-v4.pdf` (37 Seiten) und `Mostly-Viewed-Issue-Zero-EN-v2.pdf` (38 pages). „Ist das Kunst?“ zeigt vier gemeinfreie, KI-erzeugte Bilder unbeschnitten (Fälle 01, 03, 07; Dateien in `bilder/werke/`, Nachweis im Impressum) und verweist bei den übrigen Fällen per QR-Code auf YouTube, Wikimedia Commons und Wikipedia. Definiert in `tex/werkbilder.tex`.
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
