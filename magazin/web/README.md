# Mostly Viewed – Website (Onepager)

Rein statische Seite ohne Build-Schritt, ohne Cookies und ohne Abrufe von fremden Servern (Schriften und Bilder liegen lokal).

- `index.html` – die ganze Seite (Deutsch und Englisch, Umschalter oben rechts; Startsprache nach Browsersprache)
- `assets/img/` – Illustrationen und Titelseiten in Webgröße
- `assets/fonts/` – Inter, Playfair Display, JetBrains Mono als WOFF2 (SIL Open Font License, siehe `LIZENZ.txt`)
- `downloads/` – die beiden öffentlichen PDFs, für das Web verkleinert (je ca. 3 MB)

## Veröffentlichen

Den Ordner unverändert auf einen beliebigen Webspace kopieren; alle Pfade sind relativ, die Seite läuft auch in einem Unterverzeichnis.

Vor dem Hochladen anpassen: die beiden Links im Fuß der Seite (`/impressum`, `/datenschutz`) auf die Adressen der übergeordneten Seite setzen.

## Neue Ausgabe eintragen

1. PDFs nach `downloads/` legen, Titelseite als `assets/img/cover-….jpg`.
2. In `index.html` den Abschnitt „Aktuelle Ausgabe“ aktualisieren und im Abschnitt „Archiv“ einen weiteren `<div class="issue">`-Block einfügen.
