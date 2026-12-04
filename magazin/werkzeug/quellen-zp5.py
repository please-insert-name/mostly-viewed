#!/usr/bin/env python3
"""Erzeugt tex/zp5/seiten/quellen.tex aus den Quellenlisten in redaktion/zp5/quellen/*.md."""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
gruppen = [("Spezial: Vier Sekunden nichts", "flow.md"), ("Report: Von zwei bis acht", "entwickler.md"), ("Report: Das Spiel, das es nicht gibt", "publisher.md"),
           ("Preprint und Repo-Schau", "service.md"), ("Kalender 2027", "kalender.md")]
out = []
for titel, datei in gruppen:
    text = (root / "redaktion" / "zp5" / "quellen" / datei).read_text(encoding="utf-8")
    urls = []
    for u in re.findall(r"https?://[^\s<>)\]|`\"']+", text):
        u = u.rstrip(".,;:*")
        if u not in urls:
            urls.append(u)
    out.append("\\quellgruppe{%s}" % titel)
    for u in urls:
        esc = u.replace("%", "\\%").replace("#", "\\#").replace("_", "\\_").replace("&", "\\&")
        out.append("\\quellurl{%s}{%s}" % (esc.replace("~", "\\string~"), esc.replace("~", "\\textasciitilde{}")))
    print(titel, len(urls))
(root / "tex" / "zp5" / "seiten" / "quellen.tex").write_text("\n".join(out) + "\n", encoding="utf-8")
