# Werkzeug-Steckbriefe zu „Wenn die KI die Regler bedient“ (Ausgabe Zero Point Nine)

Alle Angaben aus Dossier 01 und 02, Stand 9.12.2026. Die Redaktion hat nichts installiert oder ausprobiert. „nicht belegt“ heißt: im Dossier nicht vorhanden oder nur als Suchsnippet.

## 1. Blender-Connector

- **Name:** Blender-Connector (Add-on „MCP Server“ aus dem Blender Lab)
- **Adresse (URL):** https://lab.blender.org/mcp-server (beim Abruf nicht erreichbar, Adresse nur aus einer Suchzusammenfassung); Anleitung: https://academy.claude.com/tutorials/using-the-blender-connector-in-claude
- **Wer steht dahinter:** Entwickler des Blender Lab, laut Anthropic. Anthropic unterstützt Blender mit einer einmaligen Spende.
- **Meta:** Lizenz nicht belegt. Sterne nicht belegt (kein Repository gelesen). Stand: Blender-Lab-Bericht 24.4.2026, Anthropic-Seite 28.4.2026, aktualisiert 1.5.2026.
- **Kann:** Das Add-on bietet eine Schnittstelle in natürlicher Sprache zu Blenders Python-Schnittstelle, sodass Claude Blender-Szenen bearbeiten kann.
- **Für wen:** Es ist für Einsteiger gedacht, die Blender mit Claude Desktop steuern wollen, ohne Python zu können.
- **Vorwissen:** Man muss das Add-on per Drag-and-drop installieren und den Server in Blender bei jeder Sitzung selbst starten, Python-Kenntnisse sind nach Angabe des Tutorials nicht nötig.
- **Haken:** Welche Blender-Version nötig ist, ist unklar, denn das Tutorial nennt 4.2 und eine Suchzusammenfassung 5.1.
- **Text (Service-Karte):** Das offizielle Add-on aus dem Blender Lab lässt Claude Blender in natürlicher Sprache bedienen. Nach Anthropics Tutorial genügen Claude Desktop, ein Claude-Konto und das Add-on, Python-Kenntnisse braucht man nicht. Der Server muss in jeder Sitzung neu gestartet werden. Geändert wird, was man danach speichert. Welche Blender-Version nötig ist, ist unklar.

## 2. blender-mcp

- **Name:** blender-mcp (Community-Projekt, laut README früher unter diesem Namen, offizielles Repository `ahujasid/mcp-for-blender`)
- **Adresse (URL):** https://github.com/ahujasid/blender-mcp
- **Wer steht dahinter:** Siddharth (GitHub-Konto ahujasid), ausdrücklich nicht mit der Blender Foundation verbunden.
- **Meta:** GPL-3.0 (ab Version 2.4.0 GPLv3-or-later, früher MIT), 38,1k Sterne, 3,5k Forks, letzter Commit 8.12.2026, Stand 9.12.2026.
- **Kann:** Es legt Objekte und Materialien an, rendert Bilder zur Selbstkontrolle der KI, führt Python aus und lädt Assets etwa von Poly Haven, Sketchfab und Poly Pizza.
- **Für wen:** Es ist für Menschen gedacht, die Blender mit Claude, Cursor oder Codex steuern wollen und Werkzeuge wie uv nicht scheuen.
- **Vorwissen:** Nötig sind Blender 3.0 oder neuer, Python 3.10 oder neuer und das Werkzeug uv, unter Windows, macOS und Linux.
- **Haken:** Der Server erlaubt beliebigen Python-Code und hat laut README keine Anmeldung und keine Verschlüsselung, für eine Lücke (CVE-2026-10688) reagierte das Projekt laut Eintrag nicht.
- **Text (Service-Karte):** Dieses Projekt von Privatleuten ist mit rund 38.100 Sternen das beliebteste seiner Art. Es lässt eine KI Objekte, Materialien und Renderings in Blender anlegen und Modelle aus Online-Bibliotheken laden. Es erlaubt beliebigen Python-Code und hat keine Anmeldung. Das README rät, vorher immer zu speichern. KI-Generatoren darin kosten Geld.

## 3. TouchDesigner (TDMCP)

