"""Zweiter Teil des Selbstversuchs: echte Übertragungswege statt nur Zeichenketten-Operationen.
Braucht: Chromium über Playwright (node), LibreOffice, pandoc, pdftotext, python-docx.
Aufruf: python3 wege.py   (schreibt nach wege/ und gibt eine Tabelle aus)"""
import subprocess, html, os, re, json
from html.parser import HTMLParser
from wasserzeichen import NULL, EINS, zaehlen, auslesen

KENNUNG = "MV-1.0/Ex.017"; N = len(KENNUNG.encode())
markiert = open("text-markiert.txt", encoding="utf-8").read().strip()
START = "\u2060"  # Word Joiner als Startmarke für die kurze, wiederholte Kennung

def zeile(name, t):
    print(f"{name:58s} unsichtbar: {zaehlen(t):3d}  Kennung: {auslesen(t, N)!r}")

# ---- Variante mit Startmarke: kurze Kennung "17" (16 Bit), wiederholt, jede Wiederholung beginnt mit START
def kurz_einbetten(text, kennung="17"):
    bits = "".join(f"{b:08b}" for b in kennung.encode())
    teile = text.split(" "); aus = []
    for i, w in enumerate(teile[:-1]):
        k = i % (len(bits) + 1)
        aus.append(w + (START if k == 0 else (EINS if bits[k - 1] == "1" else NULL)))
    aus.append(teile[-1]); return " ".join(aus)
def kurz_auslesen(text, n=2):
    z = "".join(c for c in text if c in (NULL, EINS, START))
    for stueck in z.split(START)[1:]:
        if len(stueck) >= n * 8:
            return bytes(int("".join("1" if c == EINS else "0" for c in stueck[i:i+8]), 2) for i in range(0, n*8, 8)).decode("utf-8", "replace")
    return ""

os.makedirs("wege", exist_ok=True)
# ---- HTML-Seite
seite = f"<!doctype html><meta charset=utf-8><title>t</title><p id=t>{html.escape(markiert)}</p>"
open("wege/seite.html", "w", encoding="utf-8").write(seite)
js = r"""
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const b = await chromium.launch(); const c = await b.newContext({permissions:['clipboard-read','clipboard-write']});
  const p = await c.newPage(); await p.goto('file://' + process.cwd() + '/wege/seite.html');
  const inner = await p.evaluate(() => document.getElementById('t').innerText);
  const sel = await p.evaluate(() => { const r = document.createRange(); r.selectNodeContents(document.getElementById('t'));
     const s = getSelection(); s.removeAllRanges(); s.addRange(r); return s.toString(); });
  let clip = null;
  try { await p.keyboard.press('Control+C'); clip = await p.evaluate(() => navigator.clipboard.readText()); } catch (e) { clip = null; }
  // Einfügen in ein Textfeld und wieder auslesen
  await p.evaluate(() => { const a = document.createElement('textarea'); a.id = 'a'; document.body.appendChild(a); });
  await p.fill('#a', inner); const feld = await p.inputValue('#a');
  await p.pdf({ path: 'wege/chromium.pdf' });
  fs.writeFileSync('wege/browser.json', JSON.stringify({ inner, sel, clip, feld }));
  await b.close();
})();
"""
open("wege/browser.js", "w").write(js)
subprocess.run(["node", "wege/browser.js"], check=True)
br = json.load(open("wege/browser.json", encoding="utf-8"))
zeile("W1 Webseite in Chromium, Text ausgelesen (innerText)", br["inner"])
zeile("W2 Webseite in Chromium, Text markiert (Auswahl)", br["sel"])
if br["clip"] is not None: zeile("W3 Webseite in Chromium, Strg+C, Zwischenablage", br["clip"])
else: print("W3 Zwischenablage: im Testbrowser nicht lesbar")
zeile("W4 in ein Textfeld der Webseite eingefügt und ausgelesen", br["feld"])

class P(HTMLParser):
    def __init__(s): super().__init__(); s.t = []
    def handle_data(s, d): s.t.append(d)
p = P(); p.feed(open("wege/seite.html", encoding="utf-8").read())
zeile("W5 einfacher Scraper (Python html.parser) auf den Quelltext", "".join(p.t[1:]))

subprocess.run(["pdftotext", "wege/chromium.pdf", "wege/chromium.txt"], check=True)
zeile("W6 aus Chromium als PDF gedruckt, mit pdftotext ausgelesen", open("wege/chromium.txt", encoding="utf-8").read())

import docx
d = docx.Document(); d.add_paragraph(markiert); d.save("wege/text.docx")
zeile("W7 als Word-Datei gespeichert und wieder gelesen (python-docx)", "\n".join(a.text for a in docx.Document("wege/text.docx").paragraphs))
subprocess.run(["soffice", "--headless", "--convert-to", "txt:Text (encoded):UTF8", "--outdir", "wege", "wege/text.docx"], check=True, capture_output=True)
zeile("W8 Word-Datei mit LibreOffice als Text exportiert", open("wege/text.txt", encoding="utf-8-sig").read())
subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", "wege", "wege/text.docx"], check=True, capture_output=True)
subprocess.run(["pdftotext", "wege/text.pdf", "wege/text-lo.txt"], check=True)
zeile("W9 Word-Datei mit LibreOffice als PDF, mit pdftotext ausgelesen", open("wege/text-lo.txt", encoding="utf-8").read())
open("wege/text.md", "w", encoding="utf-8").write(markiert + "\n")
out = subprocess.run(["pandoc", "wege/text.md", "-t", "plain", "--wrap=none"], capture_output=True, text=True, check=True).stdout
zeile("W10 Markdown mit pandoc in reinen Text gewandelt", out)
out = subprocess.run(["pandoc", "wege/text.md", "-t", "html"], capture_output=True, text=True, check=True).stdout
zeile("W11 Markdown mit pandoc in HTML gewandelt", out)
try: zeile("W12 mit LuaLaTeX gesetzt (Satz dieses Hefts), pdftotext", open("aus-pdf.txt", encoding="utf-8").read())
except FileNotFoundError: pass

print()
k = kurz_einbetten(re.sub(f"[{NULL}{EINS}]", "", markiert))
print("K0 kurze Kennung mit Startmarke, ganzer Text:      ", repr(kurz_auslesen(k)))
print("K1 kurze Kennung mit Startmarke, nur zweite Hälfte:", repr(kurz_auslesen(k[len(k)//2:])))
print("K2 kurze Kennung mit Startmarke, letztes Drittel:  ", repr(kurz_auslesen(k[2*len(k)//3:])))

print()
for m in ("haiku", "sonnet", "opus"):
    for art, name in (("kopie", "wörtlich abschreiben"), ("umform", "umformulieren")):
        f = f"wege/modell-{m}-{art}.txt"
        if os.path.exists(f): zeile(f"M {m}: {name}", open(f, encoding="utf-8").read())
        else: print(f"M {m}: {name}: (Datei fehlt)")

print()
from wasserzeichen import wortwahl_auslesen
print("eingebettet:        101100111010")
for m in ("haiku", "sonnet", "opus"):
    f = f"wege/modell-{m}-wortwahl.txt"
    if os.path.exists(f):
        a = wortwahl_auslesen(open(f, encoding="utf-8").read())
        ok = sum(1 for x, y in zip(a, "101100111010") if x == y)
        print(f"B {m:7s} umformuliert: {a}  richtig: {ok} von 12, unlesbar: {a.count('?')}")
