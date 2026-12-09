# Dossier 07: „Fünf Klassiker, fünf Prompts“ (Zero Point Nine)

Stand: 9. Dezember 2026 (Abrufdatum aller Quellen, sofern nicht anders genannt). Verfasst von der Recherche, nicht zur Veröffentlichung. Dies ist keine Rechtsberatung und darf im Heft nicht als solche erscheinen. Nichts wurde installiert oder ausprobiert.

Statuslogik: **belegt** = Seite selbst abgerufen (WebFetch liefert eine maschinell gekürzte Wiedergabe; wörtliche Zitate nur dort, wo der Abruf sie lieferte). **sekundär** = Bericht Dritter oder nur Suchtreffer. **Eigenangabe** = Rechteinhaber/Projekt über sich. **unbelegt** = nicht gefunden. Wikipedia dient nur als Wegweiser und steht entsprechend als sekundär.

## 1. Kurzfassung

1. Die Spielidee und die Mechaniken der fünf Klassiker (Echtzeit-Raster-Dungeon, Barden-Gruppe, Strategie plus Action-Einlagen, Drahtgitter-Flug, Joystick-Mehrkampf) sind nach deutscher und europäischer Linie nicht urheberrechtlich geschützt; geschützt ist die konkrete Ausgestaltung (Code, Grafik, Sound, Texte, Leveldesign). Das stützen EuGH SAS Institute, BGH I ZR 157/21 und US-Entscheidungen (Tetris v. Xio, DaVinci v. Ziko). Eine deutsche Klon-Entscheidung zu Computerspielen fand ich nicht.
2. Heikler als das Urheberrecht sind Titel und Namen (Werktitelschutz, Marken) sowie zu enge Nachahmung des Gesamteindrucks (Tetris v. Xio, Spry Fox v. Lolapps; in Deutschland § 4 Nr. 3 UWG, Normtext nicht abgerufen).
3. Die Rechtekette ist bei Dungeon Master, Starglider und World Games öffentlich kaum belegbar; bei Defender of the Crown (Nordcurrent, seit Januar 2024, sekundär) und Bard’s Tale (inXile-Marken, Eigenangabe auf GOG) ist sie klarer. Ein Fanprojekt mit Originalnamen oder -assets ist überall riskant.
4. Der KI-Einsatz ändert die Rechtslage der Vorlagen nicht: Der Agent darf nichts aus dem „Gedächtnis“ reproduzieren (LG München I, GEMA v. OpenAI, nicht rechtskräftig). Das eigene Ergebnis ist laut US Copyright Office durch Prompts allein nicht geschützt; Steam und itch.io verlangen Angaben zu KI-Inhalten.
5. Technisch tragen Phaser, Godot und three.js (alle MIT, belegt) sowie CC0-Assets von Kenney; legale „geistige Nachfolger“ wie Legend of Grimrock zeigen, dass der Weg funktioniert. Nicht belegt sind Marken-Registerauszüge für DM, Starglider, World Games und Antstream-Verfügbarkeit.

## 2. Befunde

### 2.1 Steckbriefe

| | Dungeon Master | The Bard’s Tale | Defender of the Crown | Starglider | World Games |
|---|---|---|---|---|---|
| Jahr | 15.12.1987 (US, Atari ST) | Dez. 1985 | 1.11.1986 (Nordamerika) | 1986 (Atari ST), Ports 1987 | 1986 |
| Entwickler | FTL Games (Doug Bell, Andy Jaros u. a.) | Interplay (Michael Cranford) | Cinemaware (Kellyn Beeck, Design; Sculptured Software, Programmierung) | Argonaut Software (Jez San, Rick Clucas) | Epyx und K-Byte |
| Publisher | FTL; Europa über Mirrorsoft | Electronic Arts (NA), Ariolasoft (EU) | Cinemaware | Rainbird | Epyx (NA), U.S. Gold (EU) |
| Plattformen (Auswahl) | Atari ST, Amiga, DOS, SNES, TurboGrafx-CD, X68000 | Apple II, C64, Amiga, Atari ST, DOS, NES u. a. | Amiga, danach ST, DOS, Mac, C64, NES, später iOS, Android, Windows | Atari ST, Amiga, CPC, Spectrum, DOS, C64 u. a. | C64, Amiga, ST, Apple II, MSX, NES, Master System, DOS, Spectrum |

Quellen der Tabelle: Wikipedia-Artikel zu den fünf Spielen, abgerufen 9.12.2026, sekundär (Wegweiser); Entwickler- und Publisherangaben zu Dungeon Master, Bard’s Tale und Defender zusätzlich durch Digital Antiquarian und Time Extension gestützt (siehe unten). Abweichungen: Eine Wikipedia-Spiegelseite nannte für Dungeon Master „1985“; alle anderen Quellen nennen 1987 (Suchsnippet, nicht weiterverfolgt).