- **Name:** TDMCP (Derivative)
- **Adresse (URL):** https://github.com/TouchDesigner/TDMCP
- **Wer steht dahinter:** Derivative, der Hersteller von TouchDesigner. Der Hersteller versteht es als Referenzimplementierung, nicht als Ersatz für Community-Projekte.
- **Meta:** „Shared Use License“ (eigene Nutzung und Anpassung auch kommerziell erlaubt, Weiterverbreiten als Produkt nicht), 152 Sterne, 8 Forks, letzter Commit laut Atom-Feed 5.12.2026, Beta.
- **Kann:** Eine einzige .tox-Datei bietet 26 Werkzeuge, mit denen ein Agent Code in TouchDesigner bearbeitet und analysiert.
- **Für wen:** Es ist für Menschen gedacht, die TouchDesigner kennen und einen Agenten wie Claude Code, Codex oder Cursor nutzen.
- **Vorwissen:** Man braucht ein Agenten-Programm für das Terminal, für Claude Desktop über ein Plugin zusätzlich Node.js, Kosten sind nicht belegt.
- **Haken:** Der Befehl `execute_code` läuft mit den Rechten des Benutzerkontos, und der automatische Netzwerkaufbau stand laut dem Autor nicht im Mittelpunkt, die Ergebnisse streuen dort stärker.
- **Text (Service-Karte):** Der Hersteller Derivative bietet seit September 2026 eine Beta an, die aus einer einzigen Datei mit 26 Werkzeugen besteht. Sie läuft im gebündelten Python von TouchDesigner. Das README warnt, die Verbindung sei wie eine Shell auf dem eigenen Rechner. Das Projekt wurde im Dezember mehrfach aktualisiert. Ein beliebteres Community-Projekt hat 651 Sterne.

## 4. p5.js

- **Name:** p5.js
- **Adresse (URL):** nicht belegt (das Dossier nennt keine Adresse von p5.js). Beispielprojekt: https://github.com/JohnHeibel/PDoomVideo
- **Wer steht dahinter:** nicht belegt. Das Beispielprojekt gehört dem GitHub-Konto JohnHeibel.
- **Meta:** Lizenz und Sterne von p5.js nicht belegt. Das Beispielprojekt hat 3,1k Sterne, 7 Commits, Datum nicht ermittelt. Community-MCP-Server für p5.js gibt es laut Suchsnippets, Sterne, Lizenz und Aktivität wurden nicht geprüft.
- **Kann:** Ein Agent kann eine HTML-und-JavaScript-Datei schreiben, die man im Browser öffnet, das ist eine Einschätzung der Redaktion und nicht belegt.
- **Für wen:** Es ist für Einsteiger gedacht, die Grafik oder Animation per Chat entwickeln lassen wollen.
- **Vorwissen:** Nach dem Dossier braucht es dafür wahrscheinlich keinen MCP-Server, die Hürde für Einsteiger gilt als niedrig, das ist nicht ausprobiert.
- **Haken:** Ein belegtes Beispiel ist bisher nur das P(doom)-Video, und dessen Angaben stammen vom Projekt selbst.
- **Text (Service-Karte):** Für p5.js braucht ein Agent vermutlich keinen MCP-Server, er schreibt eine Datei, die man im Browser öffnet. Das ist eine Einschätzung der Redaktion, keine Quelle belegt es. Als Beispiel gilt das Musikvideo „I'm Upping My P(doom)“, dessen Quellcode öffentlich ist. Dessen Angaben stammen vom Projekt selbst. Ausprobiert hat die Redaktion nichts.

## 5. Ableton Live (ableton-mcp)

- **Name:** ableton-mcp (Community-Projekt)
- **Adresse (URL):** https://github.com/ahujasid/ableton-mcp
- **Wer steht dahinter:** Siddharth (GitHub-Konto ahujasid), nicht von Ableton.
- **Meta:** MIT, 3,5k Sterne, 486 Forks, letzter Commit 28.11.2026, Version 1.5.0.
- **Kann:** Es legt MIDI- und Audiospuren sowie Clips mit Noten an, lädt Instrumente und steuert Arrangement und Transport.
- **Für wen:** Es ist für Musikproduzierende mit Live 10 oder neuer gedacht, die mit Python-Werkzeugen umgehen können.
- **Vorwissen:** Man muss ein Remote Script in die User Library von Live kopieren und braucht Python 3.8 oder neuer, uv und einen MCP-Client wie Claude Desktop, Cursor oder Claude Code.
- **Haken:** Befehle laufen normalerweise nach zehn Sekunden ab, bei schon begonnenen Vorgängen kann der Ausgang unbekannt sein, und in einer Studie gelang einem Server desselben Namens kein einziger von neun Versuchen.
- **Text (Service-Karte):** Dieser Community-Server lässt eine KI Spuren, Clips mit Noten und Instrumente in Ableton Live anlegen. Er stammt nicht von Ableton und sendet standardmäßig anonyme Nutzungsdaten, abschaltbar. Befehle laufen normalerweise nach zehn Sekunden ab, bei laufenden Vorgängen kann der Ausgang unbekannt sein. In einer Studie mit Claude Sonnet 4.5 gelang einem Server mit demselben Namen, der laut Quellenangabe auf dieses Projekt verweist, keiner von neun Versuchen (drei Aufgaben, je dreimal). Der Anthropic-Connector für Live beantwortet nur Fragen.

## 6. Figma

