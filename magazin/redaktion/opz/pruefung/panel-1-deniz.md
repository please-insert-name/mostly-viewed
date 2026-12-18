# Panel 1 – Deniz (39, Programmierer, Spielestudio)

**1. Cover.** Ja, öffne ich. Das Schaf mit Lesebrille ist albern, aber es wirkt. Titelzeile "Wer macht das Heft?" kapiere ich erst nach der Unterzeile. "Wasserzeichen im Text: vier von neun Tests" lockt mich am stärksten. Die anderen drei Themen sind klar.

**2. Leseweg.** Cover, S. 2, Inhalt (S. 3), dann sofort S. 32 (Wasserzeichen), Code S. 37, Tabelle S. 39. Danach erst Essay (S. 5–10 quergelesen), Zahlen S. 21–22, Rechts-Report grob, Zeittafel S. 31, Service nur überflogen. Orientierung verloren: S. 18, zwei Überschriften "Streitfälle" direkt nebeneinander. S. 8–9: Spaltenreihenfolge springt über Bild und Zitat. Die Zeittafel (S. 31) steht nicht im Inhalt.

**3. Beiträge.**
- Essay: nicht zu Ende. Ausstieg S. 7 bei den Prognosen, Zahl um Zahl ohne Punkt. Unverständlich: "Gemessen ist von Erwartungen getrennt." (S. 5)
- Report Verlag: bis S. 15 gelesen, dann Ausstieg. "Wir haben keinen belegten Fall gefunden" kommt zu oft vor. Der Satz "Die Umfrage nennt Prozessoptimierung in der Produktion mit 42 Prozent, sagt aber nicht, ob Satz dazugehört" sagt nichts.
- Report Training: bis S. 26 gelesen, Rest überflogen. Die Zeittafel ist gut. Unverständlich: Aktenzeichen-Dichte (S. 26).
- Technik: ganz gelesen, einziger Beitrag. Unverständlich: "Er misst, wie gut ein Test trennt; 0,5 ist Raten" (S. 35, das ist AUC, nicht erklärt).
- Service: bis S. 46 überflogen, Steckbriefe nur angesehen. Nichts, was ich nicht verstanden hätte, aber auch nichts, was ich nicht schon weiß.

**4. Nutzen.** Ich würde den Python-Schnipsel S. 37 ausprobieren, auf unser Spielforum. Mit robots.txt und TDMRep würde ich mich beschäftigen. Gefehlt hat: der Versuch an echten Wegen (Browser-Copy-and-paste, HTML-Scraper, Tokenizer, Word/Docs, Chat-Apps).

**5. Glaubwürdigkeit.** Der Versuch ist das Problem. A0, A1, A2, A6: Zero-Width-Zeichen überleben NFC/NFKC, das steht im Unicode-Standard, das beweist nichts. A4 (Latin-1) und A7 (pdftotext nach LuaLaTeX) sind absehbar. A5 "abgetippt" wurde gar nicht getippt, sondern simuliert, indem die Zeichen entfernt wurden: eine Tautologie, die trotzdem als "nein" gezählt wird. A8 testet nicht, ob das Modell oder der Datei-Reader die Zeichen verwirft (steht da selbst). Ein Lauf, ein Text, ein Modell, keine Kontrolle. Die Kennung hat keinen Synchronisationsmarker, daher A3. "4 von 9" auf Cover und S. 22 klingt nach Messung und ist keine. Fair finde ich "Was wir nicht wissen" auf S. 40, die Selbstbeschreibung der Interessenkonflikte (S. 24, S. 49). Übertrieben selbstkritisch dagegen: "Haben wir nicht nachgesehen" in jedem Steckbrief (S. 48–50). Das ist keine Ehrlichkeit, sondern fehlende Arbeit.

**6. Gestaltung.** Schönste Seite: S. 39 (Tabelle). Mühsamste: S. 9 und S. 45/46 (Prompt-Kasten über Seitenumbruch, Label getrennt vom Text). Leer: S. 12, S. 19, S. 29, S. 38, S. 10. Das Schaf mit Brille taucht überall auf, nutzt sich ab.

**7. Noten.** Cover 2. Essay 4. Report Verlag 3–. Report Training 3. Technik 4+ (gut geschrieben, Versuch schwach). Service 4. Gestaltung 2–. Gesamt 3. Weiterschicken: an einen Kollegen, der Crawler-Regeln und Opt-out für unser Forum verantwortet, nur S. 31 und S. 36.

**8. Die eine Änderung.** Den Versuch neu machen: echte Wege (Browser, HTML-Scraper, Tokenizer-Roundtrip, Docs/Word, Chat-Plattformen), mehrere Modelle, mehrere Läufe, Gegenprobe. Triviale Tests streichen, "4 von 9" vom Cover.