**Dungeon Master (FTL, 1987).**
- Mechaniken: Echtzeit-Dungeon in Ich-Perspektive; Klicken im Bild zum Aufnehmen und Benutzen von Gegenständen; Zauber durch Kombination von Runen; Fertigkeiten steigen durch Gebrauch statt durch Level; bis zu vier Champions aus 24 „Spiegeln“; Hunger, Durst, Fackeln, Traglast. Wikipedia (sekundär) und Time Extension (belegt).
- Time Extension (Damien McFerran, 15.1.2026, https://www.timeextension.com/features/the-making-of-dungeon-master-a-truly-trailblazing-first-person-rpg): Team um Bell, Mike Newton (Werkzeuge, Dungeon Construction Set), Jaros (alle Grafiken), Wayne Holder (Produzent, Ton). Ziel war eine einseitige 360-KB-Diskette; das ausgebaute Spiel war rund 1,6 MB groß, ein Speichermanager hielt die Grafik komprimiert; Wechsel von Pascal zu C. Status belegt.
- The Digital Antiquarian, Jimmy Maher, „Dungeon Master, Part 1: The Making of“, 11.12.2015, https://www.filfre.net/?p=2130 (belegt): Ursprung als Apple-II-Projekt „Crystal Dragon“, FTL früher Software Heaven/Oasis Systems, „Sundog“ 1984; Kopierschutz, Mirrorsoft-Vertrieb in Europa; Einfluss auf Doom, Eye of the Beholder, Lands of Lore; FTL 1996 geschlossen. Teil 2 (Spielanalyse) war nicht abrufbar (404 unter geratener URL).
- Zahlen: ca. 40.000 Exemplare 1987, meistverkauftes Atari-ST-Spiel (Wikipedia, sekundär).
- Nachfolger: Chaos Strikes Back (1989), Dungeon Master II (1993/94); Dungeon Master Nexus (Saturn, 1998) nicht von FTL (Time Extension, belegt).

**The Bard’s Tale (Interplay/EA, 1985).**
- Mechaniken: Party bis sechs Figuren; rundenbasierter Textkampf; Barde als Klasse, deren Lieder wie dauerhafte Zauber wirken und tatsächlich abgespielt werden; Zauber über Vier-Buchstaben-Codes aus dem Handbuch (zugleich Kopierschutz); Stadt Skara Brae als 30x30-Raster; Gitter-Dungeons (Wikipedia sekundär; Digital Antiquarian belegt).
- Digital Antiquarian, „Of Wizards and Bards“, 25.6.2014, https://www.filfre.net/2014/06/of-wizards-and-bards/ (belegt): 407.000 verkaufte Exemplare bis Ende 1990, bestverkauftes Einzel-CRPG der 1980er; Wizardry-Vorbild; 16 Dungeon-Ebenen im ersten Teil. Rebecca Heinemans Kompressionsroutinen werden im Handbuch genannt (Wikipedia, sekundär; Darstellung zwischen Cranford und Heineman strittig, Wikipedia dokumentiert den Streit).
- Nachfolger: II (1986), III (1988), Construction Set (1991); inXile: Bard’s Tale (2004), IV (2018); Trilogie-Remaster 2018 (Windows) und 2019 (Xbox).

**Defender of the Crown (Cinemaware, 1986).**
- Mechaniken: Karte Englands 1149, Armeeaufbau, Turnier, Burgbelagerung und -überfall, Befreiung einer Jungfrau, Hilfe von Robin Hood; Strategie als Abnutzungskrieg. Wikipedia (sekundär). Kritik: „oversimplified“ (Compute!, laut Wikipedia). Verkauf rund 750.000 bis 1989, über 1 Million bis 2001 (Wikipedia, sekundär).
- Technik: Amiga-Grafik als Maßstab; 1989 zweites Spiel auf CD-ROM (Wikipedia, sekundär).
- Digital Antiquarian, 16.4.2015, https://www.filfre.net/2015/04/defender-of-the-crown/: **nicht lesbar** (HTTP 429 bei zwei Versuchen); nur als Fundstelle genannt.
- Nachfolger: Defender of the Crown II (1993), Robin Hood: Defender of the Crown (2003), Heroes Live Forever (2007), **Defender of the Crown: The Legend Returns** (13.8.2026, siehe 2.2).

**Starglider (Argonaut/Rainbird, 1986).**
- Mechaniken: Ich-Perspektive-Raumflug über dem Planeten Novenia gegen die Egron, farbige Drahtgitter-Vektorgrafik (inspiriert vom Star-Wars-Automaten 1983), gesampelte Sprache, beiliegende Novelle von James Follett (Wikipedia, sekundär). Rund 200.000 Verkäufe; Crash-Auszeichnung „Game of the Year 1986“. Fortsetzung 1988 mit gefüllten Polygonen. Argonauts Arbeit führte zum Super-FX-Chip und Star Fox (Wikipedia, sekundär).
- Primärquellen (zeitgenössische Tests von Crash, Amstrad Action, Compute!) werden nur über die Literaturangaben von Wikipedia genannt; nicht selbst gelesen. Interviewquelle von Jez San: nicht gefunden.

**World Games (Epyx, 1986).**
- Mechaniken: acht Disziplinen: Gewichtheben (UdSSR), Slalom (Frankreich), Baumstammrollen (Kanada), Klippenspringen (Mexiko), Baumstammwerfen/Caber Toss (Schottland), Bullenreiten (USA), Fassspringen (Deutschland), Sumo (Japan); Einzeldisziplin, Auswahl oder alle nacheinander; Ereignisse variieren je Plattform (Wikipedia, sekundär). Zur Steuerung (Joystick-Rhythmus) liefert Wikipedia nichts; ein Zitat spricht nur von „joystick patterns“. **Steuerungsdetails: unbelegt.**
- Wertungen: Zzap!64 98 % (Gold Medal), Crash 71 %, Sinclair User 5/5 (laut Wikipedia, sekundär). Epyx-Reihe: Summer Games, Winter Games, California Games.

### 2.2 Heutige Rechtelage je Spiel

| Spiel | Befund | Quelle / Status |
|---|---|---|
| Dungeon Master | Heutiger Inhaber **nicht ermittelbar**. FTL schloss 1996; MobyGames-Rechteseite war nicht lesbar (403). Ein europäisches Handbuch nennt „Psygnosis Ltd“ als Copyright-Inhaber und „published under license from FTL Games“ (Suchsnippet). | sekundär; Inhaber unbelegt |
| The Bard’s Tale | GOG-Eintrag der Trilogie (2018): Titel/Logos seien Marken von inXile Entertainment (Suchsnippet, Eigenangabe). Justia-Trefferliste: Marke „THE BARD’S TALE“, Reg.-Nr. 1503143 (1988, Software), Status „renewed“ 2018, **Inhaber nicht gelesen**; zweite Anmeldung Serial 87798429 (inXile, 24.4.2019). Justia-Seite lieferte beim Abruf 403. Wikipedia: EA hielt die Serienmarken, inXile 2004 über Lücke. Aktuell: Trilogie auf GOG/Xbox (EA Play). Die in der Aufgabe genannte Microsoft-Rolle: Microsoft vertreibt über den Store; Markeninhaberschaft bei Microsoft **unbelegt**. | Eigenangabe / sekundär |
| Defender of the Crown | Kette laut Wikipedia: Cinemaware-Marke 1999/2000 an Fuhrken-Batista, 2005 eGames, Mai 2016 Starbreeze, **Januar 2024 Nordcurrent** (Wikipedia verweist auf Games-Press-Meldung; nicht selbst gelesen, sekundär). Passend dazu ist **Defender of the Crown: The Legend Returns** (Black Tower Basement, Publisher Nordcurrent Labs) am 13.8.2026 für PC (Steam, GOG), Switch, PS5, Xbox erschienen, 19,99 USD; Modi: Retro, Classic, Kingdom (Roguelite). Notebookcheck 15.8.2026, aktualisiert 5.10.2026, https://www.notebookcheck.net/New-medieval-strategy-RPG-launches-on-Steam-with-three-game-modes-and-launch-discount.1369314.0.html. Das Original (Amiga/DOS) verkaufte GOG ab 2014 (Forum, Suchtreffer). | belegt (Neuauflage); sekundär (Rechtekette) |
| Starglider | Inhaber **unbelegt**. Argonaut wurde Oktober 2004 in die Insolvenzverwaltung gegeben, 2007 aufgelöst; Jez San relaunchte am 28.8.2024 „Argonaut Games“ als Boutique-Publisher für Wiederveröffentlichungen (Wikipedia, sekundär). Erstes Release: Croc-Remaster (2.4.2025). Eine Starglider-Neuauflage fand ich nicht. Rainbird gehörte zu British Telecom (Telecomsoft), 1989 an MicroProse verkauft; weiterer Verbleib unbelegt. Auf GOG nur als Wunschlisten-Eintrag (Suchtreffer; Seite beim Abruf 404). | sekundär / unbelegt |
| World Games | Epyx meldete 1989 Konkurs an, 1993 Verkauf der Restwerte; laut Wikipedia heute bei „Bridgestone Media/Multimedia Group Global“ (beide Schreibweisen im selben Artikel; ohne Beleg). **Pixel Games UK** (Andrews UK) veröffentlichte am 28.11.2024 „The Epyx Games: Sports Collection“ (8 Titel inkl. World Games, Switch); die Pressemitteilung enthält keinen Hinweis zum Lizenzgeber. Pressetext: https://gamespress.com/THE-EPYX-GAMES-SPORTS-COLLECTION-ARRIVES-ON-NINTENDO-SWITCH-NOVEMBER-2 (21.11.2024). Wii-Virtual-Console 2008 (Wikipedia). **Antstream: für keinen der fünf Titel bestätigt.** | belegt (Collection); sonst sekundär |

**Marken-Register:** EUIPO, DPMA und USPTO sind per WebFetch nicht auswertbar (dynamische Oberflächen) bzw. wurden nicht erreicht; nur Justia-Trefferlisten für Bard’s Tale. Für die Redaktion: Recherche in DPMAregister/TMview von Hand nötig (Klassen 9 und 41).

**Haltung zu Fanprojekten:**
- Dungeon Master: Fan-Clones und Rekonstruktionen existieren seit Jahren (Return to Chaos, CSBwin 2001 durch Paul R. Stevens, ReDMCSB von Christophe Fontanel ab 2014; Wikipedia, sekundär). Eine Abmahnung fand ich nicht; ein Forumsbeitrag (Suchsnippet, unbestätigt) behauptet, FTL kenne ein Remake, ohne Erlaubnis erteilt zu haben. Rechtliche Duldung ist keine Erlaubnis. ReDMCSB: kein Lizenztext gefunden; Portierungen (DungeonMasterZIG, pyDM auf Codeberg, MIT für den Port) verweisen auf Fontanels Arbeit mit eigenen Bedingungen.
- **ScummVM unterstützt Dungeon Master** (Amiga v2.0 und DOS v3.4 US) seit Release 2026.4.0, Ankündigung 8.10.2026, Meldung Time Extension 12.10.2026, https://www.timeextension.com/news/2026/10/scummvm-now-supports-ftls-legendary-1987-adventure-dungeon-master (belegt). Man braucht die eigene Spielkopie; der Atari-ST-Fassung fehlt die Unterstützung (ScummVM-Wiki laut Suchsnippet, Wiki beim Abruf durch Anubis blockiert). Engine entstand 2016 im Summer of Code. Das ist eine Engine-Neuimplementierung; sie sagt nichts über die Rechte am Spiel.
- Nintendo-Beispiele (nur als Maßstab, nicht zu den fünf Spielen): Sept. 2016 DMCA-Notice gegen über 500 Fanspiele, v. a. auf Game Jolt, AM2R (Metroid-II-Remake) betroffen, Entwickler stellt Updates ein (Engadget 5.9.2016, https://www.engadget.com/2016/09/05/nintendo-issues-dmca-takedown-for-hundreds-of-fan-games/, belegt). Pokémon Uranium (Veröffentlichung 6.8.2016, über 1,5 Mio. Downloads) wurde von den Machern nach mehreren Takedown-Meldungen selbst zurückgezogen (Suchtreffer mehrerer Medien, sekundär; ob eine formale Abmahnung vorlag, berichten Quellen unterschiedlich).

## 3. Recht allgemein (Deutschland/EU, Seitenblick USA)

Alle Aussagen: Auslegung und Gerichtsstand beachten; Einzelfall entscheidet.

| Punkt | Aussage | Beleg | Einordnung |
|---|---|---|---|
| Ideen und Funktionalität | EuGH C-406/10, SAS Institute v. World Programming (2.5.2012): Weder Funktionalität noch Programmiersprache oder Dateiformat sind Ausdrucksform eines Programms und daher nicht urheberrechtlich geschützt. Tenor (DE): „weder die Funktionalität eines Computerprogramms noch die Programmiersprache oder das Dateiformat … eine Ausdrucksform dieses Programms sind“. | EUR-Lex, https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:62010CJ0406 (belegt) | gesicherte Rechtsprechung (EuGH) |
| Ausgestaltung statt Logik/Spielidee | BGH, 31.7.2025, I ZR 157/21: Schutz nach § 69a UrhG „nur für die konkrete Ausgestaltung des Programms, nicht aber für dessen Logik, Spielidee oder … flüchtige Zustände im RAM“ (Wiedergabe LTO; es ging um Cheat-Software). | https://www.lto.de/recht/nachrichten/n/i-zr-157/21-bgh-zur-zulaessigkeit-von-cheat-software-sony-psp-datel (belegt, Presse) | gesicherte Rechtsprechung, aber andere Fallgestaltung (Cheats, nicht Klone) |
| Spielidee, Spielregeln | LG Mannheim 7 O 240/07: Spielidee eines Würfelspiels nicht schutzfähig, Anleitung kann es sein; LG Düsseldorf 12 O 345/02 zu Computerspielen (jeweils nur Suchsnippet einer Kanzleiseite). | https://www.ferner-alsdorf.de/schutzfaehigkeit-von-spielidee-oder-schriftlich-niedergelegter-spielanleitung/ (sekundär, Urteile nicht gelesen) | untere Instanzen, sekundär |
| Programme / Spiele als komplexe Werke | EuGH C-355/12, Nintendo v. PC Box (23.1.2014): Videospiele sind „komplexe Gegenstände“ mit Grafik- und Tonkomponenten, die über den Code hinaus eigenen schöpferischen Wert haben (Rn. 23, Begründung, nicht Tenor). Tenor betrifft technische Schutzmaßnahmen. | EUR-Lex CELEX:62012CJ0355 (belegt) | gesicherte Rechtsprechung |
| Dauer | § 64 UrhG: „Das Urheberrecht erlischt siebzig Jahre nach dem Tode des Urhebers.“ Für Computerprogramme mit mehreren Beteiligten und Spielelemente (Musik, Grafik) laufen die Fristen je Werkteil; praktisch ist alles aus den 1980ern geschützt. § 69a-Text wegen HTTP 503 nicht abgerufen. | gesetze-im-internet.de/urhg/__64.html (belegt, ohne „Stand“-Angabe) | Gesetz |
| Werktitel | § 5 Abs. 1, 3 MarkenG: Werktitel („Namen oder besonderen Bezeichnungen von … Filmwerken, Tonwerken, Bühnenwerken oder sonstigen vergleichbaren Werken“) sind als geschäftliche Bezeichnung geschützt; § 15 MarkenG (Verbot der Verwechslungsgefahr) nicht abgerufen. Ob Altspiele-Titel heute noch Titelschutz genießen, hängt von fortgesetzter Benutzung ab: Auslegung. | gesetze-im-internet.de/markeng/__5.html (belegt) | Gesetz; Anwendung Einzelfall |
| Nachahmung | § 4 Nr. 3 UWG (ergänzender Leistungsschutz): Normtext wegen HTTP 503 nicht abgerufen; Praxis: Nachahmung nur bei besonderen Umständen (Herkunftstäuschung, Rufausbeutung) unzulässig. Spiel-Klon-Entscheidung des BGH/OLG dazu: **nicht gefunden**. | unbelegt | Auslegung |
| USA: Tetris v. Xio | D. N.J., 30.5.2012, 863 F.Supp.2d 394: fallende Blöcke, Drehen, Zeilen bilden = Ideen, nicht geschützt; die konkrete Ausdrucksform (20x10-Feld, Schattenstein, Vorschau, Farbgebung, Blockoptik) schon; Mino war „nearly indistinguishable“. Trade dress verletzt. | Wikipedia (sekundär); Urteil nicht gelesen | gesichert (US, Distriktgericht) |
| USA: Spry Fox v. Lolapps | W.D. Wash., Az. 2:12-cv-00147: Antrag auf Abweisung abgelehnt (Triple Town/Yeti Town); Vergleich Oktober 2012, Rechte an Yeti Town an Spry Fox. | MCV/PocketGamer (Suchtreffer, sekundär); Wikipedia-Abruf 404 | Vorentscheidung, Vergleich: keine Hauptsacheentscheidung |
| USA: DaVinci v. Ziko | S.D. Tex. 2016, 183 F.Supp.3d 820 (Bang!/Legend of the Three Kingdoms): Mechanik identisch, trotzdem Sieg für Ziko, weil Regeln/Beziehungen Funktion sind und die Optik verschieden war. | Game Developer-Bericht (Suchtreffer, sekundär). Meine Aufgabenvorgabe nannte keinen Gerichtsstand; Berufung nicht geprüft | Distriktgericht |
| Pastiche | § 51a UrhG lautet: Zulässig ist die Nutzung „zum Zweck der Karikatur, der Parodie und des Pastiches“ (belegt). **EuGH C-590/23, Pelham II, Große Kammer, 14.4.2026** (ECLI:EU:C:2026:290): Pastiche ist „kein Auffangtatbestand“, sondern erfasst Schöpfungen, die „an ein oder mehrere bestehende Werke erinnern“, aber „wahrnehmbare Unterschiede“ aufweisen und mit diesen Werken „einen als solchen erkennbaren künstlerischen oder kreativen Dialog“ führen, auch durch offene Stilnachahmung oder Hommage; Humor ist nicht nötig; es genügt, dass der Pastiche-Charakter für jemanden erkennbar ist, der das Ausgangswerk kennt. (Tenor-Auszüge aus dem EUR-Lex-Abruf, Übersetzung von mir.) | EUR-Lex CELEX:62023CJ0590 (belegt) | gesicherte Rechtsprechung (EuGH). Anwendung auf Spiele mit übernommenen Assets: ungeklärt; unsere Faustregel „eigene Assets“ umgeht die Frage |
| „Abandonware“ | Kein Rechtsbegriff; ich fand in meinen Quellen keine Norm dafür. Alte Spiele sind urheberrechtlich geschützt, auch wenn nicht mehr verkauft (Folge aus § 64 UrhG). | Schlussfolgerung aus belegten Normen | Auslegung |
| Privat vs. öffentlich | Das private Nachbauen für sich ist rechtlich weniger riskant als Verbreitung/Veröffentlichung; Details (Privatkopie § 53 UrhG, nicht für Computerprogramme) nicht geprüft. | unbelegt | offen |

### KI-spezifisch
- **Reproduktion aus dem Gedächtnis des Modells:** LG München I, 11.11.2025, Az. 42 O 14139/24 (GEMA v. OpenAI): Memorisierung geschützter Liedtexte im Modell greift in das Vervielfältigungsrecht ein; Wiedergabe im Output unzulässig; Verantwortung sieht das Gericht „nicht bei den Nutzern, sondern bei OpenAI“; § 44b UrhG trägt das nicht. „Das Urteil ist noch nicht rechtskräftig.“ (LTO) Einordnung: Instanzentscheidung zu Texten, nicht zu Code/Grafik; Berufung erwartet. Aus Redaktionssicht: Wer den Agenten bittet, Originalassets, -texte oder -levels „nachzubauen“, riskiert genau diese Wiedergabe; der Prompt sollte das ausschließen. https://www.lto.de/recht/nachrichten/n/42o1413924-lg-muenchen-i-gema-openai-chatgpt-songtexte-ki (belegt).
- **Schutz des eigenen Ergebnisses:** U.S. Copyright Office, „Copyright and Artificial Intelligence, Part 2: Copyrightability“, Januar 2025 (PDF selbst gelesen): „Copyright does not extend to purely AI-generated material, or material where there is insufficient human control over the expressive elements.“ („Der Schutz erstreckt sich nicht auf rein KI-generiertes Material oder Material mit unzureichender menschlicher Kontrolle über die Ausdruckselemente.“) und „Based on the functioning of current generally available technology, prompts do not alone provide sufficient control.“ („Nach heutigem Stand der Technik reichen Prompts allein als Kontrolle nicht aus.“) Auswahl, Anordnung und kreative Bearbeitung durch Menschen sind schutzfähig. https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf; Status belegt. Gilt für die USA (Behördenauffassung). Deutsche Entsprechung (persönliche geistige Schöpfung nach § 2 Abs. 2 UrhG, Schutz für KI-Output): in meinen Quellen **nicht belegt**.
- **Offenlegung:** Steam verlangt Angaben zu KI-generierten Inhalten, die Spielende konsumieren („Any kind of content that ships with your game and is consumed by players“); Live-generierte Inhalte brauchen zusätzlich Angaben zu Leitplanken; Entwickler versichern, dass das Spiel „nicht illegale oder verletzende Inhalte“ enthält (Steamworks-Seite, belegt; ohne Datumsangabe). Seit der Überarbeitung vom 16.1.2026 gelten reine Effizienzwerkzeuge (z. B. Coding-Hilfen) nicht als meldepflichtig (PC Gamer u. a., Suchtreffer, sekundär; Tech-Insider-Zahlen unbestätigt). itch.io führt seit November 2024 ein Feld „Generative AI Disclosure“ mit Tags (AI Generated Graphics/Sound/Text/Code, „No AI“); ob und wie das für Spielseiten gilt, berichten Quellen widersprüchlich (Suchtreffer, sekundär; Seite der Plattform selbst nicht gelesen).

## 4. Vorbilder für legale „geistige Nachfolger“

- **Legend of Grimrock** (Almost Human, Finnland, Windows 11.4.2012; Switch 15.1.2024): Party aus bis zu vier Figuren, kachelweise Bewegung im 3D-Raster in Echtzeit; Editor seit Oktober 2012; über 600.000 Verkäufe bis Januar 2013, 900.000 bis Oktober 2014; Metacritic 82/100; Edge: „a near-facsimile“ von Dungeon Master; begann 2001 als Hobby-Klon „Dungeon Master 2000“ (Wikipedia, sekundär; Interviews bei GameBanshee im Suchtreffer: Dungeon Master als Hauptinspiration, nicht im Volltext gelesen). Sehr gutes Beispiel: gleiche Mechanik, eigener Titel, eigene Welt, eigene Assets.
- **Defender of the Crown: The Legend Returns** (2026) zeigt, wie ein Rechteinhaber das Muster selbst weiterführt (Modi Retro, Classic, Kingdom). Belegt (Notebookcheck).
- Weitere Blobber, Drahtgitter-Shooter und Mehrkampf-Sammlungen: **nicht belegt**; ich habe keine Quellen für andere Titel gelesen und nenne daher keine. Für Mehrkampf: Pixel Games UK verkauft die Epyx-Originale neu (siehe 2.2).
- **Open Source / Engines:** ScummVM-Engine für Dungeon Master (seit 2026.4.0, belegt, braucht Originaldateien). Rekonstruktionen: ReDMCSB und Dungeon Master Encyclopaedia (dmweb.free.fr), nur Forumsfundstellen, Lizenz unklar. Laut Suchtreffern auf Codeberg: DungeonMasterZIG (MIT) und pyDM (Python-Nachbau der Amiga-Fassung); **nicht geprüft, nichts ausprobiert**, und diese Nachbauten leiten sich vom Originalcode ab, sind also keine „sauberen“ Vorlagen für eigene Spiele. Firestaff (github.com/yeager/firestaff, MIT) laut Suchtreffer; ungeprüft.

## 5. Technik und Prompt-Bausteine

**Wege für Einsteiger.**
- Phaser: HTML5-Framework (WebGL/Canvas), MIT-Lizenz, ca. 41.000 GitHub-Sterne, Version 4.3.0 im Changelog; Einrichtung per npm oder CDN (README und GitHub-Seite, belegt, 9.12.2026).
- Godot: Engine für 2D/3D, MIT, ohne Lizenzgebühren, Export auch für Web (README, belegt).
- three.js: 3D-Bibliothek (WebGL, WebGPU), MIT (LICENSE-Datei, belegt).
- Reines Canvas/JavaScript und PICO-8: Aussagen dazu nicht recherchiert (unbelegt).

**Freie Assets.** Kenney: „all game assets on the asset pages are public domain licensed (CC0)“ („alle Assets sind gemeinfrei lizenziert, CC0“), „You're free to use them, even in commercial projects“, „Attribution is not required“; das Kenney-Logo nicht separat verwenden (kenney.nl/support, belegt). OpenGameArt: gemischtes Archiv; jede Datei hat eine eigene Lizenz (CC0, CC-BY, CC-BY-SA, GPL u. a.), die einzeln zu prüfen ist; CC-BY verlangt Namensnennung, CC-BY-SA zusätzlich dieselbe Lizenz für Bearbeitungen (Suchtreffer von Guides, sekundär; die OpenGameArt-FAQ lieferte beim Abruf 403, Lizenztexte selbst nicht gelesen).

**Bausteine für jeden Prompt (Redaktion formuliert).** Kernmechanik in eigenen Worten; Umfang fürs Wochenende (ein Level, vier Figuren, eine Minikarte); eigene Welt, eigene Namen, eigene Grafik oder CC0-Assets mit Quellenliste; ausdrücklich keine Originaltitel, -namen, -texte, -levels, -grafiken, -sounds; Testkriterien (z. B. „Figur bewegt sich pro Tastendruck genau eine Kachel“); Lizenzdatei im Projekt; KI-Einsatz dokumentieren.

| Spiel | Kernmechanik als Baustein | Typische Stolpersteine |
|---|---|---|
| Dungeon Master | Raster-Dungeon in Ich-Perspektive, Echtzeit, Klick-Interaktion, Runenzauber, Hunger/Durst | (1) Pseudo-3D aus Rasterdaten ist aufwendig; besser three.js oder vorgerenderte Wandkacheln. (2) Der Agent erfindet Rune/Zauber-Kombinationen oder Level des Originals. (3) Echtzeit-Kampf wirkt ohne Taktgeber („Abklingzeiten“) zufällig; Test definieren |
| The Bard’s Tale | Party aus bis zu sechs, rundenbasierter Kampf, Barden-Lieder als dauerhafte Effekte, Stadt plus Dungeon im Raster | (1) Lieder nur als Zähler/Timer umsetzen statt als Musikgenerierung. (2) Namen wie „Skara Brae“, „Mangar“ nicht übernehmen. (3) Ausufernde Klassen- und Zaubertabellen; Umfang festlegen |
| Defender of the Crown | Kartenstrategie mit Territorien, Armeeaufbau, Zwischenspiele (Turnier, Überfall) | (1) Zu viele Systeme; Strategie auf einfache Regeln begrenzen. (2) Mittelalter-Setting mit Robin Hood und Saxon-Figuren zu nah am Original. (3) Zwischenspiele brauchen eigene Steuerung und Tests, sonst kippt das Ganze in Zufall |
| Starglider | Drahtgitter-3D-Flug, Gegnerwellen, Bodenziele, Schild/Treibstoff | (1) Perspektive und Kollision in three.js sind Anfängerhürde. (2) Spieler- und Gegnerdesign leicht zu eng am Original (Egron, Novenia). (3) Sound/Sprachsamples nicht nachbauen |
| World Games | Mehrkampf mit acht kurzen Disziplinen, rhythmische Joystick- bzw. Tastensteuerung, Gesamtwertung | (1) Rhythmus-Steuerung braucht Zeitfenster-Tests. (2) Länderklischees und Originaldisziplinen mit Ländern verknüpft; eigene Disziplinen wählen. (3) Eingabe auf Touch/Tastatur übertragen |

Die Stolpersteine sind Praxishinweise der Recherche, keine belegten Tatsachen.

## 6. Fundstücke für die Leserschaft

1. **Pelham II (EuGH, 14.4.2026)**: Pastiche ist kein Freibrief, verlangt aber einen erkennbaren Dialog mit dem Original; sehr aktuell.
2. **ScummVM kann seit Oktober 2026 Dungeon Master** (mit eigener Spielkopie): Engine-Nachbau und Rechtefrage lassen sich damit gut trennen.
3. **Legend of Grimrock** begann als Dungeon-Master-Hobbyklon und wurde ein legaler Hit.
4. **Defender of the Crown: The Legend Returns (August 2026)**: Die Rechteinhaber machen es gerade selbst, das Spiel ist ein Gegenbeispiel zum Thema „Nachbau“.
5. **US Copyright Office**: Prompts allein begründen kein Urheberrecht am Ergebnis; das ist für „Mein Spiel gehört mir“ eine ehrliche Pointe.

## 7. Zahlen für eine Grafik

- Verkaufszahlen (jeweils Wikipedia bzw. Digital Antiquarian, sekundär, unterschiedliche Stichtage, nicht vergleichbar): Bard’s Tale 407.000 (bis Ende 1990); Defender of the Crown rund 750.000 (bis 1989), über 1 Mio. (bis 2001); Starglider rund 200.000; Dungeon Master rund 40.000 (1987, ST); Legend of Grimrock 600.000 (Jan. 2013), 900.000 (Okt. 2014). Vorbehalt: Plattformen und Zeiträume verschieden, Quellen teils Eigenangaben.
- Zeitleiste der Rechtekette Cinemaware: 1991 Konkurs, 2000 neu, 2005 eGames, 2016 Starbreeze, 2024 Nordcurrent (Wikipedia, sekundär).
- Zeitleiste Rechtsprechung: 2012 SAS Institute und Tetris v. Xio, 2014 Nintendo v. PC Box, 2025 BGH/LG München I, 2026 Pelham II.

## 8. Gegenstimmen, Grenzen, Widersprüche

- Gerichte unterscheiden Idee und Ausdruck unterschiedlich weit: Tetris v. Xio sah schon Spielfeldmaße, Vorschau und Schattenstein als geschützten Ausdruck; DaVinci v. Ziko dagegen Regeln als Funktion. „Mechanik frei“ gilt also nicht ungeprüft; die Kombination vieler konkreter Details zählt.
- Pelham II ist eine EuGH-Entscheidung zur Pastiche-Schranke (Art. 5 Abs. 3 lit. k InfoSoc-RL); wie deutsche Gerichte sie auf Spiele mit übernommenen Assets anwenden, ist offen.
- Wikipedia (Epyx): zwei Schreibweisen des heutigen Rechteinhabers („Media Group“/„Multimedia Group Global“) ohne Beleg. Wikipedia zu Bard’s Tale: EA besaß die Marken; GOG-Eintrag (2018) nennt inXile als Inhaber: möglicher Übergang nicht belegt.
- Aufgabenvorgabe nannte „Cinemaware-Rechte“ und „Microsoft“: Cinemaware-Rechte nach Wikipedia bei Nordcurrent, Microsoft-Markeninhaberschaft nicht belegt.
- itch.io-Disclosure: Quellen widersprechen sich zum Geltungsbereich.
- Interessenkonflikt: Die Redaktion arbeitet mit Claude (Anthropic). Zu Claude Code/KI-Agenten habe ich keine Erfolgsangaben recherchiert; Alternativen anderer Hersteller (z. B. andere Coding-Agenten) sind im Stück zu nennen, hier nicht geprüft.

## 9. Nicht gefunden

- Aktuelle Markenregister-Auszüge (EUIPO, DPMA, USPTO) für alle fünf Spiele; Inhaber der Marken „Dungeon Master“ (Spiel), „Starglider“, „World Games“.
- Haltung von FTL-Rechtenachfolgern, Argonaut/Jez San, Epyx-Rechteinhaber zu Fanprojekten; Abmahnungen gegen Klone dieser fünf Spiele: keine gefunden.
- Antstream-Katalog: keine Bestätigung.
- Deutsche Urteile zu Spiele-Klonen (BGH/OLG), § 4 Nr. 3 UWG im Spielekontext; Normtexte § 69a UrhG und § 4 UWG (HTTP 503).
- Joystick-Rhythmus von World Games, zeitgenössische Tests von Starglider und World Games, Interview mit Jez San, Dungeon Master Teil 2 (Digital Antiquarian), Defender-Artikel (429).
- Deutsche Rechtsprechung/Literatur zur Schutzfähigkeit von KI-generiertem Code/Grafik.
- Weitere Blobber/Drahtgitter-Shooter/Minispielsammlungen als Vorbilder.
- OpenGameArt-FAQ und Creative-Commons-Lizenztexte selbst; PICO-8, Canvas-Einstieg.

## 10. Zugangsprotokoll und Quellenliste

Zugang: WebSearch (Zusammenfassungen, deshalb „sekundär“) und WebFetch. 429 bei filfre.net (zwei Artikel, nicht umgangen); 403 bei Justia (Inhaber), MobyGames-Rechteseite, OpenGameArt, psu.com; 503 bei gesetze-im-internet.de für § 69a UrhG und § 4 UWG; Anubis-Sperre beim ScummVM-Wiki; 404 bei geratenen URLs. Nichts umgangen, nichts installiert, keine Repos geklont.

| Quelle | URL | Datum | Status |
|---|---|---|---|
| Time Extension, Making of Dungeon Master | https://www.timeextension.com/features/the-making-of-dungeon-master-a-truly-trailblazing-first-person-rpg | 15.1.2026 | belegt |
| Digital Antiquarian, DM Part 1 | https://www.filfre.net/?p=2130 | 11.12.2015 | belegt |
| Digital Antiquarian, Of Wizards and Bards | https://www.filfre.net/2014/06/of-wizards-and-bards/ | 25.6.2014 | belegt |
| Time Extension, ScummVM und Dungeon Master | https://www.timeextension.com/news/2026/10/scummvm-now-supports-ftls-legendary-1987-adventure-dungeon-master | 12.10.2026 | belegt |
| Notebookcheck, Defender: The Legend Returns | https://www.notebookcheck.net/New-medieval-strategy-RPG-launches-on-Steam-with-three-game-modes-and-launch-discount.1369314.0.html | 15.8.2026 (akt. 5.10.2026) | belegt |
| GOG-Eintrag Defender: The Legend Returns | https://www.gog.com/en/game/defender_of_the_crown_the_legend_returns | 9.12.2026 | belegt (Publisher/Entwickler) |
| Pixel Games UK, Epyx Sports Collection | https://gamespress.com/THE-EPYX-GAMES-SPORTS-COLLECTION-ARRIVES-ON-NINTENDO-SWITCH-NOVEMBER-2 | 21.11.2024 | belegt |
| Wikipedia-Artikel (DM, Bard’s Tale, Defender, Starglider, World Games, Cinemaware, Epyx, Argonaut, Rainbird, Legend of Grimrock, Tetris v. Xio) | en.wikipedia.org | 9.12.2026 | sekundär |
| EuGH C-406/10 | https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:62010CJ0406 | 2.5.2012 | belegt |
| EuGH C-355/12 | https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:62012CJ0355 | 23.1.2014 | belegt |
| EuGH C-590/23 | https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:62023CJ0590 | 14.4.2026 | belegt |
| § 51a UrhG | https://www.gesetze-im-internet.de/urhg/__51a.html | ohne Stand | belegt |
| § 64 UrhG | https://www.gesetze-im-internet.de/urhg/__64.html | ohne Stand | belegt |
| § 5 MarkenG | https://www.gesetze-im-internet.de/markeng/__5.html | ohne Stand | belegt |
| BGH I ZR 157/21 (LTO) | https://www.lto.de/recht/nachrichten/n/i-zr-157/21-bgh-zur-zulaessigkeit-von-cheat-software-sony-psp-datel | 31.7.2025 | belegt (Presse) |
| LG München I, GEMA v. OpenAI (LTO) | https://www.lto.de/recht/nachrichten/n/42o1413924-lg-muenchen-i-gema-openai-chatgpt-songtexte-ki | 11.11.2025 | belegt (Presse) |
| U.S. Copyright Office, Part 2 | https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf | Jan. 2025 (veröff. 29.1.2025) | belegt |
| Steamworks Content Survey | https://partner.steamgames.com/doc/gettingstarted/contentsurvey | undatiert | belegt |
| Engadget, Nintendo-DMCA | https://www.engadget.com/2016/09/05/nintendo-issues-dmca-takedown-for-hundreds-of-fan-games/ | 5.9.2016 | belegt |
| Kenney Support | https://kenney.nl/support | 9.12.2026 | Eigenangabe, belegt |
| Phaser, Godot, three.js | github.com/phaserjs/phaser, raw README/LICENSE von godotengine/godot, mrdoob/three.js | 9.12.2026 | belegt (Eigenangabe) |
| Suchtreffer ohne Volltext (Justia, ferner-alsdorf, Game Developer zu DaVinci, MCV zu Spry Fox, PC Gamer/itch.io, Pokémon Uranium, Argonaut-Relaunch) | siehe Abschnitte | 2012 bis 2026 | sekundär |