- **Name:** Figma-MCP-Server (Remote)
- **Adresse (URL):** https://mcp.figma.com/mcp ; Anleitung: https://developers.figma.com/docs/figma-mcp-server/remote-server-installation
- **Wer steht dahinter:** Figma, der Hersteller selbst.
- **Meta:** Lizenz und Sterne nicht belegt (kein Repository). Beta laut Figma-Blog vom 23.9.2025, Doku abgerufen am 9.12.2026.
- **Kann:** Der Remote-Server verbindet Claude Code ohne Desktop-App mit Figma, ob der Agent auch auf die Zeichenfläche schreiben darf, ist nach den Quellen unklar.
- **Für wen:** Es ist für Studierende mit etwas Terminal-Vertrauen gedacht, die Layout und Code übergeben wollen.
- **Vorwissen:** Man gibt einen Befehl im Terminal ein, meldet sich im Browser mit „Allow access“ an und braucht ein Figma-Konto, dessen nötiger Plan nicht geklärt ist.
- **Haken:** Nur von Figma geprüfte Clients können sich verbinden, und ein Forumsnutzer berichtete 2025 von 85 bis 90 Prozent falschen Ergebnissen.
- **Text (Service-Karte):** Figma bietet einen eigenen Server an, der im September 2025 als Beta startete und mit dem sich Claude Code per Plugin oder Befehl verbinden lässt. Man meldet sich im Browser an. Nur von Figma geprüfte Programme dürfen sich verbinden. Ob der Agent auf die Zeichenfläche schreiben darf, ist nach unseren Quellen unklar. Ein Forumsbericht von 2025 nennt viele falsche Ergebnisse.

## 7. ComfyUI

- **Name:** ComfyUI Agent-Tools (Comfy Cloud MCP und lokales comfy-mcp)
- **Adresse (URL):** https://docs.comfy.org/agent-tools/local.md ; Cloud-Server: https://cloud.comfy.org/mcp
- **Wer steht dahinter:** Comfy, laut der eigenen Dokumentation. Community-Server von artokun und shawnrushefsky gibt es laut Suchsnippets.
- **Meta:** „Early Release“. Lizenz und Sterne nicht belegt. Doku abgerufen am 9.12.2026.
- **Kann:** Ein Agent kann über die Cloud-Variante oder lokal über comfy-mcp Bild-Workflows in ComfyUI ansprechen.
- **Für wen:** Für Einsteiger empfiehlt die Dokumentation die Cloud-Variante.
- **Vorwissen:** Lokal braucht man Python 3.10 oder neuer und comfy-cli 1.14 oder neuer, außerdem laut Dokumentation für die meisten Aufgaben 24 GB Grafikspeicher, unter 8 GB wird die Cloud empfohlen.
- **Haken:** Die Cloud-Generierung braucht ein aktives Abo (fünf kostenlose Läufe für Neue), und komplexe Workflows brauchen mehrere Anläufe.
- **Text (Service-Karte):** ComfyUI bietet einen Cloud-Server und ein lokales Werkzeug, beide im Early Release. Für Einsteiger empfiehlt die Dokumentation die Cloud, die ein Abo verlangt, fünf Läufe sind für Neue frei. Lokal rät sie zu 24 GB Grafikspeicher, bei unter 8 GB zur Cloud. Komplexe Workflows brauchen laut Dokumentation mehrere Anläufe.

## 8. Unreal Engine (Unreal MCP)

- **Name:** Unreal MCP in Unreal Editor
- **Adresse (URL):** https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-mcp-in-unreal-editor
- **Wer steht dahinter:** Epic, der Hersteller der Unreal Engine.
- **Meta:** Dokumentation für Unreal Engine 5.9, ohne Datum, Lizenz und Sterne nicht belegt. Die Doku nennt den Zugang „Experimental“.
- **Kann:** Der Server läuft im Editor auf `127.0.0.1:8000/mcp` und lässt Clients wie Claude Code, Codex, Cursor, OpenCode, Gemini und VS Code den Editor steuern.
- **Für wen:** Es ist für Entwicklerinnen und Entwickler gedacht, die die Engine schon kennen.
- **Vorwissen:** Nötig ist Kenntnis der Engine, das Dossier stuft die Hürde für Einsteiger als hoch ein.
- **Haken:** Der Zugang ist experimentell, Schnittstellen können sich jederzeit ändern, es gibt keine Anmeldung, und ein Praxistest mit Unreal 5.8 scheiterte an der Spielersteuerung.
- **Text (Service-Karte):** Epic liefert einen Server, der im Unreal Editor läuft und mehreren Agenten-Programmen Zugriff gibt. Epic nennt ihn experimentell, Schnittstellen können sich jederzeit ändern. Er hat keine Anmeldung und darf den eigenen Rechner nicht verlassen. In einem Praxistest mit Version 5.8 funktionierte eine Umgebung nach etwa fünf Minuten, die Spielersteuerung nicht.
