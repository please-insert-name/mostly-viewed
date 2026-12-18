#!/usr/bin/env python3
"""Zwei einfache Text-Wasserzeichen zum Ausprobieren. Nur Standardbibliothek.

Verfahren A: breitenlose Zeichen. Eine Kennung wird als Bitfolge hinter die
Wörter gehängt: U+200B (Zero Width Space) steht für 0, U+200C (Zero Width
Non-Joiner) für 1. Die Folge wird wiederholt, bis der Text zu Ende ist.

Verfahren B: Wortwahl. An festen Stellen gibt es zwei gleichwertige
Formulierungen. Die Wahl kodiert je ein Bit. Das übersteht Abtippen, aber
kein Umformulieren.
"""
import sys, unicodedata, re

NULL, EINS = "\u200b", "\u200c"

def bits_aus(kennung: str) -> str:
    return "".join(f"{b:08b}" for b in kennung.encode("utf-8"))

def text_aus(bits: str) -> str:
    daten = bytes(int(bits[i:i+8], 2) for i in range(0, len(bits) - 7, 8))
    return daten.decode("utf-8", errors="replace")

def einbetten(text: str, kennung: str) -> str:
    bits = bits_aus(kennung)
    teile = text.split(" ")
    aus = []
    for i, wort in enumerate(teile[:-1]):
        b = bits[i % len(bits)]
        aus.append(wort + (EINS if b == "1" else NULL))
    aus.append(teile[-1])
    return " ".join(aus)

def auslesen(text: str, laenge_bytes: int) -> str:
    bits = "".join("1" if z == EINS else "0" for z in text if z in (NULL, EINS))
    return text_aus(bits[: laenge_bytes * 8]) if len(bits) >= laenge_bytes * 8 else ""

def zaehlen(text: str) -> int:
    return sum(1 for z in text if z in (NULL, EINS))

# Verfahren B: Paare gleichwertiger Formulierungen im Beispieltext
PAARE = [
    ("Am Rand der Weide", "Am Weiderand"),
    ("Niemand hat ihm das beigebracht", "Keiner hat ihm das beigebracht"),
    ("Morgens", "Am Morgen"),
    ("mittags", "am Mittag"),
    ("abends", "am Abend"),
    ("halten das für eine Marotte", "halten das für einen Spleen"),
    ("Seit dem Herbst", "Seit Herbst"),
    ("das wusste es sofort", "das wusste es gleich"),
    ("Es hat sie trotzdem aufgehoben", "Es hat sie dennoch aufgehoben"),
    ("Inzwischen", "Mittlerweile"),
    ("ein ganzer Stapel", "ein ganzer Stoß"),
    ("muss fragen", "muss darum bitten"),
]

def wortwahl_einbetten(text: str, bits: str) -> str:
    for (a, b), bit in zip(PAARE, bits):
        if bit == "1":
            text = text.replace(a, b)
    return text

def wortwahl_auslesen(text: str) -> str:
    aus = ""
    for a, b in PAARE:
        if b in text: aus += "1"
        elif a in text: aus += "0"
        else: aus += "?"
    return aus

if __name__ == "__main__":
    original = open("text.txt", encoding="utf-8").read().strip()
    kennung = "MV-1.0/Ex.017"
    n = len(kennung.encode("utf-8"))
    markiert = einbetten(original, kennung)
    open("text-markiert.txt", "w", encoding="utf-8").write(markiert + "\n")
    print("Zeichen original:", len(original), "| markiert:", len(markiert),
          "| unsichtbare Zeichen:", zaehlen(markiert))
    print("Sichtbar gleich:", re.sub(f"[{NULL}{EINS}]", "", markiert) == original)

    def pruefe(name, t):
        print(f"{name:42s} unsichtbar: {zaehlen(t):3d}  Kennung: {auslesen(t, n)!r}")

    pruefe("A0 unverändert kopiert", markiert)
    pruefe("A1 Unicode-Normalisierung NFC", unicodedata.normalize("NFC", markiert))
    pruefe("A2 Unicode-Normalisierung NFKC", unicodedata.normalize("NFKC", markiert))
    pruefe("A3 nur zweite Hälfte kopiert", markiert[len(markiert)//2:])
    pruefe("A4 als Latin-1 gespeichert", markiert.encode("latin-1", "ignore").decode("latin-1"))
    pruefe("A5 abgetippt (nur sichtbare Zeichen)", "".join(z for z in markiert if z.isprintable() and z not in (NULL, EINS)))
    pruefe("A6 Leerraum bereinigt (Regex \\s+)", re.sub(r"\s+", " ", markiert))
    for datei, name in (("aus-pdf.txt", "A7 aus dem gesetzten PDF kopiert"), ("umformuliert.txt", "A8 von einem Sprachmodell umformuliert")):
        try: pruefe(name, open(datei, encoding="utf-8").read())
        except FileNotFoundError: print(f"{name:42s} (Datei {datei} fehlt)")

    bits = "101100111010"
    ww = wortwahl_einbetten(original, bits)
    open("text-wortwahl.txt", "w", encoding="utf-8").write(ww + "\n")
    print("\nB  eingebettet:", bits)
    print("B0 unverändert:  ", wortwahl_auslesen(ww))
    print("B1 abgetippt:    ", wortwahl_auslesen("".join(z for z in ww if z.isprintable())))
    try: print("B2 umformuliert: ", wortwahl_auslesen(open("wortwahl-umformuliert.txt", encoding="utf-8").read()))
    except FileNotFoundError: print("B2 umformuliert:  (Datei fehlt)")
