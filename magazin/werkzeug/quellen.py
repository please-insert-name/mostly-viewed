#!/usr/bin/env python3
"""Erzeugt tex/seiten/quellen.tex aus den Quellenlisten in redaktion/quellen/*.md."""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
gruppen = [("Titel: Träumt sie?", "bewusstsein.md"), ("Report: Die große Rückverhandlung", "kulturbetrieb.md"),
           ("Urteil: Ist das Kunst?", "kunst.md"), ("Preprint und Repo-Schau", "service.md"), ("Kalender 2027", "kalender.md")]
out = []
for titel, datei in gruppen:
    text = (root / "redaktion" / "quellen" / datei).read_text(encoding="utf-8")
    urls = []
    for u in re.findall(r"https?://[^\s<>)\]|`\"']+", text):
        u = u.rstrip(".,;:*")
        if u not in urls:
            urls.append(u)
    out.append("\\quellgruppe{%s}" % titel)
    for u in urls:
        out.append("\\quellurl{%s}" % u.replace("%", "\\%").replace("#", "\\#").replace("_", "\\_").replace("&", "\\&").replace("~", "\\textasciitilde{}"))
    print(titel, len(urls))
(root / "tex" / "seiten" / "quellen.tex").write_text("\n".join(out) + "\n", encoding="utf-8")
